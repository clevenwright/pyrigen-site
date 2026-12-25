import { book, callLength, humanCheck, isConfigured } from "@/lib/meet";

export const dynamic = "force-dynamic";

// Best effort limit per network, per server copy: 5 tries an hour.
const tries = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const list = (tries.get(ip) || []).filter((t) => now - t < 3_600_000);
  list.push(now);
  tries.set(ip, list);
  return list.length > 5;
}

export async function POST(req: Request) {
  if (!isConfigured()) return Response.json({ ok: false, reason: "not_ready" }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const ip = (req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();

  // Bots: a hidden field people never see, and a form filled faster than a person can.
  if (body.website || Number(body.elapsed_ms) < 3000) return Response.json({ ok: true, durationMin: 30 });
  if (tooMany(ip)) return Response.json({ ok: false, reason: "slow_down" }, { status: 429 });

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 160);
  const notes = String(body.notes || "").trim().slice(0, 1000);
  const timeZone = String(body.timezone || "").trim().slice(0, 60);
  const startMs = Date.parse(String(body.start || ""));
  if (name.length < 2) return Response.json({ ok: false, reason: "name" }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return Response.json({ ok: false, reason: "email" }, { status: 400 });
  if (!Number.isFinite(startMs)) return Response.json({ ok: false, reason: "start" }, { status: 400 });
  if (!(await humanCheck(String(body.turnstile || ""), ip))) return Response.json({ ok: false, reason: "human" }, { status: 400 });

  try {
    const result = await book({ startMs, name, email, notes, timeZone, minutes: callLength(body.length) });
    return Response.json(result, { status: result.ok ? 200 : 409 });
  } catch (e) {
    console.error("meet/book", e instanceof Error ? e.message : "error");
    return Response.json({ ok: false, reason: "calendar" }, { status: 502 });
  }
}
