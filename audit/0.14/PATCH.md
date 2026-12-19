# MEGAKNEDLÍK 0.14 – Legendy sídliště

## Změny

- Král laviček má vlastní ID lavicky, 115 HP, +3 brnění, plnou igelitku a ujetý vozík. Sekuriťák zůstává hratelný; starým uloženým profilům zůstává odemčený. Ostatní ID zůstala zachována.
- 22 příběhů, 22 individuálních PvE výzev, nový kosmetický skin Legenda sídliště, 22 NPC v lobby, dialog pomocí F, krátká reakce mezi spoluhráči.
- 28 zbraní, 28 evolucí, 23 předmětů. Nové zbraně Těžká igelitka a Pivní tácek. 5 nových portrétů a odpovídající změny 3D modelů.
- Nové schopnosti mají omezené buffy a cooldowny, v PvP se podpora aplikuje pouze na sebe. U starých silných schopností je zachován původní princip. Změny protokolu: PeerJS v6 a realtime lobby v5.

## Příběhy a schopnosti

| Hrdina | Classa | Útok | Schopnosti | Osobní výzva |
|---|---|---|---|---|
| Král laviček | Tank | Těžká igelitka | Tři vrstvy oblečení: +3 brnění, +15 % životů. Každých 10 s vyšle vozík k nejbližšímu nepříteli. | Přežij na Sídlišti 5 minut |
| Sekuriťák | Tank | Obušek | +3 brnění. Uzávěra každých 8 s odhodí nepřátele a dá na 4 s štít 10 HP. | Přežij 60 s bez zásahu |
| Ředitel ze školy | Ekonomika | Poznámka do žákovské | +25 % zkušeností a +5 % kritických zásahů. Každých 18 s Vysvědčení: +15 % zkušeností na 6 s pro blízkou partu. | Dosáhni úrovně 18 |
| Babička Knedlíková | Tank | Knedlík | +40 % životů, regenerace 1 HP/s. Každých 20 s nedělní oběd obnoví sobě i okolní partě 12 % maximálních životů. | Vyhraj Sídliště |
| Pan Vrchní | DPS | Pivní tácek | +15 % životů, +1 brnění, o 20 % kratší prodlevy. Úspěšné zásahy zrychlují útoky až o dalších 15 %. Každých 12 s salva půllitrů. | Poraz 600 nepřátel v jedné hře |
| Děda z garáže | DPS | Výfuk starého auta | +30 % rychlost, +20 % životů. Při jízdě je výfuk o 20 % silnější. Každých 14 s turbo na 3 s a rázová vlna. | Vyhraj Okresní nádraží |
| Paní Úřednice | Kontrola | Razítko | Nepřátelé poblíž jsou o 35 % pomalejší. Každých 14 s Zamítnuto: zastaví okolní běžné nepřátele na 1,8 s a bosse na 0,4 s. | Poraz 5 elit v jedné hře |
| Pařan z paneláku | DPS | Létající klávesnice | +10 % rychlost. Čtyři kritické zásahy po obnově 8 s spustí RAGE QUIT na 3 s; útoky jsou dvakrát rychlejší. Bez kritů nejpozději po 18 s. | Dosáhni úrovně 20 |
| Sídlištní stěhovák | Tank | Dupák | +70 % životů, +3 brnění, −3 % rychlost. Rázová vlna po dopadu ze skoku; každých 15 s shodí skříň na skupinu nepřátel. | Poraz 2 bossy v jedné hře |
| Mistr ze sokolovny | DPS | Kungfu kopy | +15 % rychlost, +8 % kritických zásahů. Každý třetí úspěšný výpad kopů zakončí plošným kopem. | Vyhraj Školní hřiště |
| Paní z jídelny | Support | Polévka | +20 % životů a regenerace 0,5 HP/s. Polévka pálí protivníky a léčí spojence; každých 18 s Přídavek léčí 25 % životů. | Vyhraj mapu s partou |
| Dobrovolný hasič | Support | Hasičská hadice | +2 brnění. Každých 14 s vodní kruh odhodí okolí a na 5 s sníží poškození střel blízké partě o 25 %. | Přežij 7 minut |
| Trenér z florbalu | Support | Florbalák | +10 % rychlost, +5 % kritických zásahů. Každých 10 s píšťalka omráčí okolí a na 4 s zrychlí útoky blízké party o 15 %. | Vyhraj Chatovou osadu |
| Školní uklízečka | Kontrola | Smeták a mop | +15 % životů. Mop nechává kluzké zóny. Každých 12 s navoskuje velkou plochu, která zpomalí nepřátele. | Přežij na Školním hřišti 5 minut |
| Třídní učitel | Kontrola | Zabavený mobil | +20 % životů, +10 % velikost útoků. Každých 12 s označí okolní nepřátele na 5 s: dostávají o 15 % více poškození. | Získej evoluci zabaveného mobilu |
| Rybář Pepa | Kontrola | Udice | +10 % životů, +30 % dosah sběru. Udice a Záběr každých 10 s seskupují nepřátele nejblíž na 2,4 m. | Vyhraj Koupaliště |
| Instalatér Mirek | Kontrola | Hasák | +1 brnění a +10 % velikost útoků. Hasák se vrací a skluz i Prasklá stoupačka každých 8 s zanechávají kluzkou vodu. | Přežij 5 minut na Sídlišti bez zvoleného prokletí chamtivosti |
| Paní s jezevčíkama | DPS | Jezevčíci | +15 % životů, regenerace 0,3 HP/s. Jezevčíci obíhají a míří kostmi na cíle. Každých 12 s vyšlou společnou salvu. | Poraz 500 nepřátel v jedné hře |
| Řidič MHD | DPS | Autobus MHD | +1 brnění a +10 % životů. Každých 18 s vypraví dva mimořádné spoje. | Poraz 2 bossy na Nádraží |
| Paní z pošty | Ekonomika | Balík | +20 % štěstí a +10 % velikost útoků. Každých 18 s Expresní zásilka: dočasně štít, rychlost nebo obnova útoků. | Otevři 5 truhel v jedné hře |
| Prodavačka z večerky | Ekonomika | Drobné | +30 % bankovek, +5 % kritických zásahů a 10% sleva na truhly. Každých 16 s výprodej: dalších 25 % slevy na 6 s a salva mincí. | Vyhraj Tržnici |
| Kutil Jarda | Support | Montážní pěna | +1 brnění a +10 % velikost útoků. Lepivá pěna zpomaluje; každých 16 s ochrana spojenců štítem 12 HP na 5 s (v PvP 6 HP jen sobě). | Získej evoluci montážní pěny |

