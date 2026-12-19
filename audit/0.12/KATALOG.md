# MEGAKNEDLÍK 0.12 – kompletní herní katalog

Katalog verze 0.12 k 19. 12. 2026 vychází z herního kódu v `index.html`. Zahrnuje 21 hrdinů, 26 zbraní s evolucemi, 11 typů statových karet a 23 předmětů z truhel.

- [Kontrolní hry Kutila Jardy](jarda.jsonl)
- [Strojově čitelný katalog](catalog.json)
- [Výpočty parametrů útoků](weapon-formulas.json)
- [Speciální schopnosti](hero-abilities.json)

## 1. Hrdinové – základní statistiky bez trvalých bonusů a mazlíčka

HP = maximální životy; SP = rychlost pohybu v herních jednotkách/s; CD = násobitel doby mezi útoky (nižší je lepší); AoE = násobitel velikosti; CRIT = pravděpodobnost kritu; LUCK = bonus štěstí; XP a bankovky = násobitele výnosu; MAG = dosah sběru; DR = brnění (odečítá se od příchozího poškození). Všichni mají na startu dmgMult 1 a 0 dalších projektilů.

| Hrdina | Class | Startovní zbraň | HP | SP | DR | HP/s | CD | AoE | CRIT | LUCK | XP | Bankovky | MAG |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sekuriťák | Tank | Obušek | 100 | 8 | 3 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Ředitel ze školy | Ekonomika | Poznámka do žákovské | 100 | 8 | 0 | 0 | ×1 | ×1 | 10 % | 0 % | ×1,25 | ×1 | 3,5 |
| Babička Knedlíková | Tank | Knedlík | 140 | 8 | 0 | 1 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Pan Vrchní | DPS | Pivo | 115 | 8 | 1 | 0 | ×0,8 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Děda Libšo | Kontrola | Výfuk starého auta | 120 | 10,4 | 0 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Paní Úřednice | Kontrola | Razítko | 100 | 8 | 0 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Fílda s dobrým účesem | DPS | Létající klávesnice | 100 | 8,8 | 0 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Míša Kulička | Tank | Dupák | 170 | 7,76 | 3 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Kungfu Adam | DPS | Kungfu kopy | 100 | 9,2 | 0 | 0 | ×1 | ×1 | 13 % | 0 % | ×1 | ×1 | 3,5 |
| Paní z jídelny | Support | Polévka | 120 | 8 | 0 | 0,5 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Hasič dobrovolník | Support | Hasičská hadice | 100 | 8 | 2 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Trenér z florbalu | Support | Florbalák | 100 | 8,8 | 0 | 0 | ×1 | ×1 | 10 % | 0 % | ×1 | ×1 | 3,5 |
| Uklízečka ze školy | Kontrola | Smeták a mop | 115 | 8 | 0 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Třídní učitel | Kontrola | Zabavený mobil | 120 | 8 | 0 | 0 | ×1 | ×1,1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Rybář Pepa | Kontrola | Udice | 110 | 8 | 0 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 4,55 |
| Instalatér Mirek | Kontrola | Hasák | 100 | 8 | 1 | 0 | ×1 | ×1,1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Paní s jezevčíkama | DPS | Jezevčíci | 115 | 8 | 0 | 0,3 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Řidič autobusu | DPS | Autobus MHD | 110 | 8 | 1 | 0 | ×1 | ×1 | 5 % | 0 % | ×1 | ×1 | 3,5 |
| Paní z pošty | Ekonomika | Balík | 100 | 8 | 0 | 0 | ×1 | ×1,1 | 5 % | 20 % | ×1 | ×1 | 3,5 |
| Prodavačka z večerky | Ekonomika | Drobné | 100 | 8 | 0 | 0 | ×1 | ×1 | 10 % | 0 % | ×1 | ×1,3 | 3,5 |
| Kutil Jarda | Support | Montážní pěna | 100 | 8 | 1 | 0 | ×1 | ×1,1 | 5 % | 0 % | ×1 | ×1 | 3,5 |

### Schopnosti a odemykání

| Hrdina (ID) | Speciální / pasivní schopnost | Odemčení |
| --- | --- | --- |
| Sekuriťák (kotlar) | Každých 6 s kruh 5A, 8 + 2×úroveň poškození, odhození 16. | Od začátku |
| Ředitel ze školy (frantisek) | Pasivně +25 % XP a +5 procentních bodů kritů; bez samostatného periodického útoku. | Od začátku |
| Babička Knedlíková (babicka) | Pasivně +40 % max. HP a 1 HP/s regenerace; bez samostatného periodického útoku. | Od začátku |
| Pan Vrchní (vrchni) | Brnění +1, maximum životů ×1,15 a prodleva ×0,8. | Dosáhni úrovně 15 |
| Děda Libšo (libso) | Maximum životů ×1,2. Rychlost ×1,3; poloměr kouře jeho výfuku ×1,25; kolizní poloměr 0,65 a výfuk 2,1 jednotky za vozidlem. | Přežij 5 minut |
| Paní Úřednice (urednice) | Aura do 7 jednotek: rychlost nepřátel ×0,65. | Zabij celkem 1 500 nepřátel |
| Fílda s dobrým účesem (filda) | Každých 12 s RAGE QUIT na 3 s: prodleva zbraní ×0,5. | Získej legendární vylepšení |
| Míša Kulička (misa) | Po dopadu ze skoku s dobou letu >0,25 s: kruh 4,5A, poškození 20 + 3×úroveň, odhození 14. | Poraz bosse |
| Kungfu Adam (adam) | Pasivně rychlost ×1,15 a +8 procentních bodů kritů; prodloužený dosah zbraně Kopy, bez periodického útoku. | Zabij 600 nepřátel v jedné hře |
| Paní z jídelny (jidelna) | Každých 18 s léčí sebe/spojence do 12 jednotek za 25 % jejich max. HP; v PvP jen sebe. | Vyhraj libovolnou mapu |
| Hasič dobrovolník (hasic) | Každých 14 s kruh 6A, 10 + 2×úroveň, odhození 18 a slow 50 % na 2 s. | Odehraj 5 her |
| Trenér z florbalu (trener) | Každých 10 s omráčení v kruhu 8A na 1,5 s (boss 0,5 s). | Vyhraj Chatovou osadu |
| Uklízečka ze školy (uklizecka) | Každých 12 s voda 6A na 5 s, tick 0,5 s, 3 + 0,5×úroveň, slow 60 %; smrad každých 0,6 s v 2,3A za 3 + 0,5×úroveň. | Od začátku |
| Třídní učitel (ucitel) | Každých 9 s kruh 9A, 6 + úroveň poškození; strach na 2,2 s mimo bosse a popeláře. | Zabij celkem 4 000 nepřátel |
| Rybář Pepa (rybar) | Každých 10 s kruh 10A; běžným nepřátelům ubere 60 % vzdálenosti nad 2,4, stun 1,3 s a 6 + úroveň poškození; bossové, statické objekty a hráči v PvP vynecháni. | Vyhraj Koupaliště |
| Instalatér Mirek (instalater) | Při skluzu každých 0,12 s voda 1,6A na 3 s, 2 + 0,3×úroveň/tick 0,5 s a slow 50 %; každých 8 s kruh 4,5A, 12 + 2×úroveň, odhození 14, další voda na 4 s. | Odehraj 25 her |
| Paní s jezevčíkama (jezkova) | Každých 12 s vyšle 18 kostí do 360°, rychlost 18, poškození 10 + 2×úroveň, průraz 3, životnost 0,9 s. | Vyhraj Školní hřiště |
| Řidič autobusu (ridic) | Pasivně +1 brnění a +10 % max. HP; bez samostatného periodického útoku. | Vyhraj Okresní nádraží |
| Paní z pošty (postarka) | Pasivně +20 % štěstí a +10 % velikost útoků; bez samostatného periodického útoku. | Otevři celkem 30 truhel |
| Prodavačka z večerky (prodavacka) | Pasivně +30 % bankovek a +5 procentních bodů kritů; bez samostatného periodického útoku. | Vyhraj Tržnici |
| Kutil Jarda (jarda) | Každých 16 s poskytne sobě a spojencům do 7 m štít na 12 HP na 5 s. V PvP chrání jen sebe za 6 HP. Další štít obnoví trvání, síla se nesčítá. | Vyhraj Sídliště na stupni 2 nebo 3 |

