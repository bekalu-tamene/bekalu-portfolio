import { ViewTransition } from "react";

/**
 * Re-mounted on every navigation. It is the one element whose old and new
 * snapshots React animates during a route change (the "route" classes in
 * globals.css), while the floating header stays anchored.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="route" exit="route" default="none">
      {children}
    </ViewTransition>
  );
}
