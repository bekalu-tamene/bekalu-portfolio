/**
 * TitleBlock -- the engineering-drawing title block that opens every
 * case study. Real drawings stamp their drawing number, scale,
 * material, and draftsman in a bordered grid at the sheet's corner;
 * a case study stamps role, timeline, status, and stack the same way.
 * This is the reusable case-study header the spec requires (s12):
 * every project page renders it from frontmatter -- no project gets
 * a bespoke header.
 */
export function TitleBlock({
  cells,
}: {
  cells: { label: string; value: string }[];
}) {
  return (
    <dl className="titleblock grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {cells.map((cell) => (
        <div key={cell.label} className="titleblock-cell">
          <dt className="font-mono text-xs uppercase tracking-widest text-muted">
            {cell.label}
          </dt>
          <dd className="mt-1.5 text-sm leading-snug text-ice">
            {cell.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
