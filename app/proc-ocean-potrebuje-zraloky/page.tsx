import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { oceanCs } from "../content/zralociOcean";

const URL = "https://www.sharkypaul.com/proc-ocean-potrebuje-zraloky";

export const metadata: Metadata = {
  title: "Proč oceán potřebuje žraloky",
  description:
    "Proč jsou žraloci důležití pro oceán? Drží útesy a mořskou trávu v rovnováze. Od roku 1970 ubylo 71 % oceánských žraloků a rejnoků. Fakta podle NOAA a studií v Nature a Current Biology.",
  alternates: {
    canonical: "/proc-ocean-potrebuje-zraloky",
    languages: { cs: "/proc-ocean-potrebuje-zraloky", en: "/en/why-the-ocean-needs-sharks", "x-default": "/en/why-the-ocean-needs-sharks" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "cs_CZ",
    title: "Proč oceán potřebuje žraloky",
    description: "Bez žraloků by moře bylo bezpečnější? Spíš naopak. Útesy, mořská tráva a čísla o úbytku žraloků.",
    images: [{ url: "/images/og/proc-ocean-potrebuje-zraloky.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={oceanCs} />;
}
