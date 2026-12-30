import type { Pipeline } from "@/lib/content/schemas";

/**
 * PipelineDiagram — the architecture diagram of a case study, declared in the
 * project's frontmatter as a short list of stages (and optional loops).
 * Stages light up in sequence (pure CSS); "loop" edges are drawn as dashed
 * arcs back to an earlier stage, with their label.
 */
const KIND_STYLE: Record<NonNullable<Pipeline["stages"][number]["kind"]>, string> = {
  model: "border-accent/60 text-accent-text",
  tool: "border-mint/60 text-mint-text",
  human: "border-violet/70 text-violet",
  data: "border-ink-faint text-ink-soft",
  gate: "border-accent text-accent-text",
  io: "border-line-strong text-ink-soft",
};

export function PipelineDiagram({ pipeline }: { pipeline: Pipeline }) {
  const n = pipeline.stages.length;
  const index = new Map(pipeline.stages.map((s, i) => [s.id, i] as const));
  const loops = pipeline.edges.filter((e) => e.kind === "loop" && e.from !== e.to && index.has(e.from) && index.has(e.to));
  const step = 1.1;
  const span = loops.length ? "2.4rem" : "0rem";

  return (
    <figure className="my-10 rounded-[var(--r-xl)] border border-line bg-surface p-5 sm:p-6">
      {pipeline.title ? (
        <figcaption className="kicker mb-5 text-ink-soft">
          Architecture · <span className="text-ink">{pipeline.title}</span>
        </figcaption>
      ) : null}
      <div tabIndex={0} role="region" aria-label="Architecture diagram" className="overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text">
        <div
          className="relative flex min-w-[40rem] flex-col items-center"
          style={{ "--pipeline-steps": n, "--pipeline-step": `${step}s`, marginBottom: span } as React.CSSProperties}
        >
          <ol className="flex w-full items-stretch justify-between gap-1">
            {pipeline.stages.map((stage, i) => (
              <li
                key={stage.id}
                className="pipeline-stage relative flex min-w-[5.6rem] flex-1 flex-col items-center px-0.5 text-center"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span
                  className={`relative z-10 inline-flex w-full flex-col items-center rounded-2xl border bg-raised px-2 py-3 ${KIND_STYLE[stage.kind]}`}
                >
                  <span className="kicker text-[0.6rem] uppercase text-ink-faint">{stage.kind}</span>
                  <span className="mt-0.5 text-[0.95rem] font-semibold leading-tight text-ink">{stage.label}</span>
                  {stage.detail ? (
                    <span className="mt-1 font-mono text-[0.68rem] leading-snug text-ink-faint">{stage.detail}</span>
                  ) : null}
                </span>
                {i < n - 1 ? (
                  <span aria-hidden="true" className="pipeline-arrow absolute top-[38%] right-0 z-0 h-px w-[calc(100%-1.5rem)] translate-x-full bg-line-strong">
                    <span className="absolute -right-px -top-[3px] size-[7px] rotate-45 border-r border-t border-line-strong" />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          {loops.map((loop, k) => {
            const from = index.get(loop.from) ?? 0;
            const to = index.get(loop.to) ?? 0;
            const left = (Math.min(from, to) + 0.5) / n;
            const right = (Math.max(from, to) + 0.5) / n;
            const top = `calc(100% + 0.75rem + ${k} * 1.05rem)`;
            return (
              <div
                key={`${loop.from}-${loop.to}`}
                className="pointer-events-none absolute inset-x-0"
                style={{ top, height: "1.05rem" } as React.CSSProperties}
                aria-hidden="true"
              >
                <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path
                    d={`M ${right * 100} 0 C ${right * 100} 70, ${left * 100} 70, ${left * 100} 8`}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.3"
                    strokeDasharray="4 5"
                    vectorEffect="non-scaling-stroke"
                    className="pipeline-loop"
                  />
                </svg>
                <span
                  className="absolute top-0 size-2 -translate-x-1/2 -translate-y-px rotate-[135deg] border-r border-t border-accent"
                  style={{ left: `${left * 100}%` }}
                />
                {loop.label ? (
                  <span
                    className="absolute top-[0.55rem] -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/50 bg-surface px-2 py-0.5 font-mono text-[0.66rem] text-accent-text"
                    style={{ left: `${(left + right) * 50}%` }}
                  >
                    {loop.label}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        @keyframes pipeline-light {
          0%, 100% { box-shadow: 0 0 0 0 transparent; }
          8% { box-shadow: 0 0 0 3px var(--accent-soft); }
          26% { box-shadow: 0 0 0 3px transparent; }
        }
        html.js:not(.no-motion) .pipeline-stage > span { animation: pipeline-light calc(var(--pipeline-steps) * var(--pipeline-step)) ease-in-out infinite; animation-delay: calc(var(--i) * var(--pipeline-step)); }
        @keyframes loop-dash { to { stroke-dashoffset: -18; } }
        html.js:not(.no-motion) .pipeline-loop { animation: loop-dash 1.4s linear infinite; }
      `}</style>
    </figure>
  );
}
