import type { ReactNode } from "react";

/**
 * PageShell — shared top of every inner page: eyebrow, title, lede, optional
 * aside (e.g. actions) and a consistent container width.
 */
export function PageShell({
  eyebrow,
  title,
  lede,
  aside,
  children,
  wide = false,
}: {
  eyebrow: string;
  /** Omit (and render your own masthead as an <h1>) when a page needs a custom header. */
  title?: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <main id="main" tabIndex={-1} className="page-pad relative">
      <div className={`mx-auto w-full px-5 sm:px-8 ${wide ? "max-w-[84rem]" : "max-w-[80rem]"}`}>
        {title === undefined ? null : (
        <header className="pt-4 sm:pt-8">
          <p className="kicker">{eyebrow}</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-4xl">
              <h1 className="display text-[2.75rem] text-ink sm:text-6xl lg:text-[4.5rem]">{title}</h1>
              {lede ? (
                <div className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">
                  {typeof lede === "string" ? <p>{lede}</p> : lede}
                </div>
              ) : null}
            </div>
            {aside ? <div className="no-print">{aside}</div> : null}
          </div>
        </header>
        )}
        {children}
      </div>
    </main>
  );
}
