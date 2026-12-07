import type { Metadata } from "next";
import InquiryRedirect from "../../components/InquiryRedirect";
import { INQUIRY_EN, INQUIRY_EMAIL } from "../../content/inquiry";

export const metadata: Metadata = {
  title: "Collaboration inquiry | Sharky Paul",
  robots: { index: false, follow: true },
  alternates: { canonical: "/en/booking" },
};

export default function Page() {
  return (
    <InquiryRedirect
      href={INQUIRY_EN}
      title="Opening your inquiry e-mail…"
      text={`If nothing opens, tap the button below or write to ${INQUIRY_EMAIL}.`}
      cta="Write the inquiry"
      back="Back to booking"
      backHref="/en/booking"
    />
  );
}
