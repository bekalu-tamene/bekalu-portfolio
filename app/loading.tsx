/**
 * Route-level loading skeleton (app/loading.tsx). Shown while a
 * server component streams. Static-generated pages rarely hit it,
 * but it is the correct global default: a quiet structural hint in
 * the site's own language -- a hairline that "draws" itself.
 */
export default function Loading() {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-(--container-page) scroll-mt-24 px-6 py-16 md:py-20"
      aria-busy="true"
      aria-live="polite"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-gold">
        Loading
      </p>
      <div className="mt-6 h-10 w-72 max-w-full border-b border-line-strong" />
      <div className="mt-8 space-y-3">
        <div className="h-4 w-full max-w-xl border-b border-line" />
        <div className="h-4 w-3/4 max-w-lg border-b border-line" />
      </div>
      <span className="sr-only">Content is loading…</span>
    </main>
  );
}