Alternativně lze zamčeného hrdinu koupit za **250 zlatých knedlíků**. Role jsou štítky; samy o sobě nemění herní statistiky.

## 2. Statistiky hráče a pravidla výpočtů

| Stat (interní ID) | Neutrální start | Výpočet / limit |
| --- | ---: | --- |
| Životy, max. životy (hp, maxHp) | 100 / 100 | Při dosažení nuly smrt, případně oživení; léčba nejvýše do maxHp. |
| Poškození (dmgMult) | ×1 | Základní síla zásahu × dmgMult, kriticky ×2; strop ×5, výsledek min. 1 a zaokrouhlení. |
| Kritická šance (crit) | 5 % | Strop 60 %; krit je dvojnásobný zásah. |
| Prodleva zbraní (cdMult) | ×1 | Nižší doba = vyšší četnost. Většina karet má podlahu 0,4; Rage Quit ×0,5 a EVO ×0,8 navíc. Ponožky a kontaktní útoky Rohlíků a Jezevčíků mají minimální interval 0,15 s. |
| Rychlost (speed) | 8 | Základní strop spdCap = 1,6× startovní rychlost po hrdinovi a trvalém shopu. Skluz/momentum ×1 až 2; strop skutečné rychlosti 24. |
| Brnění (armor) | 0 | Příchozí poškození minus brnění, minimum 1. Po zásahu 0,5 s nezranitelnost; po úhybu 0,3 s. |
| Štít (shield) | 0 HP | Zbylou škodu po brnění a skleničce pohltí do vyčerpání. Plně pohlcený zásah nepřeruší sérii bez ztráty HP. |
| Vysávání života (lifesteal) | 0 % | Pouze PvE. Strop 10 % ze skutečného poškození. Léčení obnovuje svou rezervu o 4 % max. HP za sekundu, nejvýše na 4 % max. HP. |
| Regenerace (regen) | 0 HP/s | Léčení za sekundu; horní mez maxHp. |
| Plocha útoku (area) | ×1 | Strop ×2,4; EVO navíc ×1,25. Ne všechny zbraně ji používají. |
| Extra projektil (proj) | 0 | Přidává projektily jen zbraním s explicitní podporou; z některých typů dělá větší vějíř nebo více oběžných jednotek. |
| Magnet (magnet) | 3,5 | Přitahuje dropy v kruhu, sběr ve vzdálenosti 0,9 + 0,4×rad; bez globálního stropu. |
| Štěstí (luck) | 0 % | Strop +300 %; mění váhy vzácností, nikoli přímo šanci kritiků. |
| Zkušenosti (xpMult) | ×1 | Zkušenosti z korun × násobitel; v PvP navíc ×1,4. |
| Bankovky (goldMult, goldRemainder) | ×1, 0 | Násobitel příjmu z dropu; desetinný zbytek se uchovává. |
| Aura zpomalení (slowAura) | 0 | Úřednice +35 %; dosah 7, zpomaluje nepřítele v jejím okolí. |
| Kolizní poloměr (rad) | 0,45 | Míša a Libšo 0,65; ovlivňuje kolize a zásah. |
| Offset výfuku (back) | 0,9 | Libšo 2,1. |
| Přehození (rerolls) | 2 | Počet bezplatných přehodů karet během hry. |
| Zákazy (bans) | 1 | Počet zákazů nabídky zbraně/pasivu během hry. |
| Sloty zbraní (wSlots) | 3 | Shop maximálně +2, tudíž 5. |
| Sloty pasivů (pSlots) | 3 | Shop maximálně +2, tudíž 5. Truhlové předměty slot nespotřebují. |
| Druhé šance (extraLives) | 0 | Každá oživí s 50 % HP a 2,5 s nezranitelnosti. |
| Sleva na truhly (chestDisc) | 0 | Max. 60 % efektivní slevy. |
| Energie (energy) | 0 | Šance po zabití na 40% zrychlení na 3 s. |
| Trny (thorns) | 0 | Po zásahu udeří útočícího nepřítele; Smrtka vyloučena. |
| Kapesné (allowance) | 0 | Bankovky každých 10 s. |
| Léčení při úrovni (lvlHeal) | 0 | Podíl maxHp léčený při každém level-upu. |
| Úhyb (dodge) | 0 | Maximálně 50% šance. |
| Výbuch po zabití (boom) | 0 | Šance, výbuch 25 + 2×úroveň, poloměr 3. |
| Odolnost proti projektilům (projRes) | 0 | Strop 70 %; vztahuje se na nepřátelské střely a výbuchy. |
| Jídlo (foodMult) | ×1 | Párek 30 HP × násobitel; každý recept přidá 1 k násobiteli. |
| Speciál (specT) | dle hrdiny | Odpočet schopnosti, viz tabulka hrdinů, nikoli stat vylepšovaný kartami. |
| Skluz (slideT, slideCd, mom) | 0 / 0 / ×1 | Skluz 0,35 s, cooldown 1,1 s, momentum až ×2, klesá v čase. |
| Skok (vy, jumps, onGround, ay, y) | 0 / 0 | Dvojskok: rychlosti 9,5 a 8,6, gravitace 26 jednotek/s². Výška nad terénem y; dopad po letu >0,25 s. |
| Kumulativní stav běhu | 0 | level, xp, kills, kc, elites, bossDamage, dmgTaken, pvpKills, legend, opened, shr, chests, pending, maxNoHit, evos, items, passives; nejsou přímé bojové bonusy. |

