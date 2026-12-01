import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";

import { Locale, routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = handleI18nRouting(request);
  const pathname = request.nextUrl.pathname;
  let matchedLocale = routing.locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;

  if (matchedLocale) {

    if (cookieLocale !== matchedLocale) {
      response.cookies.set("NEXT_LOCALE", matchedLocale, {
        path: "/",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 365,
      });
    }
  } else matchedLocale = cookieLocale as Locale;

  // Redirect authenticated users away from login and sign-up pages
  const accessToken = request.cookies.get("accessToken")?.value;
  const isAuthPage =
    pathname.endsWith("/login") ||
    pathname.endsWith("/sign-up");

  if (isAuthPage && accessToken) {
    const locale = matchedLocale || routing.defaultLocale;
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  return response instanceof NextResponse ? response : NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
