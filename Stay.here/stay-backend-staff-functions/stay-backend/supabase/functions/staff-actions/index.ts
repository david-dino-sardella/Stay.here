import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: cors });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const clientIp = (req: Request) =>
  (req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
const enc = new TextEncoder();
function b64u(buf: ArrayBuffer | Uint8Array) {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (const x of u) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64u(s: string) {
  const p = s.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(p + "=".repeat((4 - (p.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
async function hmac(data: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}
function safeEqual(a: string, b: string) {
  const x = enc.encode(a), y = enc.encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return d === 0;
}

async function verify(token: string) {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  if (!safeEqual(sig, await hmac(payload))) return null;
  try {
    const d = JSON.parse(new TextDecoder().decode(unb64u(payload)));
    if (!d.e || d.e < Date.now()) return null;
    return d as { s: string; b: string; e: number };
  } catch { return null; }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return reply({ error: "method_not_allowed" }, 405);
  let b: any;
  try { b = await req.json(); } catch { return reply({ error: "invalid_json" }, 400); }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: rl, error: rlErr } = await db.rpc("rate_limit_hit", { p_key: `staff:ip:${clientIp(req)}`, p_limit: 120, p_window_seconds: 60 });
  if (!rlErr && rl === false) return reply({ error: "rate_limited" }, 429);

  const claims = await verify(String(b.token ?? ""));
  if (!claims) return reply({ error: "unauthorized" }, 401);

  const { data: staff } = await db.from("staff_users").select("id, name, business_id, active").eq("id", claims.s).maybeSingle();
  if (!staff || !staff.active || staff.business_id !== claims.b) return reply({ error: "unauthorized" }, 401);

  const { data: biz } = await db.from("businesses").select("id, name, timezone, status").eq("id", staff.business_id).single();
  if (!biz || biz.status !== "active") return reply({ error: "business_paused" }, 403);

  const progress = async (card: any, prog: any) => {
    const { data: p } = await db.from("card_progress").select("visits_since_reward").eq("card_id", card.id).maybeSingle();
    const { data: rw } = await db.from("rewards").select("id, type, reward_name, expires_at").eq("card_id", card.id).eq("status", "available")
      .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`);
    return { card_id: card.id, holder_name: card.holder_name, visits: p?.visits_since_reward ?? 0, goal: prog.visits_required, rewards: rw ?? [] };
  };

  const loadCard = async (cardId: string) => {
    if (!UUID.test(cardId)) return null;
    const { data: card } = await db.from("cards").select("id, holder_name, business_id, program_id").eq("id", cardId).eq("business_id", biz.id).maybeSingle();
    if (!card) return null;
    const { data: prog } = await db.from("programs").select("visits_required, reward_name, reward_valid_days, daily_visit_limit").eq("id", card.program_id).single();
    if (!prog) return null;
    return { card, prog };
  };

  const action = String(b.action ?? "");

  if (action === "lookup") {
    const c = await loadCard(String(b.card_id ?? ""));
    if (!c) return reply({ error: "card_not_found" }, 404);
    return reply(await progress(c.card, c.prog));
  }

  if (action === "visit") {
    const c = await loadCard(String(b.card_id ?? ""));
    if (!c) return reply({ error: "card_not_found" }, 404);
    const today = new Date().toLocaleDateString("en-CA", { timeZone: biz.timezone });
    const { count } = await db.from("visits").select("id", { count: "exact", head: true }).eq("card_id", c.card.id).eq("visit_day", today);
    const done = count ?? 0;
    if (done >= c.prog.daily_visit_limit) return reply({ error: "already_visited_today", ...(await progress(c.card, c.prog)) }, 409);

    const { error } = await db.from("visits").insert({
      card_id: c.card.id, business_id: biz.id, source: "staff", visit_day: today, visit_seq: done + 1,
      staff_id: staff.id, staff_note: b.note ? String(b.note).slice(0, 200) : null,
    });
    if (error) {
      if (error.code === "23505") return reply({ error: "already_visited_today", ...(await progress(c.card, c.prog)) }, 409);
      console.error("staff visit", error.message);
      return reply({ error: "server_error" }, 500);
    }
    let p = await progress(c.card, c.prog);
    let unlocked = false;
    if (p.visits >= p.goal && !p.rewards.some((r: any) => r.type === "loyalty")) {
      const expires = c.prog.reward_valid_days ? new Date(Date.now() + c.prog.reward_valid_days * 86400000).toISOString() : null;
      const { error: re } = await db.from("rewards").insert({ card_id: c.card.id, business_id: biz.id, type: "loyalty", reward_name: c.prog.reward_name, expires_at: expires });
      if (!re) unlocked = true;
      p = await progress(c.card, c.prog);
    }
    return reply({ ...p, reward_unlocked: unlocked });
  }

  if (action === "redeem") {
    const rewardId = String(b.reward_id ?? "");
    if (!UUID.test(rewardId)) return reply({ error: "invalid_request" }, 400);
    const { data: rw } = await db.from("rewards").select("id, card_id, status, expires_at").eq("id", rewardId).eq("business_id", biz.id).maybeSingle();
    if (!rw) return reply({ error: "reward_not_found" }, 404);
    if (rw.status !== "available") return reply({ error: "already_redeemed" }, 409);
    if (rw.expires_at && new Date(rw.expires_at) <= new Date()) return reply({ error: "reward_expired" }, 409);
    const { data: done } = await db.from("rewards").update({ status: "redeemed", redeemed_at: new Date().toISOString(), redeemed_by: staff.id })
      .eq("id", rewardId).eq("status", "available").select("id");
    if (!done?.length) return reply({ error: "already_redeemed" }, 409);
    const c = await loadCard(rw.card_id);
    if (!c) return reply({ ok: true });
    return reply({ ok: true, ...(await progress(c.card, c.prog)) });
  }

  return reply({ error: "unknown_action" }, 400);
});
