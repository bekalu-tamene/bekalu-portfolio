"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * RevealObserver — one IntersectionObserver for the whole site.
 *
 * Elements carrying `data-reveal` are hidden by CSS only when JavaScript is
 * running AND the visitor has not asked for reduced motion; this observer adds
 * `.is-in` as they scroll into view, so content appears in a staggered rise.
 * Without JavaScript nothing is ever hidden — the page is fully readable.
 * Re-scans after every route change.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (reduce || !("IntersectionObserver" in window)) {
      for (const el of targets) el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of targets) io.observe(el);
    // Elements already in view on arrival (hero) should animate in on the next frame
    const raf = window.requestAnimationFrame(() => {
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add("is-in");
      }
    });
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
