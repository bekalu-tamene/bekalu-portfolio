"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * SystemOrbit — the creative centerpiece of the hero.
 *
 * The portrait sits at the centre as an editorial arch: desaturated and
 * warmed to belong to the palette, framed in gold, with the name set into a
 * shaded caption. The four flagship systems orbit it as draggable satellites:
 * drag one anywhere and it springs home, the cursor gently pushes them
 * aside, and a short click opens the case study.
 *
 * One SVG, one rAF loop, spring physics and pointer capture — zero libraries.
 * Keyboard and screen-reader users get a plain list of links (visually
 * hidden) that leads to the same four case studies.
 */

const SATELLITES = [
  { id: "atlas", label: "ATLAS", sub: "research agent", href: "/work/atlas", dx: -1, dy: -1, color: "var(--accent)" },
  { id: "opsmesh", label: "OpsMesh", sub: "workflow agent", href: "/work/opsmesh", dx: 1, dy: -1, color: "var(--mint)" },
  { id: "marketpulse", label: "MarketPulse AI", sub: "market intelligence", href: "/work/marketpulse-ai", dx: -1, dy: 1, color: "var(--violet)" },
  { id: "uat", label: "UAT Prep Pro", sub: "AI product", href: "/work/uat-prep-pro", dx: 1, dy: 1, color: "var(--accent-strong)" },
] as const;

const VB = 560;
const VH = 600;
const CX = VB / 2;
const CY = 300;
/** Satellite resting positions: an ellipse around the portrait. */
const HOME_X = 146;
const HOME_Y = 190;
const NODE_W = 150;
const NODE_H = 52;

/* The portrait arch: 250 wide, 320 tall, rounded top, square base. */
const P = { x: CX - 125, y: 130, w: 250, h: 320, r: 125 };
const arch = (hw: number, top: number, bottom: number) =>
  `M ${CX - hw} ${bottom} V ${top + hw} A ${hw} ${hw} 0 0 1 ${CX + hw} ${top + hw} V ${bottom} Z`;
const ARCH_INNER = arch(P.r, P.y, P.y + P.h);
const ARCH_OUTER = arch(P.r + 9, P.y - 9, P.y + P.h + 6);

type Body = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; dragging: boolean };

export function SystemOrbit() {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef(new Map<string, SVGGElement>());
  const tetherRefs = useRef(new Map<string, SVGLineElement>());
  const bodies = useRef<Map<string, Body>>(new Map());
  const pointer = useRef({ x: -9999, y: -9999, down: false, moved: 0, activeId: null as string | null, sx: 0, sy: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    for (const s of SATELLITES) {
      const hx = CX + HOME_X * s.dx;
      const hy = CY + HOME_Y * s.dy;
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
          // spring home (slightly underdamped)
          const k = 42;
          const c = 9;
          b.vx += ((b.hx - b.x) * k - b.vx * c) * dt;
          b.vy += ((b.hy - b.y) * k - b.vy * c) * dt;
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
          const displaced = Math.hypot(b.x - b.hx, b.y - b.hy) > 26;
          t.setAttribute("x1", `${CX}`);
          t.setAttribute("y1", `${CY}`);
          t.setAttribute("x2", `${b.x}`);
          t.setAttribute("y2", `${b.y}`);
          t.style.opacity = displaced ? "0.5" : "0";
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
        y: ((e.clientY - r.top) / r.height) * VH,
      };
    };

    function onPointerDown(e: PointerEvent) {
      const target = (e.target as Element).closest("[data-sat]") as SVGGElement | null;
      const pt = toSvg(e);
      pointer.current.x = pt.x;
      pointer.current.y = pt.y;
      if (!target) return;
      const id = target.getAttribute("data-sat");
      if (!id) return;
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
      if (!id) return;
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
        viewBox={`0 0 ${VB} ${VH}`}
        className="h-auto w-full select-none"
        aria-hidden="true"
        focusable="false"
        style={{ touchAction: "pan-y" }}
      >
        <defs>
          <radialGradient id="orbit-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <clipPath id="orbit-portrait-clip">
            <path d={ARCH_INNER} />
          </clipPath>
          {/* Editorial portrait treatment: almost monochrome, a touch more contrast */}
          <filter id="orbit-portrait-tone" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0.14" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.06" intercept="-0.01" />
              <feFuncG type="linear" slope="1.03" intercept="-0.01" />
              <feFuncB type="linear" slope="0.98" intercept="-0.01" />
            </feComponentTransfer>
          </filter>
          <linearGradient id="orbit-portrait-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b0c0e" stopOpacity="0" />
            <stop offset="100%" stopColor="#0b0c0e" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <ellipse cx={CX} cy={CY + 4} rx={270} ry={262} fill="url(#orbit-glow)" />

        {/* tethers (drawn under the portrait so they appear to come from it) */}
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

        {/* the orbit the satellites rest on */}
        <ellipse cx={CX} cy={CY} rx={171} ry={186} fill="none" className="orbit-ring" pathLength={441} />

        {/* the engineer — the four systems orbit this portrait */}
        <g className="orbit-portrait">
          <path d={ARCH_INNER} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1} transform="translate(0 10)" opacity={0.55} />
          <g clipPath="url(#orbit-portrait-clip)">
            <image
              href="/images/portrait.jpg"
              x={P.x}
              y={P.y}
              width={P.w}
              height={P.h}
              preserveAspectRatio="xMidYMin slice"
              filter="url(#orbit-portrait-tone)"
            />
            <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="var(--accent)" opacity={0.16} style={{ mixBlendMode: "soft-light" }} />
            <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="url(#orbit-portrait-shade)" />
            <text x={CX} y={P.y + P.h - 30} textAnchor="middle" className="orbit-portrait-name">
              Bekalu Tamene
            </text>
            <text x={CX} y={P.y + P.h - 11} textAnchor="middle" className="orbit-portrait-role">
              AI ENGINEER · ADDIS ABABA
            </text>
          </g>
          <path d={ARCH_INNER} fill="none" stroke="var(--accent)" strokeWidth={1.4} />
          <path d={ARCH_OUTER} fill="none" stroke="var(--accent)" strokeWidth={1.2} strokeDasharray="2 7" pathLength={441} className="orbit-core-ring" />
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
            // resting position is rendered on the server: no flash, and the
            // composition is complete even before (or without) the script
            transform={`translate(${CX + HOME_X * s.dx - NODE_W / 2} ${CY + HOME_Y * s.dy - NODE_H / 2})`}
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