### Životopisy

- **Král laviček:** Zná každou lavičku, sklep i zkratku mezi paneláky. Když město zachvátil chaos, věděl, kde sehnat zásoby a kudy projít.
- **Sekuriťák:** Hlídač obchodního centra střeží poslední bezpečný vstup na náměstí. Ani katastrofa pro něj není důvod odejít ze služby.
- **Ředitel ze školy:** Zná každého, kdo prošel místní školou. Po katastrofě shání třídní knihy a snaží se ve městě obnovit pořádek.
- **Babička Knedlíková:** Čtyřicet let vaří podle tajného receptu. Je přesvědčená, že za katastrofu může špatně zadělané těsto.
- **Pan Vrchní:** Třicet let obsluhuje v hospodě U Knedlíku. Nikdo mu nikdy neodešel bez placení; ani teď nehodlá zavřít.
- **Děda z garáže:** Své staré auto v řadové garáži opravuje déle, než stojí místní supermarket. Klíče nikdy nepůjčuje.
- **Paní Úřednice:** I poté, co úřad obklíčili nepřátelé, dál vyřizuje žádosti. Dokud někdo nedodá správný formulář, neodejde.
- **Pařan z paneláku:** Roky trénoval postřeh u počítače. Když vypadl internet, rozhodl se pokračovat venku.
- **Sídlištní stěhovák:** Celý život tahá ledničky a gauče do osmého patra bez výtahu. Zná každé schodiště a žádný nábytek ho nezastaví.
- **Mistr ze sokolovny:** Vede kroužek bojových umění v místní sokolovně. Své žáky učí, že skutečný mistr chrání slabší.
- **Paní z jídelny:** Pomáhala připravit největší knedlík na slavnost. Jako jedna z mála ví, co se stalo v kuchyni.
- **Dobrovolný hasič:** Jednotka SDH vyjela jako první, ale auto uvízlo na sídlišti. Hasič se vrací pro ostatní obyvatele.
- **Trenér z florbalu:** Odmítá zrušit trénink i během katastrofy. Z prázdné tělocvičny udělal shromaždiště pro místní.
- **Školní uklízečka:** Škola je její druhý domov a nikdo jí nesmí šlapat po čerstvě vytřené podlaze.
- **Třídní učitel:** Snaží se sehnat všechny žáky z výletu. Má plnou kapsu zabavených mobilů a zásobu třídních důtek.
- **Rybář Pepa:** Celý život rybaří u místního rybníka. Od chvíle, kdy mu obří kapr ukradl prut, loví úplně všechno.
- **Instalatér Mirek:** Zná každou stoupačku na sídlišti a má ještě klíč od všech technických místností.
- **Paní s jezevčíkama:** Každé ráno obchází sídliště s Buřtíkem a Flekem. Zná všechny sousedy i jejich čtyřnohé kamarády.
- **Řidič MHD:** Třicet let jezdí linku číslo 7. Ani při katastrofě nehodlá porušit jízdní řád.
- **Paní z pošty:** Musí doručit poslední zásilku, i když půl města není doma. V brašně ukrývá balíčky a důležitá oznámení.
- **Prodavačka z večerky:** Její obchod jako jediný zůstal otevřený. Má přehled o tom, co komu schází i kdo dluží za rohlíky.
- **Kutil Jarda:** Sklep má plný nářadí, náhradních dílů a rozdělaných projektů. Na náměstí se stará o provizorní opravy.

