/**
 * PageShell -- the shared page scaffold. Every route renders its
 * content inside this one component, which fixes three things once:
 *
 *   1. Layout geometry (page container, generous top spacing, and
 *      the consistent eyebrow/title/lede opening rhythm).
 *   2. Semantic structure (a real <main> landmark, one h1 per page).
 *   3. Accessibility (skip link target for keyboard users).
 *
 * Pages pass a title, an eyebrow (the mono label above the title),
 * and an optional lede sentence -- so no page reinvents its header.
 */
export function PageShell({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-(--container-page) scroll-mt-24 px-6 pb-8 pt-16 md:pt-20"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-gold">
        {eyebrow}
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-ice md:text-5xl">
        {title}
      </h1>
      {lede ? (
        <p className="mt-4 max-w-(--container-prose) text-lg leading-relaxed text-muted">
          {lede}
        </p>
      ) : null}
      <div className="mt-12">{children}</div>
    </main>
  );
}
