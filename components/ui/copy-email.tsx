"use client";

import { useEffect, useState } from "react";

/**
 * CopyEmail / LocalTime -- v1.0.4. Two small client utilities the
 * reference sites standardize on (brittanychiang.com: click-to-copy
 * email with inline feedback; rauno.me and most engineering
 * portfolios show the author's local time in the footer).
 *
 * CopyEmail copies to the clipboard and shows "copied" for 1.6s.
 * LocalTime re-renders every 30s; it is suppressed entirely for
 * visitors with reduced motion (a ticking clock is exactly the kind
 * of ambient motion they asked to be spared).
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API can be denied (http:, permissions). The mailto
      // link right next to this button remains the real channel.
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" onClick={copy} className="copy-email" aria-live="polite">
      {copied ? "copied ✓" : "copy"}
    </button>
  );
}

export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<string | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
      }).format(new Date());
    const apply = () => {
      // Queue the state writes off the effect body.
      window.setTimeout(() => {
        setReduced(mq.matches);
        if (!mq.matches) setNow(fmt());
      }, 0);
    };
    apply();
    if (mq.matches) return;
    const id = window.setInterval(() => setNow(fmt()), 30000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  if (reduced || now === null) return null;
  return (
    <span className="font-mono text-xs text-muted">
      <span className="text-gold">/</span> {now} local
    </span>
  );
}
