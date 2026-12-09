import type { Metadata } from "next";
import MediaKitPage, { type MediaKitContent } from "../../components/MediaKitPage";

export const metadata: Metadata = {
  title: "Media Kit – Sharky Paul: reach, UGC, partnerships",
  description:
    "Sharky Paul media kit for hotels, resorts, dive centres and travel agencies: 3.6M+ TikTok views (1.6M in the past year), 5.3K+ shares of the top video.",
  alternates: { canonical: "/en/media-kit", languages: { en: "/en/media-kit", cs: "/media-kit", "x-default": "/en/media-kit" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/en/media-kit",
    locale: "en_US",
    title: "Sharky Paul – Media Kit",
    description: "Reach, formats and partnership packages for hotels, dive centres and travel agencies.",
    images: [{ url: "/images/og-sharkypaul.jpg", width: 1200, height: 630 }],
  },
};

const c: MediaKitContent = {
  lang: "en",
  altUrl: "/media-kit",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  bookingUrl: "/en/booking",
  bookingLabel: "Booking",
  eyebrow: "Media kit · Hotels · Dive centres · Travel agencies",
  title: "Sharky Paul – Media Kit",
  lead: "Diver (PADI AOWD, SDI OWD), shark educator and DJ since 1999 – now behind the Afro Tribal Bounce sound. I make short videos about sharks, diving and the ocean for a Czech and Slovak audience, with one rule: Respect the Locals.",
  statsTitle: "Reach",
  statsNote: "TikTok Analytics, 30 Oct 2025 – 29 Oct 2026; totals summed from the public profile on 1 Nov 2026. Audience: 82% Czech Republic, 14% Slovakia, 55% women. Analytics screenshots available on request.",
  stats: [
    { value: "3.6M+", label: "TikTok views in total (98 videos)" },
    { value: "1.6M", label: "TikTok views in the past 12 months" },
    { value: "476K", label: "views on the top video (an Egypt holiday safety tip)" },
    { value: "20", label: "videos with 50K+ views, 7 of them over 100K" },
    { value: "16.8K", label: "median views per video" },
    { value: "5.3K+", label: "shares of the top video (people send it to friends flying to the sea)" },
  ],
  aboutTitle: "Audience and approach",
  about: [
    "Czech and Slovak travellers, divers and snorkellers – people planning a trip to the sea. 96% of the TikTok audience is from the Czech Republic and Slovakia.",
    "On the decks since 1999 (formerly as Kristian Calderon): top Czech clubs, line-ups with Nicky Romero, W&W, Nari & Milani and Get Far, and his own event brand, Pure Electra events. Producing his own tracks in Ableton Live since 2010.",
    "Main channel: TikTok (@sharkypaul.real), including regular TikTok LIVE streams. Also Instagram (@sharky_paul_edu) and YouTube (@SharkyPaulOfficial).",
    "Shark facts follow the Florida Museum (International Shark Attack File) and NSW SharkSmart. No myths, no chasing, touching or feeding marine life.",
    "Red Sea expeditions in partnership with DiveZen Retreats and PADI instructor Hamada.",
  ],
  formatsTitle: "What I offer",
  formats: [
    { title: "UGC videos for your own use", text: "Exclusive vertical videos (9:16, 15–45 s, edited, with subtitles) of your hotel, beach, reef or excursion – for your social media, website and ads." },
    { title: "TikTok LIVE on location", text: "A live stream from your hotel or beach, e.g. a sunset DJ set, reaching viewers in real time." },
    { title: "Posts on my channels", text: "TikToks, Instagram collab Reels and daily stories that tag your property." },
    { title: "Shark Night", text: "An evening talk for guests about shark myths vs. facts, currents and other risks tourists often underestimate, safe snorkelling and diving – in Czech, Slovak or English." },
    { title: "Afro Tribal Bounce DJ sets", text: "Sunset sessions, pool and beach parties with African and tribal rhythms blended with modern electronic dance music." },
  ],
  packageTitle: "Partnership packages",
  packageLead: "Barter partnerships for a stay of at least 7 nights for two people. The scope applies to every week of the stay – a longer stay means more content.",
  packageHead: ["Deliverable", "Hotel / resort", "Travel agency"],
  deliverables: [
    { item: "Exclusive UGC videos", hotel: "3", agency: "5" },
    { item: "Photos and raw footage", hotel: "15–20 photos + raw clips", agency: "20–30 photos + raw clips" },
    { item: "TikTok videos on my channel", hotel: "2", agency: "3" },
    { item: "Instagram collab Reels", hotel: "1", agency: "2" },
    { item: "TikTok LIVE on location", hotel: "3", agency: "3" },
    { item: "Stories with tag", hotel: "daily", agency: "daily + link or promo code" },
    { item: "Guest programme", hotel: "Shark Night + 2 DJ sets a week (2 h)", agency: "Shark Night for your clients" },
    { item: "Snorkelling intro", hotel: "for your guests", agency: "for your clients" },
    { item: "Free guides for guests", hotel: "yes, linked to your property", agency: "yes, linked to your agency" },
    { item: "Reach report", hotel: "within 7 days", agency: "within 7 days" },
  ],
  termsTitle: "Terms",
  terms: [
    "Barter – hotels: complimentary all-inclusive stay for two, minimum 7 nights. I cover my own travel.",
    "Barter – travel agencies: all-inclusive stay for two at a hotel from your portfolio, minimum 7 nights. I cover my own flights. Travel can be part of a long-term partnership.",
    "Paid collaboration (campaigns, ads, commissioned video): price on request, by mutual agreement.",
    "UGC licence: unlimited organic use on your channels and website; paid ads for 6 months.",
    "Exclusivity: possible as part of a long-term partnership, by mutual agreement.",
    "Delivery within 7 days after the stay, one round of edits included.",
    "Music: my own Afro Tribal Bounce tracks or licence-free music, safe for ads.",
    "Partnership posts are clearly labelled as paid partnerships.",
  ],
  contactTitle: "Let's work together",
  contactText: "Send me your property, location and preferred dates. I'll reply with availability and a tailored proposal.",
  igCta: "Message on Instagram",
  tiktokCta: "See TikTok",
};

export default function Page() {
  return <MediaKitPage c={c} />;
}
