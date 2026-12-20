# MEGAKNEDLÍK – Sídliště Survivors

3D akční roguelike hra do prohlížeče ve stylu Megabonk a Vampire Survivors, s českou memovou tematikou. Běháš po sídlišti, útoky se spouští samy a přežíváš vlny holubů, revizorů, turistů a exekutorů. Vydrž, dokud nepřijde Pan Domácí.

## Verze 0.26 – Místní výtečníci

Od 0:40 se ve vlnách objevují Koloběžkář, Vosa od limonády nebo Stánkař s párky. V 5:00 čeká na nádraží Posunovač, na školním hřišti Školník s klíči a na koupališti Král bomby. Sleduj odpočet pod životy bosse a uhni z vyznačené plochy.

- [Bestiář a taktika pro všech šest nových protivníků](docs/BESTIAR-0.26.md) jsou dostupné také ve hře pod **Statistiky → Bestiář → Místní výtečníci**.
- Sólo a parta mají nové vlny při stejném tempu. PvP si ponechává původní protivníky. Všech sedm map má stejné finální bossy a podmínky výhry jako dřív.
- Před společnou hrou si všichni obnovte stránku. [Testy protivníků](tests/enemies-0.26.cjs) spustíš příkazem `node tests/enemies-0.26.cjs`.

## Verze 0.25 – Mistrovství hrdinů

Na kartě hrdiny otevři **🏅 Mistrovství**. Každý z 22 hrdinů má 30 úrovní, dvě volitelné úpravy hlavní zbraně, alternativní speciální schopnost a vlastní titul. Na úrovních 5 a 30 získáš nové vzhledy. Na poslední úrovni navíc dostaneš zlatý portrét.

- [Přehled úrovní, úprav a schopností všech 22 postav](docs/MISTROVSTVI-0.25.md)
- Hra započítá původní XP a zachová deset talentových bodů. Volby pro sólo a partu přepínáš zdarma. V PvP zůstanou aktivní kosmetické odměny a původní schopnosti.
- Opravené vyhodnocení PvP. Bonusy za vítězství včetně 50 XP hrdiny získá pouze vítěz.
- Před společnou hrou si všichni obnovte stránku. [Testy mistrovství](tests/mastery-0.25.cjs) spustíš příkazem `node tests/mastery-0.25.cjs`.

## Verze 0.24.2 – český dabing všech 22 hrdinů

Každý hrdina má devět nahraných hlášek. Jednu na náměstí, jednu na začátku hry, dvě průběžné a po jedné pro schopnost, truhlu, zranění, bosse a vítězství. Celkem je ve hře **198 českých replik**. Původní dabing Krále laviček z verze 0.24.1 zůstává. Nahrávky vznikly pomocí AI Voice Generator v šesti hlasových stylech s úpravami tempa a hlasitosti.

V **Nastavení → Dabing hrdinů** si vyber postavu a situaci a klepni na **▶ Přehrát**. Poslechnout si můžeš i zamčené postavy. Výběr ukázky nemění hrdinu ve hře. Hlasitost začíná na 80 %, nula dabing vypne. Klávesa **M** ztlumí celou hru. Ostatní hlášky zůstávají v bublinách a na přání je může číst prohlížeč.

V multiplayeru se přehrává jen hlas vlastního hrdiny. Hlášky mají rozestupy, při řeči se ztiší hudba a boss i vítězství mají přednost. Hra načítá [nahrávky](assets/voice/) jednotlivě přes HTTP(S) až při použití. Při výpadku zvuku hra pokračuje.

Testy spustíš příkazy `node tests/voice-0.24.1.cjs` a `node tests/voice-0.24.2.cjs`.

## Verze 0.24 – osobní talenty a synergie

- Každý z 22 hrdinů má vlastní sadu pěti talentů. Získané XP zůstávají a dříve přidělené body se převádějí podle pozice talentu. Přerozdělení je zdarma.
- V sólu a kooperaci můžeš objevit 30 kombinací zbraní, předmětů a schopností. Zapojí se všech 33 zbraní. Karta se symbolem 🔗 předem ukáže, co nová zbraň odemkne. Synergie zachováš i po evoluci a nezabírají místo. V aréně jsou vypnuté.
- Aktivní kombinace uvidíš v pauze. Objevené kombinace najdeš po zápase ve Statistikách. Bonusové zásahy mají vlastní řádek v souhrnu poškození.
- [Přehled 110 talentů a 30 synergií](docs/TALENTY-A-SYNERGIE-0.24.md) · [Testy této verze](tests/synergies-0.24.cjs) spustíš příkazem `node tests/synergies-0.24.cjs`.
- Před společnou hrou všichni obnovte stránku. Hostitel kontroluje stropy a rozpočet talentů podle XP, které hráčův prohlížeč pošle. Server pravost uloženého postupu neověřuje.

## Verze 0.23 – Rybář Pepa a Vlečná síť

- **Udice** má viditelný vlasec. Háček správně zasáhne i malý cíl při nízké snímkové frekvenci. Když cíl zemře během letu, háček se pokusí najít jiného protivníka v dosahu.
- Při přitažení se běžný nepřítel zastaví před překážkou nebo nejblíž 3,2 m od hráče či jeho spoluhráče. Na 2,5 s zpomalí o 45 %. Bossové zpomalí o 20 %, v PvP háček pouze zraní. Zpomalení funguje i na popelářské auto a jednotlivé účinky vyprší nezávisle.
- **Nahazování** každých 10 s přitáhne skupinu k návnadě alespoň 6 m od Pepy. Pokud nemá koho chytit, zopakuje pokus za sekundu.
- **Vlečná síť** vznikne z Udice na šesté úrovni a Magnetu. Vyšle až čtyři háčky před bonusy. První zásah rozvine jednu síť, která místo přitažení na 1,25 s znehybní okolní běžné nepřátele. Další síť je může zachytit nejdřív 2,5 s po první.
- Souhrn poškození správně připisuje zásahy Domovnice a dopady Stěhováka jejich pasivním schopnostem. Počet míst na zbraně zůstává 2 až 4 včetně startovní zbraně.
- Před společnou hrou všichni obnovte stránku. Testy udice a statistik spustíš příkazem `node tests/fishing-0.23.cjs`.

