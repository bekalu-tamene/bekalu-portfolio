"use client";

import Link from "next/link";

/**
 * Global error boundary (app/error.tsx). A client component by
 * necessity -- Next.js requires it to contain the reset action. When
 * a server component throws at request time, this is what the
 * visitor sees, with a "try again" action that re-renders the route.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[60vh] w-full max-w-(--container-page) scroll-mt-24 flex-col justify-center px-6 py-16"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-gold">
        500 <span className="text-muted">/</span> Fault in the build
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ice md:text-5xl">
        Something failed while rendering this page.
      </h1>
      <p className="mt-4 max-w-(--container-prose) text-muted">
        The error was contained: the rest of the site is unaffected.
        You can retry this page, or report the address if it repeats.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-card bg-gold px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-navy transition-colors duration-fast hover:bg-gold-strong"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-card border border-line-strong px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-ice transition-colors duration-fast hover:border-blue"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
