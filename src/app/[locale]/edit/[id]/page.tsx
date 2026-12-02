// Reads the session cookie, so it must render per request.
export const dynamic = "force-dynamic";

import { notFound, redirect } from "next/navigation";
import Editor from "@/components/Editor";
import { isLocale } from "@/i18n/locales";
import { createClient } from "@/lib/supabase/server";
import { fromRow, type CalendarRow } from "@/lib/types";

type Props = { params: Promise<{ locale: string; id: string }> };

export default async function EditPage({ params }: Props) {
  const { locale, id } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/${loc}/login?next=/${loc}/edit/${id}`);

  // Row level security only returns the owner's calendars.
  const { data } = await supabase.from("calendars").select("*").eq("id", id).maybeSingle<CalendarRow>();
  if (!data) notFound();

  return <Editor initial={fromRow(data)} />;
}
