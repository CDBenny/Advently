import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isLocale, matchLocale } from "@/i18n/locales";

// Every page lives under /{locale}. A request without one is sent to the
// visitor's language: the cookie set by the language switcher wins, then
// the browser's Accept-Language header, then English.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1];
  if (!isLocale(first)) {
    const cookie = req.cookies.get("NEXT_LOCALE")?.value;
    const locale = isLocale(cookie) ? cookie : matchLocale(req.headers.get("accept-language"));
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  // Keep the Supabase session fresh: refreshed tokens are written back to
  // both the request (for Server Components) and the response (for the browser).
  let res = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return res;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const section = pathname.split("/")[2];
  if (!user && (section === "dashboard" || section === "edit" || section === "create")) {
    const login = req.nextUrl.clone();
    login.pathname = `/${first}/login`;
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }
  return res;
}

export const config = {
  // Skip Next internals, the favicon and any file with an extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
