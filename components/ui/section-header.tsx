import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/components/ui/app-link";
import { ArrowRight } from "@/components/ui/icons";

/**
 * SectionHeader — the consistent top of a section: a mono eyebrow with an
 * index ("01 — Selected work"), a display-size title, an optional lede and an
 * optional "see all" link on the right.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  href,
  linkLabel,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal>
      <header className="border-t border-line pt-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="kicker">
              <span className="text-accent-text">{index}</span>
              <span className="mx-2 text-ink-faint">·</span>
              {eyebrow}
            </p>
          <h2 className="display mt-3 text-[2.25rem] text-ink sm:text-5xl">{title}</h2>
          {lede ? (
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">{lede}</p>
          ) : null}
        </div>
        {href && linkLabel ? (
          <AppLink
            href={href}
            className="group inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {linkLabel}
            <span className="arrow transition-transform duration-200 group-hover:translate-x-1">
              <ArrowRight style={{ fontSize: "1.1em" }} />
            </span>
          </AppLink>
        ) : null}
      </div>
      </header>
    </Reveal>
  );
}
