"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * SystemOrbit — the creative centerpiece of the hero. The four flagship
 * systems orbit one engineer: drag a satellite anywhere and it springs home,
 * the cursor gently pushes them aside, and a short click opens the case
 * study. One SVG, one rAF loop, spring physics and pointer capture —
 * the same zero-library approach as the agent graph below.
 *
 * Keyboard and screen-reader users get a plain list of links (visually
 * hidden) that leads to the same four case studies.
 */

const SATELLITES = [
  { id: "atlas", label: "ATLAS", sub: "research agent", href: "/work/atlas", angle: -118, color: "var(--accent)" },
  { id: "opsmesh", label: "OpsMesh", sub: "workflow agent", href: "/work/opsmesh", angle: -62, color: "var(--mint)" },
  { id: "marketpulse", label: "MarketPulse AI", sub: "market intelligence", href: "/work/marketpulse-ai", angle: 62, color: "var(--violet)" },
  { id: "uat", label: "UAT Prep Pro", sub: "AI product", href: "/work/uat-prep-pro", angle: 118, color: "var(--accent-strong)" },
] as const;

const VB = 560;
const CX = VB / 2;
const CY = VB / 2 - 6;
const RING_R = 196;
const NODE_W = 150;
const NODE_H = 52;
// the core holds the portrait; satellites keep a wider ring so nothing overlaps

type Body = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; dragging: boolean };

