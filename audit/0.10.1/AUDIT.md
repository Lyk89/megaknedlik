# MEGAKNEDLÍK – audit a balanc verze 0.10.1

**19. 12. 2026 · zdrojový commit `e38c12e56e4611cee8e56136d2f7b0c56cb0300b` · 560 dokončených simulací.**
Toto je diagnostický audit, žádný herní parametr nebyl změněn.

## Výsledky v kostce

- Nejlepší kombinované indexy: Paní z jídelny (85.7), Míša Kulička (79.1), Paní Úřednice (78.0).
- Nejslabší kombinované indexy: Děda Libšo (49.8), Kungfu Adam (52.0), Paní s jezevčíkama (54.8).
- Nejdelší přežití (sekundy): Paní z jídelny (254), Babička Knedlíková (229), Míša Kulička (209).
- Nejvíc zabití v 5 min nesmrtelného režimu: Pan Vrchní (1 790), Paní Úřednice (1 637), Uklízečka ze školy (1 636).
- Nejnižší přežití (sekundy): Děda Libšo (129), Kungfu Adam (144), Pan Vrchní (162).
- Nejméně zabití v nesmrtelném režimu: Paní s jezevčíkama (879), Hasič dobrovolník (940), Kungfu Adam (1 001).
- Nejlepší poškození bossů v běžném režimu: Paní z jídelny (2 378), Míša Kulička (2 171), Sekuriťák (1 736).
- Průměrná hodnota všech hrdinů: 182 s přežití, 1 271 zabití v nesmrtelném režimu.

**Neodstraňovat hrdiny.** Sólo měří přežití a zabíjení, nikoli užitečnost role v týmu. Polévka, aura zpomalení, přitažení, omráčení, ekonomika a léčba mohou být v co-op důležitější než pořadí v tomto grafu. Překrývající se intervaly znamenají vysokou nejistotu; střed tabulky není přesné pořadí. 

## Grafy

### Přežití
![Průměrné přežití](charts/01-preziti.png)

### Útok
![Počet zabití v nesmrtelných hrách](charts/02-utok.png)

### Celková síla
![Kombinovaný index](charts/03-celkove-poradi.png)

### Bossové
![Poškození bossů v běžném běhu](charts/04-bossove.png)

### Útok vs přežití
![Útok a výdrž](charts/05-utok-vydrz.png)

## Všech 20 hrdinů

| Pořadí | Hrdina | Class | Přežití s (95% interval) | Dožilo 300 s | Zabití běžně | Zabití nesmrtelný (95% interval) | Boss dmg běžně | Index |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | Paní z jídelny | Support | 254 (226–279) | 12/20 | 1 347 | 1 557 (1 406–1 720) | 2 378 | 85.7 |
| 2 | Míša Kulička | Tank | 209 (181–238) | 6/20 | 824 | 1 586 (956–2 401) | 2 171 | 79.1 |
| 3 | Paní Úřednice | Kontrola | 194 (165–224) | 4/20 | 774 | 1 637 (1 315–2 006) | 1 152 | 78.0 |
| 4 | Pan Vrchní | DPS | 162 (143–183) | 1/20 | 692 | 1 790 (1 446–2 197) | 747 | 76.9 |
| 5 | Babička Knedlíková | Tank | 229 (199–260) | 8/20 | 998 | 1 316 (1 180–1 409) | 1 729 | 75.0 |
| 6 | Uklízečka ze školy | Kontrola | 166 (146–188) | 1/20 | 639 | 1 636 (1 363–1 904) | 729 | 73.3 |
| 7 | Paní z pošty | Ekonomika | 184 (156–214) | 3/20 | 743 | 1 468 (1 237–1 731) | 860 | 71.6 |
| 8 | Prodavačka z večerky | Ekonomika | 165 (146–187) | 1/20 | 594 | 1 423 (1 033–1 904) | 1 315 | 67.2 |
| 9 | Trenér z florbalu | Support | 181 (147–216) | 4/20 | 662 | 1 265 (991–1 498) | 1 149 | 65.5 |
| 10 | Instalatér Mirek | Kontrola | 184 (154–217) | 5/20 | 811 | 1 187 (1 060–1 311) | 1 384 | 63.9 |
| 11 | Třídní učitel | Kontrola | 162 (142–186) | 1/20 | 612 | 1 299 (1 082–1 529) | 1 079 | 63.3 |
| 12 | Řidič autobusu | DPS | 167 (148–190) | 2/20 | 677 | 1 252 (1 156–1 361) | 700 | 62.8 |
| 13 | Sekuriťák | Tank | 202 (172–232) | 4/20 | 823 | 1 015 (743–1 339) | 1 736 | 62.0 |
| 14 | Ředitel ze školy | Ekonomika | 183 (158–211) | 3/20 | 528 | 1 113 (727–1 684) | 845 | 61.6 |
| 15 | Fílda s dobrým účesem | DPS | 179 (156–206) | 1/20 | 591 | 1 052 (818–1 291) | 1 504 | 59.3 |
| 16 | Hasič dobrovolník | Support | 198 (172–227) | 4/20 | 703 | 940 (632–1 270) | 995 | 59.3 |
| 17 | Rybář Pepa | Kontrola | 164 (143–186) | 1/20 | 518 | 1 003 (804–1 291) | 512 | 55.3 |
| 18 | Paní s jezevčíkama | DPS | 182 (153–212) | 3/20 | 672 | 879 (690–1 083) | 1 228 | 54.8 |
| 19 | Kungfu Adam | DPS | 144 (127–165) | 0/20 | 323 | 1 001 (605–1 402) | 154 | 52.0 |
| 20 | Děda Libšo | Kontrola | 129 (112–151) | 0/20 | 429 | 1 012 (885–1 143) | 500 | 49.8 |