Při PvP je poškození z hráčovy zbraně násobeno **0,3**, teprve poté se uplatní brnění cíle. Zásah protihráče vyžaduje viditelnost a rozdíl výšky nejvýše 1,4 m. Vysávání života se v PvP nenabízí.

### Statové karty / svatyně / loot (11 typů)

Následující hodnoty jsou texty vyhodnocené přímo z definic hry; ne všechny procentní efekty se sčítají stejně (viz pravidla výše).

| ID | Běžné 1× | Vzácné 1,6× | Epické 2,4× | Legendární 3,5× |
| --- | --- | --- | --- | --- |
| vysavani | +1 % vysávání života (PvE, max. 10 %; průběžný limit léčby 4 % max. HP/s) | +1,6 % vysávání života (PvE, max. 10 %; průběžný limit léčby 4 % max. HP/s) | +2,4 % vysávání života (PvE, max. 10 %; průběžný limit léčby 4 % max. HP/s) | +3,5 % vysávání života (PvE, max. 10 %; průběžný limit léčby 4 % max. HP/s) |
| utok | +6 % poškození | +10 % poškození | +14 % poškození | +21 % poškození |
| rychlost | +5 % rychlost útoků | +8 % rychlost útoků | +12 % rychlost útoků | +18 % rychlost útoků |
| zivoty | +12 max. životů | +19 max. životů | +29 max. životů | +42 max. životů |
| pohyb | +4 % rychlost pohybu | +6 % rychlost pohybu | +10 % rychlost pohybu | +14 % rychlost pohybu |
| oblast | +5 % velikost útoků | +8 % velikost útoků | +12 % velikost útoků | +18 % velikost útoků |
| krit | +3 % kritické zásahy | +5 % kritické zásahy | +7 % kritické zásahy | +11 % kritické zásahy |
| regen | +0,3 HP/s regenerace | +0,5 HP/s regenerace | +0,7 HP/s regenerace | +1,1 HP/s regenerace |
| magnet | +20 % dosah sbírání | +32 % dosah sbírání | +48 % dosah sbírání | +70 % dosah sbírání |
| brneni | +1 brnění | +1 brnění | +2 brnění | +2 brnění |
| stesti | +5 % štěstí (lepší loot) | +8 % štěstí (lepší loot) | +12 % štěstí (lepší loot) | +18 % štěstí (lepší loot) |

### Vzácnosti

Váha vzácnosti i = základní váha × (1 + i × luck), i = 0 až 3; nejnižší povolená vzácnost vyřazuje nižší řady. Výsledné váhy jsou normalizovány na 100 %. Karta zbraně přidává 1/1/2/3 úrovně, jednorázová statová karta 1/1/2/3 různých statů.

| Vzácnost | Základní váha | Násobitel | Počet statů | Úrovně zbraně |
| --- | --- | --- | --- | --- |
| Běžné | 60 | 1 | 1 | 1 |
| Vzácné | 27 | 1,6 | 1 | 1 |
| Epické | 10 | 2,4 | 2 | 2 |
| Legendární | 3 | 3,5 | 3 | 3 |

## 3. Všechny útoky: 26 zbraní a 26 evolucí

Značení: **L** = úroveň 1–6, po evoluci efektivní L=9; **m** = min(L,6); **A** = area × (1,25 při EVO), **C** = cdMult × (0,5 v Rage Quit) × (0,8 při EVO); **P** = počet extra projektilů. Uvedeno surové poškození před dmgMult, krity a PvP; tick = opakovaný zásah v zóně. Dosah cílení, reálný dosah zásahu a počet průrazů se mohou lišit. CD je teoretická prodleva při dostupném cíli, nikoli garantované DPS. Pro evoluci musí být zbraň na úrovni 6 a hráč musí mít alespoň jednu úroveň požadovaného pasivu; EVO je nabídnuta v kartách, neproběhne automaticky.


