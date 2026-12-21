import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects, getAllArticles } from "@/lib/content/registry";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Bekalu Tamene designs and builds intelligent systems, agentic applications, and automation. Selected work, engineering journal, and capabilities.",
};

export default async function HomePage() {
  const [projects, articles] = await Promise.all([
    getAllProjects(),
    getAllArticles(),
  ]);
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const recentArticles = articles.slice(0, 2);

  return (
    <main id="main" className="scroll-mt-24">
      {/* -- 01 · Hero. Phase 5 replaces the WebGL Intelligence Core
             with a pure-CSS/SVG "signal ring" -- the same brand idea
             (a nucleus connected to satellite modules) expressed in
             strokes and gradients instead of meshes. It weighs zero
             kilobytes of JS, needs no WebGL fallback tree, respects
             prefers-reduced-motion automatically (pure CSS), and can
             never cause a layout shift: it is sized by the box model
             like any other element. */}
      <section className="hero-section relative overflow-hidden border-b border-line">
        <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="mx-auto grid w-full max-w-(--container-page) items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1.2fr_1fr]">
          <div className="hero-copy">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
              {site.role} <span className="text-muted">/</span> {site.location}
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-ice md:text-7xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              I design and build <span className="text-ice">intelligent
              systems</span>, agentic applications, and automation --
              engineered end to end, with the reasoning visible.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
              {site.specializations.map((s) => (
                <li key={s}>
                  <span className="text-gold">/</span> {s}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                href="/work"
                className="btn-primary group relative overflow-hidden"
              >
                <span className="btn-primary-fill" aria-hidden="true" />
                <span className="relative z-(--z-content)">Explore my work</span>
              </Link>
              <Link
                href="/contact"
                className="btn-outline group"
              >
                Contact me
              </Link>
            </div>
          </div>

          {/* Signal ring: animated nucleus + orbiting module nodes.
              Pure CSS transforms on inline SVG; aria-hidden because it
              is decoration, not information.
              Sizing note: w-full is REQUIRED. Grid items with mx-auto
              (auto margins) do not stretch -- they shrink-wrap to their
              content, and this visual's content is entirely
              position:absolute children (inset: 0), which contribute
              zero intrinsic size. Without an explicit width the ring
              collapses to 0x0 (verified in the Phase 5 browser audit). */}
          <div className="hero-visual mx-auto hidden w-full max-w-md lg:block" aria-hidden="true">
            <div className="signal-ring">
              <div className="signal-ring__core">
                <span className="signal-ring__dot" />
              </div>
              <div className="signal-ring__orbit signal-ring__orbit--1">
                <span className="signal-ring__module" data-hue="1" />
              </div>
              <div className="signal-ring__orbit signal-ring__orbit--2">
                <span className="signal-ring__module" data-hue="2" />
              </div>
              <div className="signal-ring__orbit signal-ring__orbit--3">
                <span className="signal-ring__module" data-hue="3" />
              </div>
              <div className="signal-ring__orbit signal-ring__orbit--4">
                <span className="signal-ring__module" data-hue="4" />
              </div>
              <svg className="signal-ring__links" viewBox="0 0 200 200" fill="none">
                <line x1="100" y1="100" x2="100" y2="14" className="signal-link" />
                <line x1="100" y1="100" x2="182" y2="72" className="signal-link" />
                <line x1="100" y1="100" x2="154" y2="176" className="signal-link" />
                <line x1="100" y1="100" x2="46" y2="176" className="signal-link" />
              </svg>
            </div>
          </div>
        </div>
        <div className="hero-meta font-mono text-[10px] uppercase tracking-[0.3em] text-muted/70">
          <span>sys.status</span>
          <span className="hero-meta__pulse" aria-hidden="true" />
          <span>online</span>
        </div>
      </section>

      <div className="mx-auto w-full max-w-(--container-page) px-6">
        {/* -- 02 · Selected work: featured projects as index rows. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader
              numeral="01"
              label="Selected Work"
              href="/work"
              linkLabel="All projects"
            />
            <ul className="mt-4">
              {featured.map((project, i) => (
                <li key={project.slug} className="index-row">
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="row-marker shrink-0" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/work/${project.slug}`}
                        className="row-title font-display text-xl font-bold text-ice transition-colors duration-fast md:text-2xl"
                      >
                        {project.title}
                      </Link>
                      <p className="mt-2 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
                        {project.summary}
                      </p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">
                        {project.status} <span className="text-gold">/</span>{" "}
                        {project.timeline}
                        <span className="text-gold"> /</span>{" "}
                        {project.tags.join(", ")}
                      </p>
                    </div>
                    <span
                      className="row-marker ms-auto hidden shrink-0 md:block"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* -- 03 · What I build: the three specializations. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader numeral="02" label="What I Build" />
            <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
              {[
                {
                  title: "Intelligent Systems",
                  body: "Systems that observe, model, and act on real-world signals -- with baselines, anomaly logic, and evidence you can inspect.",
                },
                {
                  title: "Agentic AI",
                  body: "Multi-step agents that plan, use tools, and synthesize output under guardrails -- with audit trails a human can actually verify.",
                },
                {
                  title: "Automation",
                  body: "Pipelines that remove repetitive work: intake, research, qualification, and workflow execution, with human approval gates.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-navy p-6 md:p-8">
                  <p className="font-mono text-xs uppercase tracking-widest text-gold">
                    {item.title}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* -- 04 · Approach: how the work is done. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader numeral="03" label="Engineering Approach" />
            <ol className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Model the domain first",
                  body: "Understand the process, its rhythms, and its failure modes before writing the system that watches it.",
                },
                {
                  step: "02",
                  title: "Build for inspection",
                  body: "Every agent decision leaves evidence: plans, citations, audit trails. Systems that expose their reasoning earn trust.",
                },
                {
                  step: "03",
                  title: "Gate the automation",
                  body: "Autonomy runs inside explicit budgets, guardrails, and approval gates. Confidence comes from constraints, not bravado.",
                },
              ].map((item) => (
                <li key={item.step} className="bg-navy p-6 md:p-8">
                  <p className="font-mono text-xs text-gold">{item.step}</p>
                  <p className="mt-3 font-display text-lg font-bold text-ice">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* -- 05 · Journal preview. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader
              numeral="04"
              label="Engineering Journal"
              href="/journal"
              linkLabel="All articles"
            />
            <ul className="mt-4">
              {recentArticles.map((article, i) => (
                <li key={article.slug} className="index-row">
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="row-marker shrink-0" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/journal/${article.slug}`}
                        className="row-title font-display text-xl font-bold text-ice transition-colors duration-fast md:text-2xl"
                      >
                        {article.title}
                      </Link>
                      <p className="mt-2 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
                        {article.summary}
                      </p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">
                        {article.date}
                        {article.readingTime ? (
                          <>
                            <span className="text-gold"> /</span>{" "}
                            {article.readingTime} min
                          </>
                        ) : null}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* -- 06 · About preview. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader numeral="05" label="About" href="/about" linkLabel="Profile" />
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <p className="text-lg leading-relaxed text-muted">
                I am an AI Engineer in {site.location}, working across
                intelligent systems, agentic AI, and automation -- from
                research agents with verifiable audit trails to process
                intelligence platforms.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                I care about systems whose reasoning a human can check:
                evidence-grounded outputs, explicit guardrails, and
                engineering that stays maintainable as it grows.
              </p>
            </div>
          </section>
        </Reveal>

        {/* -- 07 · Contact finale. */}
        <Reveal>
          <section className="mt-20 border-t border-line pt-12 md:mt-28">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-gold">
                  {site.availability}
                </p>
                <p className="mt-3 font-display text-3xl font-bold leading-tight text-ice md:text-4xl">
                  Have a system in mind?
                </p>
                <p className="mt-3 max-w-md text-muted">
                  {site.tagline}
                </p>
              </div>
              <Link
                href="/contact"
                className="btn-outline group"
              >
                Start a conversation
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
