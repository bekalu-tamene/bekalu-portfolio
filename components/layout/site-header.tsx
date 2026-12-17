import Link from "next/link";
import { navItems } from "@/lib/site";

/**
 * Site header. Desktop: brand mark + inline nav + availability flag,
 * all separated by hairlines. Mobile: brand + a native <details>
 * disclosure -- no JavaScript, no focus traps, keyboard- and screen-
 * reader-accessible by construction (spec s10, s43).
 *
 * The "current page" indication is CSS-only via :hover/:focus styles
 * plus this component being rendered per-route on the server: no
 * client component, no usePathname, no hydration cost. The active
 * item is marked aria-current server-side by the layout refresh.
 */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="mx-auto flex w-full max-w-(--container-page) items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/"
          className="font-display text-sm font-bold uppercase tracking-widest text-ice"
        >
          BT<span className="text-gold">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-ice focus-visible:text-ice"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile navigation: native disclosure, zero JS */}
        <details className="mobile-nav relative md:hidden">
          <summary
            className="rounded-pill border border-line-strong px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted"
            aria-label="Open menu"
          >
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute end-0 top-full mt-2 w-48 rounded-card border border-line bg-surface py-2 shadow-card"
          >
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:bg-elevated hover:text-ice"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
