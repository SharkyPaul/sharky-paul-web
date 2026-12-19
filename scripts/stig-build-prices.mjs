// Sestaví content/stig-prices.json z výsledků Kiwi (search-flight) uložených jako JSON soubory.
// Použití: node scripts/stig-build-prices.mjs <složka_s_json> [čas_ověření_ISO]
// Pravidla: žádné domyšlené ceny; každý záznam nese čas ověření a odkaz na rezervaci u poskytovatele.
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const verifiedAt = process.argv[3] || new Date().toISOString();
if (!dir) throw new Error("Chybí složka s JSON soubory.");

const routes = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json") || x.endsWith(".txt"))) {
  let j;
  try { j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); } catch { continue; }
  if (!j.itineraries || !j.itineraries.length) continue;
  const q = j.query || "";
  const m = q.match(/^(\w{3}) → (\w{3}) /);
  if (!m) continue;
  // Přeskočit hledání, které povolilo přestupy na samostatné letenky (self-transfer) u tras s přestupy.
  const direct = /≤0 stops/.test(q);
  const noSelf = /no self-transfer/.test(q);
  if (!direct && !noSelf) continue;
  const key = `${m[1]}-${m[2]}`;
  const items = j.itineraries.map((i) => ({
    price: i.price,
    currency: j.currency,
    depart: i.outbound.departureTime.slice(0, 10),
    back: i.inbound?.departureTime?.slice(0, 10) ?? null,
    airlines: [...new Set([...(i.outbound.segments || []), ...(i.inbound?.segments || [])].map((s) => s.carrierName))],
    stopsOut: i.outbound.stops,
    stopsBack: i.inbound?.stops ?? 0,
    routeOut: i.outbound.route,
    routeBack: i.inbound?.route ?? [],
    hours: Math.round((i.totalDurationSeconds / 3600) * 10) / 10,
    checkedBag: i.baggage?.checkedBag ?? 0,
    cabinBag: i.baggage?.cabinBag ?? 0,
    bookingUrl: i.bookingUrl,
  }));
  items.sort((a, b) => a.price - b.price);
  routes[key] = { from: m[1], to: m[2], nights: "7–8", query: q, offers: items.slice(0, 5) };
}
const out = { verifiedAt, source: "Kiwi.com (ceny za 1 dospělého, zpáteční, v době ověření)", routes };
fs.writeFileSync(path.resolve("content/stig-prices.json"), JSON.stringify(out, null, 2) + "\n");
console.log(Object.keys(routes).join(", "));