**Index** = 50 × (průměr času / 300 s) + 50 × (průměr zabití v nesmrtelném běhu / maximum průměru zabití mezi hrdiny = 1 790). Není to DPS ani interní herní statistika. Stupnice 0–100; index je relativní k této konkrétní verzi/testovací sadě. 95% intervaly jsou bootstrap průměru (10 000 vzorků, bez stratifikace); neposuzují lidskou hratelnost. U přeživších je čas omezen na 300 s, tedy nejde o očekávaný čas do smrti nad 5 min.

<details>
<summary>Výsledky podle strategie (malé podvzorky)</summary>

| Hrdina | Přežití def. (5) | vyvážený (10) | agresivní (5) | Útok def. (2) | vyvážený (4) | agresivní (2) |
|---|---:|---:|---:|---:|---:|---:|
| Paní z jídelny | 229 | 253 | 279 | 1 498 | 1 696 | 1 338 |
| Míša Kulička | 194 | 223 | 194 | 496 | 2 084 | 1 681 |
| Paní Úřednice | 125 | 186 | 278 | 1 120 | 1 713 | 2 002 |
| Pan Vrchní | 177 | 164 | 142 | 1 563 | 2 118 | 1 361 |
| Babička Knedlíková | 139 | 244 | 291 | 1 373 | 1 404 | 1 085 |
| Uklízečka ze školy | 139 | 180 | 163 | 1 148 | 1 696 | 2 003 |
| Paní z pošty | 126 | 220 | 168 | 1 803 | 1 294 | 1 482 |
| Prodavačka z večerky | 141 | 165 | 188 | 1 128 | 1 695 | 1 172 |
| Trenér z florbalu | 106 | 174 | 269 | 730 | 1 506 | 1 318 |
| Instalatér Mirek | 126 | 210 | 192 | 1 298 | 1 131 | 1 186 |
| Třídní učitel | 130 | 170 | 179 | 1 366 | 1 306 | 1 216 |
| Řidič autobusu | 144 | 184 | 154 | 1 112 | 1 223 | 1 452 |
| Sekuriťák | 206 | 221 | 161 | 994 | 828 | 1 410 |
| Ředitel ze školy | 133 | 203 | 193 | 667 | 1 471 | 844 |
| Fílda s dobrým účesem | 140 | 177 | 224 | 832 | 1 137 | 1 103 |
| Hasič dobrovolník | 223 | 190 | 190 | 476 | 1 370 | 543 |
| Rybář Pepa | 145 | 176 | 158 | 847 | 1 095 | 973 |
| Paní s jezevčíkama | 125 | 201 | 198 | 568 | 1 094 | 760 |
| Kungfu Adam | 157 | 153 | 115 | 208 | 1 067 | 1 661 |
| Děda Libšo | 113 | 131 | 141 | 878 | 1 068 | 1 034 |

</details>

## Metodika

