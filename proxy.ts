import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Jazyk úvodní stránky podle jazyka prohlížeče (ne podle země).
// Běží jen na "/", roboty nepřesměrovává, ruční volbu si pamatuje v cookie "lang".
const BOT = /bot|crawl|spider|slurp|seznam|bingpreview|facebookexternalhit|embedly|preview|lighthouse/i;
const YEAR = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  const url = request.nextUrl;

  // Rozbité odkazy z e-mailů: Gmail z odkazu udělá např. /kit&source=gmail&ust=…&sa=E.
  // Takovou adresu pošleme na čistou stránku (/kit), aby hotel nedostal chybu 404.
  if (url.pathname !== "/") {
    const raw = url.pathname;
    const cut = raw.search(/&|%26/i);
    if (cut > 0) {
      return NextResponse.redirect(new URL(raw.slice(0, cut) || "/", request.url), 301);
    }
    return NextResponse.next();
  }

  // Ruční volba češtiny z přepínače (EN → CZ): zapamatovat a vrátit čistou adresu.
  if (url.searchParams.get("lang") === "cs") {
    const res = NextResponse.redirect(new URL("/", request.url), 307);
    res.cookies.set("lang", "cs", { path: "/", maxAge: YEAR, sameSite: "lax" });
    return res;
  }

  if (BOT.test(request.headers.get("user-agent") ?? "")) return NextResponse.next();

  const saved = request.cookies.get("lang")?.value;
  if (saved === "cs") return NextResponse.next();
  if (saved === "en") return NextResponse.redirect(new URL("/en", request.url), 307);

  const accept = (request.headers.get("accept-language") ?? "").trim();
  if (!accept) return NextResponse.next(); // neznámý jazyk → česká verze

  const first = accept.split(",")[0].trim().toLowerCase();
  if (first.startsWith("cs") || first.startsWith("sk")) return NextResponse.next();

  const res = NextResponse.redirect(new URL("/en", request.url), 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  matcher: ["/", "/((?!_next/).*(?:&|%26).*)"],
};
