import type { CSSProperties, ReactNode } from "react";

/**
 * Reveal — a server-safe wrapper that marks its children for the scroll-rise
 * animation. `delay` staggers siblings (units of 90 ms).
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "p" | "figure";
}) {
  return (
    <Tag data-reveal className={className} style={{ "--d": delay } as CSSProperties}>
      {children}
    </Tag>
  );
}
