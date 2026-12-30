"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/**
 * SystemOrbit — the portrait and the four systems on the first screen.
 *
 * A large portrait whose head rises out of its frame for depth (the cut-out
 * is drawn twice: inside the frame, and again clipped to the strip just above
 * it), desaturated and warmed to the palette, with colour on hover. The four
 * flagship systems float around it as link chips. Every
 * chip is a real link: focusable, readable by screen readers, clickable — and
 * draggable, springing back home when released. A gentle idle float keeps the
 * scene alive; reduced-motion visitors get the still composition.
 */

const SATELLITES = [
  { id: "atlas", label: "ATLAS", sub: "research agent", href: "/work/atlas", color: "var(--accent)", className: "left-[-4%] top-[1.5%] lg:left-[-9%] lg:top-[-6%]", phase: 0 },
  { id: "opsmesh", label: "OpsMesh", sub: "workflow agent", href: "/work/opsmesh", color: "var(--mint)", className: "right-[-4%] top-[15%] lg:right-[-13%] lg:top-[11%]", phase: 1.7 },
  { id: "marketpulse", label: "MarketPulse AI", sub: "market intelligence", href: "/work/marketpulse-ai", color: "var(--violet)", className: "left-[-4%] bottom-[21%] lg:left-[-13%] lg:bottom-[15%]", phase: 3.1 },
  { id: "uat", label: "UAT Prep Pro", sub: "AI product", href: "/work/uat-prep-pro", color: "var(--accent-strong)", className: "right-[-4%] bottom-[10%] lg:right-[-9%] lg:bottom-[-6%]", phase: 4.6 },
] as const;

type Body = { x: number; y: number; vx: number; vy: number; dragging: boolean };

