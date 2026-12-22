"use client";

import { useEffect, useRef } from "react";

/**
 * Magnetic -- v1.0.5. The primary CTA pulls gently toward the pointer
 * inside a threshold (max ~7px translate; research: "one magnetic
 * button per page"). rAF-throttled custom-property writes, zero React
 * state; on pointerleave the same write snaps the offsets back to 0
 * and the CSS transition (300ms, ease-out-soft) settles it home.
 * Hover-capable fine pointers only; reduced-motion gets a normal
 * button. The child element must wear .magnetic-target.
 */
export function Magnetic({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const target = targetRef.current;
    if (!wrap || !target) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (event: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = wrap.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        // Stay inside the threshold: no pull before entering the
        // wrapper's actual box; magnitude capped so it reads as a
        // nudge, not a chase.
        const range = 7;
        target.style.setProperty("--mag-x", `${Math.max(-range, Math.min(range, dx * 0.25)).toFixed(2)}px`);
        target.style.setProperty("--mag-y", `${Math.max(-range, Math.min(range, dy * 0.25)).toFixed(2)}px`);
      });
    };
    const onLeave = () => {
      target.style.setProperty("--mag-x", "0px");
      target.style.setProperty("--mag-y", "0px");
    };

    wrap.addEventListener("pointermove", onMove, { passive: true });
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`magnetic-wrap inline-block ${className}`.trim()}>
      <span ref={targetRef} className="magnetic-target inline-flex">
        {children}
      </span>
    </div>
  );
}
