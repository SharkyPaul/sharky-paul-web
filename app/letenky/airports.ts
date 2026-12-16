// Pilotní letiště STIG (brief §10). Pevný seznam = jen skutečné IATA kódy, žádný volný text.

export interface Airport {
  code: string;
  label: string;
}

export const ORIGINS: { country: string; airports: Airport[] }[] = [
  {
    country: "Česko",
    airports: [
      { code: "PRG", label: "Praha (PRG)" },
      { code: "BRQ", label: "Brno (BRQ)" },
      { code: "OSR", label: "Ostrava (OSR)" },
      { code: "PED", label: "Pardubice (PED)" },
    ],
  },
  {
    country: "Německo",
    airports: [
      { code: "BER", label: "Berlín (BER)" },
      { code: "DRS", label: "Drážďany (DRS)" },
      { code: "LEJ", label: "Lipsko/Halle (LEJ)" },
      { code: "NUE", label: "Norimberk (NUE)" },
      { code: "MUC", label: "Mnichov (MUC)" },
      { code: "FRA", label: "Frankfurt (FRA)" },
    ],
  },
  {
    country: "Rakousko",
    airports: [
      { code: "VIE", label: "Vídeň (VIE)" },
      { code: "LNZ", label: "Linec (LNZ)" },
      { code: "SZG", label: "Salcburk (SZG)" },
      { code: "GRZ", label: "Štýrský Hradec (GRZ)" },
      { code: "INN", label: "Innsbruck (INN)" },
    ],
  },
  {
    country: "Polsko",
    airports: [
      { code: "WAW", label: "Varšava (WAW)" },
      { code: "KTW", label: "Katovice (KTW)" },
      { code: "KRK", label: "Krakov (KRK)" },
      { code: "WRO", label: "Vratislav (WRO)" },
      { code: "POZ", label: "Poznaň (POZ)" },
      { code: "GDN", label: "Gdaňsk (GDN)" },
    ],
  },
];

export const DESTINATIONS: Airport[] = [
  { code: "RMF", label: "Marsa Alam, Egypt (RMF)" },
  { code: "HRG", label: "Hurghada, Egypt (HRG)" },
  { code: "SID", label: "Sal, Kapverdy (SID)" },
];

/** Odlet jen z evropských pilotních letišť, přílet jen do pilotních cílů (audit GPT: RMF→PRG nesmí projít). */
export const ORIGIN_CODES = new Set<string>(ORIGINS.flatMap((g) => g.airports.map((a) => a.code)));
export const DESTINATION_CODES = new Set<string>(DESTINATIONS.map((a) => a.code));
