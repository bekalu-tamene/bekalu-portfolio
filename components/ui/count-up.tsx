"use client";

import { useEffect, useRef } from "react";

/**
 * CountUp — counts from 0 to `to` when scrolled into view.
 *
 * The final number is what the server renders (good for no-JS, slow
 * connections and search engines); the animation only writes to the text
 * node, so React never re-renders per frame. Reduced-motion visitors see the
 * final number immediately.
 */
export function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 1600,
  className = "",
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = `${prefix}${to.toLocaleString("en-US")}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const paint = (value: number) => {
      el.textContent = `${prefix}${value.toLocaleString("en-US")}${suffix}`;
    };
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        paint(Math.round(to * (1 - Math.pow(1 - t, 4))));
        if (t < 1) raf = window.requestAnimationFrame(tick);
      };
      paint(0);
      raf = window.requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, [to, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
