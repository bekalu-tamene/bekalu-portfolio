"use client";

import { useEffect, useState } from "react";

/**
 * BackToTop -- v1.0.4. Appears after you scroll past ~1.5 viewports
 * and returns you to the top. Standard fixture on long case-study
 * pages (joshwcomeau.com has a floating jump control; most reference
 * portfolios ship one). One passive scroll listener that only toggles
 * a class -- no scroll hijacking; reduced-motion users get the
 * instant jump (default behavior, not overridden).
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > window.innerHeight * 1.5);
    }
    const initial = window.setTimeout(onScroll, 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
      className={`back-to-top ${show ? "is-visible" : ""}`}
    >
      ↑
    </button>
  );
}
