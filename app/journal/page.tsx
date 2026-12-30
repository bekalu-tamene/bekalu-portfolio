import type { Metadata } from "next";
import Image from "next/image";
import { getArticleIndex } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { shortDate } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal",
  description: `An AI engineering journal by ${site.name}: agent security, citation honesty and evaluation, written from real builds, with sources.`,
  alternates: { canonical: "/journal" },
};

export default function JournalIndexPage() {
  const articles = getArticleIndex();
  const [featured, second] = articles;

  return (
    <PageShell
      eyebrow="Journal"
      title={
        <>
          Field notes on <span className="accent-word">building</span> intelligent systems.
        </>
      }
      lede="What the builds taught me: agent security, citation honesty, evaluation that runs for free. Every note is grounded in a repository and names its sources."
    >
      {articles.length > 0 ? (
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {[featured, second].map(
            (a, i) =>
              a ? (
                <Reveal key={a.slug} delay={i}>
                  <AppLink
                    href={`/journal/${a.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface transition-colors hover:border-ink-soft"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      {a.cover ? (
                        <Image
                          src={a.cover}
                          alt=""
                          fill
                          priority={i === 0}
                          sizes="(min-width: 1024px) 46vw, 92vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-raised" aria-hidden="true" />
                      )}
                      {i === 0 ? <span className="chip chip-accent absolute left-4 top-4">Latest</span> : null}
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <p className="kicker flex flex-wrap items-center gap-x-3 gap-y-1">
                        <time dateTime={a.date}>{shortDate(a.date)}</time>
                        <span className="text-ink-faint">·</span>
                        <span className="text-ink-faint">{a.readingTime} min read</span>
                      </p>
                      <h2 className="display mt-3 text-[1.7rem] leading-tight text-ink transition-colors group-hover:text-accent-text sm:text-[1.95rem]">
                        {a.title}
                      </h2>
                      <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-ink-soft">{a.summary}</p>
                      <p className="kicker mt-5 flex flex-wrap gap-x-2 gap-y-1 text-ink-faint">
                        {a.tags.slice(0, 4).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-text">
                        Read the note
                        <ArrowRight className="arrow text-[1.05em] transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </AppLink>
                </Reveal>
              ) : null,
          )}
        </div>
      ) : null}

      <Reveal>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[var(--r-xl)] border border-line bg-surface p-6 sm:p-8">
          <div>
            <p className="kicker text-accent-text">Follow along</p>
            <p className="display mt-2 text-[1.6rem] text-ink sm:text-3xl">New notes land here first.</p>
            <p className="mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
              Subscribe to the feed, or tell me what you are building. Good questions make good next notes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/feed.xml" className="btn btn-ghost">
              RSS feed
            </a>
            <AppLink href="/contact" className="btn btn-primary">
              Suggest a topic
              <ArrowUpRight className="arrow text-[1.05em]" />
            </AppLink>
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
