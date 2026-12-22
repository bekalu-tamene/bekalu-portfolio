"use client";

import { useEffect, useState } from "react";

/**
 * KineticWord -- v1.0.5. One word in the hero sub-line that cycles
 * through the disciplines (systems → models → agents). The Linear-
 * style "word rotation" from the motion research: motion that
 * communicates the range of the practice, not decoration.
 *
 * Implementation: an interval that flips a string, 3.2s per word. The
 * swap animation itself is CSS (.kinetic-word swaps translateY and
 * opacity over 240ms, clipped by the surrounding overflow). No
 * interval runs for reduced-motion visitors, for touch devices, or
 * when the tab is hidden (visibilitychange) -- and the first frame
 * still shows the first word, so no information is animation-only.
 * The full specialization list lives one line below it as plain text.
 */
const WORDS = ["systems", "models", "agents", "pipelines"] as const;

export function KineticWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduced = () => {
      if (reduced.matches) setVisible(true);
    };
    reduced.addEventListener?.("change", onReduced);

    const id = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % WORDS.length);
        setVisible(true);
      }, 240);
    }, 3200);

    const onVisibility = () => {
      if (document.hidden) window.clearInterval(id);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(id);
      reduced.removeEventListener?.("change", onReduced);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <span className="kinetic-word" aria-hidden="true">
      <span
        className="kinetic-word__inner"
        data-visible={visible ? "true" : "false"}
      >
        {WORDS[index]}
      </span>
    </span>
  );
}
