"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { navItems } from "@/lib/site";

/**
 * CommandPalette -- v1.0.4. The one piece of JavaScript this site
 * ships for navigation: Ctrl+K (or Cmd+K on Apple) opens a
 * keyboard-first jump menu over the whole site. Pattern borrowed
 * from the sites this design studies (brittanychiang.com's ⌘K
 * palette; rauno.me's keyboard-first craft) -- implemented with
 * zero dependencies: a <dialog>-free inline overlay, focus trapped
 * in the input, Escape closes, Enter navigates.
 *
 * Accessibility: role="dialog" + aria-modal, focus moves into the
 * input on open and returns to the toggle button on close, and the
 * overlay is keyboard-reachable without a pointer. Reduced motion:
 * no animation at all (it is a utility, not decoration).
 */
type Command = {
  id: string;
  label: string;
  hint: string;
  href: string;
};

const HINTS: Record<string, string> = {
  Home: "the front page",
  Work: "selected case studies",
  Capabilities: "what I build, in detail",
  Journal: "engineering notes",
  About: "the engineer behind it",
  "Résumé": "printable record",
  Contact: "direct channels",
};

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const commands: Command[] = useMemo(
    () =>
      navItems.map((item) => ({
        id: item.href,
        label: item.label,
        hint: HINTS[item.label] ?? "page",
        href: item.href,
      })),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Open/close plumbing. The listener is on window so the palette is
  // openable from anywhere; Escape is handled at the overlay level.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // Synchronizing with the DOM (focus) is an external system -- the
    // intended use of an effect. The query reset is queued to a
    // microtask so no setState runs synchronously inside the effect
    // body (cascading-render guard).
    if (open) {
      const id = window.setTimeout(() => {
        setQuery("");
        setActive(0);
        inputRef.current?.focus();
      }, 0);
      return () => window.clearTimeout(id);
    }
    toggleRef.current?.focus();
  }, [open]);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[active]) {
      go(filtered[active].href);
    }
  }

  return (
    <>
      {/* Visible trigger: a small, quiet mono button in the corner of
          every page. aria-expanded tells assistive tech the state. */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="cmdk-trigger"
        title="Command menu (Ctrl+K)"
      >
        <span aria-hidden="true">⌘</span> K
      </button>

      {open ? (
        <div
          className="cmdk-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="cmdk-panel"
          >
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Go to…"
              className="cmdk-input"
              aria-label="Search pages"
              autoComplete="off"
              spellCheck={false}
            />
            <ul className="cmdk-list" role="listbox">
              {filtered.map((c, i) => (
                <li key={c.id} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    className={`cmdk-item ${i === active ? "is-active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(c.href)}
                  >
                    <span className="cmdk-item__label">{c.label}</span>
                    <span className="cmdk-item__hint">{c.hint}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 ? (
                <li className="cmdk-empty">No matching page.</li>
              ) : null}
            </ul>
            <p className="cmdk-foot">
              ↑↓ navigate · ⏎ open · esc close
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
