import Reveal from "@/components/Reveal";

// Pyrigen AI Studio: Pyrigen's services page. Cleven 21 Dec 2026 07:34 CT: name "Pyrigen AI Studio",
// "just a page on pyrigen.com". 20 Dec 12:15 CT: GOAT classes custom-built only; first call free, paid time after.
// Prices shown are only the ones already live in the #pricing section of the home page.
export const metadata = {
  title: "Pyrigen AI Studio: AI apps, AI training and guidance",
  description:
    "Pyrigen AI Studio builds custom AI apps and AI-led training classes, and guides founders who want to build their own. Your first call is free.",
};

const card = "h-full rounded-2xl bg-white p-8 text-left shadow-[0_8px_40px_rgba(0,0,0,0.05)]";

const offers = [
  {
    title: "Custom AI apps",
    body: "We design, build and support AI tools and apps for your business. You own what we build, and a care plan keeps it healthy after launch.",
    note: "Builds start at $7,500.",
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
      <section className="px-6 pt-40 pb-24 text-center">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-black/40">Pyrigen AI Studio</p>
          <h1 className="mx-auto mt-6 max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-tight tracking-tight">
            AI built for you, or with you.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/55">
            Most training still runs on slides, and most AI is used to make the same slides faster. Pyrigen AI Studio builds what comes next: AI apps, AI-led training, and guidance for founders, from the team that builds and runs its own AI products.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="/meet" className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-white hover:opacity-90">
              Book a free first call
            </a>
            <a href="/plan" className="inline-block rounded-full border border-black/15 px-6 py-3 font-medium text-black/80 hover:bg-black/5">
              Plan your project
            </a>
          </div>
        </Reveal>
      </section>

      <section className="bg-[var(--bg-muted)] px-6 py-32">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-tight tracking-tight">What we do</h2>
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {offers.map((o) => (
              <Reveal key={o.title}>
                <div className={card}>
                  <h3 className="text-xl font-semibold">{o.title}</h3>
                  <p className="mt-4 leading-relaxed text-black/55">{o.body}</p>
                  <p className="mt-4 font-medium text-black/75">{o.note}</p>
                  {o.link && (
                    <a href={o.link.href} className="mt-4 inline-block text-[var(--accent)] hover:underline">
                      {o.link.label}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-32">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-tight tracking-tight">How it works</h2>
          </Reveal>
          <ol className="mt-16 grid gap-8 md:grid-cols-4">
            {steps.map((s) => (
              <Reveal key={s.n}>
                <li className={card}>
                  <p className="text-sm font-semibold text-[var(--accent)]">Step {s.n}</p>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-black/55">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[var(--bg-muted)] px-6 py-32">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <Reveal>
            <div className={card}>
              <h3 className="text-xl font-semibold">Smart spend, shown up front</h3>
              <p className="mt-4 leading-relaxed text-black/55">
                We plan every project around what it costs to build and run, and what it should return, and we show you the numbers before you spend. We start small, with one workflow and one measure, and grow from there.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className={card}>
              <h3 className="text-xl font-semibold">Proof you can see live</h3>
              <p className="mt-4 leading-relaxed text-black/55">
                We build and run our own AI products, so we show them working in front of you, not in a recording.
              </p>
              <a href="/" className="mt-4 inline-block text-[var(--accent)] hover:underline">
                See Pyrigen&apos;s products
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-32 text-center">
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold tracking-tight">Start with a free call</h2>
          <a href="/meet" className="mt-8 inline-block rounded-full bg-[var(--accent)] px-6 py-3 font-medium text-white hover:opacity-90">
            Book a free first call
          </a>
          <p className="mt-6 text-lg text-black/55">
            Or call{" "}
            <a href="tel:+14694096061" className="text-[var(--accent)] hover:underline">(469) 409-6061</a>
            {" "}or email{" "}
            <a href="mailto:hello@pyrigen.com" className="text-[var(--accent)] hover:underline">hello@pyrigen.com</a>
          </p>
        </Reveal>
      </section>

      <footer className="px-6 py-12 text-center text-sm text-black/40">
        <div className="border-t border-black/10 pt-8">
          <p className="font-medium text-black/55">Pyrigen Incorporated</p>
          <p>Dallas, Texas, USA</p>
          <p className="mt-2">© 2026 Pyrigen Incorporated. All rights reserved.</p>
        </div>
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
