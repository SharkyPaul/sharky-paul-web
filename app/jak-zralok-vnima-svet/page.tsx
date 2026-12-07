import type { Metadata } from "next";
import StepArticle from "../components/StepArticle";
import { smyslyCs } from "../content/smysly";

const URL = "https://www.sharkypaul.com/jak-zralok-vnima-svet";

export const metadata: Metadata = {
  title: "Jak žralok vnímá svět: 6 smyslů žraloka",
  description:
    "Jak daleko žralok slyší a ucítí krev? Vidí barvy? Co jsou Lorenziniho ampule? 6 smyslů žraloka podle ověřených zdrojů a proč je kapka krve na kilometry mýtus.",
  alternates: {
    canonical: "/jak-zralok-vnima-svet",
    languages: { cs: "/jak-zralok-vnima-svet", en: "/en/how-sharks-sense-the-world", "x-default": "/en/how-sharks-sense-the-world" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "cs_CZ",
    title: "Jak žralok vnímá svět: 6 smyslů",
    description: "Sluch, čich, postranní čára, zrak, elektrorecepce, chuť a hmat. Bez mýtů, jen doložená fakta.",
    images: [{ url: "/images/og/jak-zralok-vnima-svet.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={smyslyCs} />;
}
