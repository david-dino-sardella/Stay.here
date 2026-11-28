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

const SESSION_MS = 12 * 3600 * 1000;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return reply({ error: "method_not_allowed" }, 405);
  let b: any;
  try { b = await req.json(); } catch { return reply({ error: "invalid_json" }, 400); }

  const slug = String(b.business ?? "");
  const pin = String(b.pin ?? "");
  if (!/^[a-z0-9-]{2,40}$/.test(slug) || !/^[0-9]{4,8}$/.test(pin)) return reply({ error: "unauthorized" }, 401);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const allowed = async (key: string, limit: number) => {
    const { data, error } = await db.rpc("rate_limit_hit", { p_key: key, p_limit: limit, p_window_seconds: 600 });
    return !error && data === true;
  };
  if (!(await allowed(`staff:login:${clientIp(req)}:${slug}`, 10)) || !(await allowed(`staff:login:biz:${slug}`, 40))) {
    return reply({ error: "rate_limited" }, 429);
  }

  const { data: biz } = await db.from("businesses").select("id, slug, name, status").eq("slug", slug).maybeSingle();
  if (!biz || biz.status !== "active") return reply({ error: "unauthorized" }, 401);

  const { data } = await db.rpc("verify_staff_pin", { p_business_id: biz.id, p_pin: pin });
  const staff: any = Array.isArray(data) ? data[0] : data;
  if (!staff) return reply({ error: "unauthorized" }, 401);

  const payload = b64u(enc.encode(JSON.stringify({ s: staff.staff_id, b: biz.id, e: Date.now() + SESSION_MS })));
  const token = `${payload}.${await hmac(payload)}`;
  return reply({ token, staff_name: staff.staff_name, business: { slug: biz.slug, name: biz.name }, expires_in: SESSION_MS / 1000 });
});