| Zbraň (ID) | Základní poškození | Prodleva (s) | Mechanika | Evoluce | Vyžaduje pasiv |
| --- | --- | --- | --- | --- | --- |
| Obušek (obusek) | 10 + 6L | (1,1 − 0,07m) C | Oblouk 2,5 rad (EVO 360°), dosah (3 + 0,3L) A; odhození 7. | Teleskopický obušek | Pracovní helma |
| Poznámka do žákovské (poznamka) | 8 + 5L | (1,25 − 0,07m) C | 1 + ⌊L/2⌋ + P naváděných papírků, cíl do 30; průraz 1 + ⌊L/3⌋ (parametr, skutečný počet zásahů o 1 vyšší); životnost 2,5 s. | Třídní kniha | Kopírka |
| Knedlík (knedlik) | 18 + 9L | (2 − 0,12m) C | 1 + ⌊L/3⌋ + P hodů, cíl do 20; výbuch (2,4 + 0,25L) A; let 0,7 s. | Knedlíková bomba | Velká porce |
| Pivo (pivo) | 5 + 3L / tick | (3,2 − 0,18m) C | 1 + ⌊L/4⌋ + P hodů, cíl do 16; poloměr (2,4 + 0,3L) A; pěna 3 + 0,4L s, tick 0,4 s, zpomalení 45 %. | Sudové pivo | Čaj s rumem |
| Výfuk starého auta (vyfuk) | 4 + 3L / tick | 0,32 C | Kouř za hráčem, (1,5 + 0,15L) A; u Libša ×1,25; trvá 2,2 s, tick 0,5 s; zóny se překrývají. | Turbo výfuk | Botasky |
| Létající klávesnice (klavesnice) | 9 + 5L | (1 − 0,06m) C | 1 + ⌊L/2⌋ + P, vějíř k cíli do 22; rychlost 19, životnost 1,3 s; průraz 2 + ⌊L/2⌋. | RGB mechanická klávesnice | Turek |
| Dupák (dupak) | 15 + 8L | (2,6 − 0,15m) C | Vše v kruhu (3 + 0,3L) A; odhození 10; pouze pokud je nepřítel v okolí. | Zemětřesení | Řízek |
| Kungfu kopy (kopy) | 7 + 4L | (0,5 − 0,03m) C | 1 + ⌊L/2⌋ + P různých blízkých cílů do (3,8 + 0,3L) A; odhození 5. | Smrtící kopy | Stírací los |
| Polévka (polevka) | 4 + 3L / tick | (2,6 − 0,15m) C | 1 + ⌊L/3⌋ + P hodů, cíl do 16, poloměr (2,4 + 0,3L) A, trvá 3 + 0,3L s, tick 0,4 s; léčí 1 + 0,4L HP/tick, slow 30 %; bez nepřítele umí cílit zraněného spojence do 10. | Kotel gulášovky | Čaj s rumem |
| Hasičská hadice (hadice) | 6 + 4L | (1 − 0,05m) C | Paprsek délky (6 + 0,5L) A, poloviční šířka (0,8 + 0,06L) A; odhození 9; slow 50 % na 1,5 s. | Vysokotlaká hadice | Velká porce |
| Florbalák (florbal) | 9 + 5L | (1,3 − 0,07m) C | 1 + ⌊L/3⌋ + P míčků, cíl do 20; 2 + ⌊L/2⌋ odrazů (parametr), životnost 3 s, rychlost 22. | Zlatý florbalák | Kopírka |
| Udice (udice) | 14 + 7L | (1,7 − 0,1m) C | 1 + ⌊L/3⌋ + P háčků, dosah (12 + L) √A; přitáhne až 4 + 0,4L, nejblíže na vzdálenost 2,4; ne bosse, statické objekty ani PvP. | Vlečná síť | Magnet z ledničky |
| Hasák (hasak) | 16 + 7L | (1,6 − 0,09m) C | 1 + ⌊L/3⌋ + P bumerangů, cíl do 16; návrat po 0,4 + 0,03L násobeném A nebo dosažení cíle, strop 1,4 s; životnost 3,2 s, opakovaný zásah cíle po 0,4 s. | Zlatý hasák | Pracovní helma |
| Jezevčíci (jezci) | 8 + 4L kousnutí; 4 + 2,5L kost | (2,2 − 0,15m) C střelba, max(0,15, 0,5 C) kousnutí | Min(6, 2 + ⌊L/4⌋ + P) psů, poloměr (3,4 + 0,15L) A; každý vystřelí 4 + ⌊L/2⌋ kostí; životnost kosti 0,6 √A s. | Jezevčí smečka | Řízek |
| Autobus MHD (autobus) | 30 + 15L | (5 − 0,3m) C | Cíl do 25; autobus se spawnuje 16 jednotek za hráčem, rychlost 32 po 1,5 s, poloměr 2,2 A, jeden zásah na nepřítele. | Kloubový autobus | Botasky |
| Balík (balik) | 16 + 8L výbuch; 6 + 3L dopis | (2,2 − 0,12m) C | 1 + ⌊L/3⌋ + P zásilek, cíl do 18; poloměr (2,2 + 0,2L) A; 2 + ⌊L/2⌋ naváděných dopisů po výbuchu. | Expresní zásilka | Magnet z ledničky |
| Drobné (drobne) | 6 + 3L | (1,1 − 0,06m) C | 5 + L + 2P mincí ve vějíři 0,7 √A rad, dosah cílení 11, rychlost 22, životnost 0,45 √A s, průraz 1. | Výplata | Stírací los |
| Smeták a mop (mop) | 8 + 5L; 2 + L / tick voda | (1,6 − 0,1m) C | 360° kruh (2,6 + 0,25L) A; odhození 6, mokrá zóna (2 + 0,2L) A na 3 s, tick 0,5 s a slow 50 %. | Průmyslový čistič | Becherovka |
| Sekáček na maso (sekacek) | 14 + 7L | (1,5 − 0,08m) C | 2 + ⌊L/2⌋ + P sekáčků všemi směry, aktivace při cíli do 14; rychlost 16; životnost 0,75 √A; opakovaný zásah po 1 s. | Řeznický mlýnek | Řízek |
| Plivající lama (lama) | 10 + 6L | (1,9 − 0,1m) C | 1 + ⌊L/3⌋ + P plivnutí, cíl do 18; výbuch (2 + 0,25L) A; sliny 2 s, slow 50 %. | Alpaka s rýmou | Čaj s rumem |
| Dechovka (dechovka) | 8 + 5L | (2,4 − 0,12m) C | Kruh (4 + 0,5L) A; odhození 10; slow 40 % na 1 s. | Celá vesnická kapela | Velká porce |
| Zabavený mobil (mobil) | 12 + 6L | (1,8 − 0,1m) C | 1 + ⌊L/3⌋ + P mobilů, cíl do 18; návrat po (0,45 + 0,03L) A s, rychlost 20, životnost 2,4 s, opakovaný zásah po 0,4 s. | Mobil s dvěma SIM | Stírací los |
| Razítko (razitko) | 22 + 11L | (2,3 − 0,15m) C | 1 + ⌊L/2⌋ + P razítek, cíl do 18; poloměr (2 + 0,2L) A; dopad po 0,35 s. | Razítko XXL | Magnet z ledničky |
| Rotující rohlíky (rohliky) | 6 + 4L | max(0,15, 0,45 C) na cíl | Min(9, 1 + ⌊L/2⌋ + P) rohlíků, radius (2,8 + 0,2L) A; otáčení 3,2 rad/s; odhození 4. | Celá pekárna | Becherovka |
| Montážní pěna (pena) | 5 + 3(L−1) za zásah | (2,8 − 0,15(m−1)) C | 1 + P různých cílů do 14 + (L−1) m. Dopad za 0,4 s, poloměr (2,5 + 0,25(L−1)) A. Pět zásahů s odstupem 0,5 s, zpomalení 35 % (EVO 45 %). | Pěnová apokalypsa | Velká porce |
| Ponožky v sandálech (ponozky) | 3 + 3L | max(0,15, 0,5 C) | Trvalá aura (2,4 + 0,35L) A s odhozením 1,5. | Prádlo z celého paneláku | Pracovní helma |

