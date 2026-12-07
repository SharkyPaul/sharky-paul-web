import type { Metadata } from "next";
import InquiryRedirect from "../components/InquiryRedirect";
import { INQUIRY_CS, INQUIRY_EMAIL } from "../content/inquiry";

export const metadata: Metadata = {
  title: "Poptávka spolupráce",
  robots: { index: false, follow: true },
  alternates: { canonical: "/booking" },
};

export default function Page() {
  return (
    <InquiryRedirect
      href={INQUIRY_CS}
      title="Otevírám e-mail s poptávkou…"
      text={`Pokud se e-mail neotevře, klepni na tlačítko níže nebo napiš na ${INQUIRY_EMAIL}.`}
      cta="Napsat poptávku"
      back="Zpět na booking"
      backHref="/booking"
    />
  );
}
