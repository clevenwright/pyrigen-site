"use client";
import { useState } from "react";
import { BookingPanel, type Question } from "@/components/BookingPanel";
import { VoiceReasonMark } from "@/components/VoiceReasonMark";
import { NameCalled360Mark } from "@/components/NameCalled360Mark";
import { PyrigenMark } from "@/components/PyrigenLogo";
import EmberField from "@/components/EmberField";

// Product logo, the same files the home page uses. A white tile keeps every mark readable on the dark page.
function ProductLogo({ logo, name }: { logo: string; name: string }) {
  const box = "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-2";
  if (logo === "vr") return <span className={box}><VoiceReasonMark className="h-full w-auto" /></span>;
  if (logo === "nc") return <span className={box}><NameCalled360Mark className="h-full w-auto" /></span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <span className={box}><img src={logo} alt={`${name} logo`} className="h-full w-auto object-contain" /></span>;
}

// AI Studio first call (24 Dec 2026). The page meets people where they are emotionally:
// worried about falling behind, curious, or holding an idea with no first step. Each "door" is the
// visitor naming themselves, which carries into the booking form. The risk of saying yes is made
// as small as it honestly is: free, 15 minutes, no deck, no contract, an honest no if AI is wrong for them.
// 24 Dec 18:36 to 18:37 CT (Cleven): the call is with "the team at Pyrigen", not him by name, so it reads as
// an established company; 15 minutes, not 30; and it is for anyone wherever they are on the journey,
// 18:38: trying it themselves, wanting something built, or no idea what they can do; catch them where they are.
// No fake scarcity, timers or testimonials.
const doors = [
  {
    key: "Worried about falling behind",
    title: "I feel like I'm falling behind.",
    body: "Everyone around you is trying AI. You're not sure where to start, and waiting feels risky. We'll find the one place it would help you most.",
  },
  {
    key: "Curious what's possible",
    title: "I'm curious what's possible.",
    body: "You've seen the demos. You want to know what's real for a business like yours. We'll tell you plainly, including what AI can't do.",
  },
  {
    key: "Has an idea, needs a first step",
    title: "I have an idea and don't know where to start.",
    body: "It's been in your head for months. We'll help you turn it into a first step you can actually take.",
  },
  {
    key: "Trying to build it myself",
    title: "I'm trying to build it myself.",
    body: "You've started with AI tools and hit a wall. We'll help you see the next step, or build it with you.",
  },
];

const questions: Question[] = [
  { key: "where", label: "Which sounds most like you?", options: [...doors.map((d) => d.key), "Something else"] },
  { key: "what", label: "What do you want help with?", options: ["A custom AI app or agent", "Automating a process", "AI training for a team", "Not sure yet"] },
  { key: "team", label: "How big is your team?", options: ["Just me", "2 to 10", "11 to 50", "51 or more"] },
  { key: "when", label: "When would you like to start?", options: ["This month", "In 1 to 3 months", "Just exploring"] },
];

const nothingToLose = ["Free", "15 minutes", "No pitch deck", "No contract"];

// Every Pyrigen product is public: a buyer can open it and use it, which client-work agencies cannot show.
// Each card names the kind of build it proves. Wording follows the pyrigen.com home page; status matches it too.
const built = [
  { name: "VoiceReason.AI", logo: "vr", href: "https://voicereason.ai", proves: "AI on a real phone call", line: "Lifelike AI that talks and pushes back on a live call, with a coach on the line.", live: true },
  { name: "NameCalled360", logo: "nc", href: "https://namecalled360.com", proves: "AI that checks the web and reports", line: "Checks where a business shows up on maps, listings and AI answers, then scores it.", live: true },
  { name: "RevThunder", logo: "/logos/revthunder.svg", href: "https://revthunder.com", proves: "A partner and sales platform", line: "Finds companies that fit, tells each seller who to reach, and tracks every commission.", live: true },
  { name: "LoudPorch", logo: "/logos/loudporch.svg", href: "https://loudporch.com", proves: "Live video in the browser", line: "A show studio for interviews and podcasts. Guests join from one link.", live: true },
  { name: "SoulAnthem", logo: "/soulanthem_sprout.png", href: "https://soulanthem.ai", proves: "A voice companion app", line: "A voice-driven companion for building real self-belief.", live: true },
  { name: "TrendCast360", logo: "/logos/trendcast360.svg", href: "https://trendcast360.com", proves: "AI content, made and checked", line: "On-brand content, planned and made for you.", live: false },
  { name: "GOAT Presentations", logo: "/logos/goat-presentations.svg", href: "https://goatpresentations.com", proves: "AI-led training", line: "Training that teaches the whole room.", live: false },
  { name: "ProveMastery", logo: "/provemastery_seal.png", href: "https://provemastery.ai", proves: "Skills you can prove", line: "Don't just learn it. Prove you've mastered it.", live: false },
  { name: "Bookawake", logo: "/logos/bookawake.svg", href: "https://bookawake.com", proves: "Talk with a book", line: "Read, listen and talk with a book, in the author's own words.", live: false },
  { name: "ShoulderOwl", logo: "/logos/shoulderowl.svg", href: "https://shoulderowl.com", proves: "AI help during live calls", line: "The AI that rides on your shoulder.", live: false },
  { name: "WatchMeSell", logo: "/logos/watchmesell.svg", href: "https://watchmesell.com", proves: "A hiring marketplace", line: "Don't tell them you can sell. Show them.", live: false },
];

