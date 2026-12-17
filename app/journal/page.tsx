import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/content/registry";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Engineering notes on intelligent systems, agentic AI, and automation by Bekalu Tamene.",
};

export default async function JournalIndexPage() {
  const articles = await getAllArticles();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-gold">
        Journal
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ice sm:text-5xl">
        Engineering Notes
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Field notes from building intelligent systems: what worked, what
        failed, and the reasoning in between.
      </p>

      <ul className="mt-12 space-y-8">
        {articles.map((article) => (
          <li key={article.slug} className="block">
            <Link
              href={`/journal/${article.slug}`}
              className="group block rounded-card border border-line bg-surface p-6 transition-colors duration-fast hover:border-blue"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-ice group-hover:text-blue">
                  {article.title}
                </h2>
                <time className="font-mono text-xs uppercase tracking-wider text-muted">
                  {article.date}
                </time>
              </div>
              <p className="mt-3 text-muted">{article.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-pill border border-line bg-elevated px-3 py-1 font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    {tag}
                  </span>
                ))}
                {article.readingTime ? (
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">
                    {article.readingTime} min read
                  </span>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