## Verze 0.22 – Ježíškův zvoneček a obchod

- Ježíšek má nový malovaný portrét. Jen on může získat a používat Zvoneček a jeho evoluci Vánoční zvony. Spojenci nadále dostávají léčení.
- Každý hrdina začíná se dvěma místy na zbraně. První zabírá jeho startovní zbraň. Třetí místo stojí 600 🥟, čtvrté 1 800 🥟. Nákup platí pro všechny postavy. Dosavadní úrovně vylepšení a peníze zůstávají.
- Trvalá vylepšení stojí celkem 15 955 🥟. Po jejich dokončení se v obchodě zpřístupní vzhled Český granát pro vybraného hrdinu za 3 000 🥟.
- Před společnou hrou obnovte stránku u všech hráčů. Kontrolu zbraní, nákupů a odměn spustíš příkazem `node tests/progression-0.22.cjs`.

## Verze 0.21 – sezónní hrdina Ježíšek 🎄

- **Ježíšek** (podpora) nahrazuje Čerta Bertíka. Je to malý andílek se zvonečkem.
- **Zvoneček** 🔔: vlna zvonění zraní a zpomalí nepřátele kolem a spojencům přidá trochu životů. Evoluce s Magnetem se jmenuje **Vánoční zvony**.
- **Nadílka** (pasivně): spojenci do 9 m si obnovují 0,6 HP/s.
- **Štědrý večer!** (každých 18 s): parta si obnoví 15 % životů a 5 s útočí rychleji, nepřátelé kolem jsou krátce omráčení a objeví se tři porce jídla.
- Odemyká se jen o Vánocích (prosinec–leden) výhrou na Vánočních trzích. Kdo měl odemčeného Bertíka, má teď Ježíška.
- Simulace: zhruba na úrovni Poštovní doručovatelky.

## Verze 0.19 – moderace, hlášení chyb

- **Moderace veřejného chatu:** filtr sprostých slov (čeština i angličtina, pozná i „k.u.r.v.a“ a náhrady znaků jako 0→o) se dá zapnout a vypnout v ⚙️ nastavení. Zpráva se sprostým slovem se při zapnutém filtru vůbec neodešle a cizí zprávy i jména se zahvězdičkují. Každou zprávu jde nahlásit (⚑), nahlášený hráč se ti hned ztlumí. Autor hry může hráči zablokovat psaní do chatu. Stejnou zprávu nejde poslat znovu do 15 s.
- **🐞 Nahlásit chybu** v menu i v pauze: typ hlášení, popis a volitelně technické údaje (verze, prohlížeč, obrazovka, FPS, poslední chyby).
- **Automatické hlášení pádů:** když ve hře nastane chyba skriptu, odešle se autorovi (nejvýš 5 za návštěvu, vypne se spolu se statistikami). Konec hry nově posílá i průměrné FPS.
- Becherovka přejmenována na **Babiččin bylinný sirup** 🍯 (uložený postup zůstává).

### Moderace a hlášení (pro autora)

Jednou spusť v Supabase SQL Editoru [`backend/moderation.sql`](backend/moderation.sql). Pak:

```sql
select * from stats.bugs;        -- hlášení chyb od hráčů
select * from stats.errors;      -- automaticky zachycené pády, seskupené
select * from stats.reports;     -- nahlášené zprávy z chatu
select * from stats.performance; -- FPS podle kvality grafiky
-- zablokovat chat na 7 dní (anon_id ze stats.reports):
insert into public.chat_bans (anon_id, reason, until) values ('ID', 'sprosté zprávy', now() + interval '7 days');
delete from public.chat_bans where anon_id = 'ID';   -- odblokovat
```

## Verze 0.18 – souhrn hry, statistiky a opravy

- **Souhrn na konci hry:** celkové poškození, poškození za sekundu, největší zásah, kritické zásahy, obdržené poškození, štít, léčení a vydělané bankovky. Graf ukazuje, kolik poškození a zabití dala každá zbraň, speciální schopnost, mazlíček i předměty. Pod ním je seznam všech vylepšení (zbraně s úrovní a evolucí, pasivky, předměty). V co-opu je navíc srovnání celé party.
- **Oprava:** pravé tlačítko myši už neotevírá menu prohlížeče, takže se postava nezasekne a neběží sama.
- **Kamera:** nejde přiblížit tak, aby se dívala skoro po zemi, drží si výšku a víc se vyhýbá panelákům. Vzdálené lesy a sídliště jsou dál od okraje mapy.
- **Anonymní statistiky pro autora** (viz níže), dají se vypnout v nastavení.

## Statistiky hraní (jen pro autora)

Hra posílá do Supabase anonymní události: otevření hry, začátek a konec hry (mapa, hrdina, výsledek, zbraně, pasivky, předměty, poškození). Hráče pozná jen podle náhodného ID zařízení a přezdívky, kterou si sám napsal. Neukládá se e-mail, heslo ani IP adresa. Kdo nechce, vypne si to v ⚙️ nastavení.

**Zapnutí (jednou):** v Supabase otevři *SQL Editor*, vlož celý soubor [`backend/analytics.sql`](backend/analytics.sql) a dej *Run*. Tabulka `events` má z prohlížeče povolený jen zápis, číst ji můžeš jen ty.

**Prohlížení:** v SQL Editoru spusť třeba:

```sql
select * from stats.daily;         -- hráči, návštěvy a hry po dnech
select * from stats.players;       -- kdo hraje (přezdívka, poprvé/naposledy, počet her)
select * from stats.heroes;        -- nejhranější hrdinové, průměrný čas a výhry
select * from stats.maps;          -- mapy a režimy
select * from stats.weapons;       -- zbraně, průměrná úroveň a evoluce
select * from stats.weapon_damage; -- průměrné poškození zbraní
select * from stats.items;         -- nejčastější předměty z truhel
select * from stats.passives;      -- pasivky
```

## Verze 0.17 – propracovanější mapy

