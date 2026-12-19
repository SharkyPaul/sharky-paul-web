import { MUSE_PLAN } from "@/content/muse-plan";

export async function GET() {
  return new Response(MUSE_PLAN, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
