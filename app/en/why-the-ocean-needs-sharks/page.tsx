import type { Metadata } from "next";
import StepArticle from "../../components/StepArticle";
import { oceanEn } from "../../content/zralociOcean";

const URL = "https://www.sharkypaul.com/en/why-the-ocean-needs-sharks";

export const metadata: Metadata = {
  title: "Why the Ocean Needs Sharks",
  description:
    "Why are sharks important to the ocean? They help keep coral reefs and seagrass in balance. Oceanic sharks and rays have declined by 71% since 1970. Facts from NOAA and studies in Nature and Current Biology.",
  alternates: {
    canonical: "/en/why-the-ocean-needs-sharks",
    languages: { en: "/en/why-the-ocean-needs-sharks", cs: "/proc-ocean-potrebuje-zraloky", "x-default": "/en/why-the-ocean-needs-sharks" },
  },
  openGraph: {
    type: "article",
    url: URL,
    locale: "en_US",
    title: "Why the ocean needs sharks",
    description: "Would the sea be safer without sharks? Quite the opposite. Reefs, seagrass and the numbers behind the shark decline.",
    images: [{ url: "/images/og/en-why-the-ocean-needs-sharks.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StepArticle c={oceanEn} />;
}
