"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Magnetic — the wrapper is gently pulled toward the pointer while it is
 * nearby, and springs back when it leaves. Decorative only: it is disabled for
 * touch devices and for visitors who prefer reduced motion.
 */
export function Magnetic({
  children,
  strength = 0.28,
  radius = 120,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  radius?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;

    const step = () => {
      // critically-damped-ish spring toward the target
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      if (active || Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        frame = window.requestAnimationFrame(step);
      } else {
        el.style.transform = "";
      }
    };
    const start = () => {
      window.cancelAnimationFrame(frame);
      active = true;
      frame = window.requestAnimationFrame(step);
    };
    const stop = () => {
      active = false;
      tx = 0;
      ty = 0;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(step);
    };

    const area = el.parentElement ?? el;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        if (tx !== 0 || ty !== 0) stop();
        return;
      }
      tx = dx * strength;
      ty = dy * strength;
      start();
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", stop);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", stop);
      window.cancelAnimationFrame(frame);
    };
  }, [strength, radius]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
