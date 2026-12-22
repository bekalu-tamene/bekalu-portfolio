"use client";

import { useEffect, useRef } from "react";

/**
 * TiltCard -- v1.0.5. Subtle 3D tilt for the specialization cards
 * (the "What I Build" grid). 10-14° reads premium; this caps at 8°
 * because those cards are content-dense (research: content cards want
 * 4-8°). JS only writes four CSS custom properties; the perspective
 * transform, the border-tracking glow, and the settle-back easing all
 * live in CSS (.tilt-card rules in globals.css).
 *
 * Guards, both JS and CSS side: hover-capable fine pointers only,
 * reduced-motion visitors get a flat card. While tracking, transforms
 * ease with a near-instant 80ms linear transition; on release the
 * settle-back runs the 600ms spring-ish curve from the research. The
 * pointerleave always zeroes the vars so the card can never freeze
 * tilted.
 */
export function TiltCard({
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
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (event: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--tilt-rx", `${(-py * 8).toFixed(2)}deg`);
        el.style.setProperty("--tilt-ry", `${(px * 8).toFixed(2)}deg`);
        el.style.setProperty("--tilt-mx", `${(px + 0.5) * 100}%`);
        el.style.setProperty("--tilt-my", `${(py + 0.5) * 100}%`);
      });
    };
    const onLeave = () => {
      el.style.removeProperty("--tilt-rx");
      el.style.removeProperty("--tilt-ry");
      el.style.removeProperty("--tilt-mx");
      el.style.removeProperty("--tilt-my");
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={`tilt-card ${className}`.trim()}>
      {children}
    </div>
  );
}
