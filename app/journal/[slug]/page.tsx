import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllArticles, getArticle } from "@/lib/content/registry";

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

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-gold">
        Journal
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ice sm:text-5xl">
        {article.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
        <time>{article.date}</time>
        {article.readingTime ? <span>{article.readingTime} min read</span> : null}
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-pill border border-line bg-elevated px-3 py-1 text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mdx-body mt-10 max-w-[44rem]">{article.body}</div>

      <div className="mt-14">
        <Link
          href="/journal"
          className="font-mono text-sm uppercase tracking-wider text-muted transition-colors duration-fast hover:text-blue"
        >
          ← All articles
        </Link>
      </div>
    </main>
  );
}
