export const INQUIRY_EMAIL = "info@sharkypaul.com";

const mail = (subject: string, body: string) =>
  `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const INQUIRY_CS = mail(
  "Poptávka spolupráce – Sharky Paul",
  "Dobrý den,\n\nMísto nebo hotel:\nTermín:\nO co máte zájem (DJ set, Shark Night, obsah, expedice):\nPočet hostů nebo velikost skupiny:\n\nDěkuji.",
);

export const INQUIRY_EN = mail(
  "Collaboration inquiry – Sharky Paul",
  "Hello,\n\nVenue or hotel:\nDates:\nWhat you are interested in (DJ set, Shark Night, content, expedition):\nNumber of guests or group size:\n\nThank you.",
);
