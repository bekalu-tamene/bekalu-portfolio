"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CountUp -- v1.0.4. A number that counts from 0 to its target when
 * it scrolls into view once (the stats strip on the home page).
 * Reference pattern: joshwcomeau.com and every serious product site
 * animates its credentials line. Implementation notes:
 *   - requestAnimationFrame, 900ms, ease-out: no library.
 *   - prefers-reduced-motion: skip straight to the final number
 *     (respecting the site-wide stillness rule, not just removing
 *     the transition).
 *   - IntersectionObserver, once: no scroll listeners.
 */
export function CountUp({
  to,
  suffix = "",
  duration = 900,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Final value without animation; queued off the effect body.
      const skip = window.setTimeout(() => setValue(to), 0);
      return () => window.clearTimeout(skip);
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
