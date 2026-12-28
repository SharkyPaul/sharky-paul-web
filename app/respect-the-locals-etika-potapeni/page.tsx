import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { respectLocalsCs } from "../content/respectLocals";

const URL = "https://www.sharkypaul.com/respect-the-locals-etika-potapeni";

export const metadata: Metadata = {
  title: "Respect the Locals: etika potápění a cestování v 10 pravidlech",
  description:
    "Jak se chovat k žralokům, želvám a korálům i k lidem u moře: nesahat, nekrmit, nic neodnášet, krém bez chemie, bójka místo kotvy. Podle Green Fins a WWF, pro Egypt a Rudé moře.",
  alternates: {
    canonical: "/respect-the-locals-etika-potapeni",
    languages: { cs: "/respect-the-locals-etika-potapeni", en: "/en/respect-the-locals-diving-ethics", "x-default": "/en/respect-the-locals-diving-ethics" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "cs_CZ",
    title: "Respect the Locals: 10 pravidel pod vodou i na cestách",
    description: "Nesahej, nekrmi, nic neodnášej. Jak být u moře dobrý host.",
    images: [{ url: "/images/og/respect-the-locals-etika-potapeni.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={respectLocalsCs} />;
}
