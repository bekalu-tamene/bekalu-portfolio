/**
 * Tag -- a technical metadata chip. Reads as an engineering drawing's
 * part annotation: mono type, hairline border, no fill. Tags describe
 * content (a project's stack, an article's topic); they are never
 * interactive -- that is why they are spans, not links.
 */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-pill border border-line px-2.5 py-0.5 font-mono text-xs tracking-wider text-muted">
      {children}
    </span>
  );
}