- Sídliště, stupeň 1, limit 300 s, každý hrdina 20 běžných her a 8 nesmrtelných (400 + 160). Bez trvalých shop bonusů, perků a mazlíčka, základní skin. Normální seedy 10101–10120; nesmrtelné 20101–20108. Stejné seedy mezi hrdiny.
- Běžné hry: 10 vyvážených, 5 defenzivních, 5 agresivních. Nesmrtelné: 4 vyvážené, 2 defenzivní, 2 agresivní. Používá se původní `createBalanceBot` / `simRun` z hry. Bot vybírá náhodně z nabízených karet; není optimalizovaný pro build jednotlivých hrdinů.
- Headless běh s původním výpočtem poškození, dropů, pohybu, spawnů, změn obtížnosti, nepřátel a seedovaného generování map včetně skutečných kolizí, ramp a objektů. WebGL, DOM, zvuk a kreslení textur jsou nahrazeny prázdnými implementacemi; kosmetická náhodná čísla z textur se nespotřebují. Kolizní broad-phase v testovacím runneru zachovává pořadí kandidátů a matematiku; dva kontrolní běhy Sekuriťáka měly totožné výsledky s neoptimalizovanou verzí. V živé hře se nic nepřepsalo.
- Nesmrtelnost zabraňuje úbytku HP, ale pořád se měří zabití a boss dmg s běžným systémem získávání nových zbraní. Jde o sílu celého buildu, nikoli čisté DPS základní zbraně. Ochrana po zásahu se nadále počítá. Na konci 300 s se právě objevuje druhý boss, finální boss ve 480 s není otestován.
- Nelze přímo vyvozovat čas do smrti nad 5 minut, finální win-rate, PvP sílu, co-op hodnotu podpory, výkon na mobilu nebo na obtížnějších mapách. Předchozí simulace z verze 0.7 používaly jiného bota/testovací prostředí, proto nelze uvádět přesné procentní změny proti nim. Tento dataset je nový reprodukovatelný baseline.
- Kvůli různým náhodným odměnám není rozdíl několika bodů indexu důkazem nevyváženosti. V další verzi použít totožný runner a stejné seedy.

## Kompletní datový katalog

[KATALOG.md – všichni hrdinové, staty, zbraně, evoluce, pasivy, trvalé vylepšení, předměty, mazlíčci, skiny, mapy, bossové, nepřátelé, obtížnosti, ekonomika a postup](KATALOG.md).

## Zjištěné technické a designové problémy

| Priorita | Nález | Doporučené řešení |
|---|---|---|
| P1 | Veřejné zápasy: host přijímá klientem spočítané pozice a pohyb, kontrola limitů není dostatečná. Výška ani pohyb nejsou autoritativně kontrolovány. Online žebříček odesílá skóre z klienta; pravidla backendu nebyla součástí tohoto auditu. | Pro kompetitivní PvP přenést autoritu pohybu na hosta/server, kontrolovat vstupy, čas, kolize a stav. Ověřit RLS a validaci výsledků na backendu, nevěřit jen klientskému skóre. |
| P1 | Nepřátelé po opravě lezou na plošiny, ale řídí je přímý směr k nejbližšímu hráči; u plných budov není hledání cesty. Současný regresní test zajišťuje kolizi, ne navigaci okolo zdí. | Jednoduché lokální obcházení/waypointy, testy spawnů a cesty ze všech stran paneláku. |
| P2 | Energy drink nastavuje `hasteT=3`, ale lokálnímu hráči jej odečítají zároveň `moveLocal` a `simUpdate`. Efektivní trvání v sólo/host režimu je přibližně poloviční. Klient dostává rychlost ze snapshotu. | Jediný autoritativní odpočet ve `simUpdate`; klient pouze čte rychlost. Přidat test 3 sekund. |
| P2 | Kopírka slibuje +1 projektil „u všech zbraní“, přitom 8 z 25 zbraní její stat nepoužívá (Obušek, Výfuk, Dupák, Hadice, Mop, Autobus, Dechovka, Ponožky). Drobné dostává +2 a oběžné zbraně mají stropy. | Přesné tooltipy a označení kompatibilních zbraní. Nesnažit se mechanicky dávat projektily kruhovým aurám. |
| P2 | Rychlost útoků a EVO CD neovlivní Ponožky (fixní 0,5 s), Rohlíky (kontakt 0,45 s) a kousání Jezevčíků (0,5 s). Jezevčí střelba se zrychluje. | Rozhodnout, zda je to záměr. Ukázat rozdíl v kartách; případný CD buff těchto zbraní testovat odděleně. |
| P2 | Hráčovy zbraně často zasahují podle XZ bez výšky a bez kontroly překážek; PvP proxy také neobsahuje vertikální test. To může být ve survivors záměr, v aréně ale vyvolává nejasnost, proč je zásah přes zeď. | Určit pravidla pro arénu; před případnou změnou zhodnotit hratelnost. |
| P3 | Trvalý shop „Druhá šance“ má 2 úrovně, takže nabízí až 2 oživení; popis mluví o jednom. Prokletá kniha má vždy +12 % obtížnost bez ohledu na vzácnost. Některé efekty jsou správné, ale tooltipy nepopisují stohování. | Popisovat hodnoty na úroveň, stropy a skutečný typ násobitele. |
| P3 | SimRun náhodně volí karty a na 5 min netestuje finální bosse; první boss dmg se blíží horní hranici dostupných HP. | Doplnit test izolované startovní zbraně, 8–10min běhy, cílený build bot, kooperativní přínos (léčení, CC, týmové přežití), PvP 1v1 a testy map. |

## Závěr balancu a další kroky

