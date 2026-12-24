"use client";
import { BookingPanel } from "@/components/BookingPanel";

// Founder meetings (investing, partnerships, products). Photo removed 24 Dec 2026 at Cleven's ask.
export default function Meet() {
  return (
    <BookingPanel
      hero={
        <section id="top" className="relative">
          <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-[#3b82f6]/20 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute right-0 top-40 h-[22rem] w-[22rem] rounded-full bg-[#8b5cf6]/15 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-40 md:pb-24 md:pt-48">
            <p className="text-lg font-medium text-white/60">Pyrigen</p>
            <h1 className="mt-6 max-w-2xl text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1.02] tracking-tight">Let&apos;s build something that matters.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
              30 minutes, one on one, with Cleven Wright, Founder and CEO of Pyrigen. On a Teams call, at a time that works for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Investing", "Partnerships", "Custom AI builds", "Our products"].map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-sm text-white/75">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
