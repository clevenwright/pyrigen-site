import Image from "next/image";
import Reveal from "@/components/Reveal";

// Wisebearing section. Wording passed by Legal (END-LEG-GTM-0849) and Security (END-SEC-GTM-0847),
// facts checked by Personal Attendant (END-PA-GTM-0849, server 53cc402, build 33).
// Card 6 uses Security's fallback line (END-SEC-GTM-0857) until a retried vendor delete is confirmed.
// The phone mockup uses made-up names and tiles only: no real lanes, people, figures or vendor logos,
// and a plain face outline, never Apple's Face ID glyph.

const GOLD = "#d9a441";

type IconName = "face" | "mic" | "speaker" | "layers" | "bell" | "lock";

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: GOLD,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "face":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9 10v1M15 10v1M12 10.5v3h-1M9 15.5c1.6 1.4 4.4 1.4 6 0" />
        </svg>
      );
    case "mic":
      return (
        <svg {...common}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
        </svg>
      );
    case "speaker":
      return (
        <svg {...common}>
          <path d="M4 9.5h3l4.5-4v13l-4.5-4H4z" />
          <path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="M12 3.5 3 8l9 4.5L21 8z" />
          <path d="m3 12 9 4.5 9-4.5M3 16l9 4.5 9-4.5" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
          <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
          <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
        </svg>
      );
  }
}

const FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "face",
    title: "Approve with your face",
    body: "Sending email, invites and other actions that matter wait for your yes: Face ID on screen, or a spoken “send” after one Face ID per drive.",
  },
  {
    icon: "mic",
    title: "Just ask",
    body: "Hold to talk, type, or go hands-free, and ask what is moving, what is stuck and what needs you.",
  },
  {
    icon: "speaker",
    title: "Answers out loud",
    body: "Every answer shows on screen and is spoken too, unless you switch on Silent. On a speaker or a locked phone, it keeps answers general.",
  },
  {
    icon: "layers",
    title: "Permission in layers",
    body: "Wisebearing sees only what it is allowed to. Amounts stay masked until you unlock one with Face ID, and some information never reaches the app at all.",
  },
  {
    icon: "bell",
    title: "Your own alert line",
    body: "Urgent alerts call your phone from Wisebearing’s own number. Wisebearing will never text you asking for a password or code.",
  },
  {
    icon: "lock",
    title: "Private by design",
    body: "Wisebearing does not keep voice recordings. Each one is turned into words, then sent for deletion.",
  },
];

// Made-up example tiles for the mockup only.
const TILES = [
  { name: "Website launch", agents: 3, status: "1 needs you", tone: "gold" },
  { name: "Content studio", agents: 2, status: "All clear", tone: "green" },
  { name: "Client outreach", agents: 4, status: "Working", tone: "blue" },
] as const;

function PhoneMockup() {
  return (
    <div
      className="relative mx-auto w-[300px] rounded-[48px] border border-white/15 bg-[#0d1117] p-3 shadow-[0_40px_120px_rgba(217,164,65,0.18)]"
      aria-label="Illustration of the Wisebearing app with made-up example content"
      role="img"
    >
      <div className="rounded-[38px] bg-gradient-to-b from-[#141a24] to-[#0b0f16] px-5 pb-6 pt-4 text-left">
        <div className="mx-auto mb-5 h-6 w-28 rounded-full bg-black" />
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Good morning</p>
        <p className="mt-1 text-lg font-semibold text-white">Your agents</p>

        <div className="mt-4 space-y-2.5">
          {TILES.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white/[0.06] px-4 py-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">{t.name}</p>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: t.tone === "gold" ? GOLD : t.tone === "green" ? "#3ecf8e" : "#4c9bff" }}
                />
              </div>
              <p className="mt-0.5 text-xs text-white/45">
                {t.agents} agents &middot; {t.status}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[#d9a441]/40 bg-[#d9a441]/10 p-4">
          <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: GOLD }}>
            Waiting for your yes
          </p>
          <p className="mt-1.5 text-sm text-white">Send the launch update to the client?</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                <circle cx="12" cy="12" r="8.5" />
                <path d="M9 10v1M15 10v1M9 15.5c1.6 1.4 4.4 1.4 6 0" />
              </svg>
            </span>
            <span className="flex-1 rounded-full py-2 text-center text-sm font-medium text-[#0b0f16]" style={{ background: GOLD }}>
              Approve
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-full bg-white/[0.06] px-4 py-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: GOLD }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0b0f16" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
            </svg>
          </span>
          <p className="text-xs text-white/55">&ldquo;What needs me today?&rdquo;</p>
        </div>
      </div>
    </div>
  );
}

export default function Wisebearing() {
  return (
    <section id="wisebearing" className="scroll-mt-24 overflow-hidden bg-[#0b0f16] px-6 py-40 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="text-center lg:text-left">
              <Image
                src="/logos/wisebearing.svg"
                alt="Wisebearing logo"
                width={100}
                height={100}
                unoptimized
                className="mx-auto mb-6 h-20 w-auto sm:h-24 lg:mx-0"
              />
              <p className="text-sm uppercase tracking-[0.2em] text-white/40">Built in-house</p>
              <p
                className="mt-4 inline-block rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.15em]"
                style={{ background: "rgba(217,164,65,0.14)", color: GOLD }}
              >
                In daily use. Internal only.
              </p>
              <h2 className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none tracking-tight">
                Wise<span style={{ color: GOLD }}>bearing</span>
              </h2>
              <div className="mx-auto mt-4 h-[3px] w-16 rounded-full lg:mx-0" style={{ background: GOLD }} />
              <p className="mt-8 text-2xl leading-snug text-white/90">
                One person. A whole team of AI agents.
                <br />
                The big decisions wait for a yes.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-white/55">
                Wisebearing is the control panel Pyrigen built to run its own company alongside AI agents. Each of your agents reports in on a live tile, alerts arrive within minutes when something needs a decision, and the whole operation fits in one pocket.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <PhoneMockup />
          </Reveal>
        </div>

        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Reveal key={f.title}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-left">
                <Icon name={f.icon} />
                <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-white/55">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mx-auto mt-20 max-w-2xl text-center">
            <p className="text-lg leading-relaxed text-white/70">
              Wisebearing is not for sale. It is how we work, and it is the same thinking we bring when we build custom agentic AI for other companies.
            </p>
            <a
              href="/meet"
              className="mt-8 inline-block rounded-full px-6 py-3 font-medium text-[#0b0f16] hover:opacity-90"
              style={{ background: GOLD }}
            >
              Want something like this for your team? Book a time
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
