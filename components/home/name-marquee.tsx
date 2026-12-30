"use client";

import { useEffect, useRef } from "react";

const ITEMS = ["Bekalu Tamene", "AI Engineer", "Intelligent Systems & Automation", "Addis Ababa"];

/**
 * NameMarquee — the oversized name band under the hero. It drifts slowly on
 * its own and shifts with the scroll, so the page always answers the wheel.
 * Purely decorative; screen readers skip it (the real name is in the hero).
 */
export function NameMarquee() {
  const outer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.transform = `translate3d(${(-window.scrollY * 0.28).toFixed(1)}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const half = (
    <>
      {ITEMS.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="display whitespace-nowrap leading-[1.08] text-[clamp(3.25rem,9vw,8rem)] text-ink/90">{item}</span>
          <span aria-hidden="true" className="mx-6 text-accent-text text-[clamp(1.5rem,3.4vw,3rem)] sm:mx-10">
            ✦
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div aria-hidden="true" className="no-print overflow-x-clip">
    <div className="relative mt-14 overflow-hidden border-y border-line bg-surface/70 py-3 sm:mt-20 sm:py-4">
      <div ref={outer} className="will-change-transform">
        <div className="animate-marquee flex w-max">
          {half}
          {half}
        </div>
      </div>
    </div>
    </div>
  );
}
