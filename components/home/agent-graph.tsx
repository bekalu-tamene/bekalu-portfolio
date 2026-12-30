"use client";

import { useEffect, useRef } from "react";

/**
 * AgentGraph — an interactive ILLUSTRATION of ATLAS's architecture.
 *
 * A plan → retrieve → synthesize → critic → answer loop drawn as a graph:
 *  - animated pulses travel along the edges to show how a query moves through
 *    the pipeline. The pulses are animation only: this component never issues
 *    a request, and the path a pulse takes is not the outcome of any real run;
 *  - at the critic, some pulses are shown taking the critic loop back to the
 *    synthesizer and the rest continue to the answer — the two routes the
 *    architecture defines;
 *  - every stage is a physical object: it drifts, leans away from the pointer,
 *    and can be DRAGGED anywhere (it springs back home when released).
 *
 * No libraries: one <svg>, one requestAnimationFrame loop, direct attribute
 * writes (no React re-renders per frame). Reduced motion: static graph, still
 * draggable. Hidden tab or off-screen: the loop pauses.
 */

type Kind = "model" | "tool" | "io";
type Node = { id: string; label: string; sub: string; kind: Kind; x: number; y: number; w: number; h: number };
type Edge = { id: string; from: string; to: string; loop?: boolean };

const VB_W = 600;
const VB_H = 500;

const NODES: Node[] = [
  { id: "query", label: "Query", sub: "a question", kind: "io", x: 120, y: 62, w: 148, h: 54 },
  { id: "plan", label: "Plan", sub: "gpt-oss-20b", kind: "model", x: 338, y: 118, w: 150, h: 54 },
  { id: "retrieve", label: "Retrieve", sub: "2,067 chunks", kind: "tool", x: 470, y: 42, w: 164, h: 54 },
  { id: "synthesize", label: "Synthesize", sub: "gpt-oss-120b", kind: "model", x: 452, y: 282, w: 176, h: 54 },
  { id: "critic", label: "Critic", sub: "checks each claim", kind: "model", x: 226, y: 376, w: 168, h: 54 },
  { id: "answer", label: "Answer", sub: "with citations", kind: "io", x: 92, y: 236, w: 160, h: 54 },
];

const EDGES: Edge[] = [
  { id: "q-p", from: "query", to: "plan" },
  { id: "p-r", from: "plan", to: "retrieve" },
  { id: "r-s", from: "retrieve", to: "synthesize" },
  { id: "s-c", from: "synthesize", to: "critic" },
  { id: "c-a", from: "critic", to: "answer" },
  { id: "c-s", from: "critic", to: "synthesize", loop: true },
];

const KIND_COLOR: Record<Kind, string> = {
  model: "var(--accent)",
  tool: "var(--mint)",
  io: "var(--ink-faint)",
};

type Pulse = {
  edge: number;
  t: number;
  loops: number; // critic loops still to take
  edgeKind: "forward" | "loop" | "approve";
};

type PhysNode = Node & { px: number; py: number; vx: number; vy: number; phase: number };
type LivePulse = Pulse & { el: SVGCircleElement };

function boundary(a: Node, b: Node, from: { x: number; y: number }, to: { x: number; y: number }) {
  // point on the rect border of `a` (center `from`) in the direction of `to`
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (dx === 0 && dy === 0) return { x: from.x, y: from.y };
  const tx = dx !== 0 ? (a.w / 2) / Math.abs(dx) : Infinity;
  const ty = dy !== 0 ? (a.h / 2) / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: from.x + dx * t, y: from.y + dy * t };
}

