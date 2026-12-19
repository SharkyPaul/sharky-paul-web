import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SHARKY TRAVEL INTELLIGENCE – ceny letenek k moři",
  description: "Ověřené ceny zpátečních letenek z Prahy, Brna a Vídně do Marsa Alam, Hurghady a na Kapverdy s časem ověření.",
  alternates: { canonical: "/stig" },
  robots: { index: false, follow: true },
};

export default function StigLayout({ children }: { children: React.ReactNode }) {
  return children;
}
