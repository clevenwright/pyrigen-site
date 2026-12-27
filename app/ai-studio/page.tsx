import Image from "next/image";
import Reveal from "@/components/Reveal";
import EmberField from "@/components/EmberField";
import { VoiceReasonMark } from "@/components/VoiceReasonMark";
import { NameCalled360Mark } from "@/components/NameCalled360Mark";

// Pyrigen AI Studio: Pyrigen's services page. Cleven 21 Dec 2026 07:34 CT: name "Pyrigen AI Studio",
// "just a page on pyrigen.com". 20 Dec 12:15 CT: GOAT classes custom-built only; first call free, paid time after.
// Prices shown are only the ones already live in the #pricing section of the home page.
export const metadata = {
  title: "Pyrigen AI Studio: AI apps, AI training and guidance",
  description:
    "Pyrigen AI Studio builds custom AI apps and AI-led training classes, and guides founders who want to build their own. Your first call is free.",
};

const offers = [
  {
    title: "Custom AI apps",
    body: "We design, build and support AI tools and apps for your business. You own the custom work once it is paid for, and a care plan keeps it healthy after launch.",
    note: "Builds start at $3,000.",
    link: { href: "/#pricing", label: "See build and care plan prices" },
  },
  {
    title: "Custom AI training classes",
    body: "Training that teaches the whole room. We build a film-style class in beautiful 3D scenes, led by an AI teacher who takes questions out loud and in chat. Built in GOAT Presentations, custom for your team.",
    note: "Coming soon.",
    link: { href: "https://goatpresentations.com", label: "See GOAT Presentations" },
  },
  {
    title: "Strategy and idea sessions",
    body: "Work through an idea, a team or a process with us: where AI fits, what it would cost, and what it should return. You leave with a clear next step.",
    note: "Your first call is free. Paid time after that is quoted before we start.",
  },
  {
    title: "Guided build for founders",
    body: "Building your own AI product, or vibe coding one? We guide you from idea to launch: the plan, the right tools, and keeping cost and quality in check along the way.",
    note: "Your first call is free. Paid time after that is quoted before we start.",
  },
];

const steps = [
  { n: "1", title: "A free first call", body: "Tell us what you want to build or fix. We tell you honestly whether AI is the right answer." },
  { n: "2", title: "A written plan", body: "Scope, price and timeline in writing, with what it should cost to run and what it should return." },
  { n: "3", title: "Build, or build together", body: "We build it for you, or we guide you while you build it yourself." },
  { n: "4", title: "Launch and care", body: "We launch with you and, if you want, keep it healthy every month with a care plan." },
];

