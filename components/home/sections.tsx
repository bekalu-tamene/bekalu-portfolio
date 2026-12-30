import Image from "next/image";
import { site, email, contactChannels, heroStats } from "@/lib/site";
import { about, principles } from "@/lib/profile";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { Magnetic } from "@/components/ui/magnetic";
import { TiltCard } from "@/components/ui/tilt-card";
import { AgentGraph } from "@/components/home/agent-graph";
import { CountUp } from "@/components/ui/count-up";
import { CopyButton } from "@/components/ui/copy-button";
import { LocalTime } from "@/components/ui/local-time";
import { ArrowRight, ChannelIcon } from "@/components/ui/icons";
import { shortDate } from "@/lib/format";

/* ------------------------------------------------------------ */
/*  Graph exhibit — the interactive agent loop, framed properly   */
/* ------------------------------------------------------------ */

export function GraphExhibit() {
  return (
    <section aria-labelledby="loop-title" className="relative mx-auto mt-6 w-full max-w-[80rem] px-5 sm:mt-10 sm:px-8">
      <Reveal>
        <div className="overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface/60">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-line px-6 py-5 sm:px-8">
            <div>
              <p className="kicker">
                <span className="text-accent-text">Interactive</span>
                <span className="mx-2 text-ink-faint">·</span>
                The loop behind the work
              </p>
              <h2 id="loop-title" className="display mt-2 text-[1.6rem] text-ink sm:text-[2rem]">
                An agent loop you can <span className="accent-word">grab</span>.
              </h2>
            </div>
            <p className="kicker max-w-[17rem] text-right text-ink-faint">
              Drag any stage: it springs home. The pulses are real requests.
            </p>
          </div>
          <div className="px-3 pb-1 pt-2 sm:px-7">
            <AgentGraph />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Practice areas — what I build, each pointing at the evidence  */
/* ------------------------------------------------------------ */

const PRACTICE = [
  {
    index: "01",
    title: "Research intelligence",
    body: "Evidence-grounded answers over document corpora, with citations a human can open — and a critic that checks every claim before it ships.",
    evidence: [{ label: "ATLAS", href: "/work/atlas" }],
    accent: "var(--accent)" as string,
  },
  {
    index: "02",
    title: "Agentic workflows",
    body: "Human-supervised agents with budgets, approval gates and audit trails: autonomy that stops at every boundary a person should own.",
    evidence: [{ label: "OpsMesh", href: "/work/opsmesh" }],
    accent: "var(--mint)" as string,
  },
  {
    index: "03",
    title: "Automation & market intelligence",
    body: "Market-evidence pipelines and AI products built for local realities: payments, bandwidth and languages included.",
    evidence: [
      { label: "MarketPulse AI", href: "/work/marketpulse-ai" },
      { label: "UAT Prep Pro", href: "/work/uat-prep-pro" },
    ],
    accent: "var(--violet)" as string,
  },
];

export function PracticeAreas() {
  return (
    <section aria-labelledby="practice-title" className="mt-24 sm:mt-32">
      <Reveal>
        <header className="border-t border-line pt-6">
          <p className="kicker">
            <span className="text-accent-text">02</span>
            <span className="mx-2 text-ink-faint">·</span>
            What I build
          </p>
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
              <h3 id={i === 0 ? "practice-title" : undefined} className="display mt-2 text-[1.75rem] text-ink">
                {area.title}
              </h3>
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
/*  Proof strip — headline numbers, counted up on arrival        */
/* ------------------------------------------------------------ */

export function ProofStrip() {
  return (
    <Reveal className="mt-24 sm:mt-32">
      <section aria-label="Numbers from the repositories">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-xl)] border border-line bg-line md:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col bg-surface p-6 sm:p-7">
              {/* dt first in the DOM (valid definition list); visually the number leads */}
              <dt className="kicker order-2 mt-2 leading-snug text-ink-soft">{stat.label}</dt>
              <dd className="display order-1 text-[2.6rem] text-ink sm:text-[3.25rem]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </Reveal>
  );
}

/* ------------------------------------------------------------ */
/*  Approach — the principles behind the work                    */
/* ------------------------------------------------------------ */

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="mt-24 sm:mt-32">
      <Reveal>
        <header className="border-t border-line pt-6">
          <p className="kicker">
            <span className="text-accent-text">03</span>
            <span className="mx-2 text-ink-faint">·</span>
            How the work gets done
          </p>
          <h2 id="approach-title" className="display mt-3 max-w-3xl text-[2.25rem] text-ink sm:text-5xl">
            Constraints are what make an agent <span className="accent-word">deployable</span>.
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
/*  Journal preview                                              */
/* ------------------------------------------------------------ */

type ArticlePreview = { slug: string; title: string; summary: string; date: string; readingTime: number; tags: string[] };


export function JournalPreview({ articles }: { articles: ArticlePreview[] }) {
  return (
    <section aria-labelledby="journal-title" className="mt-24 sm:mt-32">
      <Reveal>
        <header className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">
              <span className="text-accent-text">04</span>
              <span className="mx-2 text-ink-faint">·</span>
              Engineering journal
            </p>
            <h2 id="journal-title" className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">
              Notes from the <span className="accent-word">build</span>
            </h2>
          </div>
          <AppLink href="/journal" className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink-soft hover:text-ink">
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
    <section aria-labelledby="about-title" className="mt-24 sm:mt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <TiltCard className="mx-auto max-w-sm lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 1024px) 360px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas/90 to-transparent p-5 pt-16">
                <p className="display text-2xl text-ink">{site.name}</p>
                <p className="kicker mt-1 text-ink-soft">
                  {site.role} · {site.location.city}
                </p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="kicker">
              <span className="text-accent-text">05</span>
              <span className="mx-2 text-ink-faint">·</span>
              About
            </p>
            <h2 id="about-title" className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">
              An engineer who wants to <span className="accent-word">see</span> the reasoning.
            </h2>
          </Reveal>
          {about.paragraphs.slice(0, 2).map((p, i) => (
            <Reveal key={p} delay={i + 1}>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={3}>
            <p className="kicker mt-8">How I work</p>
            <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-soft">
              Evidence before claims · ground first, generate second · guardrails are the product · build for inspection.
            </p>
          </Reveal>
          <Reveal delay={4}>
            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink href="/about" className="btn btn-ghost">
                More about me
                <ArrowRight className="arrow text-[1.05em]" />
              </AppLink>
              <AppLink href="/resume" className="btn btn-ghost">
                Résumé
              </AppLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ */
/*  Contact finale                                               */
/* ------------------------------------------------------------ */

export function ContactCta() {
  return (
    <section aria-labelledby="contact-title" className="relative mt-24 overflow-hidden border-t border-line sm:mt-32">
      <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_100%,black,transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-[-5%] h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="kicker flex items-center gap-2">
            <span className="dot-live" />
            {site.availability}
          </p>
          <h2 id="contact-title" className="display mt-5 max-w-5xl text-[2.75rem] text-ink sm:text-6xl lg:text-[6.25rem]">
            Let&apos;s build something <span className="accent-word text-accent-text">intelligent</span>.
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <AppLink href="/contact" className="btn btn-primary btn-lg">
                Start a conversation
                <ArrowRight className="arrow text-[1.05em]" />
              </AppLink>
            </Magnetic>
            <CopyButton text={email} label={email} buttonStyle />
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
          </ul>
          <p className="kicker mt-10 text-ink-faint">
            {site.location.city}, {site.location.country} · <LocalTime timeZone={site.location.timeZone} />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
