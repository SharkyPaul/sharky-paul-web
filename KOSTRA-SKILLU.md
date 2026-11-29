# KOSTRA SKILLŮ A PLUGINŮ – Sharky Paul

Stav k 26. 11. 2026. Chronologie podle reálných zdrojů (git log, e-maily, časy souborů). Co nelze z tohoto prostředí zjistit, je uvedeno jako neznámé.

Pravidlo: každé tvrzení v této kostře je buď ověřené (viz OVERENI-TVRZENI.md), nebo označené NEOVĚŘENO.

## 1. Chronologie (co se stalo, v tomto pořadí)

| Datum | Událost | Zdroj |
|---|---|---|
| 2026-11-01 | První oslovení Čedoku (spolupráce barterem) | e-mail info@sharkypaul.com |
| 2026-11-03 | První oslovení SopraSub | e-mail |
| 2026-11-04/05 | SopraSub: ambasadorský program Silver, Pavel odpovídá | e-mail |
| 2026-11-07 | Follow-up Dive Club Marsa Alam; odpověď 12. 11. (domluva až na místě) | e-mail |
| 2026-11-17 13:11 | Synchronizace sady skillů Sharky Paul (outreach, overovač, reach, recyklace, střižna, video-making, rozbor-stylu-videa) | čas souborů (čas synchronizace, ne vzniku) |
| 2026-11-18 | Skill tiktok-review (18:19), skill music (21:08); SopraSub podmínky 18. 11. | čas souborů, e-mail |
| 2026-11-19 | Commit: SEO, drobečková navigace | git |
| 2026-11-22 | Commit: databáze hotelových kontaktů; videoklip Nuru ya Usiku v sekci hudba | git |
| 2026-11-23 | Commit: článek Grónský žralok; Čedok odmítl (e-mail 23. 11.) | git, e-mail |
| 2026-11-24 | E-book V16–V18, obálka v3, stránka /dary, Payhip; AXA oslovena | git, e-mail |
| 2026-11-25 | MarketUp: klasická influencer spolupráce nevidí, nabízí pojištění výměnou za výstupy nebo affiliate; skilly volba-modelu (11:04), merch a socialni-kalendar (17:14) | e-mail, čas souborů |
| 2026-11-26 | Vzniklé dokumenty PRAVIDLA-SHARKY.md, PREDAVACI-ZPRAVA.md, ZALOHA-KONVERZACE.md; paměťová záloha stavu | soubory v repu |

Neznámé: datum připojení jednotlivých konektorů (Gmail, Windsor, TubeAlfred, Canva, Vercel, ElevenLabs, Higgsfield, Adobe, HubSpot, Spotify aj.). Z tohoto prostředí nejsou vidět.

## 2. Skilly Sharky Paul – seřazené podle závislostí

Pořadí určuje, co na co navazuje. Poslední krok je vždy ověřovač.

| # | Skill | Účel | Závisí na | Stav kontroly |
|---|---|---|---|---|
| 1 | volba-modelu-podle-ulohy | Vybere model na začátku každého úkolu | nic | OK (soubor existuje) |
| 2 | sharky-paul-reach | SEO a dosah sharkypaul.com, virální obsah | repo app/, public/ | OK (cesty ověřeny) |
| 3 | sharky-paul-socialni-kalendar | Plán publikování | recyklace, tiktok-review | NEOVĚŘENO (chybí kontrola obsahu) |
| 4 | sharky-paul-tiktok-review | Týdenní rozbor TikToku | Windsor, tiktok-insights | NEOVĚŘENO (závisí na Windsoru, trial 30 dní) |
| 5 | rozbor-stylu-videa | Rozbor cizího videa | video-making | OK |
| 6 | video-making | Renderování videí (ffmpeg) | nic | OK |
| 7 | sharky-paul-strizna | Střih 9:16 pro TikTok/Reels/Shorts | video-making, content/hudba.md | OK (cesty ověřeny) |
| 8 | sharky-paul-recyklace | YouTube Shorts a Reels z TikToku | content/backlog.md, tiktok-insights.md | OK (cesty ověřeny) |
| 9 | sharky-paul-music | AI produkce skladby, release, promo | Suno (placený plán), distributor | ČÁSTEČNĚ (viz OVERENI-TVRZENI.md, body 4–6) |
| 10 | sharky-paul-merch | Výroba merche a kalkulace | dodavatelé (neověřeno) | NEOVĚŘENO |
| 11 | sharky-paul-outreach | Oslovování hotelů, CK, pojišťoven | public/media-kit.html, overovač | ČÁSTEČNĚ (viz OVERENI-TVRZENI.md, body 7–8) |
| 12 | sharky-paul-overovac | Kontrola faktů a kontaktů před odesláním | content/hudba.md, tiktok-insights.md | OK (jako poslední krok) |

Obecné skilly (bez vazby na repo): humanizer, docs, xlsx, pdf, pptx, docx, file-reading.

## 3. Pluginy a konektory

Aktivní (zjištěno z nástrojů v relaci): Gmail, Windsor.ai (dvě instance: obecná a social media), TubeAlfred (jen čtení YouTube), Canva, Vercel, ElevenLabs, Higgsfield, Adobe, HubSpot, Notion, Spotify, Zapier, Claude Docs, claude-artifacts, memory, claude-code-remote, remote-devices (přístup k PC).

Každý konektor má popis v tomto repu jen tam, kde ho skill používá. Ostatní jsou volné.

## 4. Kontrolní mechanismy (co hlídá, že to funguje)

1. **Skript kontrola.sh** (v repu). Spustit na začátku relace. Ověří: existují všechny skilly, všechny předávací soubory, všechny cesty, na které skilly odkazují, a že CLAUDE.md obsahuje jen ukazatel a správnou větu o Payhipu.
2. **OVERENI-TVRZENI.md**. Každé externí tvrzení z e-mailů, skillů a e-booku s URL zdroje a datem ověření. Neověřené tvrzení se nepoužije ve výstupu bez označení.
3. **Ověřovač** (skill sharky-paul-overovac) jako povinný poslední krok u každého textu, který odchází ven.
4. **Denní shrnutí stavu** v paměti (/areas/sharky-paul-stav-2026-11.md). Při každé změně se aktualizuje.
5. **Žádné odesílání ani placení bez souhlasu Pavla.** Odesílá se jen po jeho výslovném „ano“ ke konkrétnímu e-mailu.

## 5. Otevřené body (co je třeba udělat, aby to fungovalo)

- Spustit kontrola.sh na začátku každé relace.
- Doplnit kontrolu obsahu u socialni-kalendar a tiktok-review (zatím NEOVĚŘENO).
- Schválit navržené opravy skillů music a outreach (zkontrolovat ve schvalovacím okně).
- Pavel: potvrdit, zda se má na PC zapsat tato kostra a ověřovací log (commit do C:\Users\pavel\sharky-paul-web).
