"use client";

import { useSyncExternalStore } from "react";

/**
 * Dark / light switch with a circular reveal on browsers that support the View
 * Transitions API; an instant swap everywhere else. The choice is remembered
 * in localStorage. The theme itself lives on <html data-theme="…"> and is
 * read here as an external store, so two toggles on one page always agree.
 */
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.getAttribute("data-theme") === "light";
const getServerSnapshot = () => false;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const isLight = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next = isLight ? "dark" : "light";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* private mode: the toggle still works for this page */
      }
    };
    const root = document.documentElement;
    const canReveal = typeof document.startViewTransition === "function" && !root.classList.contains("no-motion");
    if (canReveal) {
      const rect = event.currentTarget.getBoundingClientRect();
      root.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
      root.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);
      root.classList.add("theme-vt");
      const transition = document.startViewTransition(apply);
      transition.finished.finally(() => root.classList.remove("theme-vt"));
    } else {
      apply();
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      title={`Switch to ${isLight ? "dark" : "light"} theme`}
      data-theme-toggle
      className={`inline-grid size-10 place-items-center rounded-full border border-line text-ink transition-all duration-200 hover:border-line-strong hover:bg-accent-soft ${className}`}
    >
      {/* Sun while dark is active (click → light) */}
      <svg
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
        style={{ display: isLight ? "none" : "block" }}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* Moon while light is active (click → dark) */}
      <svg
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ display: isLight ? "block" : "none" }}
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
