import type { Metadata } from "next";
import ArticleHub from "../components/ArticleHub";
import { hubCs } from "../content/hub";

export const metadata: Metadata = {
  title: "Žraloci a oceán: všechny články",
  description:
    "Co dělat, když potkáš žraloka, nebezpečná zvířata v Egyptě, bezpečné šnorchlování, mýty o žralocích a příběhy z moře. Články se zdroji od Sharky Paula.",
  alternates: { canonical: "/zraloci", languages: { cs: "/zraloci", en: "/en/sharks", "x-default": "/en/sharks" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/zraloci",
    locale: "cs_CZ",
    title: "Žraloci a oceán – články Sharky Paul",
    description: "Bezpečně u moře, žraloci bez mýtů a skutečné příběhy z moře.",
    images: [{ url: "/images/og-sharkypaul.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ArticleHub c={hubCs} />;
}
