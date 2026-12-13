import { KONTEXT } from "@/content/kontext-sharky-paul";

export async function GET() {
  return new Response(KONTEXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      // Kulatý stůl běží jako soubor v počítači, proto povolený přístup odkudkoli (obsah je veřejný).
      "Access-Control-Allow-Origin": "*",
    },
  });
}
