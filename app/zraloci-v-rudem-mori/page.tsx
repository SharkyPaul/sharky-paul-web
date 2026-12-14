import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { zralociRudeMoreCs } from "../content/zralociRudeMore";

const URL = "https://www.sharkypaul.com/zraloci-v-rudem-mori";

export const metadata: Metadata = {
  title: "Žraloci v Rudém moři: 8 druhů, které potkáš",
  description:
    "Jací žraloci žijí v Rudém moři a kde je v Egyptě potkáš: žralok dlouhoploutvý na Elphinstone, kladivouni na Daedalu a Brothers, šedí útesoví a liškouni na vzdálených útesech. Sezóny a chování.",
  alternates: {
    canonical: "/zraloci-v-rudem-mori",
    languages: { cs: "/zraloci-v-rudem-mori", en: "/en/red-sea-sharks", "x-default": "/en/red-sea-sharks" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "cs_CZ",
    title: "Žraloci v Rudém moři: 8 druhů, které můžeš v Egyptě potkat",
    description: "Dlouhoploutví na Elphinstone, kladivouni na Daedalu, liškouni na vzdálených útesech. Kde, kdy a jak se k nim chovat.",
    images: [{ url: "/images/og/zraloci-v-rudem-mori.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={zralociRudeMoreCs} />;
}
