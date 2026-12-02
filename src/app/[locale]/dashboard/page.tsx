// Reads the session cookie, so it must render per request.
export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import CalendarCard from "@/components/CalendarCard";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import NewCalendarButton from "@/components/NewCalendarButton";
import Snow from "@/components/Snow";
import SiteFooter from "@/components/SiteFooter";
import { getDict } from "@/i18n";
import { isLocale } from "@/i18n/locales";
import { createClient } from "@/lib/supabase/server";
import { fromRow, type CalendarRow } from "@/lib/types";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ error?: string }> };

export default async function DashboardPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { error } = await searchParams;
  const loc = isLocale(locale) ? locale : "en";
  const d = getDict(loc);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/${loc}/login?next=/${loc}/dashboard`);

  const { data } = await supabase.from("calendars").select("*").order("created_at", { ascending: false });
  const calendars = ((data ?? []) as CalendarRow[]).map(fromRow);

  return (
    <main className="relative mx-auto max-w-3xl px-4 py-8">
      <Snow count={30} />
      <header className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/${loc}`} className="display text-xl">
          Advently
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <LanguageSwitcher />
          <form method="post" action="/auth/signout">
            <input type="hidden" name="locale" value={loc} />
            <button type="submit" className="btn-ghost">
              {d.nav.logout}
            </button>
          </form>
        </div>
      </header>

      <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="display text-3xl">{d.dash.title}</h1>
        {calendars.length < 10 && <NewCalendarButton />}
      </div>

      {error && (
        <p role="alert" className="relative z-10 mb-4 text-sm" style={{ color: "var(--accent)" }}>
          {error === "limit" ? d.dash.limit : d.editor.saveError}
        </p>
      )}

      {calendars.length === 0 ? (
        <div className="panel relative z-10 text-center">
          <p className="display mb-1 text-xl">{d.dash.empty}</p>
          <p className="mb-4 text-sm opacity-80">{d.dash.emptyText}</p>
          <div className="flex justify-center">
            <NewCalendarButton />
          </div>
        </div>
      ) : (
        <ul className="relative z-10 grid gap-4">
          {calendars.map((c) => (
            <CalendarCard key={c.id} calendar={c} />
          ))}
        </ul>
      )}
      <SiteFooter />
    </main>
  );
}
