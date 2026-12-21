"use client";

import { useEffect, useState } from "react";

/**
 * ReadingProgress -- v1.0.4. A gold hairline at the top edge of the
 * viewport that fills as you read an article (joshwcomeau.com's
 * signature reading-progress bar, rebuilt with one passive scroll
 * listener and no library). Rendered only on journal article pages;
 * reduced-motion users still get it (it is progress information,
 * not decoration) but it updates without animation.
 */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="reading-progress"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}