Každá zbraň max. úroveň 6 před evolucí. U průrazných projektilů hra snižuje počítadlo po zásahu a odstraňuje až při hodnotě pod 0; u Florbaláku je princip analogický pro odrazy.

## 4. Pasivní vylepšení z karet (11)

Každá karta zaplní/zvyšuje konkrétní pasiv o 1 úroveň; vzácnost násobí účinek, nikoli počet úrovní. U Kopírky se násobitel neuplatní. Prokletá kniha zvyšuje globální obtížnost +0,12 za každou kartu bez ohledu na vzácnost.

| Pasiv (ID) | Max | Běžné | Vzácné | Epické | Legendární |
| --- | --- | --- | --- | --- | --- |
| Becherovka (becherovka) | 5 | +20 max. životů | +32 max. životů | +48 max. životů | +70 max. životů |
| Řízek (rizek) | 5 | +15 % poškození | +24 % poškození | +36 % poškození | +53 % poškození |
| Turek (kafe) | 5 | +10 % rychlost útoků | +16 % rychlost útoků | +24 % rychlost útoků | +35 % rychlost útoků |
| Botasky (botasky) | 5 | +10 % rychlost pohybu | +16 % rychlost pohybu | +24 % rychlost pohybu | +35 % rychlost pohybu |
| Magnet z ledničky (magnet) | 5 | +40 % dosah sbírání korun | +64 % dosah sbírání korun | +96 % dosah sbírání korun | +140 % dosah sbírání korun |
| Stírací los (los) | 5 | +6 % kritické zásahy, +10 % štěstí | +10 % kritické zásahy, +16 % štěstí | +14 % kritické zásahy, +24 % štěstí | +21 % kritické zásahy, +35 % štěstí |
| Čaj s rumem (caj) | 5 | +0,6 HP/s regenerace | +1,0 HP/s regenerace | +1,4 HP/s regenerace | +2,1 HP/s regenerace |
| Pracovní helma (helma) | 5 | +1 brnění | +2 brnění | +2 brnění | +4 brnění |
| Velká porce (porce) | 5 | +12 % velikost útoků | +19 % velikost útoků | +29 % velikost útoků | +42 % velikost útoků |
| Kopírka (kopirka) | 2 | +1 projektil/cíl u kompatibilních zbraní (+2 Drobné, oběžné zbraně mají strop). Bez bonusu: Obušek, Výfuk, Dupák, Hadice, Mop, Autobus, Dechovka, Ponožky. | +1 projektil/cíl u kompatibilních zbraní (+2 Drobné, oběžné zbraně mají strop). Bez bonusu: Obušek, Výfuk, Dupák, Hadice, Mop, Autobus, Dechovka, Ponožky. | +1 projektil/cíl u kompatibilních zbraní (+2 Drobné, oběžné zbraně mají strop). Bez bonusu: Obušek, Výfuk, Dupák, Hadice, Mop, Autobus, Dechovka, Ponožky. | +1 projektil/cíl u kompatibilních zbraní (+2 Drobné, oběžné zbraně mají strop). Bez bonusu: Obušek, Výfuk, Dupák, Hadice, Mop, Autobus, Dechovka, Ponožky. |
| Prokletá kniha (prokleti) | 3 | +20 % zkušeností a bankovek, ALE obtížnost hry +12 procentních bodů za každou kartu bez ohledu na vzácnost | +32 % zkušeností a bankovek, ALE obtížnost hry +12 procentních bodů za každou kartu bez ohledu na vzácnost | +48 % zkušeností a bankovek, ALE obtížnost hry +12 procentních bodů za každou kartu bez ohledu na vzácnost | +70 % zkušeností a bankovek, ALE obtížnost hry +12 procentních bodů za každou kartu bez ohledu na vzácnost |

## 5. Předměty z placených truhel (23)

Předměty se mohou stohovat a nečerpají pasivní slot. Vzácnost určuje typ předmětu, nikoli sílu jednoho kusu. Cena truhly = max(3, zaokrouhleno(8 × 1,4^otevřené × (1 − min(0,6, sleva)))).

| Předmět (ID) | Vzácnost | Efekt (1 kus) |
| --- | --- | --- |
| Igelitka plná igelitek (igelitka) | Běžné | +15 % dosah sbírání za každou tašku. Každých 20 s přitáhne korunky do 10 m. |
| Nouzová horská oplatka (oplatka) | Běžné | Po zásahu pod 25 % životů vyléčí 12 HP, další kus +4 HP (max. 24 HP). Obnova 30 s. |
| Kreditka (kreditka) | Běžné | +15 % štěstí, truhly o 10 % levnější |
| Energy drink (energy) | Běžné | Po zabití 5% šance na +40 % rychlost na 3 s |
| Kaktus z okna (kaktus) | Běžné | Kdo tě zasáhne, dostane 20 poškození |
| Kapesné (kapesne) | Běžné | +1 💵 každých 10 s |
| Vitamíny (vitaminy) | Běžné | +1 HP/s regenerace |
| Reklamace bez účtenky (reklamace) | Vzácné | Okamžitě získáš 1 přehození a 1 zákaz karty. |
| Humpolecký hliník (hlinik) | Vzácné | +1 brnění a +5 % rychlost pohybu až do stropu. |
| Prasátko (prasatko) | Vzácné | +30 % bankovek |
| Klíče od sklepa (klice) | Vzácné | Truhly o 25 % levnější |
| Lékárnička (lekarnicka) | Vzácné | Každý level-up vyléčí 15 % životů |
| Hodinky Prim (hodinky) | Vzácné | +8 % rychlost útoků |
| Deštník (destnik) | Vzácné | O 35 % menší poškození od střel a výbuchů |
| Babiččin recept (recept) | Vzácné | Párek v rohlíku léčí dvojnásob, +10 % max. životů |
| Nerozbitná sklenička z NDR (sklenicka) | Epické | První zásah sníží o 50 % (PvP 25 %). Obnova 20 s, další kus −2 s až na 12 s. |
| Teflonová pánev (panev) | Epické | 12% šance vyhnout se zásahu |
| Zlatý řetěz (retez) | Epické | +30 % zkušeností |
| Kanystr (kanystr) | Epické | Zabití má 8% šanci na výbuch kolem nepřítele |
| Permanentka do fitka (permanentka) | Epické | +10 % poškození a vyšší strop rychlosti |
| Svatý obrázek (obrazek) | Legendární | Jednou tě oživí s polovinou životů |
| Zlatý knedlík (zlatyKnedlik) | Legendární | +25 % poškození a +25 % velikost útoků |
| Trenky pro štěstí (trenky) | Legendární | +50 % štěstí, +10 % kritické zásahy |

