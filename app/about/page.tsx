import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/ui/page-shell";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { TiltCard } from "@/components/ui/tilt-card";
import { CopyButton } from "@/components/ui/copy-button";
import { ChannelIcon } from "@/components/ui/icons";
import { about, principles } from "@/lib/profile";
import { site, contactChannels, email } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name}, ${site.role} · ${site.specialization}. Working principles, a year of public builds, and the writing behind them.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title={
        <>
          The engineer behind the <span className="accent-word">systems</span>.
        </>
      }
      lede={about.paragraphs[0]}
    >
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <TiltCard>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface">
                <Image
                  src="/images/portrait.jpg"
                  alt={`Portrait of ${site.name}`}
                  fill
                loading="eager"
                  sizes="(min-width: 1024px) 380px, 100vw"
                  fetchPriority="high"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas/95 to-transparent p-5 pt-20">
                  <p className="display text-2xl text-ink">{site.name}</p>
                  <p className="kicker mt-1 text-ink-soft">
                    {site.role} · {site.location.city}
                  </p>
                </div>
              </div>
            </TiltCard>

            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="kicker text-ink-faint">Focus</dt>
                <dd className="mt-1 text-ink">{site.specialization}</dd>
              </div>
              <div>
                <dt className="kicker text-ink-faint">Education</dt>
                <dd className="mt-1 text-ink">B.Sc. candidate, Mechanical Engineering — Addis Ababa University</dd>
              </div>
              <div>
                <dt className="kicker text-ink-faint">Availability</dt>
                <dd className="mt-1 flex items-center gap-2 text-ink">
                  <span className="dot-live" />
                  {site.availability}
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
                  <CopyButton text={email} label={email} />
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              <AppLink href="/work" className="btn btn-primary btn-sm">
                See the work
              </AppLink>
              <AppLink href="/resume" className="btn btn-ghost btn-sm">
                Résumé
              </AppLink>
            </div>
          </div>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          <Reveal as="section">
            <p className="kicker">
              <span className="text-accent-text">01</span>
              <span className="mx-2 text-ink-faint">·</span>
              The short version
            </p>
            <div className="mt-5 space-y-5 text-[1.125rem] leading-relaxed text-ink-soft">
              {about.paragraphs.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section">
            <p className="kicker">
              <span className="text-accent-text">02</span>
              <span className="mx-2 text-ink-faint">·</span>
              How I work
            </p>
            <ol className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {principles.map((p, i) => (
                <li key={p.title} className="border-t border-line pt-4">
                  <span className="num text-xs text-accent-text">0{i + 1}</span>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-[0.97rem] leading-relaxed text-ink-soft">{p.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

<Reveal as="section" className="border-t border-line pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="display max-w-md text-2xl text-ink sm:text-3xl">Want the full picture?</p>
              <div className="flex flex-wrap gap-3">
                <AppLink href="/resume" className="btn btn-ghost">
                  Read the résumé
                </AppLink>
                <AppLink href="/contact" className="btn btn-primary">
                  Get in touch
                </AppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </PageShell>
  );
}
