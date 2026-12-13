import { KONTEXT } from "@/content/kontext-sharky-paul";

export async function GET(request: Request) {
  const expected = process.env.KONTEXT_KEY;
  if (!expected || request.headers.get("x-kontext-key") !== expected) {
    return new Response("unauthorized", { status: 401 });
  }
  return new Response(KONTEXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
