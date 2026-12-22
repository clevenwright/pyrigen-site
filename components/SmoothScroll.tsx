"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const handleClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const link = el.closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!link) return;
      let href = link.getAttribute("href");
      // "/#section" links (menu) scroll in place on the home page and load the home page elsewhere.
      if (href && href.startsWith("/#")) {
        if (window.location.pathname !== "/") return;
        href = href.slice(1);
      }
      if (!href || href === "#" || !document.querySelector(href)) return;
      e.preventDefault();
      lenis.scrollTo(href, { offset: -80 });
    };
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}