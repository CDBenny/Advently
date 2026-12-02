// Reads the session cookie, so it must render per request.
export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import Snow from "@/components/Snow";
import SiteFooter from "@/components/SiteFooter";
import { getDict } from "@/i18n";
import { isLocale } from "@/i18n/locales";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ next?: string }> };

export default async function LoginPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { next } = await searchParams;
  const loc = isLocale(locale) ? locale : "en";
  const d = getDict(loc);
  // Only allow redirects inside this site.
  const target = next && /^\/[a-z]{2}\//.test(next) ? next : `/${loc}/dashboard`;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect(target);

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-10">
      <Snow count={30} />
      <div className="relative z-10">
        <Link href={`/${loc}`} className="text-sm opacity-70 hover:opacity-100">
          {d.nav.back}
        </Link>
        <h1 className="display mb-2 mt-4 text-3xl">{d.auth.title}</h1>
        <p className="mb-6 opacity-80">{d.auth.intro}</p>
        <AuthForm next={target} />
        <SiteFooter />
      </div>
    </main>
  );
}
