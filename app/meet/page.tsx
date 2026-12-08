"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Slot = { start: string };
type Stage = "loading" | "pick" | "form" | "sending" | "done" | "error";

const zone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Chicago";
  } catch {
    return "America/Chicago";
  }
};

export default function Meet() {
  const [tz] = useState(zone);
  const opened = useRef(0);
  const [stage, setStage] = useState<Stage>("loading");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [day, setDay] = useState("");
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ name: "", email: "", notes: "", website: "" });

  const dayKey = (iso: string) =>
    new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
  const dayLabel = (iso: string) =>
    new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", month: "short", day: "numeric" }).format(new Date(iso));
  const timeLabel = (iso: string) =>
    new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date(iso));
  const fullLabel = (iso: string) =>
    new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(iso));

  async function load(again = false) {
    if (again) {
      setStage("loading");
      setMsg("");
    }
    try {
      const res = await fetch("/api/meet/times", { cache: "no-store" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.reason || "calendar");
      setSlots(data.slots || []);
      setDay(data.slots?.[0] ? dayKey(data.slots[0].start) : "");
      setStage("pick");
    } catch (e) {
      setMsg(
        e instanceof Error && e.message === "not_ready"
          ? "Cleven's calendar is being connected right now. Please try again in a little while."
          : "We could not reach Cleven's calendar just now. Please try again.",
      );
      setStage("error");
    }
  }
  useEffect(() => {
    opened.current = Date.now();
    // Data fetch on first open; setState only runs after the network answer.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const days = useMemo(() => {
    const map = new Map<string, Slot[]>();
    for (const s of slots) {
      const k = dayKey(s.start);
      map.set(k, [...(map.get(k) || []), s]);
    }
    return [...map.entries()];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slots, tz]);
  const times = days.find(([k]) => k === day)?.[1] || [];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStage("sending");
    setMsg("");
    try {
      const res = await fetch("/api/meet/book", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, start: pick, timezone: tz, elapsed_ms: Date.now() - opened.current }),
      });
      const data = await res.json();
      if (data.ok) return setStage("done");
      const reasons: Record<string, string> = {
        name: "Please add your name.",
        email: "Please check your email address.",
        taken: "Someone just took that time. Please pick another one.",
        already: "You already have a meeting with Cleven coming up. Your confirmation email has the Teams link.",
        slow_down: "That was a lot of tries in a short time. Please wait a few minutes, then try again.",
      };
      setMsg(reasons[data.reason] || "The calendar did not take that time. Please try again.");
      if (data.reason === "taken") {
        setPick("");
        await load(true);
        return;
      }
      setStage("form");
    } catch {
      setMsg("The calendar did not take that time. Please try again.");
      setStage("form");
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg-muted)] px-6 pb-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm uppercase tracking-[0.2em] text-black/40">Pyrigen</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-semibold leading-tight tracking-tight">Meeting with Cleven</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-black/55">
          A 30-minute Teams call with Cleven Wright, Founder and CEO of Pyrigen. Pick a time that works for you. Times are shown in your time zone ({tz.replace(/_/g, " ")}).
        </p>

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-[0_8px_40px_rgba(0,0,0,0.05)] sm:p-8">
          {stage === "loading" && <p className="text-black/55">Finding Cleven&apos;s open times...</p>}

          {stage === "error" && (
            <div>
              <p className="text-black/70">{msg}</p>
              <button onClick={() => load(true)} className="mt-6 rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-white hover:opacity-90">
                Try again
              </button>
            </div>
          )}

          {stage === "pick" && days.length === 0 && (
            <div>
              <p className="text-black/70">Every time in the next three weeks is taken right now. New times open every day.</p>
              <button onClick={() => load(true)} className="mt-6 rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-white hover:opacity-90">
                Check again
              </button>
            </div>
          )}

          {stage === "pick" && days.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold">Pick a day</h2>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {days.map(([k, list]) => (
                  <button
                    key={k}
                    onClick={() => setDay(k)}
                    className={`shrink-0 rounded-xl border px-4 py-3 text-left text-sm ${k === day ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-black/10 hover:border-black/30"}`}
                  >
                    {dayLabel(list[0].start)}
                  </button>
                ))}
              </div>
              <h2 className="mt-8 text-xl font-semibold">Pick a time</h2>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {times.map((s) => (
                  <button
                    key={s.start}
                    onClick={() => {
                      setPick(s.start);
                      setMsg("");
                      setStage("form");
                    }}
                    className="rounded-xl border border-black/10 px-3 py-3 text-sm hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {timeLabel(s.start)}
                  </button>
                ))}
              </div>
              {msg && <p className="mt-6 text-black/70">{msg}</p>}
            </div>
          )}

          {(stage === "form" || stage === "sending") && pick && (
            <form onSubmit={submit}>
              <p className="text-black/55">Your meeting</p>
              <p className="mt-1 text-xl font-semibold">{fullLabel(pick)}</p>
              <button type="button" onClick={() => setStage("pick")} className="mt-2 text-sm text-[var(--accent)] hover:underline">
                Pick a different time
              </button>
              <div className="mt-8 grid gap-4">
                <label className="grid gap-1 text-sm font-medium text-black/70">
                  Your name
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-black/15 px-4 py-3 text-base font-normal" />
                </label>
                <label className="grid gap-1 text-sm font-medium text-black/70">
                  Your email
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl border border-black/15 px-4 py-3 text-base font-normal" />
                </label>
                <label className="grid gap-1 text-sm font-medium text-black/70">
                  What would you like to talk about? (optional)
                  <textarea rows={4} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="rounded-xl border border-black/15 px-4 py-3 text-base font-normal" />
                </label>
                <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" name="website" />
              </div>
              {msg && <p className="mt-6 text-black/70">{msg}</p>}
              <button disabled={stage === "sending"} className="mt-8 rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-white hover:opacity-90 disabled:opacity-50">
                {stage === "sending" ? "Booking..." : "Book this time"}
              </button>
            </form>
          )}

          {stage === "done" && (
            <div>
              <h2 className="text-2xl font-semibold">You are booked.</h2>
              <p className="mt-3 text-lg text-black/70">{fullLabel(pick)}</p>
              <p className="mt-4 leading-relaxed text-black/55">
                A confirmation email with the Teams link is on its way to {form.email}. Cleven looks forward to talking with you.
              </p>
            </div>
          )}
        </div>
        <p className="mt-8 text-sm text-black/40">Pyrigen. People first. Always.</p>
      </div>
    </main>
  );
}
