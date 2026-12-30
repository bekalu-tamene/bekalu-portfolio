"use client";

import { useEffect, useState } from "react";

type Heading = { level: 2 | 3; text: string; id: string };

/**
 * TableOfContents — sticky list of an article's or case study's headings.
 * The heading currently in view is highlighted; clicking scrolls smoothly.
 */
export function TableOfContents({ headings, title = "On this page" }: { headings: Heading[]; title?: string }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;
  return (
    <nav aria-label={title} className="no-print text-sm">
      <p className="kicker mb-3 text-ink-faint">{title}</p>
      <ol className="flex flex-col gap-0.5">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingInlineStart: h.level === 3 ? "0.9rem" : 0 }}>
            <a
              href={`#${h.id}`}
              className={`block border-l py-1 transition-colors ${
                active === h.id ? "border-accent text-ink" : "border-line-strong/60 text-ink-soft hover:text-ink"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
