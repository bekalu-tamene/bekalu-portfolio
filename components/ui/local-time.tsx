"use client";

import { useEffect, useState } from "react";

/**
 * Local time in Addis Ababa, updated every 30 seconds. Renders nothing on the
 * server (a clock can't be hydrated), so layout must not depend on its width.
 */
export function LocalTime({
  city = "",
  timeZone,
  className,
}: {
  city?: string;
  timeZone: string;
  className?: string;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  if (!time) return null;
  return (
    <time className={className} dateTime={time}>
      {city ? `${city} · ` : ""}
      {time}
    </time>
  );
}
