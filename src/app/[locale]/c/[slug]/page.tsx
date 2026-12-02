// Reads the session cookie, so it must render per request.
export const dynamic = "force-dynamic";

import Link from "next/link";
import type { Metadata } from "next";
import Viewer from "@/components/Viewer";
import { getDict } from "@/i18n";
import { isLocale } from "@/i18n/locales";
import { createClient } from "@/lib/supabase/server";
import { isYmd, todayIn } from "@/lib/date";
import { demoCalendar, type PublicCalendar } from "@/lib/types";

type Props = { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ today?: string }> };

async function load(slug: string, today: string | null, locale: "ro" | "en" | "de" | "fr" | "es" | "it" | "pl"): Promise<PublicCalendar | null> {
  if (slug === "demo") {
    const d = getDict(locale);
    const now = todayIn("Europe/Bucharest");
    const y = Number(now.slice(0, 4));
    // Shown as if it were the 8th day, whatever the real date, for a different name on each load.
    const name = d.demo.names[Math.floor(Math.random() * d.demo.names.length)];
    return demoCalendar(d.demo, `${y}-12-01`, `${y}-12-08`, name);
  }
  const supabase = await createClient();
  const { data } = await supabase.rpc("public_calendar", { p_slug: slug, p_today: today });
  return (data as PublicCalendar | null) ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const c = await load(slug, null, loc);
  const d = getDict(loc);
  if (!c) return { title: d.view.invalid };
  return { title: `${c.title || d.meta.title} · Advently`, description: d.meta.description, robots: { index: false } };
}

export default async function CalendarPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const { today } = await searchParams;
  const loc = isLocale(locale) ? locale : "en";
  const sim = today && isYmd(today) ? today : null;
  const c = await load(slug, sim, loc);
  const d = getDict(loc);

  if (!c) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
        <h1 className="display mb-2 text-2xl">{d.view.invalid}</h1>
        <p className="mb-6 opacity-70">{d.view.invalidText}</p>
        <Link href={`/${loc}`} className="btn">
          {d.view.createOne}
        </Link>
      </main>
    );
  }
  return <Viewer calendar={c} simDate={c.owner ? sim : null} />;
}
