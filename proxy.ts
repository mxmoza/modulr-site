import { NextResponse, type NextRequest } from "next/server";

const locales = ["fr", "en"];

/** Français par défaut ; anglais seulement si le navigateur le préfère clairement. */
function preferredLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const first = header.split(",")[0]?.trim().toLowerCase() ?? "";
  return first.startsWith("en") ? "en" : "fr";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Ignore l'API, les fichiers internes de Next et tout fichier avec une extension
  // (images, modèles 3D, sitemap.xml, robots.txt…).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
