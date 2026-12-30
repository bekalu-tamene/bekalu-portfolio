"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, site, contactChannels } from "@/lib/site";
import { AppLink } from "@/components/ui/app-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { GitHub, Menu } from "@/components/ui/icons";

/**
 * Floating pill header. It hides when scrolling down and returns when
 * scrolling up; it is anchored (never animated) during route transitions.
 * On phones the links move into a full-screen menu.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // ignore tiny jitters; hide only after 160px of downward travel
        if (y > last + 8 && y > 160) setHidden(true);
        else if (y < last - 4 || y < 160) setHidden(false);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const github = contactChannels.find((c) => c.key === "github");

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={`no-print fixed inset-x-0 top-2 z-50 flex justify-center px-3 transition-transform duration-300 ease-out sm:top-4 sm:px-6 ${
          hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div
          className={`flex h-14 w-full max-w-[64rem] items-center justify-between rounded-full border px-1.5 pl-3 transition-all duration-300 sm:px-2 sm:pl-5 ${
            scrolled ? "glass shadow-float" : "border-transparent bg-transparent"
          }`}
        >
          <AppLink
            href="/"
            aria-label={`${site.name} · home`}
            className="flex items-center gap-2.5 rounded-full py-1 pr-2 font-semibold tracking-tight text-ink"
            onClick={() => setOpen(false)}
          >
            <span className="grid size-8 place-items-center rounded-lg bg-ink text-canvas">
              <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
                <path
                  d="M8 7h8.5a5 5 0 0 1 0 10H8zm0 10h10a5 5 0 0 1 0 10H8z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="hidden text-[0.95rem] sm:inline">{site.name}</span>
          </AppLink>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => (
              <ActiveLink key={item.href} href={item.href} label={item.label} current={pathname} />
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="hidden size-10 place-items-center rounded-full border border-transparent text-ink-soft transition-colors hover:text-ink sm:grid"
              >
                <GitHub style={{ fontSize: "1.25rem" }} />
              </a>
            ) : null}
            <AppLink href="/contact" className="btn btn-dark btn-sm hidden sm:inline-flex">
              Contact
            </AppLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full border border-line-strong text-ink lg:hidden"
            >
              <Menu style={{ fontSize: "1.25rem" }} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} current={pathname} />
    </>
  );
}

function ActiveLink({
  href,
  label,
  current,
}: {
  href: string;
  label: string;
  current: string;
}) {
  const active = href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`);
  return (
    <AppLink
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative rounded-full px-3.5 py-2 text-[0.93rem] font-medium transition-colors ${
        active ? "bg-raised text-ink" : "text-ink-soft hover:bg-raised/60 hover:text-ink"
      }`}
    >
      {label}
    </AppLink>
  );
}
