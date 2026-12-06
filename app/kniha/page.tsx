import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { knihaCs } from "../content/kniha";

export const metadata: Metadata = {
  title: "E-book Dovolená u moře bez průšvihu | Sharky Paul",
  description:
    "E-book od Sharky Paula: první pomoc u moře, žraloci bez hysterie, jedovatí tvorové, bezpečné šnorchlování a destinace. 70 stran, PDF, česky.",
  alternates: { canonical: "/kniha", languages: { cs: "/kniha", en: "/en/book", "x-default": "/en/book" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/kniha",
    locale: "cs_CZ",
    title: "Dovolená u moře bez průšvihu – e-book Sharky Paul",
    description: "Víš, co dělat, když tě v Egyptě bodne odranec? Všechno v jednom e-booku.",
    images: [{ url: "/images/ebook/obalka-v3.jpg", width: 800, height: 1280 }],
  },
};

export default function Page() {
  return <StepArticle c={knihaCs} />;
}
