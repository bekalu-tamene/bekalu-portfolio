"use client";

import { useEffect, useRef } from "react";

/**
 * Reveal -- controlled section entrance (spec s27: "controlled
 * section reveals"; "hero entrance animation" is intentionally NOT
 * included: the hero must never delay reading).
 *
 * How it works -- three technologies, each doing its natural job:
 *   IntersectionObserver : the browser tells us WHEN the section
 *                          crosses the viewport bottom (async, cheap,
 *                          no scroll listeners, no scroll hijack)
 *   a data attribute      : the ONLY thing JS writes (one bit of
 *                          state on the element)
 *   CSS transition        : does the actual motion, so
 *                          prefers-reduced-motion (already honored
 *                          globally in globals.css) kills it
 *                          automatically -- no JS animation code to
 *                          maintain, no library to load.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.dataset.revealed = "true";
          io.disconnect(); // reveal once; never re-hide on scroll-up
        }
      },
      { rootMargin: "0px 0px -15% 0px" } // fires at ~85% up the viewport
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </div>
  );
}
