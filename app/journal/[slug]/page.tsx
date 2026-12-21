import type { Metadata } from "next";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { BackToTop } from "@/components/ui/back-to-top";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllArticles, getArticle } from "@/lib/content/registry";
import { PageShell } from "@/components/ui/page-shell";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  // Prev/next across the chronological index (spec s14).
  const all = await getAllArticles();
  const i = all.findIndex((a) => a.slug === slug);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i < all.length - 1 ? all[i + 1] : null;

  return (
    <>
      <ReadingProgress />
      <PageShell eyebrow="Journal" title={article.title}>
      <p className="max-w-(--container-prose) font-medium leading-relaxed text-muted">
        {article.summary}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
        <time dateTime={article.date}>{article.date}</time>
        {article.readingTime ? <span>{article.readingTime} min read</span> : null}
        <span className="text-gold">/</span>
        <span>{article.tags.join(", ")}</span>
      </div>

      <div className="mdx-body mt-10 max-w-(--container-prose)">{article.body}</div>

      <nav
        aria-label="Article navigation"
        className="mt-16 grid border-t border-line pt-8 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/journal/${prev.slug}`}
            className="group me-4 border border-line p-4 transition-colors duration-fast hover:border-blue sm:col-start-1"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              ← Previous
            </p>
            <p className="mt-2 font-display text-lg font-bold text-ice group-hover:text-blue">
              {prev.title}
            </p>
          </Link>
        ) : (
          <p className="hidden sm:col-start-1 sm:block" aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/journal/${next.slug}`}
            className="group mt-4 border border-line p-4 text-end transition-colors duration-fast hover:border-blue sm:col-start-2 sm:mt-0"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Next →
            </p>
            <p className="mt-2 font-display text-lg font-bold text-ice group-hover:text-blue">
              {next.title}
            </p>
          </Link>
        ) : null}
      </nav>

      <div className="mt-12">
        <Link
          href="/journal"
          className="font-mono text-sm uppercase tracking-wider text-muted transition-colors duration-fast hover:text-blue"
        >
          ← All articles
        </Link>
      </div>
      </PageShell>
      <BackToTop />
    </>
  );
}
