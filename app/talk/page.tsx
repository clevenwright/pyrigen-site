"use client";
import { BookingPanel, type Question } from "@/components/BookingPanel";

// AI Studio first call (24 Dec 2026). Shape from the market scan: a free, short call named for what
// the buyer gets, bring one problem, honest answer, price set per client after the call.
const questions: Question[] = [
  { key: "what", label: "What do you want help with?", options: ["A custom AI app or agent", "Automating a process", "AI training for a team", "Not sure yet"] },
  { key: "team", label: "How big is your team?", options: ["Just me", "2 to 10", "11 to 50", "51 or more"] },
  { key: "when", label: "When would you like to start?", options: ["This month", "In 1 to 3 months", "Just exploring"] },
];

const promises = [
  { title: "Bring one thing", body: "One process, one idea or one headache. We spend the 30 minutes on it." },
  { title: "An honest answer", body: "We tell you whether AI is the right fit, and say so plainly if it is not." },
  { title: "No pitch deck", body: "A real conversation. If there is a next step, the scope and price come to you in writing first." },
];

export default function Talk() {
  return (
    <BookingPanel
      questions={questions}
      notesLabel="Anything else we should know? (optional)"
      hero={
        <section id="top" className="relative">
          <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-[#3b82f6]/20 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute right-0 top-40 h-[22rem] w-[22rem] rounded-full bg-[#8b5cf6]/15 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-40 md:pb-20 md:pt-48">
            <p className="text-lg font-medium text-white/60">Pyrigen AI Studio</p>
            <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1.02] tracking-tight">Let&apos;s talk about what you want to build.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
              A free 30-minute first call with Cleven Wright, Founder of Pyrigen, on Teams. Pick a time below.
            </p>
            <ul className="mt-12 grid max-w-4xl gap-8 sm:grid-cols-3">
              {promises.map((p) => (
                <li key={p.title} className="border-t border-white/15 pt-4">
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{p.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-xl text-sm text-white/45">
              We build and run our own AI products every day: VoiceReason.AI, NameCalled360, SoulAnthem, LoudPorch and RevThunder.
            </p>
          </div>
        </section>
      }
    />
  );
}
