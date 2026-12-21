"use client";

import { useEffect, useState } from "react";

/**
 * TagFilter (v1.0.4) -- client-side tag filtering for /work. The
 * chip bar writes the active tag onto the LIST element as a data
 * attribute (data-active-tag), and CSS attribute selectors hide
 * non-matching rows:
 *
 *   ul[data-active-tag]:not([data-active-tag=""]) li.index-row
 *       { display: none }
 *   ...re-shown when the row's own data-tags attribute contains it.
 *
 * Implementation detail: rows carry data-tags="TagA TagB"; the CSS
 * below uses [data-tags~="X"] (whitespace word match) driven by the
 * ACTIVE attribute value injected into the selector via a <style>
 * element React renders -- a small, deterministic string, safe against
 * injection (it is one of the tag literals from our own content).
 *
 * Server markup is unchanged by any of this; the entire mechanism
 * runs after mount. JS disabled = full index visible.
 */

const ATTR = "data-active-tag";

export function TagFilter({ tags, counts }: { tags: string[]; counts: Record<string, number> }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const list = document.querySelector("ul.work-index");
    if (!list) return;
    if (active) list.setAttribute(ATTR, active);
    else list.setAttribute(ATTR, "");
  }, [active]);

  // CSS rule for the active tag (word-match on each row's data-tags).
  const selector = active
    ? `ul.work-index[data-active-tag]:not([data-active-tag=""]) li.index-row:not([data-tags~="${CSS.escape(active)}"]) { display: none; }`
    : "";

  return (
    <div className="tag-filter" role="group" aria-label="Filter projects by tag">
      {selector ? <style>{selector}</style> : null}
      <button
        type="button"
        className={`tag-chip ${active === null ? "is-active" : ""}`}
        aria-pressed={active === null}
        onClick={() => setActive(null)}
      >
        all
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          className={`tag-chip ${active === tag ? "is-active" : ""}`}
          aria-pressed={active === tag}
          onClick={() => setActive(active === tag ? null : tag)}
        >
          {tag} <span className="tag-chip__count">×{counts[tag] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
