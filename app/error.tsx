"use client";

import { useEffect } from "react";
import { AppLink } from "@/components/ui/app-link";

/**
 * Route-segment error boundary. In development the server's message is shown
 * verbatim so a content problem is visible in the browser (which file, what to
 * change); in production only the generic recovery is shown.
 */
export default function Error({ error, retry }: { error: unknown & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // Next types the prop loosely; read the fields defensively.
  const err = (error ?? {}) as { digest?: string; name?: string; message?: string };
  const message = typeof err.message === "string" ? err.message : typeof error === "string" ? error : "";
  const isContent = err.name === "ContentError";

  return (
    <main id="main" tabIndex={-1} className="page-pad relative">
      <div className="mx-auto flex min-h-[60vh] w-full max-w-[80rem] flex-col justify-center px-5 sm:px-8">
        <p className="display text-[7rem] leading-none text-accent-text sm:text-[10rem]">500</p>
        <h1 className="display mt-2 max-w-3xl text-[2.25rem] text-ink sm:text-5xl">
          This page hit <span className="accent-word">an error</span>.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          {isContent
            ? "A content file could not be read. The server message below says which file and what to change."
            : "Something went wrong while rendering this page. Nothing was lost. Try again, or head back to safe ground."}
        </p>
        {process.env.NODE_ENV !== "production" && message ? (
          <pre className="mt-6 max-w-3xl overflow-x-auto rounded-[var(--r-lg)] border border-line bg-surface p-4 text-left font-mono text-[0.8rem] leading-relaxed text-ink-soft">
            {message}
          </pre>
        ) : null}
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <button type="button" onClick={retry} className="btn btn-primary">
              Try again
            </button>
          </li>
          <li>
            <AppLink href="/" className="btn btn-ghost">
              Home
            </AppLink>
          </li>
        </ul>
      </div>
    </main>
  );
}
