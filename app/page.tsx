import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllProjects, getAllArticles } from "@/lib/content/registry";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { Aurora } from "@/components/ui/aurora";
import { Spotlight } from "@/components/ui/spotlight";
import { KineticWord } from "@/components/ui/kinetic-word";
import { Magnetic } from "@/components/ui/magnetic";
import { TiltCard } from "@/components/ui/tilt-card";
import { site, heroStats, stackTicker, testimonials } from "@/lib/site";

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
    <main id="main" className="page-enter scroll-mt-24">
      {/* -- 01 · Hero. v1.0.5: the signature moment is the aurora —
             a slow-breathing gold/blue light field behind the
             blueprint grid (pure CSS, honors reduced-motion). The
             spotlight cursor and magnetic CTA live in the same zone.
             The framed portrait (v1.0.4) stays: swap
             public/images/profile.svg for a real photo. */}
      <section className="hero-section spotlight-zone relative overflow-hidden border-b border-line">
        <Aurora />
        <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Spotlight />
        <div className="mx-auto grid w-full max-w-(--container-page) items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1.2fr_1fr]">
          <div className="hero-copy">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
              {site.role} <span className="text-muted">/</span> {site.location}
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-ice md:text-7xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              I design and build <span className="text-ice">intelligent{" "}
              systems</span> — <KineticWord /> that plan, use tools, and
              act on real-world signals, with the reasoning visible.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
              {site.specializations.map((s) => (
                <li key={s}>
                  <span className="text-gold">/</span> {s}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-4">
              <Magnetic>
                <Link href="/work" className="btn-primary group relative overflow-hidden">
                  <span className="btn-primary-fill" aria-hidden="true" />
                  <span className="relative z-(--z-content)">Explore my work</span>
                </Link>
              </Magnetic>
              <Link href="/contact" className="btn-outline group">
                Contact me
              </Link>
            </div>
          </div>

          {/* Profile image: framed portrait placeholder (v1.0.4). The
              frame is structural; replace the SVG with a real photo. */}
          <div className="hero-visual mx-auto w-full max-w-md lg:block">
            <figure className="portrait-frame">
              <Image
                src="/images/profile.svg"
                alt="Portrait of Bekalu Tamene (placeholder)"
                width={480}
                height={560}
                priority
                className="portrait-frame__img"
              />
              <figcaption className="portrait-frame__caption font-mono">
                fig. 01 <span className="text-gold">/</span> the engineer
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="hero-meta font-mono text-[10px] uppercase tracking-[0.3em] text-muted/70">
          <span>sys.status</span>
          <span className="hero-meta__pulse" aria-hidden="true" />
          <span>online</span>
          <span className="ms-auto hidden sm:inline">press ⌘K to navigate</span>
        </div>
      </section>

      {/* -- 01b · Stats strip: counts up when scrolled into view. */}
      <Reveal>
        <div className="mx-auto w-full max-w-(--container-page) px-6 pt-10">
          <dl className="stats-strip grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-navy p-6">
                <dd className="font-display text-3xl font-bold text-ice md:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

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

        {/* -- 02b · Stack ticker: the tool line, one quiet marquee. */}
        <Reveal>
          <section className="mt-20 md:mt-28" aria-label="Current stack">
            <div className="stack-ticker" aria-hidden="true">
              <div className="stack-ticker__track">
                {[...stackTicker, ...stackTicker].map((item, i) => (
                  <span key={i} className="stack-ticker__item">
                    {item} <span className="text-gold">/</span>
                  </span>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* -- 03 · What I build: the three specializations, now tilt
                cards with a border-tracking glow. */}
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
                <div key={item.title} className="bg-navy">
                  <TiltCard className="h-full p-6 md:p-8">
                    <p className="font-mono text-xs uppercase tracking-widest text-gold">
                      {item.title}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </TiltCard>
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

        {/* -- 05b · Testimonials: placeholder rail, clearly marked. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader numeral="05" label="Field Notes" />
            <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
              {testimonials.map((t, i) => (
                <li key={i} className="bg-navy p-6 md:p-8">
                  <p className="font-display text-3xl leading-none text-gold" aria-hidden="true">
                    &ldquo;
                  </p>
                  <blockquote className="mt-2 text-sm leading-relaxed text-muted">
                    {t.quote}
                  </blockquote>
                  <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ice">
                    {t.author}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
                    {t.role}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-xs text-muted">
              [Testimonial placeholders -- replace quotes and attributions in
              lib/site.ts with real client feedback.]
            </p>
          </section>
        </Reveal>

        {/* -- 06 · About preview. */}
        <Reveal>
          <section className="mt-20 md:mt-28">
            <SectionHeader numeral="06" label="About" href="/about" linkLabel="Profile" />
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
