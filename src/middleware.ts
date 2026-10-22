import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/supabase/config";

/** Refreshes the Supabase session for /admin and sends signed-out visitors to the login page. */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname.startsWith("/admin/login");
  const env = getSupabaseEnv();
  let response = NextResponse.next({ request });
  if (!env) return isLogin ? response : NextResponse.redirect(new URL("/admin/login/?error=config", request.url));

  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  let userId: string | null = null;
  try {
    const { data } = await supabase.auth.getUser();
    userId = data.user?.id ?? null;
  } catch {
    userId = null;
  }

  if (!userId && !isLogin) {
    const url = new URL("/admin/login/", request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  if (userId && isLogin) return NextResponse.redirect(new URL("/admin/", request.url));
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
