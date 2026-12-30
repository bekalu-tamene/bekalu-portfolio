"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

type Item = {
  id: string;
  label: string;
  hint?: string;
  group: "Pages" | "Projects" | "Writing" | "Actions";
  href?: string;
  action?: () => void;
};

/**
 * CommandPalette — Ctrl/⌘ + K anywhere. Jumps to any page, project or article,
 * or flips the theme. Keyboard-first: arrows to move, Enter to choose, Esc to close.
 */
export function CommandPalette({ items }: { items: Item[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const withActions: Item[] = [
      ...items,
      {
        id: "theme",
        label: "Toggle dark / light theme",
        group: "Actions",
        action: () => document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click(),
      },
    ];
    if (!q) return withActions;
    return withActions
      .map((item) => {
        const label = item.label.toLowerCase();
        const score = label.startsWith(q) ? 0 : label.includes(q) ? 1 : (item.hint ?? "").toLowerCase().includes(q) ? 2 : -1;
        return { item, score };
      })
      .filter((r) => r.score >= 0)
      .sort((a, b) => a.score - b.score)
      .map((r) => r.item);
  }, [items, query]);

  function choose(item: Item) {
    setOpen(false);
    setQuery("");
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      document.documentElement.classList.add("vt-nav");
      window.setTimeout(() => document.documentElement.classList.remove("vt-nav"), 1400);
      router.push(item.href);
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search and jump"
      className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-[var(--scrim)] px-4 pt-[12vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="card w-full max-w-xl overflow-hidden">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => (a + 1) % Math.max(1, results.length));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => (a - 1 + Math.max(1, results.length)) % Math.max(1, results.length));
            } else if (e.key === "Enter") {
              e.preventDefault();
              const item = results[active];
              if (item) choose(item);
            }
          }}
          placeholder="Search pages, projects, writing…"
          aria-label="Search"
          aria-controls="palette-list"
          aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
          className="field rounded-b-none border-0 border-b text-lg shadow-none focus-visible:outline-none"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        <ul ref={listRef} id="palette-list" role="listbox" className="max-h-[56vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-ink-faint">Nothing matches &ldquo;{query}&rdquo;</li>
          ) : null}
          {results.map((item, i) => {
            const header = i === 0 || results[i - 1]?.group !== item.group ? item.group : null;
            return (
              <li key={item.id} role="option" aria-selected={i === active}>
                {header ? <p className="kicker px-3 pb-1 pt-3 text-ink-faint">{header}</p> : null}
                <button
                  id={`palette-${item.id}`}
                  type="button"
                  onClick={() => choose(item)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[0.95rem] ${
                    i === active ? "bg-accent-soft text-ink" : "text-ink-soft"
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {item.hint ? <span className="kicker shrink-0 pl-3 text-ink-faint">{item.hint}</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="kicker flex gap-4 border-t border-line px-4 py-2 text-ink-faint">
          <span>↑↓ move</span>
          <span>↵ open</span>
          <span>esc close</span>
        </p>
      </div>
    </div>
  );
}