- **Terén:** na Sídlišti, Školním hřišti, Tržnici, Koupališti a Vánočních trzích jsou mírné kopečky mezi chodníky. Tráva má podrobnější texturu se skvrnami, květinkami a velkými barevnými přechody, takže mapa nevypadá jako placka.
- **Objekty:** lampy a obrubníky podél chodníků, lavičky, koše, keře, záhonky, dětská hřiště, sušáky na prádlo, stojany na kola, hromady dřeva, stoly, lehátka, bedny a kameny podle mapy. Na trávě rostou tisíce trsů. Paneláky mají balkony s květináči, sokl, vchod se stříškou a strojovnu výtahu na střeše. Dekorace nemají kolize, takže nemění hratelnost.
- **Pozadí:** za okrajem mapy pokračuje zvlněná krajina s lesy, vzdáleným panelákovým sídlištěm, komíny teplárny, kostelem nebo továrnami podle mapy, na obzoru hory v oparu a nad nimi plují mraky. Hranici mapy tvoří živý plot (u chat dřevěný plot). Při střední a vysoké kvalitě je vidět dál.
- Kamera je o kousek níž, takže je vidět víc krajiny, a když by vjela do paneláku, přiblíží se k hráči.
- Při nízké kvalitě se vynechá tráva, balkony a mraky, aby hra běžela i na slabších počítačích.

## Verze 0.16 – výkon, pohyb, grafika a databáze

- **Výkon:** kolize s budovami se hledají přes prostorovou mřížku (stejné výsledky, výrazně méně výpočtů). Hra sama sníží rozlišení, když FPS klesne pod 42, a vrátí ho, když je výkonu dost. Nízká kvalita vypíná vyhlazování hran. V nastavení jde zapnout počítadlo FPS.
- **Pohyb:** plynulý rozjezd a zastavení, kamera jemně sleduje hráče a dívá se kousek dopředu, kolečkem myši jde kameru přiblížit a oddálit. Postava se při chůzi pohupuje a naklání, při skluzu a dopadu se zvedá prach a dopad mírně zatřese kamerou.
- **Grafika:** přechodové nebe podle mapy a počasí. Při vysoké kvalitě skutečné stíny budov, stromů, hráčů a nepřátel (dají se vypnout).
- **Databáze:** v menu je vidět stav připojení (žebříček a online uložení). Postup s cloudovým kódem se při spuštění sám synchronizuje: novější verze z cloudu se načte, novější místní se nahraje. Výsledky, které se kvůli výpadku nepodařilo odeslat do žebříčku, se pošlou při dalším připojení.

## Verze 0.15 – Legendy českého sídliště

Velký rework všech 21 hrdinů. Každý je teď rozpoznatelná postava z českého sídliště a hraje se jinak. Všechna ID, zkušenosti, odemčení a skiny zůstávají.

- **Nové identity:** Předseda SVJ (dřív Ředitel ze školy), Domovnice (dřív Školní uklízečka), Stěhovák z osmého patra, Sokolský zápasník, Kuchařka ze školní jídelny, Poštovní doručovatelka, Trenér florbalu.
- **Nové zbraně:** Váleček na těsto, Stěhovaná lednice, Létající křídy, Zápisy ze schůze, všechny s evolucí. Přepracované: Jezevčíci (Buřtík útočí, Flek hlídá), Autobus MHD (vyznačená trasa, každý třetí spoj kloubový), Udice (zpomaluje místo přitahování), Hasák (natlakovaný hod), Údery a kopy (každý třetí zásah dvojnásobný), Domovnický smeták.
- **Nové mechaniky:** úhyb Pařana a Overclock po sérii zabití, skříň jako překážka pro nepřátele, návnada Rybáře, gejzír Instalatéra, léčivá zóna Babičky, Oběd zdarma, rychlejší oživování Hasiče, zahřátý motor Dědy z garáže, Domovní řád a Schůze nájemníků.
- **Nové rozložení class:** 3 tankové, 6 DPS, 5 support, 5 kontrola, 2 ekonomika. Poštovní doručovatelka přešla z ekonomiky do supportu.
- **Vyvážení podle 588 simulací** (20 her přežití a 8 útočných her na hrdinu) a kontrolní simulace po úpravách: [audit 0.15](audit/0.15/PATCH.md).
- Síťový protokol PeerJS v8 a veřejné lobby v7. Pro společnou hru musí mít všichni verzi 0.15.

### Verze 0.14.1 – Legendy sídliště

Knedlíkov nad Labem pořádal Knedlíkovou slavnost, na které se příprava rekordního knedlíku zvrtla. Poslední bezpečné místo je Náměstí U Knedlíku. Hráči se vydávají osvobodit město, jehož ulice ovládl Pan Domácí.

- 21 hrdinů, všichni s životopisem, classou, startovní zbraní, popisem schopnosti a vlastní osobní výzvou. Za splnění výzvy v PvE se odemkne kosmetický skin Legenda sídliště.
- Král laviček je rework původního Sekuriťáka, nikoli nová postava. Zachovává jeho ID a odemčení od začátku. Uložený postup obou dočasných variant z 0.14 se jednorázově sloučí.
- Všech 21 portrétů má jednotný malovaný styl, formát a kompozici; soubory jsou v `assets/portraits-v0141/`.
- Na náměstí stojí všech 21 obyvatel. Přibliž se k nim a stiskni F nebo tlačítko na dotykové obrazovce pro jejich příběh. Blízcí spoluhráči si občas vymění krátké hlášky během PvE.
- 28 zbraní a 28 evolucí; přidány Těžká igelitka a Pivní tácek. Staré zbraně Obušek a Pivo zůstávají. Podpůrné schopnosti fungují na sebe i v sólu a v PvP neposilují soupeře.
- Aktualizovaný síťový protokol používá PeerJS v7 a veřejné lobby v6. Pro společnou hru musí mít všichni verzi 0.14.1.

## Audit a herní katalog

- [Rework a simulace 0.15](audit/0.15/PATCH.md) · [Výsledky 1. kola](audit/0.15/round1-runs.jsonl) · [Kontrolní kolo](audit/0.15/round2-runs.jsonl)
- [Oprava reworku a portrétů 0.14.1](audit/0.14.1/PATCH.md) · [Aktuální katalog](audit/0.14.1/catalog.json)
- [Archivní rework a síla hrdinů 0.14](audit/0.14/PATCH.md) · [Katalog dat](audit/0.14/catalog.json) · [Výsledky simulace](audit/0.14/runs.jsonl)

