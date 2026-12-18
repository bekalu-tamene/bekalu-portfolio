"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

import type { NodeProject } from "./nodes";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return !window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerMotionPreference() {
  return true;
}

function useMotionPreference() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );
}

// useSyncExternalStore provides a deterministic server snapshot (false) and
// switches to true after hydration without calling setState inside an effect.
function subscribeToMount() {
  return () => {};
}

function getMountedSnapshot() {
  return true;
}

function getServerMountedSnapshot() {
  return false;
}

function useMounted() {
  return useSyncExternalStore(
    subscribeToMount,
    getMountedSnapshot,
    getServerMountedSnapshot,
  );
}

function StaticCoreMark() {
  return (
    <svg
      viewBox="0 0 520 420"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ai-core-glow">
          <stop offset="0" stopColor="#4a9eff" stopOpacity=".3" />
          <stop offset="1" stopColor="#4a9eff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="210" rx="220" ry="170" fill="url(#ai-core-glow)" />
      <g stroke="#4a9eff" strokeOpacity=".4" strokeWidth="1.5">
        <path d="M110 105 260 205 410 105M110 315 260 215 410 315M260 205V70M260 215V350" />
      </g>
      <g fill="#102744" stroke="#4a9eff" strokeWidth="2">
        <rect x="75" y="80" width="70" height="50" rx="5" />
        <rect x="375" y="80" width="70" height="50" rx="5" />
        <rect x="75" y="290" width="70" height="50" rx="5" />
        <rect x="375" y="290" width="70" height="50" rx="5" />
      </g>
      <rect x="190" y="145" width="140" height="130" rx="10" fill="#102744" stroke="#c7a45c" strokeWidth="2" />
      <rect x="220" y="178" width="80" height="64" rx="5" fill="#174577" stroke="#4a9eff" />
      <path d="M240 210h40M260 190v40" stroke="#d9bc79" strokeWidth="3" />
    </svg>
  );
}

const IntelligenceCoreCanvas = dynamic(
  () => import("./intelligence-core").then((module) => module.IntelligenceCoreCanvas),
  {
    ssr: false,
    loading: () => <StaticCoreMark />,
  },
);

export function IntelligenceCore({ projects }: { projects: NodeProject[] }) {
  const motionEnabled = useMotionPreference();
  const mounted = useMounted();

  return (
    <div className="intelligence-core" aria-hidden="true">
      <div className="intelligence-core__aura" />
      <div className="intelligence-core__canvas">
        {mounted ? (
          <IntelligenceCoreCanvas
            projects={projects}
            motionEnabled={motionEnabled}
          />
        ) : (
          <StaticCoreMark />
        )}
      </div>
      <div className="intelligence-core__scanline" />
    </div>
  );
}
