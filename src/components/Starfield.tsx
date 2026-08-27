"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; tw: number };

/**
 * Slow drifting star field behind the hero. Deliberately cheap: a few hundred
 * points on a single 2D canvas, paused whenever the hero scrolls out of view or
 * the tab is hidden, and skipped entirely for reduced-motion users.
 */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let stars: Star[] = [];

    const seed = (() => {
      // mulberry32 — deterministic layout, so the field looks the same every reload.
      let a = 0x9e3779b9;
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    })();

    const build = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(260, (w * h) / 7000));
      stars = Array.from({ length: count }, () => ({
        x: seed() * w,
        y: seed() * h,
        z: 0.25 + seed() * 0.75,
        r: 0.4 + seed() * 1.3,
        tw: seed() * Math.PI * 2,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0011 * s.z + s.tw);
        ctx.globalAlpha = twinkle * (0.18 + s.z * 0.5);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.z, 0, Math.PI * 2);
        ctx.fillStyle = s.z > 0.8 ? "#cfe6ff" : "#8fa8c8";
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let running = true;

    const frame = (t: number) => {
      // Drift upward at a speed you notice only if you stare.
      for (const s of stars) {
        s.y -= s.z * 0.045;
        if (s.y < -2) {
          s.y = h + 2;
          s.x = seed() * w;
        }
      }
      draw(t);
      if (running) raf = requestAnimationFrame(frame);
    };

    build();
    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(frame);
    }

    const onResize = () => {
      build();
      if (reduced) draw(0);
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(frame);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
