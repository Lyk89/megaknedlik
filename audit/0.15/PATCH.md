# MEGAKNEDLÍK 0.15 – Legendy českého sídliště

Rework všech 21 hrdinů podle schváleného návrhu. Všechna ID, zkušenosti, odemčení, dovednosti a skiny zůstávají. Síťový protokol: PeerJS v8, veřejné lobby v7.

## Změny hrdinů

| Hrdina (ID) | Class | Zbraň | Pasivní | Speciální |
|---|---|---|---|---|
| Král laviček (`kotlar`) | Tank | Narvaná igelitka | Tři vrstvy oblečení: +4 brnění, +25 % životů | Nákupní vozík (10 s) |
| Babička Knedlíková (`babicka`) | Tank | **Váleček na těsto** (nový) | Domácí strava: regenerace 1,3 HP/s, léčení ×1,3 | Nedělní oběd: léčivá zóna 6 s (20 s) |
| Stěhovák z osmého patra (`misa`) | Tank | **Stěhovaná lednice** (nová) | Bez výtahu: +70 % životů, +4 brnění, rázová vlna po skoku | Skříň, přes kterou nepřátelé 6 s neprojdou (15 s) |
| Pan Vrchní (`vrchni`) | DPS | Pivní tácky | Obsluha nestíhá: zásahy zrychlují útoky až o 15 % | Hospoda zavírá!: 4 půllitry (12 s) |
| Děda z garáže (`libso`) | DPS | Výfuk | Zahřátý motor: při jízdě až +25 % poškození | Turbo bez STK: 3 s zrychlení se stopou kouře (14 s) |
| Pařan z paneláku (`filda`) | DPS | Klávesnice | Herní reflexy: 12 % úhyb | Overclock: po 14 zabitích za 5 s útoky 2× rychleji na 4 s |
| Sokolský zápasník (`adam`) | DPS | Údery a kopy | Každý 3. zásah dvojnásobný; +15 % životů, +1 brnění | Sokolský výpad do skupiny (12 s) |
| Paní s jezevčíkama (`jezkova`) | DPS | **Jezevčíci** (přepracováno) | Buřtík útočí, Flek hlídá (−15 % poškození paničce) | Oba na nejsilnějšího nepřítele 4 s s 2× poškozením (12 s) |
| Řidič MHD (`ridic`) | DPS | **Autobus** (vyznačená trasa) | Jízdní řád: každý 3. spoj kloubový, +40 % | Náhradní doprava: 4 spoje z různých směrů (18 s) |
| Kuchařka ze školní jídelny (`jidelna`) | Support | Naběračka polévky | Přídavek: léčí až 2× víc zraněné spojence | Oběd zdarma: 3 porce jídla (18 s) |
| Dobrovolný hasič (`hasic`) | Support | Hadice | První na místě: 2× rychlejší oživování | Vodní clona (14 s) |
| Trenér florbalu (`trener`) | Support | Florbalák | Týmová hra: zásahy označí nepřítele (+15 % poškození) | Oddechový čas: +8 % životů, +15 % rychlost útoků 5 s (12 s) |
| Kutil Jarda (`jarda`) | Support | Montážní pěna | Zlaté české ručičky: vlastní štít ×1,5; +2 brnění, +15 % životů | To ještě vydrží!: štít partě (16 s) |
| Poštovní doručovatelka (`postarka`) | **Support** (dřív Ekonomika) | Balík | Doručení do vlastních rukou: +50 % dosah sběru | Expresní zásilka: léky 12 % nebo bojový bonus pro partu (18 s) |
| Paní Úřednice (`urednice`) | Kontrola | Razítko | Chybí příloha: zásah zpomalí o 35 % na 2 s | Zamítnuto! (14 s) |
| Domovnice (`uklizecka`) | Kontrola | Domovnický smeták | Domovní řád: odstrčí blízké nepřátele každou 1,2 s | Schůze nájemníků: kruh se zpomalením 60 % (14 s) |
| Třídní učitel (`ucitel`) | Kontrola | **Létající křídy** (nové) | Pozor při hodině: zásahy označí nepřítele | K tabuli!: zastaví elity, střelce a bosse (12 s) |
| Rybář Pepa (`rybar`) | Kontrola | Udice (zpomaluje, nepřitahuje) | Zkušený rybář: zpomalení 45 % na 2,5 s; +20 % životů, +1 brnění | Nahazování: stáhne skupinu k návnadě daleko od hráče (10 s) |
| Instalatér Mirek (`instalater`) | Kontrola | Hasák | Pod tlakem: pohyb natlakuje další hod až o 50 % | Prasklá stoupačka: gejzír, omráčení 1,4 s (8 s) |
| Předseda SVJ (`frantisek`) | Ekonomika | **Zápisy ze schůze** (nové) | Fond oprav: +25 % bankovek, bankovka každých 10 s; +20 % životů, +1 brnění | Mimořádná schůze: +15 % XP partě, přetočení výběru (30 s) |
| Prodavačka z večerky (`prodavacka`) | Ekonomika | Drobné | Stálý zákazník: truhly −15 %, +10 % životů | Akce týdne: −25 % ceny a +50 % bankovek na 6 s (16 s) |

