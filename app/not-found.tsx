import Link from "next/link";

/**
 * Global not-found boundary (app/not-found.tsx). Covers unknown URLs
 * and notFound() calls from the [slug] routes. Stated in the site's
 * language: a drafting-table "sheet not found" note, with the two
 * useful escapes -- home and the work index.
 */
export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[60vh] w-full max-w-(--container-page) scroll-mt-24 flex-col justify-center px-6 py-16"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-gold">
        404 <span className="text-muted">/</span> Sheet not found
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ice md:text-5xl">
        This page is not on the drawing board.
      </h1>
      <p className="mt-4 max-w-(--container-prose) text-muted">
        The address is valid but the page does not exist -- it may have
        been renamed, or never drafted. Nothing is broken; you simply
        took a wrong turn in the index.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/"
          className="rounded-card border border-line-strong px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
        >
          Home
        </Link>
        <Link
          href="/work"
          className="rounded-card bg-gold px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
        >
          Browse the work
        </Link>
      </div>
    </main>
  );
}
