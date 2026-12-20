// Google Wallet loyalty pass for Stay. POST {business_id, code, mode: 'save' | 'sync'}
// Secrets: GOOGLE_WALLET_ISSUER_ID, GOOGLE_WALLET_SERVICE_ACCOUNT (the whole JSON key).
// Card data is read through the same public functions as the card page, so no service role is used.
const SITE = 'https://stay-here.saveaseat.workers.dev';
const API = 'https://walletobjects.googleapis.com/walletobjects/v1';
const CORS = {
  'Access-Control-Allow-Origin': SITE,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = (o) => b64(new TextEncoder().encode(JSON.stringify(o)));

async function sign(claims, privateKey) {
  const der = Uint8Array.from(atob(privateKey.replace(/-----[^-]+-----|\s/g, '')), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const data = enc({ alg: 'RS256', typ: 'JWT' }) + '.' + enc(claims);
  return data + '.' + b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(data)));
}

async function googleToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const assertion = await sign({
    iss: sa.client_email, scope: 'https://www.googleapis.com/auth/wallet_object.issuer',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  }, sa.private_key);
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
  });
  if (!r.ok) throw new Error('google sign-in ' + r.status + ' ' + await r.text());
  return (await r.json()).access_token;
}

async function call(token, method, path, body) {
  return fetch(API + path, {
    method, headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function upsert(token, type, value) {
  let r = await call(token, 'PATCH', `/${type}/${value.id}`, value);
  if (r.status === 404) r = await call(token, 'POST', `/${type}`, value);
  if (!r.ok) throw new Error(type + ' ' + r.status + ' ' + await r.text());
}

async function db(name, args) {
  const key = Deno.env.get('SUPABASE_ANON_KEY');
  const r = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/${name}`, {
    method: 'POST', headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error(name + ' ' + r.status + ' ' + await r.text());
  return r.json();
}

export async function handler(req) {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return reply({ error: 'method' }, 405);
  try {
    const { business_id, code, mode } = await req.json().catch(() => ({}));
    if (!/^[0-9a-f-]{36}$/i.test(business_id || '') || !/^[0-9]{4,6}$/.test(code || '')) return reply({ error: 'bad request' }, 400);
    const issuer = Deno.env.get('GOOGLE_WALLET_ISSUER_ID')?.trim();
    const secret = Deno.env.get('GOOGLE_WALLET_SERVICE_ACCOUNT');
    if (!issuer || !secret) return reply({ error: 'wallet not configured' }, 503);
    const sa = JSON.parse(secret);

    const [biz, card] = await Promise.all([
      db('customer_business_info', { p_business_id: business_id }),
      db('customer_open_card', { p_business_id: business_id, p_code: code }),
    ]);
    if (!biz || !card?.ok) return reply({ error: 'card not found' }, 404);

    const classId = `${issuer}.stay_${business_id}`;
    const objectId = `${classId}_${code}`;
    const token = await googleToken(sa);

    // A sync only refreshes a pass the customer already saved (or was offered).
    if (mode === 'sync' && (await call(token, 'GET', `/loyaltyObject/${objectId}`)).status === 404) return reply({ synced: false });

    const need = card.visits_required;
    const filled = card.stamps > 0 && card.stamps % need === 0 ? need : card.stamps % need;
    const reward = biz.program?.reward_name || 'a reward';
    const color = [biz.card?.cardColor, biz.primary_color].find((c) => /^#[0-9a-f]{6}$/i.test(c || '')) || '#481dff';
    const logo = /^https:\/\//.test(biz.logo_url || '') ? biz.logo_url : SITE + '/wallet-logo.png';

    const loyaltyClass = {
      id: classId, issuerName: biz.name.slice(0, 20), programName: biz.name.slice(0, 20),
      programLogo: { sourceUri: { uri: logo } }, hexBackgroundColor: color, reviewStatus: 'UNDER_REVIEW',
    };
    const loyaltyObject = {
      id: objectId, classId, state: 'ACTIVE', accountId: code, accountName: card.child_name || 'Member',
      loyaltyPoints: { label: 'Stamps', balance: { string: `${filled}/${need}` } },
      barcode: { type: 'QR_CODE', value: code, alternateText: code },
      textModulesData: [{
        id: 'reward', header: 'Reward',
        body: card.reward_ready ? `Ready: ${reward}. Show this at the counter.` : `${need - filled} more visits for ${reward}`,
      }],
      linksModuleData: { uris: [{ id: 'card', description: 'Open my card', uri: `${SITE}/customer.html?biz=${business_id}` }] },
    };
    await upsert(token, 'loyaltyClass', loyaltyClass);
    await upsert(token, 'loyaltyObject', loyaltyObject);
    if (mode === 'sync') return reply({ synced: true });

    const jwt = await sign({
      iss: sa.client_email, aud: 'google', typ: 'savetowallet', iat: Math.floor(Date.now() / 1000),
      origins: [SITE], payload: { loyaltyObjects: [{ id: objectId }] },
    }, sa.private_key);
    return reply({ url: 'https://pay.google.com/gp/v/save/' + jwt });
  } catch (e) {
    console.error(e); // details stay in the function logs
    return reply({ error: 'wallet unavailable' }, 502);
  }
}

if (typeof Deno !== 'undefined' && Deno.serve) Deno.serve(handler);
