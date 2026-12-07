import type { MetadataRoute } from "next";

const SITE = "https://www.sharkypaul.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Datum poslední skutečné změny obsahu (z historie gitu). Při úpravě stránky datum aktualizuj.
  const d = (iso: string) => new Date(`${iso}T00:00:00Z`);
  return [
    { url: `${SITE}/`, lastModified: d("2026-12-07"), changeFrequency: "weekly", priority: 1, alternates: { languages: { cs: `${SITE}/`, en: `${SITE}/en`, "x-default": `${SITE}/en` } } },
    { url: `${SITE}/en`, lastModified: d("2026-12-07"), changeFrequency: "weekly", priority: 0.9, alternates: { languages: { cs: `${SITE}/`, en: `${SITE}/en`, "x-default": `${SITE}/en` } } },
    { url: `${SITE}/myty-o-zralocich`, lastModified: d("2026-11-09"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/myty-o-zralocich`, en: `${SITE}/en/shark-myths`, "x-default": `${SITE}/en/shark-myths` } } },
    { url: `${SITE}/en/shark-myths`, lastModified: d("2026-11-09"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/myty-o-zralocich`, en: `${SITE}/en/shark-myths`, "x-default": `${SITE}/en/shark-myths` } } },
    { url: `${SITE}/co-delat-kdyz-potkas-zraloka`, lastModified: d("2026-11-09"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/co-delat-kdyz-potkas-zraloka`, en: `${SITE}/en/what-to-do-if-you-see-a-shark`, "x-default": `${SITE}/en/what-to-do-if-you-see-a-shark` } } },
    { url: `${SITE}/en/what-to-do-if-you-see-a-shark`, lastModified: d("2026-12-06"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/co-delat-kdyz-potkas-zraloka`, en: `${SITE}/en/what-to-do-if-you-see-a-shark`, "x-default": `${SITE}/en/what-to-do-if-you-see-a-shark` } } },
    { url: `${SITE}/zralok-megalodon`, lastModified: d("2026-11-16"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/zralok-megalodon`, en: `${SITE}/en/megalodon-shark`, "x-default": `${SITE}/en/megalodon-shark` } } },
    { url: `${SITE}/en/megalodon-shark`, lastModified: d("2026-11-16"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/zralok-megalodon`, en: `${SITE}/en/megalodon-shark`, "x-default": `${SITE}/en/megalodon-shark` } } },
    { url: `${SITE}/nejvetsi-bili-zraloci`, lastModified: d("2026-11-16"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/nejvetsi-bili-zraloci`, en: `${SITE}/en/biggest-great-white-sharks`, "x-default": `${SITE}/en/biggest-great-white-sharks` } } },
    { url: `${SITE}/en/biggest-great-white-sharks`, lastModified: d("2026-11-16"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/nejvetsi-bili-zraloci`, en: `${SITE}/en/biggest-great-white-sharks`, "x-default": `${SITE}/en/biggest-great-white-sharks` } } },
    { url: `${SITE}/gronsky-zralok`, lastModified: d("2026-12-06"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/gronsky-zralok`, en: `${SITE}/en/greenland-shark`, "x-default": `${SITE}/en/greenland-shark` } } },
    { url: `${SITE}/en/greenland-shark`, lastModified: d("2026-12-06"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/gronsky-zralok`, en: `${SITE}/en/greenland-shark`, "x-default": `${SITE}/en/greenland-shark` } } },
    { url: `${SITE}/uss-indianapolis`, lastModified: d("2026-11-17"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/uss-indianapolis`, en: `${SITE}/en/uss-indianapolis`, "x-default": `${SITE}/en/uss-indianapolis` } } },
    { url: `${SITE}/en/uss-indianapolis`, lastModified: d("2026-11-17"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/uss-indianapolis`, en: `${SITE}/en/uss-indianapolis`, "x-default": `${SITE}/en/uss-indianapolis` } } },
    { url: `${SITE}/zralok-bily`, lastModified: d("2026-11-16"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/zralok-obrovsky`, lastModified: d("2026-11-17"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/odpuzovace-zraloku`, lastModified: d("2026-11-29"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/odpuzovace-zraloku`, en: `${SITE}/en/shark-repellents`, "x-default": `${SITE}/en/shark-repellents` } } },
    { url: `${SITE}/en/shark-repellents`, lastModified: d("2026-11-29"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/odpuzovace-zraloku`, en: `${SITE}/en/shark-repellents`, "x-default": `${SITE}/en/shark-repellents` } } },
    { url: `${SITE}/jak-zralok-vnima-svet`, lastModified: d("2026-11-30"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/jak-zralok-vnima-svet`, en: `${SITE}/en/how-sharks-sense-the-world`, "x-default": `${SITE}/en/how-sharks-sense-the-world` } } },
    { url: `${SITE}/proc-ocean-potrebuje-zraloky`, lastModified: d("2026-12-01"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/proc-ocean-potrebuje-zraloky`, en: `${SITE}/en/why-the-ocean-needs-sharks`, "x-default": `${SITE}/en/why-the-ocean-needs-sharks` } } },
    { url: `${SITE}/en/why-the-ocean-needs-sharks`, lastModified: d("2026-12-01"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/proc-ocean-potrebuje-zraloky`, en: `${SITE}/en/why-the-ocean-needs-sharks`, "x-default": `${SITE}/en/why-the-ocean-needs-sharks` } } },
    { url: `${SITE}/en/how-sharks-sense-the-world`, lastModified: d("2026-11-30"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/jak-zralok-vnima-svet`, en: `${SITE}/en/how-sharks-sense-the-world`, "x-default": `${SITE}/en/how-sharks-sense-the-world` } } },
    { url: `${SITE}/zralok-tygri`, lastModified: d("2026-11-17"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/pirati-z-karibiku`, lastModified: d("2026-11-08"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/zraloci`, lastModified: d("2026-12-07"), changeFrequency: "weekly", priority: 0.9, alternates: { languages: { cs: `${SITE}/zraloci`, en: `${SITE}/en/sharks`, "x-default": `${SITE}/en/sharks` } } },
    { url: `${SITE}/en/sharks`, lastModified: d("2026-12-07"), changeFrequency: "weekly", priority: 0.9, alternates: { languages: { cs: `${SITE}/zraloci`, en: `${SITE}/en/sharks`, "x-default": `${SITE}/en/sharks` } } },
    { url: `${SITE}/zraloci-v-egypte`, lastModified: d("2026-12-07"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/egypt`, lastModified: d("2026-12-07"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/kniha`, lastModified: d("2026-12-04"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/kniha`, en: `${SITE}/en/book`, "x-default": `${SITE}/en/book` } } },
    { url: `${SITE}/en/book`, lastModified: d("2026-12-04"), changeFrequency: "monthly", priority: 0.8, alternates: { languages: { cs: `${SITE}/kniha`, en: `${SITE}/en/book`, "x-default": `${SITE}/en/book` } } },
    { url: `${SITE}/dary`, lastModified: d("2026-12-04"), changeFrequency: "monthly", priority: 0.6, alternates: { languages: { cs: `${SITE}/dary`, en: `${SITE}/en/donations`, "x-default": `${SITE}/en/donations` } } },
    { url: `${SITE}/en/donations`, lastModified: d("2026-12-04"), changeFrequency: "monthly", priority: 0.5, alternates: { languages: { cs: `${SITE}/dary`, en: `${SITE}/en/donations`, "x-default": `${SITE}/en/donations` } } },
    { url: `${SITE}/snorchlovani-rude-more`, lastModified: d("2026-12-07"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/snorchlovani-rude-more`, en: `${SITE}/en/red-sea-snorkeling-safety`, "x-default": `${SITE}/en/red-sea-snorkeling-safety` } } },
    { url: `${SITE}/en/red-sea-snorkeling-safety`, lastModified: d("2026-12-07"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/snorchlovani-rude-more`, en: `${SITE}/en/red-sea-snorkeling-safety`, "x-default": `${SITE}/en/red-sea-snorkeling-safety` } } },
    { url: `${SITE}/nebezpecna-morska-zvirata-egypt`, lastModified: d("2026-12-07"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/nebezpecna-morska-zvirata-egypt`, en: `${SITE}/en/dangerous-marine-animals-egypt`, "x-default": `${SITE}/en/dangerous-marine-animals-egypt` } } },
    { url: `${SITE}/en/dangerous-marine-animals-egypt`, lastModified: d("2026-12-07"), changeFrequency: "monthly", priority: 0.9, alternates: { languages: { cs: `${SITE}/nebezpecna-morska-zvirata-egypt`, en: `${SITE}/en/dangerous-marine-animals-egypt`, "x-default": `${SITE}/en/dangerous-marine-animals-egypt` } } },
    { url: `${SITE}/aplikace`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.8, alternates: { languages: { cs: `${SITE}/aplikace`, en: `${SITE}/en/app`, "x-default": `${SITE}/en/app` } } },
    { url: `${SITE}/en/app`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.7, alternates: { languages: { cs: `${SITE}/aplikace`, en: `${SITE}/en/app`, "x-default": `${SITE}/en/app` } } },
    { url: `${SITE}/booking`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.8, alternates: { languages: { cs: `${SITE}/booking`, en: `${SITE}/en/booking`, "x-default": `${SITE}/en/booking` } } },
    { url: `${SITE}/en/booking`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.8, alternates: { languages: { cs: `${SITE}/booking`, en: `${SITE}/en/booking`, "x-default": `${SITE}/en/booking` } } },
    { url: `${SITE}/kit`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/media-kit`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.7, alternates: { languages: { cs: `${SITE}/media-kit`, en: `${SITE}/en/media-kit`, "x-default": `${SITE}/en/media-kit` } } },
    { url: `${SITE}/en/media-kit`, lastModified: d("2026-11-07"), changeFrequency: "monthly", priority: 0.7, alternates: { languages: { cs: `${SITE}/media-kit`, en: `${SITE}/en/media-kit`, "x-default": `${SITE}/en/media-kit` } } },
    { url: `${SITE}/downloads/sharky-paul-prevence-zraloci.pdf`, lastModified: d("2026-10-29"), changeFrequency: "monthly", priority: 0.8 },
  ];
}