- [Archivní katalog 0.12](audit/0.12/KATALOG.md) a [28 simulací s Jardou](audit/0.12/jarda.jsonl)
- [Audit a grafy síly hrdinů v0.10.1 (560 simulací)](audit/0.10.1/AUDIT.md)
- [Kompletní herní katalog v0.10.1](audit/0.10.1/KATALOG.md)
- [Změny a kontrolní simulace v0.11](audit/0.11/PATCH.md)
- [Původní návrh Jardy a pěti předmětů](audit/0.11/NAVRHY_OBSAHU.md)

## Jak hrát

- **Vstup do hry:** vyber hrdinu a přezdívku a stiskni *Vstoupit na náměstí*. Náměstí U Knedlíku je samostatná bezpečná 3D mapa bez nepřátel, automatických útoků, odměn a časového limitu. Pohybuj se WASD/šipkami nebo joystickem, otáčej kamerou a skákej mezerníkem.
- **Sólo:** dojdi k modrému stanovišti nebo stiskni *Sólo* v horní liště. Zvol dostupnou mapu a obtížnost a spusť hru tlačítkem *Spustit sólo*. Tlačítko *Vybrat mapu pro sólo* u hrdinů otevře stejný výběr rovnou. Sólo funguje i při výpadku online připojení. Odemčení map a stupňů postupem hry zůstává.
- **Parta a PvP:** zelené stanoviště *Parta* a červené *PvP* (případně horní lišta) otevřou výběr mapy, obtížnosti a skupiny. Hostitel založí skupinu nebo se hráč připojí k otevřené. Všichni se označí jako připravení. Veřejný zápas má nejméně dva a nejvýše čtyři hráče. Kliknutí na stanoviště není nutné: při přiblížení stiskni F nebo tlačítko na dotykové obrazovce.
- **Sociální část:** u hospody nebo přes *Hráči a chat* otevři seznam připojených hráčů, chat, emote, pozvánky a ztlumení chatu. Na náměstí vidíš vlastní postavu a ostatní čekající hráče v jejich skinech s přezdívkou a classou; emote se krátce zobrazí nad postavou. Po zavření panelu se můžeš volně pohybovat.
- **Soukromá hra s kódem:** tlačítko v nabídce hrdinů otevře soukromé 3D náměstí pro skupinu. Pětimístný kód a možnost připojení do rozehrané soukromé hry zůstávají. V co-op zápasu se při výběru vylepšení hra zastaví nejdéle na 20 s. Padlého spoluhráče oživíš, když u něj stojíš 3 s.
- Po hře si můžeš uložit skóre do **žebříčku** (jméno, čas, body a postava).

Ve verzi 0.9 používá společné lobby Supabase Realtime (Presence pro přítomnost, Broadcast pro chat a pozvánky). Využívá existující URL projektu a veřejný klíč, nevyžaduje novou SQL tabulku. Supabase musí povolovat veřejné Realtime kanály. Chat obsahuje posledních 70 zpráv přijatých během aktuálního připojení a neukládá se do databáze. Jde o veřejnou komunikaci pod zvolenou přezdívkou, nikoli ověřený účet či moderovaný chat. Pokud Realtime není dostupné, lze dál použít soukromé hry.

Samotné zápasy běží přes WebRTC (PeerJS) mezi prohlížeči. Hostitel simuluje zápas; při jeho odpojení zápas nebo skupina končí a ostatní se vrátí do veřejného lobby, pokud v něm byli. Od verze 0.11 hostitel vypočítává pohyb všech hráčů, klient posílá pouze směr a požadavky na skok/skluz. Pro společné 3D náměstí všichni obnovte hru na verzi 0.26. Používá vlastní místnosti PeerJS v13 a veřejné lobby v12, aby se nemísily verze s odlišným síťovým protokolem. GitHub Pages podporuje síťové spojení, některé náhledy v chatu ho mohou blokovat.

Otevři `index.html` v prohlížeči spolu se složkou `assets/`. Herní kód je v HTML, aktuální ilustrace hrdinů jsou v samostatných WebP souborech ve složce `assets/portraits-v0141/` a 3D knihovna Three.js se načítá z internetu.

| Klávesa | Akce |
|---|---|
| WASD / šipky | pohyb |
| Mezerník | skok (přes nepřátele) |
| Shift | skluz |
| tah myší, Q / E | otáčení kamery |
| P / Esc | pauza |
| M | zvuk zap/vyp |
| 1 / 2 / 3 | výběr vylepšení |

## Hrdinové

Čtyři hrdinové jsou dostupní od začátku. Další odemkneš výzvami nebo za 250 🥟. Sezónního Ježíška lze získat jen výhrou na Vánočních trzích v prosinci nebo lednu.

| Hrdina | Class | Zbraň | Odemčení |
|---|---|---|---|
| Král laviček | 🛡️ Tank | Narvaná igelitka | Od začátku |
| Babička Knedlíková | 🛡️ Tank | Váleček na těsto | Od začátku |
| Stěhovák z osmého patra | 🛡️ Tank | Stěhovaná lednice | Poraz bosse |
| Pan Vrchní | ⚔️ DPS | Pivní tácek | Dosáhni úrovně 15 |
| Děda z garáže | ⚔️ DPS | Výfuk starého auta | Přežij 5 minut |
| Pařan z paneláku | ⚔️ DPS | Létající klávesnice | Získej legendární vylepšení |
| Sokolský zápasník | ⚔️ DPS | Údery a kopy | Zabij 600 nepřátel v jedné hře |
| Paní s jezevčíkama | ⚔️ DPS | Jezevčíci | Vyhraj Školní hřiště |
| Řidič MHD | ⚔️ DPS | Autobus MHD | Vyhraj Okresní nádraží |
| Kuchařka ze školní jídelny | 💚 Support | Naběračka polévky | Vyhraj libovolnou mapu |
| Dobrovolný hasič | 💚 Support | Hasičská hadice | Odehraj 5 her |
| Trenér florbalu | 💚 Support | Florbalák | Vyhraj Chatovou osadu |
| Kutil Jarda | 💚 Support | Montážní pěna | Vyhraj Sídliště na stupni 2 nebo 3 |
| Poštovní doručovatelka | 💚 Support | Balík | Otevři celkem 30 truhel |
| Paní Úřednice | 🌀 Kontrola | Razítko | Zabij celkem 1 500 nepřátel |
| Domovnice | 🌀 Kontrola | Domovnický smeták | Od začátku |
| Třídní učitel | 🌀 Kontrola | Létající křídy | Zabij celkem 4 000 nepřátel |
| Rybář Pepa | 🌀 Kontrola | Udice | Vyhraj Koupaliště |
| Instalatér Mirek | 🌀 Kontrola | Hasák | Odehraj 25 her |
| Předseda SVJ | 💰 Ekonomika | Zápisy ze schůze | Od začátku |
| Prodavačka z večerky | 💰 Ekonomika | Drobné | Vyhraj Tržnici |
| Ježíšek 🎄 | 💚 Podpora | Zvoneček | Jen o Vánocích: vyhraj Vánoční trhy |

