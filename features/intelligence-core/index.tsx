"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import type { NodeProject } from "./nodes";

/**
 * IntelligenceCore -- the boundary between the website and the 3D
 * experience. Decides, on the client, in this order:
 *
 *   1. prefers-reduced-motion?      -> static mark
 *   2. WebGL unavailable?           -> static mark
 *   3. otherwise                    -> dynamic 3D canvas (lazy, ssr:false)
 *
 * The static mark is the SAME instrument drawn as inline SVG -- a
 * geodesic hex with two orbital rings -- in brand colors, so the
 * fallback is a designed state, not a blank hole (spec s28).
 */

const IntelligenceCoreCanvas = dynamic(
  () =>
    import("./intelligence-core").then((m) => m.IntelligenceCoreCanvas),
  {
    ssr: false,
    loading: () => <StaticCoreMark />,
  }
);

/** Quick synchronous WebGL probe (no context left behind). */
function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2")
      || canvas.getContext("webgl");
    if (gl) {
      const lose = gl.getExtension("WEBGL_lose_context");
      lose?.loseContext();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * The mode probe runs in an effect and commits once via rAF: the
 * lint rule against synchronous setState-in-effect exists to prevent
 * cascading renders; deferring the single commit to the next frame
 * is the sanctioned pattern for one-time client-only detection.
 */
function useCoreMode(): "probe" | "static" | "live" {
  const [mode, setMode] = useState<"probe" | "static" | "live">("probe");

  useEffect(() => {
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      if (cancelled) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (reduced.matches || !hasWebGL()) {
        setMode("static");
        return;
      }
      setMode("live");
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  return mode;
}

export function IntelligenceCore({
  projects,
}: {
  projects: NodeProject[];
}) {
  const mode = useCoreMode();

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden={mode === "static"}>
      {mode === "live" ? (
        <div className="pointer-events-auto absolute inset-0">
          <IntelligenceCoreCanvas projects={projects} />
        </div>
      ) : mode === "static" ? (
        <StaticCoreMark />
      ) : null}
    </div>
  );
}

/** The static mark: the instrument drawn in two dimensions. Used as
 *  (a) reduced-motion/no-WebGL fallback and (b) dynamic-import
 *  loading state -- identical visual, so the handoff is invisible. */
export function StaticCoreMark() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-full w-full opacity-70"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#c7a45c" strokeWidth="1">
        {/* geodesic lattice: hexagon + triangulated interior */}
        <polygon points="100,28 165,64 165,136 100,172 35,136 35,64" />
        <line x1="100" y1="28" x2="100" y2="172" />
        <line x1="35" y1="64" x2="165" y2="136" />
        <line x1="165" y1="64" x2="35" y2="136" />
        <line x1="35" y1="64" x2="165" y2="64" />
        <line x1="35" y1="136" x2="165" y2="136" />
      </g>
      <g stroke="#4a9eff" strokeWidth="1" opacity="0.6">
        {/* two orbital rings at the same tilts as the 3D scene */}
        <ellipse cx="100" cy="100" rx="78" ry="20" />
        <ellipse cx="100" cy="100" rx="58" ry="46" transform="rotate(-28 100 100)" />
        {/* nodes on the orbits */}
        <circle cx="178" cy="100" r="3" fill="#4a9eff" stroke="none" />
        <circle cx="42" cy="82" r="3" fill="#4a9eff" stroke="none" />
        <circle cx="126" cy="146" r="3" fill="#4a9eff" stroke="none" />
        <circle cx="62" cy="140" r="3" fill="#4a9eff" stroke="none" />
        {/* connection hairlines */}
        <line x1="100" y1="100" x2="178" y2="100" />
        <line x1="100" y1="100" x2="42" y2="82" />
        <line x1="100" y1="100" x2="126" y2="146" />
        <line x1="100" y1="100" x2="62" y2="140" />
      </g>
    </svg>
  );
}
