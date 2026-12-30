"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * TiltCard — a subtle 3D tilt that follows the pointer, with a soft glare.
 * Touch devices and reduced-motion visitors get the flat, static card.
 */
export function TiltCard({
  children,
  max = 5,
  glare = true,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  glare?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    const glareEl = glare ? el.querySelector<HTMLElement>("[data-glare]") : null;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        el.style.transform = `perspective(1400px) rotateX(${((0.5 - py) * max * 2).toFixed(2)}deg) rotateY(${((px - 0.5) * max * 2).toFixed(2)}deg)`;
        if (glareEl) {
          glareEl.style.opacity = "1";
          glareEl.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgb(255 255 255 / 0.16), transparent 55%)`;
        }
      });
    };
    const onLeave = () => {
      window.cancelAnimationFrame(frame);
      el.style.transform = "";
      if (glareEl) glareEl.style.opacity = "0";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(frame);
    };
  }, [max, glare]);

  return (
    <div
      ref={ref}
      className={`relative transition-transform duration-500 [transform-style:preserve-3d] ${className}`}
    >
      {children}
      {glare ? (
        <div
          data-glare
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      ) : null}
    </div>
  );
}