function edgePath(a: PhysNode, b: PhysNode, loop?: boolean) {
  const ac = { x: a.px, y: a.py };
  const bc = { x: b.px, y: b.py };
  const start = boundary(a, b, ac, bc);
  const end = boundary(b, a, bc, ac);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  // perpendicular offset so curves never overlap and loops visibly arc
  const sign = loop ? 1 : -1;
  const nx = -dy * 0.22 * sign;
  const ny = dx * 0.22 * sign;
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${(start.x + dx * 0.4 + nx).toFixed(1)} ${(start.y + dy * 0.4 + ny).toFixed(1)}, ${(end.x - dx * 0.4 + nx).toFixed(1)} ${(end.y - dy * 0.4 + ny).toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export function AgentGraph({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefsRef = useRef(new Map<string, SVGGElement>());
  const pathRefsRef = useRef(new Map<string, SVGPathElement>());
  const pulseLayer = useRef<SVGGElement>(null);
  const badgeRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const layer = pulseLayer.current;
    const nodeRefs = nodeRefsRef.current;
    const pathRefs = pathRefsRef.current;
    if (!svg || !layer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes: PhysNode[] = NODES.map((n) => ({ ...n, px: n.x, py: n.y, vx: 0, vy: 0, phase: Math.random() * 6 }));
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const edges = EDGES.map((e) => ({ ...e, a: byId.get(e.from)!, b: byId.get(e.to)! }));

    const pointer = { x: 0, y: 0, inside: false };
    let draggedId: string | null = null;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let pulses: LivePulse[] = [];
    let nextSpawn = 600;
    const PULSES_NS = "http://www.w3.org/2000/svg";

    const toSvg = (clientX: number, clientY: number) => {
      const r = svg.getBoundingClientRect();
      return { x: ((clientX - r.left) / r.width) * VB_W, y: ((clientY - r.top) / r.height) * VB_H };
    };

    const draw = () => {
      for (const n of nodes) {
        const g = nodeRefs.get(n.id);
        if (g) g.setAttribute("transform", `translate(${(n.px - n.x).toFixed(2)} ${(n.py - n.y).toFixed(2)})`);
      }
      for (const e of edges) {
        const p = pathRefs.get(e.id);
        if (p) p.setAttribute("d", edgePath(e.a, e.b, e.loop));
      }
    };

    const flash = (id: string, ms = 520) => {
      const g = nodeRefs.get(id);
      if (!g) return;
      g.setAttribute("data-active", "true");
      window.setTimeout(() => g.removeAttribute("data-active"), ms);
    };
    const badge = (text: string, color: string, ms = 900) => {
      const t = badgeRef.current;
      if (!t) return;
      t.textContent = text;
      t.setAttribute("fill", color);
      t.setAttribute("data-show", "true");
      window.setTimeout(() => t.removeAttribute("data-show"), ms);
    };

    const spawn = () => {
      const circle = document.createElementNS(PULSES_NS, "circle");
      circle.setAttribute("r", "4.5");
      circle.setAttribute("class", "graph-pulse");
      layer.appendChild(circle);
      pulses.push({ edge: 0, t: 0, loops: Math.random() < 0.42 ? 1 : 0, edgeKind: "forward", el: circle });
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;

      // physics: spring toward a gently floating home
      for (const n of nodes) {
        const homeY = reduce ? n.y : n.y + Math.sin(t * 0.9 + n.phase) * 3.5;
        if (draggedId === n.id) continue;
        const k = 46; // spring stiffness (1/s^2)
        const c = 7.5; // damping (1/s)
        let ax = (n.x - n.px) * k - n.vx * c;
        let ay = (homeY - n.py) * k - n.vy * c;
        if (pointer.inside && !reduce) {
          const dx = n.px - pointer.x;
          const dy = n.py - pointer.y;
          const dist = Math.hypot(dx, dy);
          const reach = 125;
          if (dist < reach && dist > 0.01) {
            const f = (1 - dist / reach) * 1400;
            ax += (dx / dist) * f;
            ay += (dy / dist) * f;
          }
        }
        n.vx += ax * dt;
        n.vy += ay * dt;
        n.px += n.vx * dt;
        n.py += n.vy * dt;
      }
      draw();

      // pulses along edges
      if (!reduce) {
        nextSpawn -= dt * 1000;
        if (nextSpawn <= 0 && pulses.length < 3) {
          spawn();
          flash("query", 400);
          nextSpawn = 2600 + Math.random() * 1400;
        }
        for (const p of pulses) {
          const edgeDef = EDGES[p.edge];
          if (!edgeDef) continue;
          const path = pathRefs.get(edgeDef.id);
          if (!path) continue;
          const len = path.getTotalLength() || 1;
          p.t += (dt * 150) / len;
          const pt = path.getPointAtLength(Math.min(len, p.t * len));
          p.el.setAttribute("cx", pt.x.toFixed(1));
          p.el.setAttribute("cy", pt.y.toFixed(1));
          if (p.t >= 1) {
            const to = edgeDef.to;
            flash(to);
            if (to === "critic") {
              if (p.loops > 0) {
                p.loops -= 1;
                badge("an unsupported claim → re-synthesize", "var(--accent-text)");
                const loopIdx = EDGES.findIndex((e) => e.id === "c-s");
                p.edge = loopIdx;
                p.edgeKind = "loop";
                p.t = 0;
                continue;
              }
              badge("claims supported → answer with citations", "var(--mint-text)");
              const approveIdx = EDGES.findIndex((e) => e.id === "c-a");
              p.edge = approveIdx;
              p.edgeKind = "approve";
              p.t = 0;
              continue;
            }
            if (to === "synthesize" && p.edgeKind === "loop") {
              const sc = EDGES.findIndex((e) => e.id === "s-c");
              p.edge = sc;
              p.edgeKind = "loop";
              p.t = 0;
              continue;
            }
            if (to === "answer") {
              badge("an answer with source links", "var(--mint-text)", 1200);
              p.el.remove();
              p.t = -1; // mark for removal
            }
          }
        }
        pulses = pulses.filter((p) => p.t >= 0);
      }

      if (visible && !document.hidden) raf = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = window.requestAnimationFrame(step);
      }
    };
    const stop = () => {
      window.cancelAnimationFrame(raf);
      raf = 0;
    };

    // pointer tracking + dragging
    const onMove = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.inside = true;
      if (draggedId) {
        const n = byId.get(draggedId);
        if (n) {
          n.px = p.x;
          n.py = p.y;
          n.vx = 0;
          n.vy = 0;
        }
      }
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    const onDown = (id: string) => (e: PointerEvent) => {
      e.preventDefault();
      const g = e.currentTarget as SVGGElement;
      g.setPointerCapture(e.pointerId);
      draggedId = id;
      svg.setAttribute("data-dragging", "true");
      const p = toSvg(e.clientX, e.clientY);
      const n = byId.get(id);
      if (n) {
        n.px = p.x;
        n.py = p.y;
      }
      flash(id, 300);
    };
    const onUp = () => {
      draggedId = null;
      svg.removeAttribute("data-dragging");
      for (const n of nodes) {
        n.vx = 0;
        n.vy = 0;
      }
    };

    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);
    svg.addEventListener("pointerup", onUp);
    svg.addEventListener("pointercancel", onUp);
    for (const [id, g] of nodeRefs) g.addEventListener("pointerdown", onDown(id));

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    io.observe(svg);
    const onVisibility = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVisibility);

    draw();
    start();
    if (reduce) svg.setAttribute("data-static", "true");

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
      svg.removeEventListener("pointerup", onUp);
      svg.removeEventListener("pointercancel", onUp);
      for (const g of nodeRefs.values()) g.removeAttribute("data-active");
      layer.replaceChildren();
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="graph h-auto w-full select-none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="pulse-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="graph-edges">
          {EDGES.map((e) => (
            <path
              key={e.id}
              ref={(el) => {
                if (el) pathRefsRef.current.set(e.id, el);
                else pathRefsRef.current.delete(e.id);
              }}
              d="M0 0"
              className="graph-edge"
              data-loop={e.loop ? "true" : undefined}
            />
          ))}
        </g>
        <g className="graph-nodes">
          {NODES.map((n) => (
            <g
              key={n.id}
              ref={(el) => {
                if (el) nodeRefsRef.current.set(n.id, el);
                else nodeRefsRef.current.delete(n.id);
              }}
              className="graph-node"
              style={{ cursor: "grab" }}
            >
              <rect
                x={n.x - n.w / 2}
                y={n.y - n.h / 2}
                width={n.w}
                height={n.h}
                rx={14}
                className="graph-node-bg"
              />
              <circle
                cx={n.x - n.w / 2 + 18}
                cy={n.y}
                r={4}
                fill={KIND_COLOR[n.kind]}
              />
              <text
                x={n.x + 8}
                y={n.y - 4}
                textAnchor="middle"
                className="graph-node-label"
              >
                {n.label}
              </text>
              <text x={n.x + 8} y={n.y + 13} textAnchor="middle" className="graph-node-sub">
                {n.sub}
              </text>
            </g>
          ))}
        </g>
        <g ref={pulseLayer} className="graph-pulses" />
        <text
          ref={badgeRef}
          x={(NODES[4]?.x ?? 0) + (NODES[4]?.w ?? 0) / 2 + 10}
          y={(NODES[4]?.y ?? 0) + (NODES[4]?.h ?? 0) / 2 + 44}
          textAnchor="end"
          className="graph-badge"
        />
      </svg>
    </div>
  );
}
