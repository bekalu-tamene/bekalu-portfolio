import Link from "next/link";

const specializations = [
  "Intelligent Systems",
  "Agentic AI",
  "AI Automation",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-navy text-ice">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6">
        <p className="font-mono text-sm uppercase tracking-widest text-gold">
          AI Engineer
        </p>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-ice sm:text-7xl">
          BEKALU TAMENE
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          I design and build intelligent systems, agentic applications, and
          automation solutions. This site is being engineered one phase at a
          time — the foundation you are looking at is Phase 1.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {specializations.map((item) => (
            <li
              key={item}
              className="rounded-pill border border-line bg-elevated px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/work"
            className="rounded-card bg-gold px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
          >
            Explore my work
          </Link>
          <Link
            href="/contact"
            className="rounded-card border border-line-strong px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
          >
            Contact me
          </Link>
          {/* These routes are placeholder destinations until later phases
              build the real pages — they intentionally exercise Next.js
              routing and the default not-found boundary. */}
        </div>
      </div>
    </main>
  );
}
