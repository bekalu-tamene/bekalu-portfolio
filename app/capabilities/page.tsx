import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { TableOfContents } from "@/components/ui/toc";
import { ArrowRight } from "@/components/ui/icons";
import { CAPABILITIES, TOOLKIT, BEYOND, APPLICATIONS, capabilitiesIntro } from "@/lib/capabilities";
import { getProjectIndex } from "@/lib/content/registry";
import { site, contactChannels } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description: `${site.name}'s AI engineering capabilities: LLM product engineering, agentic workflows, RAG and knowledge systems, evaluation, backend and data systems, AI security, full-stack development and production deployment.`,
  alternates: { canonical: "/capabilities" },
};

/** Section ids for the on-page index (ids are what rehype-slug would produce). */
const idOf = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const SECTIONS = [
  { id: "core-engineering-capabilities", label: "Core capabilities" },
  ...CAPABILITIES.map((c) => ({ id: idOf(c.title), label: c.title })),
  { id: "technical-toolkit", label: "Technical toolkit" },
  { id: "engineering-beyond-the-model", label: BEYOND.title },
  { id: "where-i-apply-these-capabilities", label: "Where I apply them" },
];

export default function CapabilitiesPage() {
  const projects = getProjectIndex();
  const hrefOf = (title: string) => {
    const p = projects.find((x) => x.title === title);
    return p ? `/work/${p.slug}` : "/work";
  };

  return (
    <PageShell eyebrow="Capabilities">
      <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,56rem)_15rem]">
        {/* on-page index */}
        <aside className="no-print hidden lg:order-1 lg:block">
          <div className="sticky top-24">
            <TableOfContents headings={SECTIONS.map((s) => ({ level: 2 as const, text: s.label, id: s.id }))} title="On this page" />
          </div>
        </aside>

        <div className="min-w-0 lg:order-2">
          {/* masthead */}
          <header className="pt-4 sm:pt-8">
            <p className="kicker">Capabilities</p>
            <h1 className="display mt-4 text-[2.75rem] text-ink sm:text-6xl lg:text-[4.5rem]">
              Engineering AI systems from <span className="accent-word">model</span> to product.
            </h1>
            <div className="mt-6 max-w-3xl space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">
              {capabilitiesIntro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </header>

          {/* core capabilities */}
          <section id="core-engineering-capabilities" aria-labelledby="core-title" className="mt-20 scroll-mt-28">
            <Reveal>
              <p className="kicker border-t border-line pt-6">
                <span className="text-accent-text">Core</span>
                <span className="mx-2 text-ink-faint">·</span>
                Engineering capabilities
              </p>
              <h2 id="core-title" className="display mt-3 text-[2rem] text-ink sm:text-[2.75rem]">
                Eight areas, <span className="accent-word">one</span> engineering standard.
              </h2>
            </Reveal>

            <div className="mt-12 space-y-16">
              {CAPABILITIES.map((cap) => (
                <Reveal key={cap.index} as="section">
                  <article id={idOf(cap.title)} className="scroll-mt-28">
                    <header className="grid gap-4 border-t border-line pt-6 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-8">
                      <span className="num display text-[2.6rem] leading-none text-accent-text sm:text-[3.25rem]">{cap.index}</span>
                      <div>
                        <h3 className="display display-sm text-[1.7rem] text-ink sm:text-[2.1rem]">{cap.title}</h3>
                        <p className="mt-2 text-[1rem] font-medium text-ink-soft">{cap.lede}</p>
                      </div>
                    </header>
                    <div className="mt-6 grid gap-6 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-8">
                      <span className="hidden sm:block" aria-hidden="true" />
                      <div>
                        <ul className="grid gap-x-10 gap-y-2.5 md:grid-cols-2">
                          {cap.items.map((item) => (
                            <li key={item} className="flex gap-3 text-[0.97rem] leading-relaxed text-ink-soft">
                              <span className="mt-[0.72em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="kicker mt-5 flex flex-wrap items-center gap-2 text-ink-faint">
                          Applied in
                          {cap.appliedIn.map((title) => (
                            <AppLink key={title} href={hrefOf(title)} className="chip transition-colors hover:border-accent hover:text-ink">
                              {title}
                              <ArrowRight className="text-[0.9em]" />
                            </AppLink>
                          ))}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* toolkit */}
          <section id="technical-toolkit" className="mt-24 scroll-mt-28">
            <Reveal>
              <p className="kicker border-t border-line pt-6">
                <span className="text-accent-text">Toolkit</span>
              </p>
              <h2 className="display mt-3 text-[2rem] text-ink sm:text-[2.75rem]">Technical Toolkit</h2>
              <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">
                Technologies I use across the design, development, testing, and deployment of my AI engineering projects.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-2">
              {TOOLKIT.map((g, i) => (
                <Reveal key={g.group} delay={i % 2} className="h-full">
                  <div className="h-full rounded-[var(--r-lg)] border border-line bg-surface p-5 sm:p-6">
                    <p className="kicker text-ink">{g.group}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {g.items.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* beyond the model */}
          <section id="engineering-beyond-the-model" className="mt-24 scroll-mt-28">
            <Reveal>
              <p className="kicker border-t border-line pt-6">
                <span className="text-accent-text">Approach</span>
              </p>
              <h2 className="display mt-3 text-[2rem] text-ink sm:text-[2.75rem]">{BEYOND.title}</h2>
              <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">{BEYOND.lede}</p>
            </Reveal>
            <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {BEYOND.items.map((p, i) => (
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

          {/* where I apply them */}
          <section id="where-i-apply-these-capabilities" className="mt-24 scroll-mt-28">
            <Reveal>
              <p className="kicker border-t border-line pt-6">
                <span className="text-accent-text">In practice</span>
              </p>
              <h2 className="display mt-3 text-[2rem] text-ink sm:text-[2.75rem]">Where I Apply These Capabilities</h2>
            </Reveal>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {APPLICATIONS.map((a) => (
                <Reveal key={a.title} as="li">
                  <AppLink href={a.href} className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="display w-40 shrink-0 text-[1.4rem] text-ink transition-colors group-hover:text-accent-text sm:text-[1.7rem]">
                      {a.title}
                    </span>
                    <span className="min-w-0 flex-1 text-[0.98rem] leading-relaxed text-ink-soft">{a.body}</span>
                    <span className="arrow-btn hidden size-9 shrink-0 self-center sm:inline-grid">
                      <ArrowRight />
                    </span>
                  </AppLink>
                </Reveal>
              ))}
            </ul>
            <Reveal>
              <p className="mt-8 text-[1.0625rem] leading-relaxed text-ink-soft">
                Explore the implementations, architecture, and technical decisions behind these projects.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <AppLink href="/work" className="btn btn-primary">
                  Explore Projects
                  <ArrowRight className="arrow text-[1.05em]" />
                </AppLink>
                {contactChannels
                  .filter((c) => c.key !== "facebook")
                  .map((c) => (
                    <a key={c.key} href={c.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      {c.label}
                    </a>
                  ))}
              </div>
              <div className="mt-14 border-t border-line pt-6">
                <p className="display text-2xl text-ink">
                  {site.name} — <span className="accent-word text-accent-text">AI Engineer</span>
                </p>
                <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
                  Building intelligent systems that connect models, data, and software engineering to solve practical problems.
                </p>
              </div>
            </Reveal>
          </section>
        </div>

        <div className="no-print hidden xl:block lg:order-3" aria-hidden="true" />
      </div>
    </PageShell>
  );
}
