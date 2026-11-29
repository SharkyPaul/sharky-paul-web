# E-book na Payhip – podklady k vložení

## Název produktu
Dovolená u moře bez průšvihu – Šnorchlování, žraloci a respekt k útesu (e-book Sharky Paul, 70 stran)

## Cena (KE SCHVÁLENÍ PAVLEM)
149 Kč (schváleno Pavlem 29. 11. 2026). Bez slevového kódu.

## Krátký popis (1 věta)
Všechno, co potřebuješ vědět, než skočíš do moře: bezpečné šnorchlování, žraloci a jedovatí tvorové, první pomoc u moře a respekt k útesu.

## Popis produktu
Šnorchluju a potápím se od roku 2010, od chorvatského Brače až po longimany v Rudém moři. Do tohohle e-booku jsem dal všechno, co bych chtěl vědět já, když jsem začínal.

Co v něm najdeš:
- Proč šnorchlovat? Mýty vs. realita
- Fyzika oceánu po lopatě
- Tlak, dýchání a tvoje tělo
- Vybavení, které skutečně potřebuješ (a co je zbytečné)
- Co tě čeká pod hladinou (fauna a podvodní signály)
- Žraloci bez hysterie
- Predátoři, které nikdo nečeká
- Top destinace očima Sharky Paula (Egypt, Maledivy, Azory, Chorvatsko…)
- Respect the Locals: pravidla útesu
- Krizové situace a jak je přežít (proudy, panika, křeče)
- NOVĚ: První pomoc u moře – škrtidlo a silné krvácení, bodnutí odrancem a perutýnem, homolice, chobotnice kroužkovaná, mořský had, medúzy, anafylaktický šok, resuscitace a tonutí, „masožravá bakterie“ (prevence), lékárnička na lodní výlet a tahák „co na co“
- Ze šnorchlaře potápěčem
- Mořské legendy (Kraken, Megalodon, Bermudský trojúhelník…)
- Legendy potápění: od Halleyho zvonu po Jamese Camerona

10 Kč z každého prodaného e-booku posílám na ochranu žraloků přes organizaci Be Sea (Nadační fond CCBC). Každý dar zveřejňuju jednou za čtvrtletí na sharkypaul.com/dary.

Pro koho: pro každého, kdo jede k moři – od úplného začátečníka po toho, kdo chce šnorchlovat bezpečněji a vidět víc.

Formát: PDF, 70 stran, plné fotek z mých ponorů, čeština. Stáhneš ihned po zaplacení.

Obecná informace, nenahrazuje kurz první pomoci, výcvik ani pokyny místního průvodce. Při ohrožení života volej záchranku (v Egyptě 123, v EU 112).

## Vánoční text (prosinec, přidat nad popis)
Dárek pro toho, kdo letí k moři. Pošli mu PDF ještě před odletem: první pomoc, žraloci bez strašení a tipy, kde šnorchlovat. Stáhneš hned po zaplacení, takže to stihneš i na poslední chvíli.

## Soubor
/mnt/attach/outputs/Sharky_Paul_Dovolena_u_more_bez_prusvihu_V31.pdf (V31, 70 stran, ověřeno 29. 11. 2026)
Obálka pro Payhip: /mnt/attach/outputs/Obalka_Dovolena_u_more_bez_prusvihu_v3.jpg (1600×2560; žralok: Hamada, se svolením)

## Prompt na obálku (Gemini / Nano Banana)
Vertical ebook cover, 1600x2560. Underwater Red Sea scene in clear turquoise water, sunlight rays from the surface, a colorful coral reef at the bottom, a snorkeler silhouette at the surface seen from below. Bold white title text at the top: "PRŮVODCE ŠNORCHLOVÁNÍM", smaller subtitle below: "pro každého". At the bottom in bold: "SHARKY PAUL". Clean modern typography, high contrast, no other text, no logos of other brands, no real people's faces, photorealistic.

## Po spuštění
Odkaz z Payhipu vložit do `PAYHIP_URL` v app/content/kniha.ts (stránka /kup pak přesměruje na Payhip). Do bia dávat sharkypaul.com/kniha, ne přímo Payhip (měříme kliknutí).

## Dar na ochranu žraloků (závazek z popisu produktu)
- Komu: Be Sea, Nadační fond CCBC – https://www.darujme.cz/projekt/1205750
- Kolik: 10 Kč za každý prodaný kus (počet prodejů z Payhip → Sales)
- Kdy: první týden v lednu, dubnu, červenci a říjnu za předchozí čtvrtletí
- Důkaz: nový řádek v app/content/dary.ts (období, kusy, částka, datum) → stránka sharkypaul.com/dary; záznam i do tabulky „Dary Be Sea“ v řídicím dokumentu
