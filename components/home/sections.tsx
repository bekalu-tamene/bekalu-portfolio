import Image from "next/image";
import { ViewTransition } from "react";
import { site, email, contactChannels, heroStats } from "@/lib/site";
import { about, principles, contribute } from "@/lib/profile";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { Magnetic } from "@/components/ui/magnetic";
import { TiltCard } from "@/components/ui/tilt-card";
import { AgentGraph } from "@/components/home/agent-graph";
import { CountUp } from "@/components/ui/count-up";
import { CopyButton } from "@/components/ui/copy-button";
import { LocalTime } from "@/components/ui/local-time";
import { StatusChip, ProjectLinks, type CardProject } from "@/components/projects/project-card";
import { ArrowRight, ChannelIcon, ArrowUpRight } from "@/components/ui/icons";
import { shortDate } from "@/lib/format";

/* ------------------------------------------------------------ */
/*  Selected work — the four systems, right after the hero      */
/* ------------------------------------------------------------ */

/** Card spans: a staggered 7/5 · 5/7 rhythm on desktop instead of a flat grid. */
export const WORK_SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function WorkHeader() {
  return (
    <header className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        <p className="kicker">
          <span className="text-accent-text">01</span>
          <span className="mx-2 text-ink-faint">·</span>
          Selected work
        </p>
        <h2 id="work-title" className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">
          Four systems. Different problems. <span className="accent-word">One</span> engineering standard.
        </h2>
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">
          Explore four projects I&apos;ve designed and built, from an industrial knowledge assistant to business
          workflow automation, retail intelligence, and exam preparation. Each case study explains my role,
          architecture, key engineering decisions, tests, limitations, and current status.
        </p>
      </div>
      <AppLink href="/work" className="group inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-medium text-ink-soft hover:text-ink">
        All projects
        <ArrowRight className="arrow text-[1.1em]" />
      </AppLink>
    </header>
  );
}

