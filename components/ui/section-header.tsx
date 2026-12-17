/**
 * SectionHeader -- the numbered rule that stamps every section on the
 * site (01 / WORK, 02 / JOURNAL, ...). This is the single most
 * identity-carrying component: it makes pages read like a drawing
 * sheet's index rather than a marketing page.
 */
export function SectionHeader({
  numeral,
  label,
  href,
  linkLabel,
}: {
  numeral: string;
  label: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="section-rule">
      <span className="numeral">{numeral}</span>
      <span className="label">{label}</span>
      {href && linkLabel ? (
        <a
          href={href}
          className="ms-auto font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-blue"
        >
          {linkLabel} →
        </a>
      ) : null}
    </div>
  );
}
