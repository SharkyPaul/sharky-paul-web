import { KONTEXT } from "@/content/kontext-sharky-paul";

export async function GET() {
  return new Response(KONTEXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
