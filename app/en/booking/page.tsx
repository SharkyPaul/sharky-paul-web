import type { Metadata } from "next";
import BookingPage, { type BookingContent } from "../../components/BookingPage";

export const metadata: Metadata = {
  title: "Book Sharky Paul: DJ Sets, Shark Nights, Content",
  description:
    "Book Sharky Paul for your hotel, resort, beach club or dive centre: Afro Tribal Bounce DJ sets, family 'Shark Night' talks for Czech & Slovak guests.",
  alternates: { canonical: "/en/booking", languages: { en: "/en/booking", cs: "/booking", "x-default": "/en/booking" } },
  openGraph: {
    type: "website",
    url: "https://www.sharkypaul.com/en/booking",
    locale: "en_US",
    title: "Book Sharky Paul – DJ, diver, shark educator",
    description: "DJ sets, Shark Night talks and content partnerships for hotels, resorts and dive centres.",
    images: [{ url: "/images/og-sharkypaul.jpg", width: 1200, height: 630 }],
  },
};

const c: BookingContent = {
  lang: "en",
  url: "https://www.sharkypaul.com/en/booking",
  altUrl: "/booking",
  altLabel: "Česky",
  homeUrl: "/en",
  homeLabel: "Home",
  eyebrow: "Booking · Hotels · Resorts · Beach clubs · Dive centres",
  title: "Book Sharky Paul",
  lead: "Diver, shark educator and DJ since 1999 – now behind the Afro Tribal Bounce sound. One guest, several experiences: music for your nights, ocean stories for your guests and content that reaches Czech and Slovak travellers.",
  offers: [
    {
      title: "DJ sets – Afro Tribal Bounce",
      text: "Sunset sessions, pool and beach parties, club nights. African and tribal rhythms meet modern electronic dance music – an energetic, travel-friendly sound for resort audiences. On the decks since 1999 (formerly as Kristian Calderon): top Czech clubs and line-ups with Nicky Romero, W&W, Nari & Milani and Get Far.",
      get: "A set tailored to the place and time of day: deep and chill Afro by the pool or on the beach during the day, energetic Afro Tribal Bounce in the evening.",
      forWho: "Hotels, resorts, beach bars, clubs and events.",
      how: "Send the venue, date and type of event. We agree on set length and equipment, and I send a proposal.",
    },
    {
      title: "Shark Night for your guests",
      text: "A family-friendly evening programme in Czech or Slovak: shark myths vs facts, currents and other situations tourists often underestimate, how to behave safely while snorkelling and diving, and the Respect the Locals approach to marine life. The shark part is based on Florida Museum (ISAF) and SharkSmart guidance.",
      get: "An evening programme for guests about sharks and staying safe by the sea, with time for questions.",
      forWho: "Hotels and resorts with Czech and Slovak guests, travel agencies and dive centres.",
      how: "We agree on the date and audience (families or adults) and I tailor the programme.",
    },
    {
      title: "Content partnership for the CZ/SK market",
      text: "Short-form video for TikTok, Instagram Reels and YouTube Shorts featuring your resort, reef or dive centre – made for Czech and Slovak travellers, the audience Sharky Paul speaks to.",
      get: "Vertical UGC videos for your channels and website, photos and raw footage, posts on my profiles and TikTok LIVE on location. Full scope in the media kit.",
      forWho: "Hotels, travel agencies, dive centres and gear brands.",
      how: "A short e-mail briefing, a shot plan, filming on location and delivery within 7 days after the stay.",
    },
    {
      title: "Dive expeditions & group trips",
      text: "Small private groups to the Red Sea in cooperation with DiveZen Retreats and PADI instructor Hamada. Open to partnerships with hotels and dive centres in other destinations, including Cape Verde.",
      get: "A small private group in the Red Sea with DiveZen Retreats and PADI instructor Hamada.",
      forWho: "Divers and snorkellers, travel agencies and hotels that want a group programme.",
      how: "Send your dates and group size and I send a proposal.",
    },
  ],
  whyTitle: "Why Sharky Paul",
  why: [
    "One booking, three formats: DJ set, guest programme and content.",
    "Speaks directly to Czech and Slovak travellers: 3.6M+ TikTok views, 96% of the audience from the Czech Republic and Slovakia.",
    "Evidence-based shark education that makes guests feel safer in the water.",
    "Respect the Locals: respect for marine life and for local communities.",
  ],
  contactTitle: "Get in touch",
  contactText: "Tell us your venue, dates and what you have in mind (DJ set, Shark Night, content or a combination). We reply with availability and a proposal.",
  email: "info@sharkypaul.com",
  inquiryCta: "Send an inquiry",
  inquirySubject: "Collaboration inquiry – Sharky Paul",
  inquiryBody: "Hello,\n\nVenue or hotel:\nDates:\nWhat you are interested in (DJ set, Shark Night, content, expedition):\nNumber of guests or group size:\n\nThank you.",
  labels: { get: "What you get", forWho: "Who it's for", how: "How it works" },
  emailCta: "Send an e-mail",
  igCta: "Message on Instagram",
  listenCta: "Listen on Spotify",
};

export default function Page() {
  return <BookingPage c={c} />;
}
