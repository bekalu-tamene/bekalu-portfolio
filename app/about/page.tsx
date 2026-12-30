import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/ui/page-shell";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { CopyButton } from "@/components/ui/copy-button";
import { ChannelIcon, ArrowUpRight } from "@/components/ui/icons";
import { about } from "@/lib/profile";
import { site, contactChannels, email } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is an AI Engineer in Addis Ababa building agentic systems, retrieval-grounded applications and full-stack AI products — agentic workflows, applied LLM engineering and intelligent automation.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title={
        <>
          I build AI that has to work <span className="accent-word">beyond</span> a demo.
        </>
      }
      lede={
        <span className="block">
          {about.lede.map((p, i) => (
            <span key={p} className={i === 0 ? "mb-4 block" : "block"}>
              {p}
            </span>
          ))}
        </span>
      }
    >
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="portrait-frame">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${site.name}`}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 380px, 100vw"
                fetchPriority="high"
                className="object-cover object-top"
              />
              <div className="portrait-shade" aria-hidden="true" />
              <div className="portrait-caption">
                <p className="display text-2xl">{site.name}</p>
                <p className="kicker mt-1 text-ink-soft">
                  {site.role} · {site.location.city}, {site.location.country}
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="kicker text-ink-faint">Focus</dt>
                <dd className="mt-1 text-ink">{about.focus}</dd>
              </div>
              <div>
                <dt className="kicker text-ink-faint">Education</dt>
                <dd className="mt-1 text-ink">{about.education}</dd>
              </div>
              <div>
                <dt className="kicker text-ink-faint">Availability</dt>
                <dd className="mt-1 flex items-start gap-2 text-ink">
                  <span className="dot-live mt-[0.45em]" />
                  <span>{site.availability}</span>
                </dd>
              </div>
              <div>
                <dt className="kicker text-ink-faint">Elsewhere</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {contactChannels.map((c) => (
                    <a key={c.key} href={c.href} target="_blank" rel="noopener noreferrer" className="chip hover:border-ink-soft hover:text-ink">
                      <ChannelIcon name={c.key} style={{ fontSize: "0.95rem" }} />
                      {c.label}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="kicker text-ink-faint">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${email}`} className="u-link text-ink">
                    {email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              <AppLink href="/work" className="btn btn-primary btn-sm">
                Explore my work
              </AppLink>
              <AppLink href="/resume" className="btn btn-ghost btn-sm">
                View résumé
              </AppLink>
            </div>
          </div>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          <Reveal as="section">
            <p className="kicker">
              <span className="text-accent-text">01</span>
              <span className="mx-2 text-ink-faint">·</span>
              My background
            </p>
            <div className="mt-5 space-y-5 text-[1.125rem] leading-relaxed text-ink-soft">
              {about.background.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section">
            <p className="kicker">
              <span className="text-accent-text">02</span>
              <span className="mx-2 text-ink-faint">·</span>
              What I&apos;ve been building
            </p>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
              I use projects to explore different engineering problems and turn what I learn into working applications.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {about.builds.map((b) => (
                <li key={b.title}>
                  <AppLink href={b.href} className="group flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-5 transition-colors hover:border-line-strong">
                    <span className="kicker flex items-center justify-between text-ink-faint">
                      {b.subtitle}
                      <span className="arrow-btn ml-2 size-7 text-sm">
                        <ArrowUpRight />
                      </span>
                    </span>
                    <span className="display mt-2 text-2xl text-ink transition-colors group-hover:text-accent-text">{b.title}</span>
                    <span className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{b.body}</span>
                  </AppLink>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">{about.buildsOutro}</p>
            <p className="mt-3">
              <AppLink href="/work" className="u-link text-ink">
                Explore the projects
              </AppLink>
            </p>
          </Reveal>

          <Reveal as="section">
            <p className="kicker">
              <span className="text-accent-text">03</span>
              <span className="mx-2 text-ink-faint">·</span>
              How I approach engineering
            </p>
            <ol className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {about.approach.map((p, i) => (
                <li key={p.title} className="border-t border-line pt-4">
                  <span className="num text-xs text-accent-text">0{i + 1}</span>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">{p.title}</h2>
                  <p className="mt-1.5 text-[0.97rem] leading-relaxed text-ink-soft">{p.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="section">
            <p className="kicker">
              <span className="text-accent-text">04</span>
              <span className="mx-2 text-ink-faint">·</span>
              What I&apos;m working toward
            </p>
            <div className="mt-5 space-y-5 text-[1.125rem] leading-relaxed text-ink-soft">
              {about.toward.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" className="rounded-[var(--r-xl)] border border-line bg-surface p-6 sm:p-8">
            <h2 className="display text-[1.9rem] text-ink sm:text-[2.4rem]">
              Let&apos;s build something <span className="accent-word text-accent-text">useful</span>.
            </h2>
            <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">{about.closing.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <AppLink href="/resume" className="btn btn-ghost">
                Read my résumé
              </AppLink>
              <AppLink href="/contact" className="btn btn-primary">
                Get in touch
              </AppLink>
              <CopyButton text={email} label={email} withIcon={false} />
            </div>
            <div className="mt-8 border-t border-line pt-5">
              <p className="display text-xl text-ink">{site.name}</p>
              <p className="kicker mt-1 text-ink-soft">{about.signoff.role}</p>
              <p className="mt-1 text-sm text-ink-soft">{about.signoff.location}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </PageShell>
  );
}