## 6. Trvalá vylepšení v obchodě (13)

Platí se zlatými knedlíky; ceny jsou vypsány pro všechny úrovně v pořadí nákupu.

| Vylepšení (ID) | Max úroveň | Efekt / úroveň | Ceny úrovní | Celkem 🥟 |
| --- | --- | --- | --- | --- |
| Síla (sila) | 10 | +5 % poškození za úroveň | 20, 35, 50, 65, 80, 95, 110, 125, 140, 155 | 875 |
| Zdraví (zdravi) | 10 | +10 max. životů za úroveň | 15, 27, 39, 51, 63, 75, 87, 99, 111, 123 | 690 |
| Tempo (tempo) | 5 | +3 % rychlost útoků za úroveň | 30, 55, 80, 105, 130 | 400 |
| Rychlé nohy (nohy) | 5 | +3 % rychlost pohybu za úroveň | 20, 40, 60, 80, 100 | 300 |
| Brnění (brneni) | 3 | +1 brnění za úroveň | 50, 100, 150 | 300 |
| Štěstí (stesti) | 5 | +8 % štěstí (lepší vzácnost) | 30, 55, 80, 105, 130 | 400 |
| Magnet (magnet) | 5 | +10 % dosah sbírání za úroveň | 15, 30, 45, 60, 75 | 225 |
| Přehození (prehozeni) | 5 | +1 přehození karet za hru | 25, 50, 75, 100, 125 | 375 |
| Zákaz (zakaz) | 3 | +1 zákaz karty za hru | 40, 80, 120 | 240 |
| Slot na zbraň (slotZ) | 2 | +1 místo pro zbraň (začínáš se 3) | 120, 300 | 420 |
| Slot na předmět (slotP) | 2 | +1 místo pro předmět z level-upu (začínáš se 3) | 100, 250 | 350 |
| Druhá šance (sance) | 2 | Každá úroveň přidá jedno oživení s polovinou životů (max. 2) | 150, 300 | 450 |
| Spořitelna (sporitelna) | 5 | +10 % zlatých knedlíků za hru | 40, 80, 120, 160, 200 | 600 |

Plně zakoupený obchod stojí **5,625** zlatých knedlíků (čárka je oddělovač tisíců).

### Individuální perky hrdiny (5)

Úroveň hrdiny = min(10, floor(√(XP / 40))); úroveň dává 1 bod; všech 14 možných bodů nelze vyčerpat najednou. XP hrdiny po hře = round(zabití/20 + čas/10 + 50 při výhře).

| Perk | Max | Efekt za bod |
| --- | --- | --- |
| Síla | 3 | +4 % poškození |
| Výdrž | 3 | +10 max. životů |
| Tempo | 3 | +3 % rychlost útoků |
| Štěstí | 3 | +6 % štěstí |
| Mistr zbraně | 2 | Startovní zbraň začíná o úroveň výš |

## 7. Mazlíčci a skiny

| Mazlíček | Efekt | Odemčení |
| --- | --- | --- |
| Bez mazlíčka | Bez bonusu | Od začátku |
| Pes Alík | +50 % dosah sbírání korun | Od začátku |
| Kočka Micka | Škrábe nejbližší nepřátele | Odehraj 10 her |
| Křeček Pepík | +30 % štěstí, +10 % zkušeností | Otevři celkem 20 truhel |
| Ochočený holub | Každých 8 s přinese bankovku | Zabij celkem 2 000 holubů |

Kočka: každých 1,1 s nejbližší cíl do 7 jednotek za 6 + 1,2×úroveň v běhu. Holub přičte 1 bankovku každých 8 s. Výchozí volba při novém uložení je pes.

| Skin | Odemčení/cena |
| --- | --- |
| Normální | Od začátku |
| Zlatý | Vyhraj za tohoto hrdinu |
| Noční | 120 🥟 |
| Retro | 120 🥟 |
| Vánoční | Zdarma během Vánoc |

Skiny jsou kosmetické.

## 8. Nepřátelé a bossové (33 definic)

Základní parametry před násobiteli mapy, obtížnosti, časem a elitou. Loot je základní parametr: běžný loot má skutečnou šanci ×0,8 a při prokletí ×1,4, elity mají zvláštní pravidla. Reach je vertikální dosah běžného kontaktního zásahu po hotfixu, ne horizontální melee dosah. Horizontální dosah je přibližně součet poloměru nepřítele a hráče +0,05.