export function SystemOrbit() {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef(new Map<string, SVGGElement>());
  const ringRef = useRef<SVGCircleElement>(null);
  const tetherRefs = useRef(new Map<string, SVGLineElement>());
  const bodies = useRef<Map<string, Body>>(new Map());
  const pointer = useRef({ x: -9999, y: -9999, down: false, moved: 0, activeId: null as string | null, sx: 0, sy: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // home positions on the ring
    for (const s of SATELLITES) {
      const a = (s.angle * Math.PI) / 180;
      const hx = CX + RING_R * Math.cos(a) * 1.42;
      const hy = CY + RING_R * Math.sin(a) * 0.86;
      bodies.current.set(s.id, { x: hx, y: hy, vx: 0, vy: 0, hx, hy, dragging: false });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // static layout, no physics loop
      for (const [id, b] of bodies.current) {
        const g = nodeRefs.current.get(id);
        if (g) g.setAttribute("transform", `translate(${b.x - NODE_W / 2} ${b.y - NODE_H / 2})`);
      }
      return;
    }

    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const pt = pointer.current;

      for (const [id, b] of bodies.current) {
        if (b.dragging) {
          b.x = pt.x;
          b.y = pt.y;
          b.vx = 0;
          b.vy = 0;
        } else {
          // spring home (slightly underdamped, like the agent graph)
          const k = 42;
          const c = 9;
          const ax = (b.hx - b.x) * k - b.vx * c;
          const ay = (b.hy - b.y) * k - b.vy * c;
          b.vx += ax * dt;
          b.vy += ay * dt;
          // cursor repulsion
          const dx = b.x - pt.x;
          const dy = b.y - pt.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130 && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = ((130 - d) / 130) * 900;
            b.vx += (dx / d) * f * dt;
            b.vy += (dy / d) * f * dt;
          }
          b.x += b.vx * dt;
          b.y += b.vy * dt;
        }
        const g = nodeRefs.current.get(id);
        if (g) g.setAttribute("transform", `translate(${(b.x - NODE_W / 2).toFixed(1)} ${(b.y - NODE_H / 2).toFixed(1)})`);
        const t = tetherRefs.current.get(id);
        if (t) {
          const dragging = b.dragging || Math.hypot(b.x - b.hx, b.y - b.hy) > 26;
          t.setAttribute("x1", `${CX}`);
          t.setAttribute("y1", `${CY}`);
          t.setAttribute("x2", `${b.x}`);
          t.setAttribute("y2", `${b.y}`);
          t.style.opacity = dragging ? "0.5" : "0";
        }
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    const currentSvg = svgRef.current;
    if (!currentSvg) return;
    const svg: SVGSVGElement = currentSvg;
    const toSvg = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * VB,
        y: ((e.clientY - r.top) / r.height) * VB,
      };
    };

    function onPointerDown(e: PointerEvent) {
      const target = (e.target as Element).closest("[data-sat]") as SVGGElement | null;
      const pt = toSvg(e);
      pointer.current.x = pt.x;
      pointer.current.y = pt.y;
      if (!target) return;
      const id = target.getAttribute("data-sat")!;
      const b = bodies.current.get(id);
      if (!b) return;
      pointer.current.down = true;
      pointer.current.moved = 0;
      pointer.current.activeId = id;
      pointer.current.sx = e.clientX;
      pointer.current.sy = e.clientY;
      b.dragging = true;
      svg.setAttribute("data-dragging", "true");
      target.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    }
    function onPointerMove(e: PointerEvent) {
      const pt = toSvg(e);
      pointer.current.x = pt.x;
      pointer.current.y = pt.y;
      if (pointer.current.down && pointer.current.activeId) {
        pointer.current.moved += Math.abs(e.clientX - pointer.current.sx) + Math.abs(e.clientY - pointer.current.sy);
        pointer.current.sx = e.clientX;
        pointer.current.sy = e.clientY;
      }
    }
    function onPointerUp() {
      const id = pointer.current.activeId;
      pointer.current.down = false;
      if (id) {
        const b = bodies.current.get(id);
        if (b) b.dragging = false;
        const moved = pointer.current.moved;
        pointer.current.activeId = null;
        svg.removeAttribute("data-dragging");
        if (moved < 8) {
          const s = SATELLITES.find((x) => x.id === id);
          if (s) {
            document.documentElement.classList.add("vt-nav");
            window.setTimeout(() => document.documentElement.classList.remove("vt-nav"), 1400);
            router.push(s.href);
          }
        }
      }
    }
    svg.addEventListener("pointerdown", onPointerDown);
    svg.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      svg.removeEventListener("pointerdown", onPointerDown);
      svg.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [router]);

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VB} ${VB}`}
        className="h-auto w-full select-none"
        aria-hidden="true"
        focusable="false"
        style={{ touchAction: "pan-y" }}
      >
        <defs>
          <radialGradient id="orbit-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={CX} cy={CY} r={250} fill="url(#orbit-glow)" />

        {/* the ring */}
        <circle ref={ringRef} cx={CX} cy={CY} r={RING_R} fill="none" className="orbit-ring" />
        <circle cx={CX} cy={CY} r={RING_R} fill="none" stroke="transparent" strokeWidth={40} />

        {/* tethers */}
        {SATELLITES.map((s) => (
          <line
            key={s.id}
            ref={(el) => {
              if (el) tetherRefs.current.set(s.id, el);
              else tetherRefs.current.delete(s.id);
            }}
            className="orbit-tether"
            stroke="var(--accent)"
            strokeWidth={1}
            strokeDasharray="3 6"
            style={{ opacity: 0 }}
          />
        ))}

        {/* core: the engineer — the four systems orbit this */}
        <g>
          <circle cx={CX} cy={CY} r={62} fill="var(--surface)" className="orbit-core-bg" />
          <clipPath id="orbit-core-clip">
            <circle cx={CX} cy={CY} r={48} />
          </clipPath>
          <image
            href="/images/portrait.jpg"
            x={CX - 48}
            y={CY - 48}
            width={96}
            height={96}
            clipPath="url(#orbit-core-clip)"
            preserveAspectRatio="xMidYMid slice"
          />
          <circle cx={CX} cy={CY} r={48} fill="none" stroke="var(--line-strong)" strokeWidth={1.2} />
          <circle cx={CX} cy={CY} r={62} fill="none" stroke="var(--accent)" strokeWidth={1.4} strokeDasharray="2 7" className="orbit-core-ring" />
          <text x={CX} y={CY + 92} textAnchor="middle" className="orbit-core-sub">
            AI Engineer · Addis Ababa
          </text>
        </g>

        {/* satellites */}
        {SATELLITES.map((s) => (
          <g
            key={s.id}
            ref={(el) => {
              if (el) nodeRefs.current.set(s.id, el);
              else nodeRefs.current.delete(s.id);
            }}
            data-sat={s.id}
            className="orbit-sat"
          >
            <rect width={NODE_W} height={NODE_H} rx={14} className="orbit-sat-bg" />
            <circle cx={16} cy={NODE_H / 2} r={4.5} fill={s.color} />
            <text x={NODE_W / 2 + 8} y={NODE_H / 2 - 4} textAnchor="middle" className="orbit-sat-label">
              {s.label}
            </text>
            <text x={NODE_W / 2 + 8} y={NODE_H / 2 + 14} textAnchor="middle" className="orbit-sat-sub">
              {s.sub}
            </text>
          </g>
        ))}
      </svg>

      {/* keyboard / screen-reader path to the same four case studies */}
      <nav aria-label="The four systems" className="sr-only">
        <ul>
          {SATELLITES.map((s) => (
            <li key={s.id}>
              <Link href={s.href}>
                {s.label}: {s.sub}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
