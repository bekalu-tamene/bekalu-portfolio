"use client";

import { useRef, useState } from "react";
import type { Project } from "@/lib/content/registry";
import { shortDate } from "@/lib/format";
import { Play } from "@/components/ui/icons";

function mmss(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * The recorded live-demo video of a project, presented the way portfolio
 * research says demos work best: near the top of the page, with the poster
 * frame of the real recording and an unmistakable play affordance over it.
 * Nothing loads until the visitor presses play: the player shows the poster
 * only (preload="none").
 */
export function DemoVideo({ project }: { project: Project }) {
  const demo = project.demo;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  if (!demo) return null;
  const label = `Live demo of ${project.title}: ${demo.seconds} seconds, recorded ${shortDate(demo.recorded)}`;

  const start = () => {
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <section id="demo" aria-label="Live demo video" className="mt-16 scroll-mt-24">
      <p className="kicker text-ink-faint">
        Live demo · {mmss(demo.seconds)} · recorded {shortDate(demo.recorded)}
      </p>
      <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface shadow-float">
        <video
          ref={videoRef}
          className="h-full w-full"
          controls
          preload="none"
          poster={demo.poster}
          playsInline
          width={1920}
          height={1080}
          aria-label={label}
        >
          <source src={demo.src} type="video/mp4" />
          <p>
            Your browser cannot play this video.{" "}
            <a href={demo.src} className="u-link">
              Download it instead
            </a>
            .
          </p>
        </video>
        {!started ? (
          <button
            type="button"
            onClick={start}
            className="group absolute inset-0 grid place-items-center bg-black/5"
          >
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-2 text-sm font-medium text-white/90">
              <Play className="text-[0.9em]" />
              Watch the full demo
            </span>
            <span className="chip absolute right-4 top-4 shadow-float">{mmss(demo.seconds)}</span>
            <span className="grid size-16 place-items-center rounded-full border border-white/25 bg-black/45 text-white shadow-float backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-black/60 sm:size-20">
              <Play className="ml-1 text-[1.6rem] sm:text-[1.9rem]" />
            </span>
          </button>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        {demo.note}{" "}
        <a href={demo.src} download className="u-link whitespace-nowrap">
          Download the video (MP4)
        </a>
      </p>
    </section>
  );
}
