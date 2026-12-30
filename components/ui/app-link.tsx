"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Internal link. While a client-side navigation is animating (View
 * Transitions), the plain CSS page-enter animation is suppressed so the two
 * never double up. Browser back/forward and first load still get the CSS
 * entrance, because they do not run a view transition.
 */
export function AppLink({ onNavigate, children, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...rest}
      onNavigate={(event) => {
        const root = document.documentElement;
        root.classList.add("vt-nav");
        window.setTimeout(() => root.classList.remove("vt-nav"), 1400);
        onNavigate?.(event);
      }}
    >
      {children}
    </Link>
  );
}
