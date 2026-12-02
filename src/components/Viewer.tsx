"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Snow from "@/components/Snow";
import SiteFooter from "@/components/SiteFooter";
import DoorGrid from "@/components/DoorGrid";
import DayModal from "@/components/DayModal";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/i18n/context";
import { addDays, daysUntilStart, isYmd } from "@/lib/date";
import { isLocked, THEMES, type PublicCalendar } from "@/lib/types";

// The public calendar page. The server already removed the content of locked
// doors; this component only remembers which unlocked doors were opened.
export default function Viewer({ calendar, simDate }: { calendar: PublicCalendar; simDate: string | null }) {
  const { locale, d, fill, plural } = useI18n();
  const v = d.view;
  const router = useRouter();
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const key = `advent:opened:${calendar.id}`;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setOpened(new Set(JSON.parse(raw)));
    } catch {}
  }, [key]);

  const open = useCallback(
    (n: number) => {
      setOpened((prev) => {
        const next = new Set(prev).add(n);
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {}
        return next;
      });
      setTimeout(() => setActive(n), 450);
    },
    [key],
  );

  function changeSim(val: string) {
    const q = val && isYmd(val) ? `?today=${val}` : "";
    router.replace(`/${locale}/c/${calendar.slug}${q}`);
  }

  const left = daysUntilStart(calendar.start, calendar.today);
  const activeDay = active !== null ? calendar.days[active - 1] : null;

  return (
    <div className="themed" style={THEMES[calendar.theme].vars as React.CSSProperties}>
      <Snow />
      <main className="relative z-10 mx-auto max-w-4xl px-4 py-8">
        <header className="mb-8 text-center">
          {calendar.to && <p className="text-sm uppercase tracking-[0.3em] opacity-70">{fill(v.forName, { name: calendar.to })}</p>}
          <h1 className="display my-2 text-3xl sm:text-5xl">{calendar.title || d.dash.untitled}</h1>
          {calendar.from && <p className="opacity-70">{fill(v.fromName, { name: calendar.from })}</p>}
          {left > 0 && (
            <p className="mt-4 inline-block rounded-full bg-black/25 px-4 py-1 text-sm">{plural(left, v.countdown)}</p>
          )}
        </header>

        <DoorGrid calendar={calendar} opened={opened} onOpen={open} />

        <footer className="mt-12 flex flex-col items-center gap-3 text-center text-sm opacity-70">
          {calendar.owner && (
            <label className="flex flex-wrap items-center justify-center gap-2">
              <span>{v.testMode}</span>
              <input
                id="sim-date"
                type="date"
                value={simDate ?? ""}
                onChange={(ev) => changeSim(ev.target.value)}
                className="rounded-md bg-black/25 px-2 py-1 text-[var(--ink)]"
              />
              {simDate && (
                <button onClick={() => changeSim("")} className="underline">
                  {v.backToday}
                </button>
              )}
            </label>
          )}
          <Link href={`/${locale}`} className="underline">
            {v.makeYours}
          </Link>
          <LanguageSwitcher />
        </footer>
        <SiteFooter />
      </main>

      {activeDay && !isLocked(activeDay) && (
        <DayModal day={activeDay} date={addDays(calendar.start, activeDay.n - 1)} onClose={() => setActive(null)} />
      )}
    </div>
  );
}
