"use client";
import { useEffect, useRef } from "react";

// Slow embers rising from a glowing base: Pyrigen means "the generative spark" (pyr = fire, gen = to make).
// Draw loop pauses when the field is off screen or the tab is hidden. With reduced motion, one still frame is drawn.
type Ember = { x: number; y: number; r: number; vy: number; vx: number; life: number; max: number; hue: number };

export default function EmberField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let embers: Ember[] = [];
    let raf = 0;
    let visible = true;

    const spawn = (anyHeight: boolean): Ember => {
      const max = 6 + Math.random() * 8;
      return {
        x: w * (0.15 + Math.random() * 0.7),
        y: anyHeight ? h * (0.3 + Math.random() * 0.7) : h + 10,
        r: 0.6 + Math.random() * 1.8,
        vy: -(12 + Math.random() * 34),
        vx: (Math.random() - 0.5) * 8,
        life: anyHeight ? Math.random() * max : 0,
        max,
        hue: 18 + Math.random() * 22,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, Math.max(50, w / 10)));
      embers = Array.from({ length: count }, () => spawn(true));
    };

    const drawBase = () => {
      const g = ctx.createRadialGradient(w / 2, h * 1.05, 0, w / 2, h * 1.05, Math.max(w, h) * 0.7);
      g.addColorStop(0, "rgba(255,122,40,0.28)");
      g.addColorStop(0.35, "rgba(255,90,20,0.08)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    const drawEmbers = () => {
      ctx.globalCompositeOperation = "lighter";
      for (const e of embers) {
        const t = e.life / e.max;
        const a = Math.sin(Math.PI * Math.min(1, t)) * 0.9;
        const glow = e.r * 6;
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glow);
        g.addColorStop(0, `hsla(${e.hue},100%,70%,${a})`);
        g.addColorStop(0.25, `hsla(${e.hue},100%,55%,${a * 0.35})`);
        g.addColorStop(1, "hsla(20,100%,50%,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, glow, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      drawBase();
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.life += dt;
        e.y += e.vy * dt;
        e.x += (e.vx + Math.sin((now / 1000 + i) * 0.8) * 6) * dt;
        if (e.life > e.max || e.y < -20) embers[i] = spawn(false);
      }
      drawEmbers();
      if (visible) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) {
        ctx.clearRect(0, 0, w, h);
        drawBase();
        drawEmbers();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    resize();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      start();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === "visible";
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible) start();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
