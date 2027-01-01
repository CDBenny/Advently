// Reads the session cookie, so it must render per request.
export const dynamic = "force-dynamic";

import Link from "next/link";
import Snow from "@/components/Snow";
import AboutDialog from "@/components/AboutDialog";
import SiteFooter from "@/components/SiteFooter";
import { OPERATOR } from "@/legal/operator";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getDict } from "@/i18n";
import { isLocale } from "@/i18n/locales";
import { KIND_ICON } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import Countdown from "@/components/Countdown";
import { fill } from "@/i18n";
import { isOffSeason, SEASON_OPENS, SEASON_OPENS_YMD } from "@/lib/season";

// Scrambled numbers like a paper calendar; a few doors shown open as if it were 8 December.
const ORDER = [7, 19, 3, 24, 11, 16, 1, 22, 9, 14, 5, 20, 12, 2, 18, 8, 23, 15, 4, 10, 21, 6, 17, 13];
const OPENED: Record<number, keyof typeof KIND_ICON> = {
  1: "text",
  2: "image",
  3: "coupon",
  4: "video",
  5: "text",
  6: "image",
  7: "coupon",
};

export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ season?: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const d = getDict(locale);
  const h = d.home;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // ?season=open shows the normal start page early, ?season=closed the off-season one, for checking either.
  const { season } = await searchParams;
  if (season === "closed" || (season !== "open" && isOffSeason())) {
    const o = d.offseason;
    return (
      <main className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-8 sm:py-12">
        <Snow count={40} />
        <header className="relative z-10 mb-8 flex items-center justify-between">
          <span className="display text-xl">Advently</span>
          <div className="flex items-center gap-3 text-sm">
            <LanguageSwitcher />
            <Link href={`/${locale}/${user ? "dashboard" : "login"}`} className="btn-ghost">
              {user ? d.nav.myCalendars : o.account}
            </Link>
          </div>
        </header>

        <div className="relative z-10 mx-auto my-auto w-full max-w-2xl py-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            {o.eyebrow}
          </p>
          <h1 className="display mb-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {o.h1a} <em style={{ color: "var(--accent)" }}>{o.h1b}</em>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg opacity-90">{o.lead}</p>
          <p className="mb-3 text-sm opacity-80">{fill(o.opens, { date: new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${SEASON_OPENS_YMD}T12:00:00Z`)) })}</p>
          <Countdown target={SEASON_OPENS} />
          <p className="mt-10 text-sm opacity-70">{o.links}</p>
        </div>

        <div className="relative z-10 mt-6 text-center">
          <AboutDialog label={`💛 ${fill(d.about.madeBy, { sponsor: OPERATOR.sponsor.name })} · ${d.about.title}`} className="btn-ghost text-sm" />
        </div>
        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="relative mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <Snow count={40} />
      <header className="relative z-10 mb-8 flex items-center justify-between">
        <span className="display text-xl">Advently</span>
        <div className="flex items-center gap-3 text-sm">
          <LanguageSwitcher />
          <Link href={`/${locale}/${user ? "dashboard" : "login"}`} className="btn-ghost">
            {user ? d.nav.myCalendars : d.nav.login}
          </Link>
        </div>
      </header>

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            {h.eyebrow}
          </p>
          <h1 className="display mb-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {h.h1a}
            <br />
            <em style={{ color: "var(--accent)" }}>{h.h1b}</em>
            <br />
            {h.h1c}
          </h1>
          <p className="mb-7 max-w-xl text-lg opacity-90">{h.lead}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/${locale}/dashboard`} className="btn">
              {h.cta}
            </Link>
            <Link href={`/${locale}/c/demo`} className="btn-ghost">
              {h.example}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-2" aria-hidden>
          {ORDER.map((n) => {
            const kind = OPENED[n];
            return (
              <div key={n} className={`door ${kind ? "door-open" : ""} ${n === 24 ? "door-big" : ""}`}>
                <span className="door-back">
                  <span className="text-xl sm:text-2xl">{kind ? KIND_ICON[kind] : ""}</span>
                </span>
                <span className={`door-front ${kind ? "" : "door-locked"}`}>
                  <span className="door-num">{n}</span>
                  {!kind && <span className="door-lock">🔒</span>}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <ul className="relative z-10 mt-14 grid gap-4 sm:grid-cols-3">
        {[
          [h.f1t, h.f1],
          [h.f2t, h.f2],
          [h.f3t, h.f3],
        ].map(([title, text]) => (
          <li key={title} className="panel">
            <div className="display mb-1 text-lg">{title}</div>
            <div className="text-sm opacity-80">{text}</div>
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-10 text-center">
        <AboutDialog label={`💛 ${fill(d.about.madeBy, { sponsor: OPERATOR.sponsor.name })} · ${d.about.title}`} className="btn-ghost text-sm" />
      </div>
      <SiteFooter />
    </main>
  );
}
