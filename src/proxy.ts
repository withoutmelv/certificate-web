import { NextResponse, type NextRequest } from "next/server";

import { hasSupabaseEnv } from "@/lib/env";
import { LOCALE_COOKIE_NAME } from "@/lib/i18n/cookie";
import { detectLocale } from "@/lib/i18n/resolve-locale";
import { updateSupabaseSession } from "@/lib/supabase/middleware";

const DEMO_ADMIN_COOKIE = "demo-admin-session";

export async function proxy(request: NextRequest) {
  const localeCookie = request.cookies.get(LOCALE_COOKIE_NAME)?.value ?? null;
  const locale = detectLocale({
    cookieLocale: localeCookie,
    acceptLanguage: request.headers.get("accept-language"),
  });

  if (!request.nextUrl.pathname.startsWith("/admin")) {
    const response = NextResponse.next();

    if (!localeCookie) {
      response.cookies.set(LOCALE_COOKIE_NAME, locale, {
        httpOnly: false,
        sameSite: "lax",
        secure: false,
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }

    return response;
  }

  const isLoginPage = request.nextUrl.pathname === "/admin/login";

  if (hasSupabaseEnv()) {
    const { response, user } = await updateSupabaseSession(request);

    if (!user && !isLoginPage) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      if (!localeCookie) {
        response.cookies.set(LOCALE_COOKIE_NAME, locale, {
          httpOnly: false,
          sameSite: "lax",
          secure: false,
          path: "/",
          maxAge: 60 * 60 * 24 * 365,
        });
      }
      return response;
    }

    if (user && isLoginPage) {
      const response = NextResponse.redirect(new URL("/admin", request.url));
      if (!localeCookie) {
        response.cookies.set(LOCALE_COOKIE_NAME, locale, {
          httpOnly: false,
          sameSite: "lax",
          secure: false,
          path: "/",
          maxAge: 60 * 60 * 24 * 365,
        });
      }
      return response;
    }

    if (!localeCookie) {
      response.cookies.set(LOCALE_COOKIE_NAME, locale, {
        httpOnly: false,
        sameSite: "lax",
        secure: false,
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }

    return response;
  }

  const hasDemoSession = request.cookies.get(DEMO_ADMIN_COOKIE)?.value === "1";

  if (!hasDemoSession && !isLoginPage) {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    if (!localeCookie) {
      response.cookies.set(LOCALE_COOKIE_NAME, locale, {
        httpOnly: false,
        sameSite: "lax",
        secure: false,
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }
    return response;
  }

  if (hasDemoSession && isLoginPage) {
    const response = NextResponse.redirect(new URL("/admin", request.url));
    if (!localeCookie) {
      response.cookies.set(LOCALE_COOKIE_NAME, locale, {
        httpOnly: false,
        sameSite: "lax",
        secure: false,
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }
    return response;
  }

  const response = NextResponse.next();
  if (!localeCookie) {
    response.cookies.set(LOCALE_COOKIE_NAME, locale, {
      httpOnly: false,
      sameSite: "lax",
      secure: false,
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
