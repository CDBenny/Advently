import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/i18n/locales";
import { createClient } from "@/lib/supabase/server";
import { defaultStart, todayIn } from "@/lib/date";
import { emptyDays } from "@/lib/types";

// POST /{locale}/create: makes a blank calendar for the signed-in user and
// opens the editor. The form sends the browser time zone so doors open on the
// recipient's local days.
export async function POST(req: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const to = (path: string) => NextResponse.redirect(new URL(path, req.url), { status: 303 });

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return to(`/${loc}/login?next=/${loc}/dashboard`);

  const form = await req.formData().catch(() => null);
  const tzRaw = form?.get("tz");
  const tz = typeof tzRaw === "string" && /^[A-Za-z_]+(\/[A-Za-z_+\-0-9]+)+$/.test(tzRaw) ? tzRaw : "Europe/Bucharest";

  const { data, error } = await supabase
    .from("calendars")
    .insert({ owner_id: user.id, locale: loc, tz, start_date: defaultStart(todayIn(tz)), days: emptyDays() })
    .select("id")
    .single();
  if (error || !data) return to(`/${loc}/dashboard?error=${error?.code === "23514" ? "limit" : "generic"}`);
  return to(`/${loc}/edit/${data.id}`);
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return NextResponse.redirect(new URL(`/${isLocale(locale) ? locale : "en"}/dashboard`, req.url));
}