| ID | Název | HP | Rychlost | Dmg | Radius | XP | Loot parametr | Reach | AI / speciál |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| holub | Holub | 6 | 5,2 | 5 | 0,5 | 1 | 0,6 % | 3,2 | kontakt |
| revizor | Revizor | 16 | 4,3 | 8 | 0,55 | 2 | 1 % | 2,1 | kontakt |
| turista | Turista | 32 | 3,6 | 10 | 0,6 | 3 | 2 % | 2,1 | kontakt |
| exekutor | Exekutor | 140 | 2,9 | 18 | 0,9 | 10 | 15 % | 2,4 | kontakt |
| kuna | Kuna | 7 | 7,4 | 6 | 0,45 | 1 | 0,6 % | 0,9 | kontakt |
| pes | Pes | 24 | 4,8 | 11 | 0,55 | 2 | 1,2 % | 1,2 | lunge |
| delnik | Dělník | 28 | 3,8 | 10 | 0,55 | 3 | 2 % | 2,1 | ranged |
| puberta | Puberťák | 20 | 4,2 | 13 | 0,5 | 3 | 2 % | 2 | lobber |
| voziky | Vozíky | 230 | 2,4 | 16 | 1 | 12 | 8 % | 2 | kontakt / štít |
| popelar | Popeláři | 450 | 15 | 32 | 1,7 | 25 | 100 % | 1 | truck |
| babka | Babka | 70 | 3 | 14 | 0,7 | 5 | 4 % | 2,1 | kontakt |
| zak | Žák | 22 | 4,6 | 9 | 0,5 | 3 | 2 % | 1,8 | ranged |
| kacenka | Kačenka | 14 | 6,4 | 8 | 0,6 | 2 | 1 % | 1,3 | lunge |
| opalovac | Opalovač | 260 | 1,9 | 20 | 1 | 14 | 8 % | 1 | kontakt |
| smrtka | Smrtka | 1000000000000 | 5,5 | 99999 | 1 | 0 | 1 % | 9 | smrtka |
| cert | Čert | 12 | 6,2 | 9 | 0,5 | 2 | 1 % | 1,9 | kontakt |
| snehulak | Sněhulák | 40 | 3,2 | 11 | 0,7 | 4 | 3 % | 2,2 | ranged |
| kaprik | Kapřík | 10 | 5,4 | 8 | 0,5 | 2 | 1 % | 1 | lunge |
| darek | Dárek | 1 | 0 | 0 | 0,5 | 0 | — | — | statický |
| obriSnehulak | OBŘÍ SNĚHULÁK | 3200 | 3,8 | 26 | 2,4 | 60 | — | 1 | rain, summon |
| certBoss | HLAVNÍ ČERT | 11000 | 4,6 | 36 | 2 | 120 | — | 1 | slam, summon, nova |
| obriKapr | OBŘÍ KAPR | 30000 | 4,2 | 46 | 2,6 | 220 | — | 1 | wave3, rain, summon, slam |
| popelnice | Popelnice | 1 | 0 | 0 | 0,5 | 0 | — | — | statický |
| kvetinac | Květináč | 1 | 0 | 0 | 0,45 | 0 | — | — | statický |
| obriHolub | OBŘÍ HOLUB | 2900 | 4,4 | 25 | 2,2 | 60 | — | 1 | rain, summon |
| hlavniExekutor | HLAVNÍ EXEKUTOR | 10500 | 3,7 | 35 | 2 | 120 | — | 1 | slam, summon |
| panDomaci | PAN DOMÁCÍ | 26000 | 3,9 | 45 | 2,4 | 200 | — | 1 | slam, rain, nova |
| obriKuna | OBŘÍ KUNA | 3800 | 6,2 | 24 | 1,9 | 60 | — | 1 | summon, slam |
| predseda | PŘEDSEDA OSADY | 14500 | 3,4 | 36 | 2 | 150 | — | 1 | nova, rain, summon |
| vypravci | VÝPRAVČÍ | 32000 | 3,8 | 46 | 2,2 | 220 | — | 1 | wave3, slam, summon |
| inspektor | TRŽNÍ INSPEKTOR | 30000 | 3,6 | 44 | 2,2 | 220 | — | 1 | rain, summon, nova |
| telocvikar | TĚLOCVIKÁŘ | 32000 | 4,4 | 46 | 2,2 | 230 | — | 1 | slam, rain, wave3 |
| plavcik | HLAVNÍ PLAVČÍK | 36000 | 4 | 48 | 2,2 | 240 | — | 1 | wave3, summon, rain |

### Škálování nepřátel

- Normální HP: základ × (1 + čas/70 + (čas/200)^2,4) × obtížnost G.diff × mapa HP × stupeň HP; prokletí ×1,4; elita ×5 HP a XP, ×1,1 speed, ×1,5 dmg a ×1,3 radius.
- Boss HP: základ × (1 + 0,7 × (hráči−1)) × stupeň HP × (1 + (G.diff−1)×0,5) × mapa HP.
- Poškození: základ × (1 + čas/220) u normálních, ×1 u bossů; × mapa dmg × stupeň dmg × (1 + (G.diff−1)×0,5).
- Rychlost: základ × náhodný faktor 0,9–1,1 × (1 + (G.diff−1)×0,3), elita ×1,1. Boss pod 50 % životů +30 % rychlost, charge ×2,7; používá přidělené schopnosti.
- Základní cap mobů = min(380, 260 + 60 × (hráči−1)); spawn/s = (1 + čas×0,06) × (1 + 0,5 × (hráči−1)) × stupeň spawn × G.diff; prokletí ×1,6, PvP ×0,6. Horde každých 60 s; bossové na 120/300/480 s. Bossové a hordy mohou přidat další jednotky.
- Smrtka po vítězství: prakticky nesmrtelná; normální zbraně ji necílí. Speciální schopnosti bosse: déšť varovaných zón, úder do kruhu, volání posil, nova, tři směrové vlny.
- Štít vozíků snižuje specifické směrové poškození na 40 %. Statické objekty se rozbíjejí jedním zásahem. Nepřátelé mohou po 0.10.1 šplhat na plošiny s definovanou výškou.

## 9. Mapy, obtížnosti, výzvy

| Mapa | HP × | Dmg × | Skóre × | Bossové v 120 / 300 / 480 s | Odemčení |
| --- | --- | --- | --- | --- | --- |
| Sídliště | 1 | 1 | 1 | OBŘÍ HOLUB / HLAVNÍ EXEKUTOR / PAN DOMÁCÍ | Od začátku |
| Chatová osada | 1,45 | 1,2 | 1,5 | OBŘÍ KUNA / HLAVNÍ EXEKUTOR / PŘEDSEDA OSADY | Sídliště – vítězství |
| Okresní nádraží | 2 | 1,45 | 2 | OBŘÍ KUNA / PŘEDSEDA OSADY / VÝPRAVČÍ | Chatová osada – vítězství |
| Vánoční trhy | 1,5 | 1,25 | 1,6 | OBŘÍ SNĚHULÁK / HLAVNÍ ČERT / OBŘÍ KAPR | Vánoční event (prosinec/leden) nebo dřívější výhra |
| Tržnice | 1,3 | 1,15 | 1,4 | OBŘÍ HOLUB / HLAVNÍ EXEKUTOR / TRŽNÍ INSPEKTOR | Sídliště – vítězství |
| Školní hřiště | 1,7 | 1,3 | 1,7 | OBŘÍ KUNA / PŘEDSEDA OSADY / TĚLOCVIKÁŘ | Chatová osada – vítězství |
| Koupaliště | 2,3 | 1,6 | 2,3 | OBŘÍ KUNA / TRŽNÍ INSPEKTOR / HLAVNÍ PLAVČÍK | Okresní nádraží – vítězství |