export function SystemOrbit() {
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef(new Map<string, HTMLAnchorElement>());
  const bodies = useRef<Map<string, Body>>(new Map());
  /** Pointer position in stage coordinates, and the grab offset while dragging. */
  const pointer = useRef({ x: -9999, y: -9999, activeId: null as string | null, grabX: 0, grabY: 0, moved: 0, sx: 0, sy: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const s of SATELLITES) bodies.current.set(s.id, { x: 0, y: 0, vx: 0, vy: 0, dragging: false });
    if (reduce) return;

    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const pt = pointer.current;

      SATELLITES.forEach((s, i) => {
        const b = bodies.current.get(s.id);
        const el = nodeRefs.current.get(s.id);
        if (!b || !el) return;
        if (b.dragging) {
          b.x = pt.x - pt.grabX;
          b.y = pt.y - pt.grabY;
          b.vx = 0;
          b.vy = 0;
        } else {
          // spring toward home, with a slow, gentle float as the resting place
          const hx = Math.sin(t * 0.55 + s.phase) * 3;
          const hy = Math.cos(t * 0.47 + s.phase) * 3;
          b.vx += ((hx - b.x) * 46 - b.vx * 9) * dt;
          b.vy += ((hy - b.y) * 46 - b.vy * 9) * dt;
          // the cursor nudges nearby chips aside
          const cx = el.offsetLeft + b.x + el.offsetWidth / 2;
          const cy = el.offsetTop + b.y + el.offsetHeight / 2;
          const dx = cx - pt.x;
          const dy = cy - pt.y;
          const d2 = dx * dx + dy * dy;
          if (pt.activeId === null && d2 < 120 * 120 && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = ((120 - d) / 120) * 620;
            b.vx += (dx / d) * f * dt;
            b.vy += (dy / d) * f * dt;
          }
          b.x += b.vx * dt;
          b.y += b.vy * dt;
        }
        el.style.transform = `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0)`;
        el.style.zIndex = b.dragging ? "20" : String(5 - (i % 2));
      });
      raf.current = window.requestAnimationFrame(step);
    };
    raf.current = window.requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  function track(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current.x = e.clientX - r.left;
    pointer.current.y = e.clientY - r.top;
    if (pointer.current.activeId) {
      pointer.current.moved += Math.abs(e.clientX - pointer.current.sx) + Math.abs(e.clientY - pointer.current.sy);
      pointer.current.sx = e.clientX;
      pointer.current.sy = e.clientY;
    }
  }

  function onStagePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = (e.target as Element).closest("[data-sat]") as HTMLAnchorElement | null;
    if (!el) return;
    const id = el.getAttribute("data-sat");
    const b = id ? bodies.current.get(id) : undefined;
    if (!id || !b) return;
    track(e);
    pointer.current.activeId = id;
    pointer.current.moved = 0;
    pointer.current.sx = e.clientX;
    pointer.current.sy = e.clientY;
    pointer.current.grabX = pointer.current.x - b.x;
    pointer.current.grabY = pointer.current.y - b.y;
    b.dragging = true;
    el.setPointerCapture?.(e.pointerId);
    e.preventDefault();
  }

  function release() {
    const id = pointer.current.activeId;
    pointer.current.activeId = null;
    if (!id) return;
    const b = bodies.current.get(id);
    if (b) b.dragging = false;
  }

  /** A short press follows the link; after a real drag the click is swallowed. */
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (pointer.current.moved >= 8) {
      e.preventDefault();
      return;
    }
    document.documentElement.classList.add("vt-nav");
    window.setTimeout(() => document.documentElement.classList.remove("vt-nav"), 1400);
  }

  return (
    <div
      ref={stageRef}
      className="orbit-stage"
      onPointerMove={track}
      onPointerDown={onStagePointerDown}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={() => {
        if (!pointer.current.activeId) {
          pointer.current.x = -9999;
          pointer.current.y = -9999;
        }
      }}
    >
      {/* The frame: a tinted panel that holds the portrait… */}
      <div className="orbit-panel">
        <span className="orbit-panel-grid" aria-hidden="true" />
        <span className="orbit-panel-glow" aria-hidden="true" />
        <Image
          src="/images/portrait-cutout.png"
          width={460}
        height={460}
          alt={`Portrait of ${site.name}`}
          priority
          sizes="(min-width: 1024px) 570px, 90vw"
          className="orbit-cutout"
        />
        <span className="orbit-shade" aria-hidden="true" />
        <div className="orbit-caption">
          <p className="display text-2xl">{site.name}</p>
          <p className="kicker mt-1">
            {site.role} · {site.location.city}
          </p>
        </div>
      </div>
      {/* …and the same portrait once more, clipped to the strip just above the
          frame, so the head rises out of the frame for depth. */}
      <div className="orbit-breakout" aria-hidden="true">
        <Image src="/images/portrait-cutout.png" width={460} height={460} alt="" sizes="5vw" className="orbit-cutout" />
      </div>
      <span className="orbit-status chip chip-live">
        <span className="dot-live" />
        {site.availabilityShort}
      </span>

      {SATELLITES.map((s, i) => (
        <Link
          key={s.id}
          href={s.href}
          data-sat={s.id}
          ref={(el) => {
            if (el) nodeRefs.current.set(s.id, el as unknown as HTMLAnchorElement);
            else nodeRefs.current.delete(s.id);
          }}
          onClick={onClick}
          className={`orbit-sat ${s.className}`}
          style={{ "--phase": s.phase, "--i": i } as CSSProperties}
          /* starts with the visible text, so the name matches what sighted
             users see (and voice-control users say) */
          aria-label={`${s.label} ${s.sub}: open the case study`}
        >
          <span className="orbit-sat-card">
            <span className="orbit-sat-dot" style={{ background: s.color }} />
            <span className="orbit-sat-text">
              <span className="orbit-sat-label">{s.label}</span>{" "}
              <span className="orbit-sat-sub">{s.sub}</span>
            </span>
            <span className="orbit-sat-arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 13 13 3M6 3h7v7" />
              </svg>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
