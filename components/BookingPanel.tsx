"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Slot = { start: string };
type Stage = "loading" | "pick" | "form" | "sending" | "done" | "error";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

// Cloudflare Turnstile bot check (Security, 8 Dec). Usually invisible; sometimes asks for one click.
function HumanCheck({ onToken, resetKey }: { onToken: (t: string) => void; resetKey: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id = "";
    let stopped = false;
    const draw = () => {
      if (stopped || !box.current || !window.turnstile) return;
      id = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        theme: "dark",
        callback: (t: string) => onToken(t),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };
    if (window.turnstile) draw();
    else {
      let tag = document.getElementById("cf-turnstile-js") as HTMLScriptElement | null;
      if (!tag) {
        tag = document.createElement("script");
        tag.id = "cf-turnstile-js";
        tag.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        tag.async = true;
        document.head.appendChild(tag);
      }
      tag.addEventListener("load", draw);
    }
    return () => {
      stopped = true;
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, [onToken, resetKey]);
  return <div ref={box} className="mt-6 min-h-[65px]" />;
}

const zone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Chicago";
  } catch {
    return "America/Chicago";
  }
};

export type Question = { key: string; label: string; options: string[] };

// Shared booking card for /meet (founder meetings) and /talk (AI Studio first call).
// Quick picks, when given, ride along in the notes so the booking API does not change.
export function BookingPanel({
  hero,
  after,
  questions = [],
  notesLabel = "What would you like to talk about? (optional)",
  answers: shared,
  onAnswers,
  host = { name: "Cleven", possessive: "Cleven's" },
  minutes,
}: {
  hero: React.ReactNode;
  after?: React.ReactNode;
  questions?: Question[];
  notesLabel?: string;
  answers?: Record<string, string>;
  onAnswers?: (a: Record<string, string>) => void;
  // Who the visitor meets, in the card's words (24 Dec: /talk is "the Pyrigen team").
  host?: { name: string; possessive: string };
  // Call length for /talk (15); /meet leaves it out and keeps the calendar's length.
  minutes?: number;
}) {
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  // The page may hold the answers (so a choice made higher up the page carries into the form).
  const [own, setOwn] = useState<Record<string, string>>({});
  const answers = shared ?? own;
  const setAnswers = onAnswers ?? setOwn;
  const [tz] = useState(zone);
  const opened = useRef(0);
  const [stage, setStage] = useState<Stage>("loading");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [day, setDay] = useState("");
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ name: "", email: "", notes: "", website: "" });
  const [human, setHuman] = useState("");
  const [checkRound, setCheckRound] = useState(0);
  const gotToken = useCallback((t: string) => setHuman(t), []);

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
      const res = await fetch(minutes ? `/api/meet/times?length=${minutes}` : "/api/meet/times", { cache: "no-store" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.reason || "calendar");
      setSlots(data.slots || []);
      setDay(data.slots?.[0] ? dayKey(data.slots[0].start) : "");
      setStage("pick");
    } catch (e) {
      setMsg(
        e instanceof Error && e.message === "not_ready"
          ? `${cap(host.possessive)} calendar is being connected right now. Please try again in a little while.`
          : `We could not reach ${host.possessive} calendar just now. Please try again.`,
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
        body: JSON.stringify({ ...form, notes: [...questions.filter((q) => answers[q.key]).map((q) => `${q.label} ${answers[q.key]}`), form.notes].filter(Boolean).join("\n"), start: pick, length: minutes, timezone: tz, elapsed_ms: Date.now() - opened.current, turnstile: human }),
      });
      const data = await res.json();
      if (data.ok) return setStage("done");
      const reasons: Record<string, string> = {
        name: "Please add your name.",
        email: "Please check your email address.",
        taken: "Someone just took that time. Please pick another one.",
        already: `You already have a meeting with ${host.name.replace(/^The /, "the ")} coming up. Your confirmation email has the Teams link.`,
        slow_down: "That was a lot of tries in a short time. Please wait a few minutes, then try again.",
        human: "The quick security check did not go through. It has reset above, so please try booking again.",
        full_today: `${cap(host.possessive)} meetings for today are all booked. Please come back tomorrow to pick a time, since new times open every day.`,
      };
      setMsg(reasons[data.reason] || "The calendar did not take that time. Please try again.");
      // Each check token works once, so get a fresh one for the next try.
      setHuman("");
      setCheckRound((n) => n + 1);
      if (data.reason === "taken") {
        setPick("");
        await load(true);
        return;
      }
      setStage("form");
    } catch {
      setMsg("The calendar did not take that time. Please try again.");
      setHuman("");
      setCheckRound((n) => n + 1);
      setStage("form");
    }
  }

  const card = "rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_80px_rgba(59,130,246,0.12)] backdrop-blur-xl sm:p-8";
  const glowBtn =
    "rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] px-7 py-3.5 font-medium text-white shadow-[0_0_30px_rgba(99,102,241,0.45)] transition hover:shadow-[0_0_45px_rgba(99,102,241,0.7)] disabled:opacity-50";
  const field =
    "rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-base font-normal text-white placeholder-white/30 outline-none transition focus:border-[#6d8cff] focus:bg-white/[0.09]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06070c] text-white">
      {hero}

      <section id="book" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 pb-20">
        <div className={`${card} max-w-3xl`}>
          {stage === "loading" && (
            <div className="flex items-center gap-3 text-white/60">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#7aa2ff]" />
              Finding {host.possessive} open times...
            </div>
          )}

          {stage === "error" && (
            <div>
              <p className="text-white/75">{msg}</p>
              <button onClick={() => load(true)} className={`mt-6 ${glowBtn}`}>
                Try again
              </button>
            </div>
          )}

          {stage === "pick" && days.length === 0 && (
            <div>
              <p className="text-white/75">Every time in the next three weeks is taken right now. New times open every day.</p>
              <button onClick={() => load(true)} className={`mt-6 ${glowBtn}`}>
                Check again
              </button>
            </div>
          )}

          {stage === "pick" && days.length > 0 && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="whitespace-nowrap text-xl font-semibold">Pick a day</h2>
                <p className="text-xs text-white/40">Your time zone: {tz.replace(/_/g, " ")}</p>
              </div>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {days.map(([k, list]) => (
                  <button
                    key={k}
                    onClick={() => setDay(k)}
                    className={`shrink-0 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      k === day
                        ? "border-transparent bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] text-white shadow-[0_0_24px_rgba(99,102,241,0.45)]"
                        : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/30"
                    }`}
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
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm text-white/85 transition hover:border-[#7aa2ff] hover:bg-[#3b82f6]/10 hover:text-white"
                  >
                    {timeLabel(s.start)}
                  </button>
                ))}
              </div>
              {msg && <p className="mt-6 text-white/75">{msg}</p>}
            </div>
          )}

          {(stage === "form" || stage === "sending") && pick && (
            <form onSubmit={submit}>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8fb0ff]">Your meeting</p>
              <p className="mt-2 text-2xl font-semibold">{fullLabel(pick)}</p>
              <button type="button" onClick={() => setStage("pick")} className="mt-2 text-sm text-[#8fb0ff] hover:underline">
                Pick a different time
              </button>
              {questions.map((q) => (
                <fieldset key={q.key} className="mt-8">
                  <legend className="text-sm text-white/60">{q.label}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {q.options.map((o) => (
                      <button
                        type="button"
                        key={o}
                        aria-pressed={answers[q.key] === o}
                        onClick={() => setAnswers({ ...answers, [q.key]: answers[q.key] === o ? "" : o })}
                        className={`rounded-full border px-4 py-2 text-sm transition ${
                          answers[q.key] === o ? "border-[#7aa2ff] bg-[#3b82f6]/20 text-white" : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35"
                        }`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm text-white/60">
                  Your name
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                </label>
                <label className="grid gap-1.5 text-sm text-white/60">
                  Your email
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
                </label>
                <label className="grid gap-1.5 text-sm text-white/60 sm:col-span-2">
                  {notesLabel}
                  <textarea rows={4} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={field} />
                </label>
                <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" name="website" />
              </div>
              <HumanCheck onToken={gotToken} resetKey={checkRound} />
              {msg && <p className="mt-6 text-white/75">{msg}</p>}
              <button disabled={stage === "sending" || !human} className={`mt-8 ${glowBtn}`}>
                {stage === "sending" ? "Booking..." : "Book this time"}
              </button>
              <p className="mt-4 text-sm text-white/60">
                We use what you enter here to set up your call. See our{" "}
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-[#8fb0ff] underline">
                  Privacy Policy
                </a>
                .
              </p>
            </form>
          )}

          {stage === "done" && (
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8fb0ff]">Booked</p>
              <h2 className="mt-2 text-3xl font-semibold">You&apos;re on {host.possessive} calendar.</h2>
              <p className="mt-3 text-lg text-white/80">{fullLabel(pick)}</p>
              <p className="mt-4 leading-relaxed text-white/55">
                A confirmation email with the Teams link is on its way to {form.email}. {host.name} looks forward to talking with you.
              </p>
            </div>
          )}
        </div>
      </section>
      {after}
      <p className="mx-auto max-w-6xl px-6 pb-20 text-sm tracking-wide text-white/35">Pyrigen. People first. Always.</p>
    </main>
  );
}