### Classy hrdinů

Každá karta hrdiny má ikonu hlavní role. Role pomáhá s výběrem a sestavením co-op družstva, ale sama o sobě nemění statistiky.

- 🛡️ **Tank:** Král laviček, Babička Knedlíková, Stěhovák z osmého patra
- ⚔️ **DPS:** Pan Vrchní, Děda z garáže, Pařan z paneláku, Sokolský zápasník, Paní s jezevčíkama, Řidič MHD
- 💚 **Support:** Kuchařka ze školní jídelny, Dobrovolný hasič, Trenér florbalu, Kutil Jarda, Poštovní doručovatelka
- 🌀 **Kontrola:** Paní Úřednice, Domovnice, Třídní učitel, Rybář Pepa, Instalatér Mirek
- 💰 **Ekonomika:** Předseda SVJ, Prodavačka z večerky

### Verze 0.13 – Náměstí U Knedlíku

- Společný 3D hub se čtyřmi stanovišti (sólo, parta, PvP, hospoda). K dispozici je i přístup pomocí horní lišty. Herní panely jsou zavíratelné a nepřekrývají trvale mapu.
- Výběr mapy pro sólo je nově vždy před startem, přímo na náměstí. Zamčené mapy zobrazují důvod odemčení. Hra nepoužívá bojovou simulaci v lobby a lobby se neobjevuje v žebříčku, výzvách ani odemykání.
- Přítomnost, jména, classy a skiny využívají stávající Supabase Realtime. Pohyb a skoky se posílají omezenou frekvencí (nejvýše 5 aktualizací za sekundu při pohybu, při stání jednou za 2 s) a plynule interpolují. Po startu zápasu avatar opustí náměstí; po návratu se znovu ukáže. Pro výkon se vykreslí nejvýše 64 ostatních avatarů, seznam hráčů zůstává dostupný. Soukromé skupiny mají synchronizaci přes PeerJS. Pozice v bezpečném lobby jsou kosmetické a nejsou ověřené serverem.
- Uložený postup i herní katalog zůstávají beze změny. Testy: `node tests/lobby-check.cjs`, `node tests/hub-map.cjs`, `node tests/input-events.cjs`.

### Verze 0.12.1 – Vánoční koledy

Na Vánočních trzích hraje pět českých tradičních koled v novém instrumentálním rockovém doprovodu: **Půjdem spolu do Betléma**, **Nesem vám noviny**, **Pásli ovce valaši**, **Narodil se Kristus Pán** a **Štědrej večer nastal**. Zazní celé nápěvy ve smyčce, s elektrickou kytarou, baskytarou, bicími, zvonky a rolničkami. Při útoku bosse nebo vánočním PvP se doprovod zesílí plynule bez restartu koledy. Hlasitost a vypnutí fungují z původního nastavení. Na ostatních mapách je hudba beze změny. Zvuk vzniká v prohlížeči pomocí Web Audio API, hra nestahuje hudební nahrávky.

