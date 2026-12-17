import Link from "next/link";

/**
 * ArticleRow -- the journal twin of ProjectRow. Same table-of-contents
 * language; the metadata line reads date / reading time / tags, the
 * way a technical publication's index would.
 */
export function ArticleRow({
  index,
  slug,
  title,
  summary,
  date,
  readingTime,
  tags,
}: {
  index: number;
  slug: string;
  title: string;
  summary: string;
  date: string;
  readingTime?: number;
  tags: string[];
}) {
  const numeral = String(index + 1).padStart(2, "0");
  return (
    <li className="index-row">
      <div className="flex items-baseline gap-4 md:gap-6">
        <span className="row-marker shrink-0" aria-hidden="true">
          {numeral}
        </span>
        <div className="min-w-0">
          <Link
            href={`/journal/${slug}`}
            className="row-title font-display text-xl font-bold text-ice transition-colors duration-fast md:text-2xl"
          >
            {title}
          </Link>
          <p className="mt-2 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
            {summary}
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">
            {date}
            {readingTime ? (
              <>
                <span className="text-gold"> /</span> {readingTime} min
              </>
            ) : null}
            <span className="text-gold"> /</span> {tags.join(", ")}
          </p>
        </div>
      </div>
    </li>
  );
}
