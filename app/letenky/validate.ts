import { ORIGIN_CODES, DESTINATION_CODES } from "./airports";

export interface TripInput {
  from: string;
  to: string;
  depart: string; // YYYY-MM-DD
  back: string; // YYYY-MM-DD nebo ""
}

export interface FieldErrors {
  from?: string;
  to?: string;
  depart?: string;
  back?: string;
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Skutečný kalendářní den ve tvaru YYYY-MM-DD (odmítne 2027-02-31, 2027-99-99, 2027-02-29; přijme 2028-02-29). */
export function isRealDate(value: string): boolean {
  const m = DATE_RE.exec(value);
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1900 || y > 2999 || mo < 1 || mo > 12 || d < 1) return false;
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
  return d <= days;
}

/** Dnešní datum v místním čase uživatele jako YYYY-MM-DD. */
export function todayLocal(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Deterministická validace vstupu. Vrací prázdný objekt, když je vše v pořádku. */
export function validateTrip(input: TripInput, today: string): FieldErrors {
  const errors: FieldErrors = {};

  if (!ORIGIN_CODES.has(input.from)) errors.from = "Vyberte letiště odletu ze seznamu.";
  if (!DESTINATION_CODES.has(input.to)) errors.to = "Vyberte cílové letiště ze seznamu.";

  if (!isRealDate(input.depart)) {
    errors.depart = "Vyberte datum odletu.";
  } else if (input.depart < today) {
    errors.depart = "Datum odletu nesmí být v minulosti.";
  }

  if (input.back) {
    if (!isRealDate(input.back)) {
      errors.back = "Datum návratu není platné.";
    } else if (!errors.depart && input.back < input.depart) {
      errors.back = "Návrat nesmí být dřív než odlet.";
    }
  }

  return errors;
}

/** Odkaz na Google Flights. Google nemá veřejné API ani zdokumentovaný formát odkazu.
 *  Formát ověřen ručně v Chrome 16. 12. 2026 (Issue #2):
 *   - „Flights to X airport from Y airport on DATE through DATE“ → zpáteční, obě data vyplněná
 *   - „… on DATE oneway“ → jednosměrná; bez „oneway“ Google sám doplní zpáteční let
 *   - slovo „airport“ je nutné: samotné „SID“ Google přečetl jako město Šid místo Salu
 *  Formát „Flights from X to Y on DATE“ trasu NEpředvyplnil. */
export function buildGoogleFlightsUrl(input: TripInput): string {
  const base = `Flights to ${input.to} airport from ${input.from} airport on ${input.depart}`;
  const q = input.back ? `${base} through ${input.back}` : `${base} oneway`;
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(q)}`;
}
