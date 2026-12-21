import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { kousnutiCs } from "../content/kousnuti";

const URL = "https://www.sharkypaul.com/prvni-pomoc-kousnuti-zralokem";

export const metadata: Metadata = {
  title: "Kousnutí žralokem: první pomoc v 8 krocích",
  description:
    "Co dělat po kousnutí žralokem: volej 112 (Egypt 123), tlač na ránu, kdy a kam nasadit škrtidlo a proč k lékaři i s malou ránou. Podle DAN a nových pokynů 2025.",
  alternates: {
    canonical: "/prvni-pomoc-kousnuti-zralokem",
    languages: { cs: "/prvni-pomoc-kousnuti-zralokem", en: "/en/shark-bite-first-aid", "x-default": "/en/shark-bite-first-aid" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "cs_CZ",
    title: "Kousnutí žralokem: první pomoc v 8 krocích",
    description: "Tlak na ránu, škrtidlo, teplo, nemocnice. Ulož si to, než pojedeš k moři.",
    images: [{ url: "/images/og/prvni-pomoc-kousnuti-zralokem.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={kousnutiCs} />;
}