export default function AIStudio() {
  return (
    <main>
      {/* Hero: id="top" lets the menu sit clear over the dark hero, as on the home page. */}
      <section id="top" className="relative overflow-hidden bg-black px-6 pb-28 pt-36 text-white md:pt-44">
        <EmberField className="absolute inset-0 h-full w-full" />
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal>
            <p className="text-lg font-medium text-white/60">Pyrigen AI Studio</p>
            <h1 className="mt-6 max-w-5xl text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              AI built for you, or with you.
            </h1>
            <p className="mt-10 max-w-2xl text-xl leading-relaxed text-white/70">
              Most training still runs on slides, and most AI is used to make the same slides faster. Pyrigen AI Studio builds what comes next: AI apps, AI-led training, and guidance for founders, from the team that builds and runs its own AI products.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <a href="/talk" className="inline-block rounded-full bg-white px-7 py-3.5 font-medium text-black transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Book a free first call
              </a>
              <a href="/plan" className="inline-block rounded-full border border-white/30 px-7 py-3.5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Plan your project
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Proof: products Pyrigen built and runs today. */}
      <section className="border-b border-black/5 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-black/55">Built and running at Pyrigen today</p>
          <ul className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
            <li className="flex items-center gap-3"><VoiceReasonMark className="h-9 w-auto" /><span className="font-semibold">VoiceReason.AI</span></li>
            <li className="flex items-center gap-3"><NameCalled360Mark className="h-9 w-auto" /><span className="font-semibold">NameCalled360</span></li>
            <li className="flex items-center gap-3"><Image src="/soulanthem_sprout.png" alt="" width={36} height={36} className="h-9 w-auto" /><span className="font-semibold">SoulAnthem</span></li>
            <li className="flex items-center gap-3"><Image src="/logos/loudporch.svg" alt="" width={36} height={36} unoptimized className="h-9 w-auto" /><span className="font-semibold">LoudPorch</span></li>
            <li className="flex items-center gap-3"><Image src="/logos/revthunder.svg" alt="" width={36} height={36} unoptimized className="h-9 w-auto" /><span className="font-semibold">RevThunder</span></li>
          </ul>
        </div>
      </section>

      {/* Offers: an editorial list, one row per offer. */}
      <section className="px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[-0.03em]">What we do</h2>
          </Reveal>
          <div className="mt-16">
            {offers.map((o) => (
              <Reveal key={o.title}>
                <article className="grid gap-6 border-t border-black/10 py-12 md:grid-cols-[1fr_1.3fr] md:gap-16">
                  <h3 className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]">{o.title}</h3>
                  <div>
                    <p className="max-w-xl text-lg leading-relaxed text-black/60">{o.body}</p>
                    <p className="mt-5 font-medium text-black/85">{o.note}</p>
                    {o.link && (
                      <a href={o.link.href} className="mt-4 inline-block font-medium text-[var(--accent)] underline-offset-4 hover:underline">
                        {o.link.label}
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so the steps are numbered and joined by a line. */}
      <section className="bg-[var(--bg-muted)] px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[-0.03em]">How it works</h2>
          </Reveal>
          <ol className="relative mt-20 grid gap-12 md:grid-cols-4 md:gap-10">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[2.1rem] hidden h-px bg-black/15 md:block" />
            {steps.map((s) => (
              <li key={s.n} className="relative">
                <span className="relative inline-flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-full bg-black text-2xl font-semibold text-white">
                  {s.n}
                </span>
                <h3 className="mt-8 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-black/60">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Two promises, set large. */}
      <section className="px-6 py-32">
        <div className="mx-auto grid max-w-6xl gap-20 md:grid-cols-2">
          <Reveal>
            <h3 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em]">Smart spend, shown up front</h3>
            <p className="mt-6 text-lg leading-relaxed text-black/60">
              We plan every project around what it costs to build and run, and what it should return, and we show you the numbers before you spend. We start small, with one workflow and one measure, and grow from there.
            </p>
          </Reveal>
          <Reveal>
            <h3 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em]">Proof you can see live</h3>
            <p className="mt-6 text-lg leading-relaxed text-black/60">
              We build and run our own AI products, so we show them working in front of you, not in a recording.
            </p>
            <a href="/" className="mt-6 inline-block font-medium text-[var(--accent)] underline-offset-4 hover:underline">
              See Pyrigen&apos;s products
            </a>
          </Reveal>
        </div>
      </section>

      {/* Closing call, dark to bookend the hero. */}
      <section className="bg-black px-6 py-32 text-white">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">Start with a free call</h2>
            <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <a href="/talk" className="inline-block self-start rounded-full bg-white px-7 py-3.5 font-medium text-black transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Book a free first call
              </a>
              <p className="text-lg text-white/70">
                Or call{" "}
                <a href="tel:+14694096061" className="text-white underline-offset-4 hover:underline">(469) 409-6061</a>
                {" "}or email{" "}
                <a href="mailto:hello@pyrigen.com" className="text-white underline-offset-4 hover:underline">hello@pyrigen.com</a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="px-6 py-12 text-center text-sm text-black/40">
        <p className="font-medium text-black/55">Pyrigen Incorporated</p>
        <p>Dallas, Texas, USA</p>
        <p className="mt-2">© 2026 Pyrigen Incorporated. All rights reserved.</p>
        <p className="mt-4">
          <a href="/" className="hover:text-black/70">Home</a>
          <span className="mx-2">·</span>
          <a href="/privacy" className="hover:text-black/70">Privacy Policy</a>
          <span className="mx-2">·</span>
          <a href="/terms" className="hover:text-black/70">Terms and Conditions</a>
        </p>
      </footer>
    </main>
  );
}
