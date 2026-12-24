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

// Every Pyrigen product is public: a buyer can open it and use it, which client-work agencies cannot show.
// Each card names the kind of build it proves. Wording follows the pyrigen.com home page; status matches it too.
const built = [
  { name: "VoiceReason.AI", href: "https://voicereason.ai", proves: "AI on a real phone call", line: "Lifelike AI that talks and pushes back on a live call, with a coach on the line.", live: true },
  { name: "NameCalled360", href: "https://namecalled360.com", proves: "AI that checks the web and reports", line: "Checks where a business shows up on maps, listings and AI answers, then scores it.", live: true },
  { name: "RevThunder", href: "https://revthunder.com", proves: "A partner and sales platform", line: "Finds companies that fit, tells each seller who to reach, and tracks every commission.", live: true },
  { name: "LoudPorch", href: "https://loudporch.com", proves: "Live video in the browser", line: "A show studio for interviews and podcasts. Guests join from one link.", live: true },
  { name: "SoulAnthem", href: "https://soulanthem.ai", proves: "A voice companion app", line: "A voice-driven companion for building real self-belief.", live: true },
  { name: "TrendCast360", href: "https://trendcast360.com", proves: "AI content, made and checked", line: "On-brand content, planned and made for you.", live: false },
  { name: "GOAT Presentations", href: "https://goatpresentations.com", proves: "AI-led training", line: "Training that teaches the whole room.", live: false },
  { name: "ProveMastery", href: "https://provemastery.ai", proves: "Skills you can prove", line: "Don't just learn it. Prove you've mastered it.", live: false },
  { name: "Bookawake", href: "https://bookawake.com", proves: "Talk with a book", line: "Read, listen and talk with a book, in the author's own words.", live: false },
  { name: "ShoulderOwl", href: "https://shoulderowl.com", proves: "AI help during live calls", line: "The AI that rides on your shoulder.", live: false },
  { name: "WatchMeSell", href: "https://watchmesell.com", proves: "A hiring marketplace", line: "Don't tell them you can sell. Show them.", live: false },
];

export default function Talk() {
  return (
    <BookingPanel
      questions={questions}
      notesLabel="Anything else we should know? (optional)"
      after={
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight">Don&apos;t take our word for it. Open what we built.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/60">
            Most studios can&apos;t show their work because it belongs to their clients. Ours is public. Every product below was built and is run by Pyrigen, and you can open it and look around before we ever talk.
          </p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {built.map((b) => (
              <li key={b.name} className="bg-[#06070c]">
                <a href={b.href} target="_blank" rel="noopener" className="group block h-full p-6 transition hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7aa2ff]">
                  <p className="text-sm text-[#8fb0ff]">{b.proves}</p>
                  <p className="mt-2 text-lg font-semibold">
                    {b.name} <span className="text-white/40 transition group-hover:text-white/80" aria-hidden="true">&#8599;</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{b.line}</p>
                  <p className="mt-4 text-xs text-white/40">{b.live ? "Live now" : "Coming soon, preview open"}</p>
                </a>
              </li>
            ))}
            <li className="bg-[#06070c]">
              <a href="#top" className="block h-full p-6 transition hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7aa2ff]">
                <p className="text-sm text-[#8fb0ff]">Your idea</p>
                <p className="mt-2 text-lg font-semibold">What should we build next?</p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">Pick a time above and bring it to the call.</p>
              </a>
            </li>
          </ul>
        </section>
      }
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
            <p className="mt-10 max-w-xl text-sm text-white/55">
              Want a rough price range first?{" "}
              <a href="/plan" className="text-[#8fb0ff] underline-offset-4 hover:underline">Plan your project</a> in a few minutes, then bring it to the call.
            </p>
          </div>
        </section>
      }
    />
  );
}
