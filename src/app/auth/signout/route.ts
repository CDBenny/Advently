import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isLocale } from "@/i18n/locales";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  const form = await req.formData().catch(() => null);
  const locale = form?.get("locale");
  const loc = typeof locale === "string" && isLocale(locale) ? locale : "en";
  return NextResponse.redirect(new URL(`/${loc}`, req.url), { status: 303 });
}
