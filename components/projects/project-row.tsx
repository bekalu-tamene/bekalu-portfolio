import Link from "next/link";
import Image from "next/image";

/**
 * ProjectRow -- one project as an index row, not a card. The whole
 * row is clickable via a stretched overlay link; the visible anchor
 * inside is the accessible name for keyboards and screen readers.
 *
 * Layout (desktop): numeral / title+summary / status+timeline / tags
 * stacked on the end. Mobile collapses to two clean lines.
 */
export function ProjectRow({
  index,
  slug,
  title,
  summary,
  status,
  timeline,
  tags,
  image,
  dataTags,
}: {
  index: number;
  slug: string;
  title: string;
  summary: string;
  status: string;
  timeline: string;
  tags: string[];
  image?: string;
  dataTags?: string;
}) {
  const numeral = String(index + 1).padStart(2, "0");
  return (
    <li className="index-row" data-tags={dataTags ?? tags.join(" ")}>
      <div className="flex items-baseline gap-4 md:gap-6">
        <span className="row-marker shrink-0" aria-hidden="true">
          {numeral}
        </span>
        {/* v1.0.4: the case-study cover -- the placeholder blueprint
            SVG until a real image replaces the file. Fixed 88x66
            thumb keeps the row rhythm; the row itself stays a
            table-of-contents line, not a card. */}
        <Link
          href={`/work/${slug}`}
          className="work-thumb-link shrink-0"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={image ?? `/images/${slug}.svg`}
            alt=""
            width={88}
            height={66}
            className="work-thumb"
          />
        </Link>
        <div className="min-w-0">
          <Link
            href={`/work/${slug}`}
            className="row-title font-display text-xl font-bold text-ice transition-colors duration-fast md:text-2xl"
          >
            {title}
          </Link>
          <p className="mt-2 max-w-(--container-prose) text-sm leading-relaxed text-muted md:text-base">
            {summary}
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">
            {status} <span className="text-gold">/</span> {timeline}
            <span className="text-gold"> /</span> {tags.join(", ")}
          </p>
        </div>
        <span
          className="row-marker ms-auto hidden shrink-0 md:block"
          aria-hidden="true"
        >
          →
        </span>
      </div>
    </li>
  );
}
