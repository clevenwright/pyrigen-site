import { callLength, isConfigured, openSlots } from "@/lib/meet";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isConfigured()) return Response.json({ ok: false, reason: "not_ready" }, { status: 503 });
  try {
    const minutes = callLength(new URL(req.url).searchParams.get("length"));
    const slots = await openSlots(false, minutes);
    return Response.json({ ok: true, slots }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    // Plain reason for our logs only; no secret or token is ever in it.
    console.error("meet/times", e instanceof Error ? e.message : "error");
    return Response.json({ ok: false, reason: "calendar" }, { status: 502 });
  }
}
