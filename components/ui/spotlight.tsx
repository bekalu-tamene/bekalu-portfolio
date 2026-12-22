"use client";

import { useEffect } from "react";

/**
 * Spotlight -- v1.0.5. A soft ice-white radial glow that follows the
 * pointer across the hero section. The gradient itself is painted by
 * CSS (.spotlight-zone::after in globals.css); this component only
 * feeds it two coordinates.
 *
 * Cost model (motion research): one passive pointermove listener on
 * the window, throttled to one write per animation frame, writing two
 * CSS custom properties DIRECTLY on the element's style object --
 * never React state, so zero re-renders. The element rect is measured
 * fresh inside the rAF callback (a cached rect goes stale on scroll).
 *
 * Guards: only hover-capable fine pointers (touch never fires it) and
 * only visitors without prefers-reduced-motion (the glow is pure
 * decoration). Everyone else gets the plain hero, identical content.
 */
export function Spotlight() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".spotlight-zone");
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (event: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
