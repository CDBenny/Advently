"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/context";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
}

// Days, hours, minutes and seconds until `target`, drawn as closed doors.
// Reloads the page once the moment arrives, so the normal start page appears.
export default function Countdown({ target }: { target: string }) {
  const { d } = useI18n();
  const end = Date.parse(target);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= end) {
        clearInterval(id);
        window.location.reload();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [end]);

  const p = parts(end - now);
  const o = d.offseason;
  const cells: [number, string][] = [
    [p.days, o.days],
    [p.hours, o.hours],
    [p.minutes, o.minutes],
    [p.seconds, o.seconds],
  ];

  return (
    <div role="timer" aria-label={o.until} className="grid grid-cols-4 gap-2 sm:gap-3">
      {cells.map(([n, label], i) => (
        <div key={label} className="countdown-cell">
          <span className="display countdown-num" suppressHydrationWarning aria-hidden={i === 3}>
            {i === 0 ? n : String(n).padStart(2, "0")}
          </span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