Zbraní je nyní 32 a evolucí 32 (nové: Válečková lavina, Americká lednice, Barevné křídy, Stanovy SVJ).

## Simulace

Simulátor: `node audit/0.15/simulate.cjs <hrdina|all> <normální> <nesmrtelné>`, mapa Sídliště, stupeň 1, normální hry do 600 s (`NORMAL_T`), útočné hry 300 s s nesmrtelným botem. Strategie bota se střídají (vyvážená, obranná, útočná).

1. **1. kolo – 588 her** (20 přežití + 8 útočných na hrdinu) na první verzi reworku: [runs](round1-runs.jsonl), [souhrn](round1-summary.json).
2. **Úpravy podle 1. kola:**
   - oslabeni Řidič MHD, Poštovní doručovatelka, Instalatér a Pan Vrchní;
   - posíleni Předseda SVJ, Kutil Jarda, Král laviček, jezevčíci, Pařan, Sokolský zápasník a Prodavačka.
3. **Kontrolní kolo – 294 her** (10 + 4 na hrdinu): [runs](round2-runs.jsonl).
4. **Druhá úprava:**
   - oslabeni Řidič, Děda z garáže a Instalatér;
   - posíleni Předseda SVJ, Král laviček a Rybář.
5. **Cílené ověření těchto šesti hrdinů – 84 her:** [runs](round3-runs.jsonl).

Skóre = 50 × přežití / medián přežití + 50 × zabití / medián zabití (100 = průměrný hrdina).

| Pořadí po úpravách | Class | Skóre 1. kolo | Skóre finální | Přežití | Výhry | Zabití za 5 min |
|---|---|---|---|---|---|---|
| 1. Kuchařka ze školní jídelny | Support | 110.8 | 152.3 | 443.6 s | 20% | 2059 |
| 2. Řidič MHD | DPS | 131 | 125.8 | 300.5 s | 30% | 1929 |
| 3. Sokolský zápasník | DPS | 91.8 | 122.9 | 286.8 s | 10% | 1909 |
| 4. Pan Vrchní | DPS | 117.5 | 118.6 | 379.9 s | 30% | 1486 |
| 5. Stěhovák z osmého patra | Tank | 104.7 | 114.5 | 457.3 s | 50% | 1122 |
| 6. Babička Knedlíková | Tank | 108.1 | 113.9 | 387.5 s | 30% | 1348 |
| 7. Paní s jezevčíkama | DPS | 85.3 | 111.7 | 447.4 s | 40% | 1090 |
| 8. Instalatér Mirek | Kontrola | 118.5 | 111 | 368.1 s | 40% | 1346 |
| 9. Domovnice | Kontrola | 97.3 | 109.8 | 292.9 s | 0% | 1578 |
| 10. Třídní učitel | Kontrola | 106.7 | 109.6 | 369.1 s | 30% | 1311 |
| 11. Dobrovolný hasič | Support | 87.5 | 103.4 | 403.4 s | 10% | 1046 |
| 12. Paní Úřednice | Kontrola | 93.6 | 101.7 | 377.3 s | 40% | 1096 |
| 13. Rybář Pepa | Kontrola | 92.3 | 98.3 | 329.9 s | 10% | 1179 |
| 14. Poštovní doručovatelka | Support | 127.1 | 97.9 | 259.9 s | 20% | 1412 |
| 15. Trenér florbalu | Support | 94.3 | 96.9 | 341.5 s | 30% | 1106 |
| 16. Prodavačka z večerky | Ekonomika | 85.5 | 95.4 | 348.9 s | 20% | 1045 |
| 17. Kutil Jarda | Support | 76.3 | 93.1 | 300.7 s | 10% | 1158 |
| 18. Děda z garáže | DPS | 113.7 | 91.4 | 226.3 s | 10% | 1374 |
| 19. Král laviček | Tank | 84.9 | 90.7 | 291.3 s | 10% | 1133 |
| 20. Pařan z paneláku | DPS | 86.8 | 88.4 | 337.2 s | 40% | 921 |
| 21. Předseda SVJ | Ekonomika | 70.1 | 82.1 | 251 s | 10% | 1070 |

![Celkové skóre](final-score.png)
![Přežití](final-survival.png)
![Útok](final-attack.png)

### Jak číst výsledky

- Rozptyl je velký: směrodatná chyba přežití je kolem ±60 s při 10 hrách. Rozdíly do zhruba 15 bodů skóre nejsou průkazné.
- Kuchařka ze školní jídelny se mezi koly beze změny posunula ze 111 na 152 bodů. Je to náhoda malého vzorku (4 útočné hry s rozptylem ±477 zabití); skutečná hodnota bude mezi tím.
- Po úpravách už žádný hrdina neklesá pod 80 bodů. V 1. kole to byly Předseda SVJ (70) a Kutil Jarda (76).
- Tankové a support mají vyšší přežití a nižší útok, DPS naopak, takže classy plní svou roli.