export function SelectedWorkCard({ project, span, i }: { project: CardProject & { highlights: string[] }; span?: string; i: number }) {
  const wide = i % 2 === 0;
  return (
    <Reveal delay={i % 2} className={`h-full ${span ?? ""}`} as="article">
      <div className="group flex h-full flex-col">
        <AppLink href={`/work/${project.slug}`} className="flex flex-1 flex-col">
          <div className="relative overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface shadow-card">
            <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
              <div className="relative aspect-[16/10] overflow-hidden">
                {project.cover ? (
                  <Image
                    src={project.cover}
                    alt={`${project.title} · interface preview`}
                    fill
                    sizes={wide ? "(min-width: 1024px) 56vw, (min-width: 768px) 46vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 768px) 46vw, 100vw"}
                    loading={i < 2 ? "eager" : "lazy"}
                    fetchPriority={i < 2 ? "high" : undefined}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : null}
              </div>
            </ViewTransition>
            <StatusChip project={project} className="absolute left-4 top-4 shadow-float" />
          </div>

          <div className="flex flex-1 flex-col px-1 pt-5">
            <p className="kicker text-ink-faint">{project.category ?? project.tags[0]}</p>
            <div className="mt-1 flex items-start justify-between gap-4">
              <h3 className="display text-[1.9rem] text-ink sm:text-[2.4rem]">{project.title}</h3>
              <span className="arrow-btn mt-1 shrink-0 text-[1.1rem]">
                <ArrowUpRight />
              </span>
            </div>
            <p className="mt-3 max-w-[46rem] text-[1rem] leading-relaxed text-ink-soft">{project.summary}</p>
            {project.highlights.length > 0 ? (
              <ul className={`mt-4 grid gap-x-6 gap-y-1.5 ${wide ? "sm:grid-cols-2" : ""}`}>
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[0.93rem] leading-snug text-ink-soft">
                    <span className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </AppLink>
        <ProjectLinks project={project} className="mt-5" />
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------ */
/*  Proof strip — numbers with their exact meaning, linked       */
/* ------------------------------------------------------------ */

export function ProofStrip() {
  return (
    <Reveal className="mt-24 sm:mt-28" as="section">
      <section aria-label="Numbers from the repositories" className="scroll-mt-28">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-xl)] border border-line bg-line md:grid-cols-4">
          {heroStats.map((stat) => (
            <li key={stat.label} className="group flex flex-col bg-surface p-6 transition-colors hover:bg-raised sm:p-7">
              <span className="display text-[2.6rem] text-ink sm:text-[3.25rem]">
                <CountUp to={stat.value} suffix={"suffix" in stat ? stat.suffix : ""} />
              </span>
              <span className="kicker mt-2 leading-snug text-ink-soft">{stat.label}</span>
              {stat.note ? <span className="mt-1.5 text-xs leading-snug text-ink-faint">{stat.note}</span> : null}
              <span className="mt-auto pt-3">
                <AppLink href={stat.href} className="kicker u-link text-ink-soft transition-colors group-hover:text-accent-text">
                  See the evidence
                  <ArrowRight className="ml-1 inline text-[0.95em]" />
                </AppLink>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}

/* ------------------------------------------------------------ */
/*  Practice areas — what I build, each pointing at the evidence */
/* ------------------------------------------------------------ */

const PRACTICE = [
  {
    index: "01",
    title: "Knowledge & Research Systems",
    body: "Document ingestion, semantic retrieval, and source-grounded answers that make technical and business information easier to access and verify.",
    evidence: [
      { label: "ATLAS", href: "/work/atlas" },
      { label: "MarketPulse AI", href: "/work/marketpulse-ai" },
    ],
    accent: "var(--accent)" as string,
  },
  {
    index: "02",
    title: "Agentic Workflows",
    body: "Tool-using AI systems with explicit state, defined permissions, execution budgets, human approval, and recoverable workflows.",
    evidence: [
      { label: "OpsMesh", href: "/work/opsmesh" },
      { label: "ATLAS", href: "/work/atlas" },
    ],
    accent: "var(--mint)" as string,
  },
  {
    index: "03",
    title: "Applied AI Products",
    body: "Full-stack applications that connect models, data, and software workflows to solve practical problems in business intelligence and education.",
    evidence: [
      { label: "MarketPulse AI", href: "/work/marketpulse-ai" },
      { label: "UAT Prep Pro", href: "/work/uat-prep-pro" },
    ],
    accent: "var(--violet)" as string,
  },
];

export function PracticeAreas() {
  return (
    <section aria-labelledby="practice-title" className="mt-24 sm:mt-28">
      <Reveal>
        <header className="border-t border-line pt-6">
          <p className="kicker">
            <span className="text-accent-text">What I build</span>
          </p>
          <h2 id="practice-title" className="display mt-3 max-w-3xl text-[2.25rem] text-ink sm:text-5xl">
            Three kinds of systems, <span className="accent-word">built</span> the same way.
          </h2>
        </header>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
        {PRACTICE.map((area, i) => (
          <Reveal key={area.title} delay={i} className="h-full">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-7">
              <svg viewBox="0 0 120 48" className="mb-8 h-12 w-full" aria-hidden="true">
                <g fill="none" stroke={area.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {i === 0 ? (
                    <>
                      <path d="M8 34h20M14 40h12M8 28h28" opacity=".55" />
                      <path d="M30 22a12 12 0 1 1 12 12" />
                      <path d="m36 30 6 6 12-12" />
                      <path d="M74 12h38M74 20h26M74 28h38M74 36h18" />
                      <circle cx="62" cy="24" r="3" fill={area.accent} stroke="none" />
                    </>
                  ) : null}
                  {i === 1 ? (
                    <>
                      <rect x="6" y="16" width="22" height="16" rx="4" />
                      <rect x="46" y="16" width="22" height="16" rx="4" />
                      <rect x="86" y="16" width="22" height="16" rx="4" />
                      <path d="M28 24h18M68 24h18" />
                      <path d="M57 32c0 8-6 10-11 10s-11-2-11-10" strokeDasharray="3 4" opacity=".7" />
                    </>
                  ) : null}
                  {i === 2 ? (
                    <>
                      <path d="M6 40 20 28l12 6 14-18 12 8 16-14 12 6" />
                      <circle cx="50" cy="16" r="3" fill={area.accent} stroke="none" />
                      <path d="M6 10h22" opacity=".55" />
                    </>
                  ) : null}
                </g>
              </svg>
              <p className="kicker text-accent-text">{area.index}</p>
              <h3 className="display mt-2 text-[1.75rem] text-ink">{area.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{area.body}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {area.evidence.map((e) => (
                  <li key={e.href}>
                    <AppLink href={e.href} className="chip transition-colors hover:border-accent hover:text-ink">
                      {e.label}
                      <ArrowRight className="text-[0.9em]" />
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Graph exhibit — the interactive ATLAS architecture           */
/* ------------------------------------------------------------ */

const ATLAS_LIVE = "https://atlas-1k7u.onrender.com/ui";

export function GraphExhibit() {
  return (
    <section aria-labelledby="loop-title" className="relative mx-auto mt-24 w-full max-w-[80rem] px-5 sm:mt-28 sm:px-8">
      <Reveal>
        <div className="overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface/60">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line px-6 py-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="kicker">
                <span className="text-accent-text">Interactive architecture</span>
                <span className="mx-2 text-ink-faint">·</span>
                ATLAS
              </p>
              <h2 id="loop-title" className="display mt-2 text-[1.6rem] text-ink sm:text-[2rem]">
                Inside ATLAS&apos;s <span className="accent-word">research</span> pipeline.
              </h2>
              <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
                Explore how ATLAS plans a query, retrieves relevant passages, synthesizes an evidence-linked
                response, and checks its claims before returning an answer.
              </p>
            </div>
            <a href={ATLAS_LIVE} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm no-print">
              Live ATLAS demo
              <ArrowUpRight className="text-[1.05em]" />
            </a>
          </div>
          <div className="px-3 pb-1 pt-2 sm:px-7">
            <AgentGraph />
          </div>
          <p className="border-t border-line px-6 py-3 text-[0.8rem] leading-relaxed text-ink-faint sm:px-8">
            Drag the stages to explore the architecture. This is an illustration, not a live execution: for a real
            execution trace, open the{" "}
            <a href={ATLAS_LIVE} target="_blank" rel="noopener noreferrer" className="u-link text-ink-soft hover:text-ink">
              live ATLAS demonstration
            </a>
            .
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Approach — the engineering decisions behind the work        */
/* ------------------------------------------------------------ */

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="mt-24 sm:mt-28">
      <Reveal>
        <header className="border-t border-line pt-6">
          <p className="kicker">
            <span className="text-accent-text">Engineering approach</span>
          </p>
          <h2 id="approach-title" className="display mt-3 max-w-3xl text-[2.25rem] text-ink sm:text-5xl">
            Engineering decisions that make AI <span className="accent-word">dependable</span>.
          </h2>
        </header>
      </Reveal>
      <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={i % 2} as="li" className="flex gap-5 border-t border-line pt-6">
            <span className="num text-sm text-accent-text">0{i + 1}</span>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Journal preview — the two notes                              */
/* ------------------------------------------------------------ */

export type ArticlePreview = { slug: string; title: string; summary: string; date: string; readingTime: number; tags: string[] };

export function JournalPreview({ articles }: { articles: ArticlePreview[] }) {
  return (
    <section aria-labelledby="journal-title" className="mt-24 sm:mt-28">
      <Reveal>
        <header className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">
              <span className="text-accent-text">Engineering journal</span>
            </p>
            <h2 id="journal-title" className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">
              Notes from the <span className="accent-word">build</span>
            </h2>
          </div>
          <AppLink href="/journal" className="group inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-medium text-ink-soft hover:text-ink">
            All writing
            <ArrowRight className="arrow text-[1.1em]" />
          </AppLink>
        </header>
      </Reveal>
      <ul className="mt-8">
        {articles.map((a, i) => (
          <Reveal key={a.slug} delay={i} as="li">
            <AppLink
              href={`/journal/${a.slug}`}
              className="group flex flex-col gap-3 border-b border-line py-6 transition-colors sm:flex-row sm:items-baseline sm:gap-8"
            >
              <time dateTime={a.date} className="num w-32 shrink-0 text-sm text-ink-faint">
                {shortDate(a.date)}
              </time>
              <div className="min-w-0 flex-1">
                <h3 className="display text-[1.5rem] text-ink transition-colors group-hover:text-accent-text sm:text-[1.9rem]">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-2 max-w-[52rem] text-[0.97rem] leading-relaxed text-ink-soft">{a.summary}</p>
              </div>
              <span className="kicker hidden w-24 shrink-0 text-ink-faint sm:block">{a.readingTime} min</span>
              <span className="arrow-btn hidden size-9 shrink-0 self-center sm:inline-grid">
                <ArrowRight />
              </span>
            </AppLink>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  About teaser                                                 */
/* ------------------------------------------------------------ */

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-title" className="mt-24 sm:mt-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <TiltCard className="mx-auto max-w-sm lg:mx-0">
            <div className="portrait-frame">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 1024px) 360px, 100vw"
                className="object-cover"
              />
              <div className="portrait-shade" aria-hidden="true" />
              <div className="portrait-caption">
                <p className="display text-2xl">{site.name}</p>
                <p className="kicker mt-1">
                  {site.role} · {site.location.city}
                </p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="kicker">
              <span className="text-accent-text">About</span>
            </p>
            <h2 id="about-title" className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">
              {about.teaser.heading}
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">{about.teaser.body}</p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink href="/about" className="btn btn-primary">
                More About Me
                <ArrowRight className="arrow text-[1.05em]" />
              </AppLink>
              <AppLink href="/resume" className="btn btn-ghost">
                View Résumé
              </AppLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Where I can contribute — practical problems visitors bring  */
/* ------------------------------------------------------------ */

export function Contribute() {
  return (
    <section aria-labelledby="contribute-title" className="mt-24 sm:mt-28">
      <Reveal>
        <header className="border-t border-line pt-6">
          <p className="kicker">
            <span className="text-accent-text">Where I can contribute</span>
          </p>
          <h2 id="contribute-title" className="display mt-3 max-w-3xl text-[2.25rem] text-ink sm:text-5xl">
            What I can help you <span className="accent-word">build</span>.
          </h2>
        </header>
      </Reveal>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contribute.map((c, i) => (
          <Reveal key={c.title} delay={i} as="li" className="h-full">
            <div className="flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6">
              <span className="num kicker text-accent-text">0{i + 1}</span>
              <h3 className="mt-3 text-[1.1rem] font-semibold tracking-tight text-ink">{c.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Contact finale                                               */
/* ------------------------------------------------------------ */

export function ContactCta() {
  return (
    <section aria-labelledby="contact-title" className="relative mt-24 overflow-hidden border-t border-line sm:mt-28">
      <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_100%,black,transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-[-5%] h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="kicker flex items-center gap-2">
            <span className="dot-live" />
            {site.availability}
          </p>
          <h2 id="contact-title" className="display mt-5 max-w-5xl text-[2.75rem] text-ink sm:text-6xl lg:text-[6.25rem]">
            Have a workflow <span className="accent-word text-accent-text">worth</span> improving?
          </h2>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">
            I&apos;m open to AI engineering opportunities, technical collaborations, and selected automation
            projects. If you&apos;re building an AI product or improving a real business process, let&apos;s talk
            about the problem.
          </p>
        </Reveal>
        <Reveal delay={1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <AppLink href="/contact" className="btn btn-primary btn-lg">
                Start a Conversation
                <ArrowRight className="arrow text-[1.05em]" />
              </AppLink>
            </Magnetic>
            <a href={`mailto:${email}`} className="btn btn-ghost btn-lg">
              Email Bekalu
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {contactChannels.map((c) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[0.95rem] text-ink-soft transition-colors hover:text-ink"
                >
                  <ChannelIcon name={c.key} style={{ fontSize: "1.15rem" }} />
                  <span className="u-link">{c.label}</span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <CopyButton text={email} label={email} withIcon={false} />
            </li>
          </ul>
          <p className="kicker mt-10 text-ink-faint">
            {site.location.city}, {site.location.country} · <LocalTime timeZone={site.location.timeZone} />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