## Orientační simulace vyvážení

Sídliště, obtížnost 1, bez meta vylepšení, časový strop 300 s. Každý hrdina: 3 normální hry (seedy 10101–10103; vyvážený, obranný, agresivní bot) a 2 nesmrtelné (seedy 20101–20102; vyvážený, obranný). Celkem 110 započítaných běhů. V nesmrtelném režimu jsou povolená normální herní vylepšení, takže počet zabití není izolované DPS. Rozsah mezi minimem a maximem ukazují úsečky na grafech.

Původní dočasné detailní JSONL výstupy se při restartu pracovního prostředí nezachovaly. Soubor runs.jsonl je přepis skutečně pozorovaných 110 hodnot přežití / zabití podle jednotlivých seedů, bez nedostupných metrik. Pan Vrchní byl po opravě resetování série zásahů znovu změřen stejnými pěti běhy.
Výsledky nejsou statisticky spolehlivým žebříčkem: vzorek je malý a doba přežití je useknutá na 300 s. Opakování: node audit/0.10.1/simulate.cjs all 3 2.

![Přežití](survival.png)

![Útok](attack.png)

| Hrdina | Ø přežití (s) | Ø zabití (5 min) |
|---|---:|---:|
| Babička Knedlíková | 300 | 1434 |
| Paní s jezevčíkama | 266 | 2154 |
| Dobrovolný hasič | 265 | 1616 |
| Paní z jídelny | 265 | 1938 |
| Pan Vrchní | 250 | 1569 |
| Paní z pošty | 249 | 1148 |
| Sekuriťák | 246 | 1115 |
| Sídlištní stěhovák | 246 | 2049 |
| Školní uklízečka | 242 | 2722 |
| Třídní učitel | 236 | 1120 |
| Kutil Jarda | 232 | 1072 |
| Král laviček | 229 | 992 |
| Mistr ze sokolovny | 219 | 1346 |
| Rybář Pepa | 206 | 1200 |
| Děda z garáže | 203 | 959 |
| Řidič MHD | 193 | 1482 |
| Paní Úřednice | 192 | 1324 |
| Trenér z florbalu | 184 | 652 |
| Prodavačka z večerky | 181 | 1484 |
| Instalatér Mirek | 178 | 1452 |
| Pařan z paneláku | 166 | 996 |
| Ředitel ze školy | 157 | 1172 |

### Interpretace

- Král laviček je přibližně uprostřed výdrží, útok má pod průměrem. Pro začátečnického tanka je to přijatelný výsledek.
- Babička přežila limit ve všech 3 hrách; jde o cenzorovaný výsledek, ne přesnou maximální výdrž.
- Školní uklízečka a jezevčíci mají v malém vzorku vysoký počet zabití, trenér nižší. Ředitel a pařan mají nižší výdrž. Doporučeno zopakovat s 20/8 hrami a více mapami před dalším plošným nerfem/buffem.

## Testy

Všech osm testovacích skriptů v tests/ prošlo, včetně nových schopností, neporušené migrace uloženého profilu, modelových multiplayer scénářů, PvP, pohybu, hudby a historie předmětů. Skutečné geometrie modelů byly zkontrolovány v Three.js r128 (132 kombinací hrdiny a skinu, 22 statických NPC a likvidace mapy bez odstranění sdílených geometrií). Grafický WebGL výstup a živé propojení na veřejném serveru se v tomto prostředí nepodařilo ověřit.