Zdrojem tradičních jednohlasých nápěvů byly [notové přepisy Notičky](https://github.com/mojzis/noticky/tree/main/lilysource); doprovod, nástrojová syntéza a rytmus jsou vlastní pro tuto hru. Ověření playlistu a zvuku: `node tests/christmas-music.cjs`. Online protokol ani uložený postup se nemění.

### Verze 0.12 – Kutil Jarda a pět předmětů z truhel

![Kutil Jarda v zelených montérkách se sprejem montážní pěny](assets/jarda.webp)

- **Kutil Jarda** je 21. hrdina. Má 100 HP, +1 brnění a +10 % velikost útoků. Odemkneš ho výhrou na Sídlišti na stupni 2 nebo 3, případně za 250 🥟.
- **Montážní pěna** na první úrovni vyhledá cíl do 14 m, zasáhne pětkrát za 2,5 s a zpomalí nepřátele o 35 %. Základní poloměr 2,5 m se Jardovi zvětší na 2,75 m. Kombinací pěny na úrovni 6 a Velké porce získáš evoluci **Pěnová apokalypsa** se zpomalením 45 %. V aréně se při překryvu pěn uplatní nejsilnější zpomalení.
- **Domácí oprava** každých 16 s poskytne Jardovi i živým spoluhráčům do 7 m štít na 12 HP po dobu 5 s. Štíty se nesčítají. V PvP dostane Jarda osobní štít na 6 HP. Sleduj tyrkysovou bublinu a zbývající HP štítu v HUD.
- Nové předměty se objevují ve stejných truhlách jako původní předměty. Sbírka nyní zahrnuje 23 předmětů a 26 evolucí.

| Předmět | Vzácnost | Účinek |
|---|---|---|
| 🛍️ Igelitka plná igelitek | Běžný | Každá přidá 15 % k dosahu sbírání. Jednou za 20 s přitáhne korunky do 10 m. |
| 🍫 Nouzová horská oplatka | Běžný | Když po zásahu zbývá méně než čtvrtina životů, vyléčí 12 HP. Další kus přidá 4 HP až do 24 HP. Obnova 30 s. Smrtelný zásah nezastaví. |
| 🧾 Reklamace bez účtenky | Vzácný | Získáš jedno přehození a jeden zákaz karty. |
| 🔩 Humpolecký hliník | Vzácný | Přidá 1 brnění a zvýší rychlost pohybu o 5 % až do stávajícího limitu. |
| 🥛 Nerozbitná sklenička z NDR | Epický | Po brnění sníží zásah o 50 %, v PvP o 25 %. Obnova 20 s se s každou další kopií zkrátí o 2 s až na 12 s. Zbytek zásahu pohlcuje štít. |

**Kontrola verze** probíhá přes `node tests/content-0.12.cjs`. [Bot na Sídlišti](audit/0.12/jarda.jsonl) dosáhl ve 20 běžných hrách průměru 208,35 s. Osmkrát dožil pětiminutového limitu. Štít průměrně pohltil 55,24 bodu poškození za běžnou hru. V osmi nesmrtelných hrách měl průměrně 1 168 zabití za 5 minut včetně dodatečných zbraní. Reprodukce z kořene projektu přes `node audit/0.10.1/simulate.cjs jarda 20 8`. Výsledky popisují pouze sólo na prvním stupni.

### Verze 0.11 – balanc, vysávání života a férovější multiplayer

- Děda Libšo +20 % max. HP; Pan Vrchní +1 brnění; Kungfu Adam základ dosahu kopů 3,4 → 3,8; Paní s jezevčíkama základ kadence kostí 2,4 → 2,2 s; udice a Záběr rybáře přitahují nejvýše na 2,4 m. Ostatní hrdinové zachováni.
- Nová statová karta **Vysávání života**: 1 / 1,6 / 2,4 / 3,5 % skutečného PvE poškození podle vzácnosti. Strop 10 %, průběžný rozpočet léčby 4 % max. HP/s s rezervou nejvýše 4 % max. HP; nepočítá přebytečné poškození, dekorace ani mrtvé útočníky. V PvP se nenabízí a nefunguje. Efekt zobrazen v HUD.
- Energy drink má jeden odpočet, interval Ponožek a kousání Jezevčíků i Rohlíků respektuje rychlost útoku; upřesněny popisky Kopírky, Prokleté knihy a Druhé šance.
- Nepřátelé se lokálně snaží obejít plné překážky po rozích. Původní dosažitelnost střech zůstává.
- PvP: kontrola výšky a přímé viditelnosti, projektily už nevyčerpávají zásahy na vlastním hráči. Host simuluje pohyb, skoky, skluz i kolize; klientská pozice není přijímána. Protokol vyžaduje stejnou verzi hry.
- Žebříček označen jako komunitní/neověřený. Připravená volitelná [SQL validace](backend/score-validation.sql) není nasazená; úplná ochrana skóre vyžaduje důvěryhodný server. Host v P2P nadále může podvádět; lokální postup klienta není ověřený.
- Testy: `node tests/balance-0.11.cjs`, `node tests/roof-movement.cjs`, `node tests/input-events.cjs`. Historický audit 0.10.1 zůstává nezměněný.

### Verze 0.10.1 – opravy pohybu

- Nepřátelé už nezůstávají pod auty, garážemi a dalšími dostupnými plošinami: vyšplhají se k hráči. Síťový snímek přenáší i jejich výšku a zásah zohledňuje výškový rozdíl. Skok lze dál využít k úhybu a vysoké budovy bez přístupné střechy zůstávají pevné.
- Opraven drobný samovolný pohyb uvnitř mrtvé zóny joysticku. Klávesy, joystick i skluz se resetují při ztrátě fokusu, skrytí karty, pauze, výběru vylepšení a změně obrazovky. Zachycení dotyku se bezpečně uvolní i při zrušení nebo ztrátě pointer capture.
- Síťový formát má volitelnou výšku nepřítele; pro správné online zobrazení a opravenou AI doporučujeme všem hráčům a zejména hostiteli obnovit stránku.
- Hrdinové, classy, schopnosti, grafika, hudba a uložený postup se nemění.
- Regresní testy (Node.js): `node tests/roof-movement.cjs` a `node tests/input-events.cjs`.

### Verze 0.10 – rock a výtvarný update

- Dvacet nových originálních ilustrovaných portrétů v jednotném stylu, optimalizovaných jako WebP. Používají se ve výběru hrdinů a společném lobby. Pokud se soubor nenačte, hra vytvoří náhradní portréty z 3D modelů.
- Všech 20 herních modelů má zaoblenější geometrii, výraznější tváře a rozpoznatelné detaily z ilustrací. Zachovávají původní pohyb nohou, skiny, kolize a herní statistiky. Tělo je i nadále sloučeno do jednoho meshe kvůli výkonu.
- Nová originální procedurální rocková hudba: zkreslené power akordy, baskytara, kopák, snare, hi-hat, osm taktů riffů a odlišné tempo na mapách (136–154 BPM), PvP (158 BPM) a u bossů (164 BPM). Hudbu lze jako dříve regulovat a vypnout v nastavení. Nejde o licencovanou nahrávku skutečné kapely.
- Hratelnost, odemykání hrdinů, classy, postup a síťový protokol zůstávají beze změny.

### Verze 0.8 – balanc a opravy

- Děda Libšo: menší kolizní rádius (1,0 → 0,65) a o 25 % větší kouř z jeho výfuku.
- Kungfu Adam: dosah kopů na úrovni 1 / 6 z 2,8 / 3,8 na 3,7 / 5,2.
- Míša: +3 brnění místo +1, postih rychlosti jen 3 % místo 8 %.
- Pan Vrchní: +15 % max. životů.
- Rybář: hromadné přitažení omračuje na 1,3 s; hasák instalatéra letí až k vybranému cíli.
- Paní s ježečky se mění na Paní s jezevčíkama, původní odemčení, XP a skiny zůstávají kompatibilní. Kosti nahrazují bodliny. Oddělený cooldown orbitálních zbraní.
- Opraven čas prvního speciálu nových hrdinů, léčení soupeřů v PvP, kritické zásahy v PvP a zaokrouhlování bankovek.

### Ladicí simulátor

V konzoli prohlížeče v hlavním menu (sólo) je dostupný izolovaný test bez ukládání postupu a odměn:

```js
__game.simRun('adam', 'sidliste', 1, 300, 'balanced', {seed: 42})
await __game.simBatch({heroes:['adam','libso','misa','vrchni'], runs:3, seed:42})
```

Strategie: `defensive`, `aggressive`, `balanced`. Pro měření útoku lze zvolit `immortal: true`. Stejné seedy slouží pro opakované porovnání verzí; výsledky zahrnují čas, zabití, úroveň, výhru, poškození bossům a utrpěné poškození. Dlouhé dávky mohou zatížit prohlížeč, nejprve zkus krátké testy. Jde o orientační burndown simulaci, ne náhradu lidských playtestů.

### Talenty hrdinů

Za zabití, přežitý čas a výhru získává konkrétní hrdina XP. Do desáté úrovně potřebuješ celkem 40 × N² XP na úroveň N. Dál roste mistrovství o úroveň za každých 400 XP. V nabídce 🌳 Talenty na kartě hrdiny rozdělíš až deset bodů mezi pět talentů. První čtyři mají po třech stupních, poslední má dva. Pod talenty najdeš kombinace pro startovní zbraň hrdiny.

### Mazlíčci
Pes Alík (větší dosah sbírání, od začátku), Kočka Micka (škrábe nepřátele, 10 her), Křeček Pepík (štěstí a zkušenosti, 20 truhel), Ochočený holub (nosí bankovky, 2 000 holubů). Vybírají se v menu pod mapami.

## Mapy

| Mapa | Bossové (2:00 / 5:00 / 8:00) | Odemčení |
|---|---|---|
| 🏢 Sídliště | Obří holub, Hlavní exekutor, Pan Domácí | od začátku |
| 🏕️ Chatová osada | Obří kuna, Hlavní exekutor, Předseda osady | vyhraj Sídliště |
| 🚉 Okresní nádraží | Obří kuna, Předseda osady, Výpravčí | vyhraj Chatovou osadu |
| 🧺 Tržnice | Obří holub, Hlavní exekutor, Tržní inspektor | vyhraj Sídliště |
| 🏫 Školní hřiště | Obří kuna, Předseda osady, Tělocvikář | vyhraj Chatovou osadu |
| 🏊 Koupaliště | Obří kuna, Tržní inspektor, Hlavní plavčík | vyhraj Okresní nádraží |

Bossové mají útoky, kterým se dá vyhnout (červené kruhy), přivolávají posily a pod polovinou životů se naštvou (2. fáze).

Každá další mapa má silnější nepřátele a násobí body (×1,5 a ×2).

### Vánoční event: Vánoční trhy 🎄
Mapa je otevřená v prosinci a lednu (kdo ji vyhraje, má ji napořád). Sníh, stánky se svařákem, vánoční strom, kluziště, čerti, sněhuláci a kapříci. Bossové: Obří sněhulák, Hlavní čert a nakonec Obří kapr. Místo truhel jsou dárky a během Vánoc je zdarma vánoční skin pro všechny hrdiny.

## PvP aréna
V online lobby může zakladatel přepnout režim na **⚔ PvP aréna**. Zbraně pak zraňují i ostatní hráče (na 30 %), nejde oživovat, zkušenosti dostane jen ten, kdo je sebere, a vyhrává poslední přeživší.

## Ovládání na mobilu
Na dotykovém zařízení se objeví joystick vlevo, tlačítka skoku a skluzu vpravo a pauza vlevo nahoře. Kamerou otáčíš tažením prstu po obrazovce.

## Nepřátelé

Holub, revizor, turista, exekutor, kuna (rychlá), pes bez vodítka (skáče), dělník s vrtačkou (střílí zvukové vlny), puberťák s petardami (červený kruh = utíkej nebo skoč), paní s nákupním vozíkem (zepředu krytá), popelářské auto (projede mapou). Každý nepřítel může být **elitní** (zlatý, silnější, vždy upustí loot).

## Obtížnost

- **Stupně 1–3** na každé mapě. Vyšší stupeň má silnější a rychlejší nepřátele, ale násobí body (×1,6 / ×2,5) i zlaté knedlíky. Stupeň se odemkne vítězstvím na předchozím.
- **😈 Svatyně chamtivosti:** dá 25 💵 a loot, ale natrvalo zvýší obtížnost kola o 10 %. **📕 Prokletá kniha** (předmět) dává víc zkušeností a bankovek za +12 % obtížnosti.
- **☠ Smrtka:** po porážce finálního bosse je výhra jistá a můžeš hrát dál (nekonečný režim, body dál přibývají). Za 30 s ale přijde nezničitelný Exekutor Smrtka a každých 40 s další. Kolo ukončíš v pauze (P) tlačítkem *Ukončit hru*.

## Roguelike prvky

- **💵 Bankovky** padají z nepřátel, elit, bossů a popelnic. Platí se jimi **🧰 truhly** na mapě (každá další je dražší), automat a kiosek.
- **Předměty z truhel** (23 druhů podle vzácnosti), např. Kreditka, Energy drink, Kaktus z okna, Teflonová pánev, Kanystr, Svatý obrázek, Zlatý knedlík.
- **🔆 Nabíjecí svatyně:** stůj v kruhu 6 s a vyber si 1 ze 3 vylepšení statů.
- **Kapacita výbavy** je 2 až 4 zbraně včetně startovní a 3 až 5 pasivních předmětů. Evoluce nové místo nezabírá.
- **Evoluce zbraní:** zbraň na max. úrovni + správný předmět = legendární evoluce. Na kartě zbraně je napsáno, s čím se vyvíjí.
- **Přehodit / zakázat kartu** (klávesa R, tlačítko 🚫).
- **Objekty a události:** 🎰 automat, 🪑 prokletá lavička, 🏪 kiosek; výpadek proudu, liják, holubi z nebe, dvojité koruny.

## Pohyb a mapa

- **Dvojskok** (mezerník 2×), **skluz** (Shift) nabere rychlost a skokem ze skluzu si ji udržíš (bunny hop).
- Dá se vylézt na **auta, garáže (po rampě), vagony, sklady s rampou a posedy**. Malí nepřátelé (kuny, psi) na střechu nedosáhnou, holubi a lidi ano.
- **Kopce** na Chatové osadě.
- **Popelnice a květináče** se rozbijí útokem nebo dotykem a padají z nich koruny, bankovky, jídlo i loot.

## Skíny, nastavení, hudba

- **Skíny hrdinů:** 🥇 Zlatý (vyhraj za daného hrdinu), 🌙 Noční a 🕹️ Retro (120 🥟). Skíny vidí i ostatní v online hře.
- **⚙️ Nastavení:** hlasitost hudby a zvuků, kvalita grafiky, citlivost kamery, částice, čísla poškození, minimapa, dabing hrdinů a čtení ostatních hlášek.
- Procedurální hudba pro každou mapu a bosse, částice, minimapa a **❓ návod** pro nové hráče.

## Výzvy a sbírka

Každá mapa má 3 výzvy (např. vydrž 90 s bez zásahu, otevři 4 truhly, poraz bosse rychle) s odměnou ve zlatých knedlících. V menu **📊 Statistiky** najdeš celkové statistiky, výzvy, bestiář, nalezené evoluce, předměty a výhry hrdinů.

## Mezi hrami: obchod

První úrovně zdraví a magnetu stojí 15 🥟, první síla 20 🥟. Další úrovně zdražují. Obchod ukazuje počet otevřených míst i zbývající cenu všech trvalých vylepšení. Po vykoupení si vyber hrdinu a v obchodě potvrď nákup jeho vzhledu **Český granát**. Každý hrdina má vlastní vzhled za 3 000 🥟. Barvy nemění statistiky.

Za body dostaneš `32 × log₂(1 + body / (6 000 × bodový násobitel stupně))` knedlíků. Přičti 8 za každého bosse a 20 za výhru. Součet vynásob koeficientem stupně (1 / 1,5 / 2,2) a bonusem Spořitelny (+10 % za úroveň, nejvýš +50 %). Výsledek se zaokrouhlí a pak se přičtou jednorázové odměny za nové výzvy. Skóre do žebříčku zůstává stejné.

## Hraní online přes GitHub Pages

V repozitáři otevři **Settings → Pages**. Jako Source nastav *Deploy from a branch*, větev `main` a složku `/ (root)`. Hra pak poběží na `https://lyk89.github.io/megaknedlik/`.

## Nasazení na vlastní server (např. Orange Pi s nginx)

```
scp index.html uzivatel@ip-serveru:/var/www/html/
```

## Vzácnost vylepšení a loot

Každá karta při level-upu i každá loot bedna má vzácnost:

| Vzácnost | Šance | Síla | Co dává |
|---|---|---|---|
| Běžné | 60 % | ×1 | jeden stat (např. +8 % poškození) |
| Vzácné | 27 % | ×1,6 | jeden silnější stat |
| Epické | 10 % | ×2,4 | dva staty, zbraň skočí o 2 úrovně |
| Legendární | 3 % | ×3,5 | tři staty a plné životy, zbraň skočí o 3 úrovně |

Loot bedny padají z nepřátel (holub 0,6 %, revizor 1 %, turista 2 %, exekutor 15 %) a každý boss upustí 3 bedny, nejméně vzácné. Stat **štěstí** (Stírací los, loot) zvyšuje šanci na lepší vzácnost. Truhla od bosse dává karty nejméně vzácné.

## Online uložení postupu (Supabase)

Postup se ukládá pod tajným kódem `MK-XXXX-XXXX-XXXX` (tlačítko **☁️ Uložení** v menu). Jednorázově spusť v Supabase **SQL Editoru**:

```sql
create table if not exists public.profiles (
  code text primary key check (code ~ '^MK-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;

create or replace function public.save_profile(p_code text, p_data jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_code !~ '^MK-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$' then raise exception 'bad code'; end if;
  if octet_length(p_data::text) > 200000 then raise exception 'too big'; end if;
  insert into profiles(code, data, updated_at) values (p_code, p_data, now())
  on conflict (code) do update set data = excluded.data, updated_at = now();
end $$;

create or replace function public.load_profile(p_code text) returns jsonb
language sql security definer set search_path = public as $$
  select data from profiles where code = p_code
$$;

revoke all on function public.save_profile(text, jsonb) from public;
revoke all on function public.load_profile(text) from public;
grant execute on function public.save_profile(text, jsonb) to anon;
grant execute on function public.load_profile(text) to anon;
```

Tabulku nejde číst napřímo. Ke každému uložení se dostane jen ten, kdo zná jeho kód.

## Body

zabití × 10 + přežité sekundy × 5 + poražený boss × 2 000 + výhra 5 000

## Online žebříček (Supabase)

Dokud není žebříček zapojený, skóre se ukládá jen v prohlížeči hráče. Zapojení:

1. Založ si zdarma účet na [supabase.com](https://supabase.com) a vytvoř nový projekt.
2. V projektu otevři **SQL Editor** a spusť:

```sql
create table public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  hero text not null check (char_length(hero) <= 40),
  time_s int not null check (time_s between 0 and 3600),
  score int not null check (score between 0 and 10000000),
  kills int not null default 0,
  level int not null default 1,
  mode text not null default 'solo' check (mode in ('solo','coop')),
  created_at timestamptz not null default now()
);
alter table public.scores enable row level security;
create policy "kdokoli muze cist" on public.scores for select to anon using (true);
create policy "kdokoli muze pridat" on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;
```

3. V **Project Settings → API** zkopíruj *Project URL* a veřejný klíč *anon public*.
4. V `index.html` je vlož do řádku `const SCORE_API={url:'…',key:'…'};` (v této hře už je zapojený).

Klíč `anon` je veřejný, smí být v kódu hry. Kdo umí trochu programovat, ale může poslat i vymyšlené skóre. Pořádnou ochranu přinese vlastní server. Připravená migrace [score-validation.sql](backend/score-validation.sql) omezuje neplatné hodnoty a úpravy cizích řádků, ale není důkazem pravosti. Vyžaduje samostatné spuštění správcem projektu Supabase.


## Kontrola lobby v Node.js

`node tests/lobby-check.cjs` ověří komunikaci tří simulovaných klientů (mock PeerJS a Supabase): připojení, chat, pozvánku, skupinu, připravenost, změnu mapy, PvP, nezávislou druhou skupinu a odpojení hostitele. Neověřuje WebRTC ve skutečném prohlížeči.
