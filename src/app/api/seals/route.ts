import { createHash, randomBytes } from "node:crypto";
import { create, dbEnabled, get, listDesc, patch, remove } from "@/lib/server/firestore";

// Seals that visitors agreed to share: only the numbers that shape a seal, never a name, address, IP or time of day.
const COL = "ulp_seals";
const DIM = 21; // 12 browser + 8 GPU sequences (where each first left the exact answer) + computing speed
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

type Seal = { id: string; v: number[]; d?: string; code: string; cls: number; h1: number; h2: number };
// which way each sequence slipped (+ / - / 0): the seal's pattern depends on it, so others see it as its owner did
const DIRS = /^[+\-0]{20}$/;
const clean = (d: Record<string, unknown>): Seal | null => {
  const v = d.v as unknown[];
  if (!Array.isArray(v) || v.length !== DIM || !v.every((x) => typeof x === "number" && x >= 0 && x <= 1)) return null;
  return { id: String(d.id), v: v as number[], ...(typeof d.d === "string" && DIRS.test(d.d) ? { d: d.d } : {}), code: String(d.code), cls: Number(d.cls), h1: Number(d.h1), h2: Number(d.h2) };
};

export async function GET() {
  if (!dbEnabled()) return json({ error: "unavailable" }, 503);
  try {
    const rows = await listDesc(COL, "at", MAX_LIST);
    // one seal per device, also for seals shared before that rule: keep the newest of each device
    const seen = new Set<string>();
    const seals = rows.map(clean).filter((x): x is Seal => !!x).filter((x) => { const k = `${x.h1}:${x.h2}`; if (seen.has(k)) return false; seen.add(k); return true; });
    return json({ seals }, 200, { "Cache-Control": "public, s-maxage=3, stale-while-revalidate=10" });
  } catch (e) {
    console.error("seals list", e);
    return json({ error: "failed" }, 500);
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  if (!dbEnabled()) return json({ error: "unavailable" }, 503);
  if (rateLimited(`post:${clientIp(req)}`, 5, 10 * 60_000)) return json({ error: "slow_down" }, 429);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ error: "bad_request" }, 400); }
  const v = b.v, dirs = b.d, code = b.code, cls = b.cls, h1 = b.h1, h2 = b.h2;
  const ok =
    Array.isArray(v) && v.length === DIM && v.every((x) => typeof x === "number" && Number.isFinite(x) && x >= 0 && x <= 1) &&
    (dirs === undefined || (typeof dirs === "string" && DIRS.test(dirs))) &&
    typeof code === "string" && /^[0-9A-F]{6}$/.test(code) &&
    Number.isInteger(cls) && (cls as number) >= 0 && (cls as number) <= 2 &&
    Number.isInteger(h1) && (h1 as number) >= 0 && (h1 as number) < 2 ** 32 &&
    Number.isInteger(h2) && (h2 as number) >= 0 && (h2 as number) < 2 ** 32;
  if (!ok) return json({ error: "bad_request" }, 400);
  // one seal per device: the ID comes from the seal's own hashes, so the same device always lands on the same document
  const id = `d${(h1 as number).toString(16).padStart(8, "0")}${(h2 as number).toString(16).padStart(8, "0")}`;
  const key = randomBytes(18).toString("base64url");
  // "at" orders the list; it is rounded to the day, so the stored data says nothing about when you came
  const day = Math.floor(Date.now() / 86_400_000) * 86_400_000 + Math.floor(Math.random() * 86_400_000);
  try {
    await create(COL, id, { v: (v as number[]).map((x) => Math.round(x * 1e4) / 1e4), ...(typeof dirs === "string" ? { d: dirs } : {}), code, cls, h1, h2, at: day, keyHash: sha(key) });
  } catch (e) {
    // already shared from this device: keep the first one (its key stays with whoever saved it)
    if (String(e).includes("firestore 409")) {
      // seals shared before directions were kept: fill them in once, from the same device (same hashes, same numbers)
      if (typeof dirs === "string") {
        try { const old = await get(COL, id); if (old && !old.d && JSON.stringify(old.v) === JSON.stringify((v as number[]).map((x) => Math.round(x * 1e4) / 1e4))) await patch(COL, id, { d: dirs }); } catch {}
      }
      return json({ id, existed: true });
    }
    console.error("seals create", e);
    return json({ error: "failed" }, 500);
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