1. **Nejdřív** opravit skutečné mechanické problémy (Energy drink, online kontrola, popisy). Rozlišit chybu od záměrné mechaniky.
2. **Hrdinové s nízkým přežitím:** Děda Libšo (129), Kungfu Adam (144), Pan Vrchní (162). U těch se zaměřit na obranu, automatické odhození nebo dosah, nikoliv prosté násobení všech útoků.
3. **Hrdinové s nízkou útočnou hodnotou:** Paní s jezevčíkama (879), Hasič dobrovolník (940), Kungfu Adam (1 001). Ověřit startovní zbraň a chování v 3 strategiích, než se zvýší její základní parametry.
4. **Silní kandidáti ke sledování:** Paní z jídelny, Míša Kulička, Paní Úřednice. Neoslabovat plošně pouze kvůli indexu, zejména podpůrné role posoudit v co-op.
5. U dalšího balanc patche cílit nejprve na kandidáty s opravdu nízkým přežitím a útokem současně; měnit jednu věc za iteraci (např. dosah, CD nebo HP o 5–15 %). Zopakovat identickou sadu a code diff. Žádné mazání.

### Konkrétní kandidáti pro další verzi (návrhy, nikoli provedené změny)

| Hrdina | Pozorování | Návrh prvního experimentu |
|---|---|---|
| Děda Libšo | 129 s, 0/20 dožilo 5 minut; kouř je těžké využít při kličkování. | +20 % max. HP místo dalšího buffu útoku; otestovat zvlášť. Pokud nepomůže, upravit ochranu při jízdě/kolizní poloměr. |
| Kungfu Adam | 144 s, 0/20; boss dmg 154. Velká závislost na stylu: defenzivní nesmrtelné běhy 208 zabití vs agresivní 1 661. | Prodloužit základní dosah kopů z `3,4 + 0,3L` na `3,8 + 0,3L`; další změny až podle výsledku. |
| Paní s jezevčíkama | 879 zabití v nesmrtelném režimu, nejnižší průměr, ale 182 s přežití. | Jednorázově zkrátit základní kadenci kostí z 2,4 na 2,2 s (ostatní mechaniky ponechat). Sledovat zdroje poškození kousnutí/střelby. |
| Rybář Pepa | 164 s a 1 003 zabití; přitažení je kontrola, ale může přitáhnout hrozby moc blízko. | Prodlužovat bezpečnou vzdálenost, na kterou udice přitáhne cíl, z 1,8 na 2,4; testovat co-op. |
| Pan Vrchní | 1 790 zabití (nejvíce), ale jen 162 s a 1/20 dožilo 5 min. | Zachovat skleněné dělo, experiment +1 brnění pouze pokud je cílem udržitelné sólo; nebuffovat útok. |
| Hasič dobrovolník | 198 s přežití, podprůměrná zabití. | Zatím beze změny. Měřit množství odhozených/zpomalených nepřátel a přežití spoluhráčů. |
| Paní z jídelny | 254 s, 12/20 dožilo limitu a nejlepší běžný boss dmg. | Sledovat léčbu v týmu; případný tuning až po měření léčení za minutu, ne okamžitý nerf. |
| Míša Kulička | 2. místo indexu; velmi široký interval zabití, výrazná závislost na používání skoku. | Nechat beze změny, potřebuje test lidí a přesnější izolovaný test dopadu. |
| Paní Úřednice | 3. místo, silný zpomalující kit a útočný potenciál. | Sledovat auru a efektivní CC; případně snížit jen auru, pokud dominuje v co-op. |
| Ostatních 11 hrdinů | Střed pořadí, výrazné překrytí nejistoty. | Neměnit podle jednoho běhu; cílit na jejich specifickou roli a mechaniku. |

## Reprodukce a soubory

- [runs.jsonl](runs.jsonl) / [runs.csv](runs.csv) — jednotlivých 560 běhů.
- [heroes-summary.csv](heroes-summary.csv) / [heroes-summary.json](heroes-summary.json) — všechny agregované metriky a intervaly.
- [simulate.cjs](simulate.cjs) — runner nad aktuálním zdrojovým kódem; pro reprodukci checkout původního zdroje 0.10.1 (nebo použij tuto dokumentační revizi, kde index.html zůstal stejný).
- [catalog.json](catalog.json), [KATALOG.md](KATALOG.md) — datový a čitelný katalog.
- Z kořene repozitáře: `node audit/0.10.1/simulate.cjs all 20 8 > audit/0.10.1/runs.jsonl`; dlouhý výpočet. Pro data katalogu `node audit/0.10.1/simulate.cjs catalog > audit/0.10.1/catalog.json`; `python audit/0.10.1/generate_catalog.py`; pro grafy `python audit/0.10.1/analyze.py` (numpy, matplotlib).
- V ověření proti 0.10.1 prošly `tests/roof-movement.cjs` a `tests/input-events.cjs`. Živý multiplayer, audio a grafický výkon nebyly znovu ručně testovány.

