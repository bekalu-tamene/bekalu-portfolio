"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/site";

/**
 * ActiveNav -- v1.0.4. Highlights the nav item of the page you are
 * on (the pattern every reference portfolio uses; brittanychiang.com
 * ships it as a gold underline on the active link).
 *
 * Hydration-safe by construction: during SSR usePathname returns the
 * current route, and the FIRST client render passes the same value
 * through the same pure function, so server and client markup agree
 * before React attaches. No effects, no state, no lifecycle -- the
 * component is a pure function of the route.
 */
export function ActiveNav() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    // /work/marketpulse-ai should highlight "Work".
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <ul className="flex items-center gap-6">
      {navItems.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`nav-link font-mono text-xs uppercase tracking-wider transition-colors duration-fast ${
              isActive(item.href)
                ? "text-gold nav-link--active"
                : "text-muted hover:text-ice focus-visible:text-ice"
            }`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
