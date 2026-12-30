"use client";

import { useEffect, useRef } from "react";
import { navItems, site, contactChannels, email } from "@/lib/site";
import { AppLink } from "@/components/ui/app-link";
import { ChannelIcon, Close } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LocalTime } from "@/components/ui/local-time";

const LINKS = [...navItems, { href: "/contact", label: "Contact" }];

/**
 * Full-screen phone menu. Links stagger in from below when it opens; the
 * overlay is inert and unfocusable while closed. Esc closes it, and focus
 * returns to the menu button.
 */
export function MobileMenu({
  open,
  onClose,
  current,
}: {
  open: boolean;
  onClose: () => void;
  current: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    const t = window.setTimeout(() => first?.focus(), 60);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      ref={panelRef}
      className={`no-print fixed inset-0 z-[60] flex flex-col bg-canvas transition-[opacity,visibility] duration-500 ease-out lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex h-14 items-center justify-between px-4 pt-2 sm:px-6">
        <span className="kicker">{site.name}</span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-line-strong text-ink"
          >
            <Close style={{ fontSize: "1.2rem" }} />
          </button>
        </div>
      </div>
      <nav aria-label="Menu" className="flex flex-1 flex-col justify-center px-6">
        <ul className="space-y-1">
          {LINKS.map((item, i) => {
            const active = item.href === "/" ? current === "/" : current === item.href || current.startsWith(`${item.href}/`);
            return (
              <li
                key={item.href}
                className="border-b border-line"
                style={{
                  transition: "opacity 500ms var(--ease-out), transform 600ms var(--ease-out)",
                  transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(28px)",
                }}
              >
                <AppLink
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className="display flex items-center justify-between py-4 text-[2.75rem] text-ink"
                >
                  <span>{item.label}</span>
                  <span className="kicker text-ink-faint">0{i + 1}</span>
                </AppLink>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="flex flex-col gap-4 px-6 pb-8">
        <div className="flex items-center gap-2">
          {contactChannels.map((c) => (
            <a
              key={c.key}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.label} (opens in a new tab)`}
              className="grid size-11 place-items-center rounded-full border border-line-strong text-ink"
            >
              <ChannelIcon name={c.key} style={{ fontSize: "1.15rem" }} />
            </a>
          ))}
          <a href={`mailto:${email}`} className="btn btn-ghost btn-sm ml-auto">
            Email me
          </a>
        </div>
        <p className="kicker text-ink-faint">
          {site.location.city}, {site.location.country} · <LocalTime city="" timeZone={site.location.timeZone} />
        </p>
      </div>
    </div>
  );
}
