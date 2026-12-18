import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects, getAllArticles } from "@/lib/content/registry";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";
import { IntelligenceCore } from "@/features/intelligence-core";
import type { NodeProject } from "@/features/intelligence-core/nodes";

/** Node accents within the brand's electric-blue range: each project
 *  gets its own shade, in registry (order-first) sequence. */
const nodeColors: string[] = ["#4a9eff", "#2f6fd4", "#7ec8ff", "#1f5fc0", "#9ad3ff"];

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
  // Scene nodes are the registry's projects -- a Phase 5 project
  // becomes a node with zero scene edits (spec s26: content-driven).
  const sceneProjects: NodeProject[] = projects.map((p, i) => ({
    slug: p.slug,
    title: p.title,
    color: nodeColors[i % nodeColors.length] ?? "#4a9eff",
  }));

  return (
    <main id="main" className="scroll-mt-24">
      {/* -- 01 · Hero: blueprint grid backdrop, name, role, one-line
             positioning, and the two spec-mandated CTAs. Phase 4 adds
             the Intelligence Core: the 3D scene overlays the grid,
             loads lazily (ssr:false), and yields to a static mark on
             reduced-motion / no-WebGL. Fixed-height reserved space --
             the scene can never cause layout shift (spec s28). */}
      <section className="relative overflow-hidden border-b border-line">
        {/* blueprint grid as its own masked BACKDROP layer -- the mask
            creates a compositing context that can swallow WebGL
            output, so the 3D canvas must NOT live inside it (verified
            in the Phase 4 runtime checks). Sibling, not child. */}
        <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[390px] opacity-35 md:inset-y-0 md:start-auto md:h-auto md:w-[56%] md:opacity-100">
          <div className="relative h-full w-full">
            <IntelligenceCore projects={sceneProjects} />
          </div>
        </div>
        <div className="mx-auto w-full max-w-(--container-page) px-6 py-24 md:py-36">
          <p className="hero-enter hero-enter--1 font-mono text-xs uppercase tracking-[0.25em] text-gold">
            {site.role} <span className="text-muted">/</span> {site.location}
          </p>
          <h1 className="hero-enter hero-enter--2 mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-ice md:text-7xl">
            {site.name}
          </h1>
          <p className="hero-enter hero-enter--3 mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            I design and build <span className="text-ice">intelligent
            systems</span>, agentic applications, and automation --
            engineered end to end, with the reasoning visible.
          </p>
          <ul className="hero-enter hero-enter--4 mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
            {site.specializations.map((s) => (
              <li key={s}>
                <span className="text-gold">/</span> {s}
              </li>
            ))}
          </ul>
          <div className="hero-enter hero-enter--5 mt-12 flex flex-wrap gap-4">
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
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-(--container-page) px-6">
        {/* -- 02 · Selected work: featured projects as index rows. */}
        <Reveal delay={0}>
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

        {/* -- 03 · What I build: the three specializations, stated as
               an engineer's scope, not a feature wall. */}
        <Reveal delay={70}>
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

        {/* -- 04 · Approach: how the work is done, as a numbered
               sequence -- an engineering procedure, not testimonials. */}
        <Reveal delay={120}>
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

        {/* -- 05 · Journal preview: latest articles, from the engine. */}
        <Reveal delay={80}>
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
        <Reveal delay={140}>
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

        {/* -- 07 · Contact finale: one quiet, direct invitation. */}
        <Reveal delay={100}>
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
              className="rounded-card border border-line-strong px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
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