| Stupeň | HP × | Dmg × | Spawn × | Skóre × | Knedlíky × |
| --- | --- | --- | --- | --- | --- |
| Stupeň 1 | 1,15 | 1 | 1 | 1 | 1 |
| Stupeň 2 | 1,9 | 1,4 | 1,3 | 1,6 | 1,5 |
| Stupeň 3 | 3 | 1,85 | 1,6 | 2,5 | 2,2 |

Vyšší stupeň se odemyká vítězstvím na předchozím stupni stejné mapy.

| Mapa | Výzva | Odměna 🥟 |
| --- | --- | --- |
| Sídliště | Vydrž 90 s v kuse bez zásahu | 80 |
| Sídliště | Otevři 4 truhly v jedné hře | 80 |
| Sídliště | Poraz Pana Domácího do 45 s od jeho příchodu | 150 |
| Chatová osada | Vydrž 120 s v kuse bez zásahu | 120 |
| Chatová osada | Aktivuj 3 svatyně chamtivosti v jedné hře | 120 |
| Chatová osada | Zabij 15 elitních nepřátel v jedné hře | 150 |
| Okresní nádraží | Vyhraj nádraží na stupni 2 nebo 3 | 250 |
| Okresní nádraží | Přežij 2 minuty po porážce Výpravčího | 200 |
| Okresní nádraží | Zabij 2 500 nepřátel v jedné hře | 200 |
| Vánoční trhy | Poraz Obřího kapra | 200 |
| Vánoční trhy | Rozbal 6 dárků v jedné hře | 150 |
| Vánoční trhy | Vydrž 120 s v kuse bez zásahu | 150 |
| Tržnice | Vydrž 100 s v kuse bez zásahu | 100 |
| Tržnice | Otevři 6 truhel v jedné hře | 120 |
| Tržnice | Poraz Tržního inspektora | 150 |
| Školní hřiště | Zabij 20 elitních nepřátel v jedné hře | 150 |
| Školní hřiště | Poraz Tělocvikáře do 45 s od příchodu | 200 |
| Školní hřiště | Vyhraj na stupni 2 nebo 3 | 250 |
| Koupaliště | Poraz Hlavního plavčíka | 250 |
| Koupaliště | Přežij 3 minuty proti Smrtce | 300 |
| Koupaliště | Vyhraj na stupni 3 | 500 |

## 10. Ekonomika, objekty, dropy a události

| Sběratelský předmět | Funkce |
| --- | --- |
| Koruny | Zkušenosti pro všechny spoluhráče v co-op, v PvP pouze sběrateli ×1,4. |
| Bankovky | Měna aktuální hry na placené truhly, automaty a kiosky. |
| Párek v rohlíku | Léčba 30 HP × foodMult. |
| Loot / bedny | Náhodné staty v 60 % síly rarity; výjimečně legendární také plně léčí. |
| Bossova truhla | Nabídka vylepšení s nejméně vzácnou raritou. |
| Zlaté knedlíky | Trvalá měna po ukončení hry; hrdinové, trvalé vylepšení, skiny. |

| Objekt | Mechanika |
| --- | --- |
| Automat štěstí | 6 bankovek: 55 % jackpot (loot a 10× 3 XP), 25 % dvě bedny, 20 % ztráta peněz, 10 dmg a 12 nepřátel. |
| Prokletá lavička | Na 60 s prokletí, více mobů, vyšší HP, více lootu; po skončení legendární loot. |
| Kiosek | 20 bankovek: truhlová nabídka karet. |
| Truhla | Placení rostoucí cenou; jeden trvalý předmět do konce běhu. |
| Nabíjecí svatyně | Stůj 6 s v dosahu 3,5; 3 statové karty od vzácné. |
| Svatyně chamtivosti | +10 procentních bodů globální obtížnosti, 25× goldMult bankovek, vzácný loot. |

| Událost | Efekt |
| --- | --- |
| Výpadek proudu | 25 s, rychlost nepřátel ×1,1 a modifikace viditelnosti. |
| Liják | 30 s, rychlost nepřátel ×0,8. |
| Holubi z nebe | Okamžité hejno 30 holubů kolem hráče. |
| Dvojité koruny | 30 s dvojnásobné zkušenosti z pickupů korun. |

Náhodná událost poprvé po 75 s, další v intervalu 80–110 s; mapový objekt poprvé po 45 s a dále 60–90 s, pokud je aktivních méně než 3 (startovní objekty jsou samostatně). Truhly: základní rozmístění 9, nabíjecí svatyně 3, chamtivost 2 (v mezích platných pozic).

Zkušenosti pro další úroveň = floor(6 + 6·level + 0,9·level²). Body = round((1500·PvP zabití + 10·zabití + 5·čas v sekundách + 2000·bossové + 5000 za výhru) × mapa skóre × stupeň skóre × G.diff). Zlaté knedlíky za zápas = round((body/150 + 10·bossové + 50 za výhru) × stupeň knedlíky × (1 + 0,1×úroveň Spořitelny)) + odměny nových výzev.

## 11. Trvalé záznamy a sociální hra

Uložení obsahuje knedlíky, trvalé upgrady, odemčené hrdiny/mapy/stupně, XP a perky hrdinů, zakoupené skiny a volbu mazlíčka, splněné výzvy, typy zabitých nepřátel, evoluce, získané předměty a vítězství jednotlivých hrdinů; globální počítadla her, zabití, výher, bossů, legendárních odměn, nejvyšší úrovně, nejdelšího běhu, maxima zabití v jedné hře, otevřených truhel a nejlepšího skóre.

Veřejné lobby využívá Supabase Presence/Broadcast; skupina maximálně 4 hráči, host vybírá mapu a stupeň, co-op nebo PvP, všichni musí být připraveni. Zápas simuluje hostitel přes PeerJS; při nabídce výběru se online simulace zastaví nejvýše 20 s. Oživení jiným hráčem v co-op vyžaduje 3 s ve vzdálenosti 2,5. PvP = poslední živý hráč; zbraně mezi hráči ×0,3 poškození, spawn nepřátel ×0,6, XP pouze pro sběratele ×1,4.

---

Katalog byl sestaven ze zdroje, nikoliv ručně odhadnutých hodnot. Informace o vzácnostech, popisech, nákladech, základech hrdinů a typech nepřátel jsou dostupné také v JSON pro automatické porovnání budoucích verzí. Formule zbraní a speciálů jsou ručně přepsané z `updateWeapon` / `simUpdate`, aby byly čitelné.
