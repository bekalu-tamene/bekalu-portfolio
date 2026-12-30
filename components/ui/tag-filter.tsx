"use client";

import { useState, type ReactNode } from "react";

/**
 * TagFilter — chips across the top of an index. The rows themselves are
 * server-rendered children carrying `data-tags="a b c"`; the client only
 * toggles their visibility. Rows without `data-tags` are always visible.
 */
export function TagFilter({
  tags,
  counts,
  children,
  label = "Filter by topic",
}: {
  tags: string[];
  counts: Record<string, number>;
  children: ReactNode;
  label?: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  function select(tag: string | null) {
    setActive(tag);
    const root = document.querySelector("[data-filter-root]");
    if (!root) return;
    for (const row of root.querySelectorAll<HTMLElement>("[data-tags]")) {
      const rowTags = (row.dataset.tags ?? "").split(" ").filter(Boolean);
      row.hidden = tag !== null && !rowTags.includes(tag);
    }
    const region = document.querySelector<HTMLElement>("[data-filter-empty]");
    if (region) region.hidden = root.querySelector("[data-tags]:not([hidden])") !== null;
  }

  return (
    <div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={active === null}
          onClick={() => select(null)}
          className={`chip transition-colors ${active === null ? "chip-solid" : "hover:border-ink-soft hover:text-ink"}`}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={active === tag}
            onClick={() => select(tag)}
            className={`chip transition-colors ${active === tag ? "chip-solid" : "hover:border-ink-soft hover:text-ink"}`}
          >
            {tag}
            <span className="text-ink-faint">{counts[tag] ?? 0}</span>
          </button>
        ))}
      </div>
      {children}
      <p data-filter-empty hidden className="kicker mt-8">
        Nothing matches this filter yet.
      </p>
    </div>
  );
}
