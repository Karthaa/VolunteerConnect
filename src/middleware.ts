import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const PROTECTED = ["/dashboard", "/org", "/admin"];

/**
 * Refreshes the Supabase session cookie and keeps signed-out visitors away
 * from dashboards. Real authorisation happens in the database (RLS) and in
 * each page's role check; this is only the first gate.
 */
export async function middleware(request: NextRequest) {
  const isProtected = PROTECTED.some((p) => request.nextUrl.pathname === p || request.nextUrl.pathname.startsWith(`${p}/`));
  if (!URL_ || !KEY) {
    if (isProtected && !request.cookies.get("vc_demo_persona")) {
      return NextResponse.redirect(new URL("/demo", request.url));
    }
    return NextResponse.next();
  }
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-"));
  if (!hasSession) {
    if (isProtected) {
      const login = new URL("/login", request.url);
      login.searchParams.set("next", request.nextUrl.pathname);
      return NextResponse.redirect(login);
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(URL_, KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user && isProtected) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/org/:path*", "/admin/:path*", "/check-in", "/opportunities/:slug", "/auth/:path*", "/login", "/signup"],
};