export default function Talk() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  return (
    <BookingPanel
      questions={questions}
      answers={answers}
      onAnswers={setAnswers}
      host={{ name: "The Pyrigen team", possessive: "the Pyrigen team's" }}
      minutes={15}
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
                  <div className="flex items-center gap-4">
                    <ProductLogo logo={b.logo} name={b.name} />
                    <p className="text-sm text-[#8fb0ff]">{b.proves}</p>
                  </div>
                  <p className="mt-4 text-lg font-semibold">
                    {b.name} <span className="text-white/40 transition group-hover:text-white/80" aria-hidden="true">&#8599;</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{b.line}</p>
                  <p className="mt-5 flex items-center gap-2 text-xs text-white/45">
                    <PyrigenMark className="h-3.5 w-auto" />
                    <span>A Pyrigen product</span>
                    <span aria-hidden="true">/</span>
                    <span>{b.live ? "Live now" : "Coming soon, preview open"}</span>
                  </p>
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
        <section id="top" className="relative overflow-hidden">
          {/* The same rising embers as the AI Studio hero (Cleven, 24 Dec: "it looked beautiful"). */}
          <EmberField className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
          <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-[#3b82f6]/20 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute right-0 top-40 h-[22rem] w-[22rem] rounded-full bg-[#8b5cf6]/15 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-40 md:pb-20 md:pt-48">
            <p className="text-lg font-medium text-white/60">Pyrigen AI Studio</p>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1.02] tracking-tight">
              You don&apos;t need a plan. You need 15 minutes.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
              A quick 15-minute conversation to move your ideas and dreams forward. Wherever you are on the journey, start here. Which one sounds like you?
            </p>
            <div className="mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {doors.map((d) => {
                const on = answers.where === d.key;
                return (
                  <button
                    key={d.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setAnswers({ ...answers, where: d.key });
                      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`flex flex-col justify-start rounded-2xl border p-6 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7aa2ff] ${
                      on ? "border-[#7aa2ff] bg-[#3b82f6]/15" : "border-white/12 bg-[#0b0d14]/85 backdrop-blur-sm hover:border-white/35 hover:bg-[#11141d]/90"
                    }`}
                  >
                    <span className="block text-lg font-semibold leading-snug">{d.title}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-white/60">{d.body}</span>
                    <span className="mt-5 block text-sm text-[#8fb0ff]">Pick a time</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-14 max-w-3xl border-t border-white/15 pt-8">
              <h2 className="text-2xl font-semibold tracking-tight">What do you have to lose?</h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-white/80">
                {nothingToLose.map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7aa2ff]" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-white/60">
                A real conversation with the team at Pyrigen, on Teams. In 15 minutes we&apos;ll tell you if we can help, and if we can&apos;t, we&apos;ll say so. Worst case, you leave knowing more than when you came. If there is a next step, the scope and price come to you in writing first.
              </p>
              <p className="mt-6 text-sm text-white/55">
                Want a rough price range first?{" "}
                <a href="/plan" className="text-[#8fb0ff] underline-offset-4 hover:underline">Plan your project</a> in a few minutes, then bring it to the call.
              </p>
            </div>
          </div>
        </section>
      }
    />
  );
}
