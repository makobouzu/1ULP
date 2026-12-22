import { createHash, randomBytes } from "node:crypto";
import { create, dbEnabled, get, listDesc, patch, remove } from "@/lib/server/firestore";

// Seals that visitors agreed to share: only the numbers that shape a seal, never a name, address, IP or time of day.
const COL = "ulp_seals";
const DIM = 21; // v: 12 browser + 8 GPU sequences (where each first left the exact answer) + a speed bucket — the seal's shape
// m: where it stands on the map — how often each of the 12 + 8 functions misses the exact answer, and the device's speed at that visit
const MAX_LIST = 400;

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra } });

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}
const clientIp = (req: Request) => (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
// per-instance window: a first line only (the IP is used here in memory and never stored)
const hits = new Map<string, number[]>();
function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now(), list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= max) { hits.set(key, list); return true; }
  list.push(now); hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return false;
}
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

type Seal = { id: string; v: number[]; m: number[]; d?: string; code: string; cls: number; h1: number; h2: number };
// which way each sequence slipped (+ / - / 0): the seal's pattern depends on it, so others see it as its owner did
const DIRS = /^[+\-0]{20}$/;
const unitVec = (a: unknown): a is number[] => Array.isArray(a) && a.length === DIM && a.every((x) => typeof x === "number" && Number.isFinite(x) && x >= 0 && x <= 1);
const clean = (d: Record<string, unknown>): Seal | null => {
  const v = d.v, m = d.m;
  // seals from before the map measured miss rates (IDs starting with "d") are left out; their devices join again on their next visit
  if (!String(d.id).startsWith("i") || !unitVec(v) || !unitVec(m)) return null;
  return { id: String(d.id), v, m, ...(typeof d.d === "string" && DIRS.test(d.d) ? { d: d.d } : {}), code: String(d.code), cls: Number(d.cls), h1: Number(d.h1), h2: Number(d.h2) };
};

export async function GET() {
  if (!dbEnabled()) return json({ error: "unavailable" }, 503);
  try {
    const rows = await listDesc(COL, "at", MAX_LIST);
    // one seal per browser (its document is updated in place); devices of the same model each keep their own
    const seals = rows.map(clean).filter((x): x is Seal => !!x);
    return json({ seals }, 200, { "Cache-Control": "public, s-maxage=3, stale-while-revalidate=10" });
  } catch (e) {
    console.error("seals list", e);
    return json({ error: "failed" }, 500);
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  if (!dbEnabled()) return json({ error: "unavailable" }, 503);
  // an exhibition may put many phones behind one Wi-Fi address
  if (rateLimited(`post:${clientIp(req)}`, 30, 10 * 60_000)) return json({ error: "slow_down" }, 429);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ error: "bad_request" }, 400); }
  const v = b.v, m = b.m, dirs = b.d, dev = b.dev, code = b.code, cls = b.cls, h1 = b.h1, h2 = b.h2;
  const ok =
    unitVec(v) && unitVec(m) &&
    typeof dev === "string" && /^[\w-]{22}$/.test(dev) &&
    typeof dirs === "string" && DIRS.test(dirs) &&
    typeof code === "string" && /^[0-9A-F]{6}$/.test(code) &&
    Number.isInteger(cls) && (cls as number) >= 0 && (cls as number) <= 2 &&
    Number.isInteger(h1) && (h1 as number) >= 0 && (h1 as number) < 2 ** 32 &&
    Number.isInteger(h2) && (h2 as number) >= 0 && (h2 as number) < 2 ** 32;
  if (!ok) return json({ error: "bad_request" }, 400);
  // one seal per browser: the ID is a hash of the random name that browser keeps, so only that browser can update it
  const id = `i${sha(`ulp:${dev}`).slice(0, 20)}`;
  const r4 = (a: number[]) => a.map((x) => Math.round(x * 1e4) / 1e4);
  // "at" orders the list; it is rounded to the day, so the stored data says nothing about when you came
  const day = Math.floor(Date.now() / 86_400_000) * 86_400_000 + Math.floor(Math.random() * 86_400_000);
  const data = { v: r4(v as number[]), m: r4(m as number[]), d: dirs, code, cls, h1, h2, at: day };
  const key = randomBytes(18).toString("base64url");
  try {
    await create(COL, id, { ...data, keyHash: sha(key) });
  } catch (e) {
    if (!String(e).includes("firestore 409")) { console.error("seals create", e); return json({ error: "failed" }, 500); }
    // this browser shared before: replace its numbers (a browser update or today's speed may have moved it)
    try { await patch(COL, id, data); } catch (e2) { console.error("seals update", e2); return json({ error: "failed" }, 500); }
    return json({ id, updated: true });
  }
  return json({ id, key });
}

// delete your own seal with the key you were given when it was saved
export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  if (!dbEnabled()) return json({ error: "unavailable" }, 503);
  let b: Record<string, unknown> = {};
  try { b = await req.json(); } catch {}
  const id = typeof b.id === "string" ? b.id : "", key = typeof b.key === "string" ? b.key : "";
  if (!/^[\w-]{6,32}$/.test(id) || !key) return json({ error: "bad_request" }, 400);
  try {
    const d = await get(COL, id);
    if (!d || d.keyHash !== sha(key)) return json({ error: "not_found" }, 404);
    await remove(COL, id);
    return json({ ok: true });
  } catch (e) {
    console.error("seals delete", e);
    return json({ error: "failed" }, 500);
  }
}
