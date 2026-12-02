import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Server Components and Route Handlers read the session from cookies.
// Writing cookies only works in Route Handlers / Server Actions; in a Server
// Component the middleware has already refreshed them, so the catch is safe.
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {}
      },
    },
  });
}
