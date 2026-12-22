"use client";

/**
 * Aurora -- v1.0.5. The signature hero moment: a slow-breathing
 * aurora of gold and electric-blue light behind the blueprint grid.
 * Pure CSS (the .aurora rules in globals.css animate translate3d and
 * rotate on two blurred gradient layers, 18s and 26s alternate
 * cycles) -- this file exists only to keep the markup tidy and to
 * document that the effect is entirely decorative.
 *
 * Reduced-motion visitors: the global prefers-reduced-motion rule in
 * the base layer stops both layers' animation; the static gradient
 * remains as a calm backdrop (color, not motion, so it stays).
 */
export function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <div className="aurora__layer aurora__layer--a" />
      <div className="aurora__layer aurora__layer--b" />
    </div>
  );
}
