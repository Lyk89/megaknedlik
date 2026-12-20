# Místní výtečníci · MEGAKNEDLÍK 0.26

Šest nových protivníků potkáš v sólu a v partě. V nabídce **Statistiky → Bestiář → Místní výtečníci** najdeš rady i před prvním soubojem. Bestiář počítá 35 druhů poražených protivníků včetně 15 bossů.

## Kdo tě bude honit od 0:40

| Protivník | Mapa a podíl v běžné vlně | Jak přežít |
| --- | --- | --- |
| Koloběžkář | Sídliště 7 %, Okresní nádraží 9 %, Školní hřiště 9 % | Jakmile zčervená, uskoč do strany. Na půl sekundy zastaví a pak se rozjede původním směrem. Omráčením nebo zastrašením ho zastavíš. |
| Vosa od limonády | Chatová osada 10 %, Koupaliště 9 % | Sleduj oba boky. Z větší vzdálenosti tě obletí, poslední metry letí přímo. |
| Stánkař s párky | Tržnice 8 %, Vánoční trhy 7 % | Jednou za 4,2 s hodí vějíř tří párků. Zvětši odstup a proběhni mezerou. |

Procenta udávají pravděpodobnost při výběru jednoho běžného nepřítele. Hordy, posily bossů a popelářská auta mají vlastní pravidla. Prvních 40 sekund a celkové tempo vln zůstávají stejné.

## Kdo přijde v 5:00

Pod zdravím bosse uvidíš pokyn a odpočet. Žlutá plocha zčervená a těsně před zásahem krátce zesvětlá. V partě se útok zaměří na nejbližšího živého hráče. Zranit může každého, kdo v danou chvíli stojí v označeném prostoru. Po vyznačení se plocha nepohybuje. Když bosse včas porazíte, jeho vyznačený útok zanikne.

| Mapa | Boss | První fáze | Pod polovinou životů |
| --- | --- | --- | --- |
| Okresní nádraží | Posunovač | Za 1,4 s zasáhne tři rovnoběžné pásy. Stoupni si mezi ně. | Pásy se rozšíří a zbývá jen 1,1 s. |
| Školní hřiště | Školník s klíči | Za 1,4 s udeří do kříže. Z jeho středu uteč šikmo. | O sekundu po prvním úderu přijde další kříž, otočený o 45°. Změň směr. |
| Koupaliště | Král bomby | Za 1,5 s udeří do prstence. Utíkej ven nebo do volného středu. | Vnější okraj sahá dál. Velikost bezpečného středu zůstává stejná. |

Posunovač také přivolává revizory, Školník žáky a Král bomby kačenky. V 8:00 dál přichází Výpravčí, Tělocvikář nebo Hlavní plavčík. Teprve porážka finálního bosse odemyká vítězství. V PvP zůstaly původní vlny i bossové.

## Ověření

Test spustíš z kořene projektu příkazem `node tests/enemies-0.26.cjs`. Kontroluje váhy nepřátel, příchody a odměny všech 21 soubojů, zásahy dvou hráčů, výškové rozdíly, obě fáze nových bossů a pohyb i střelbu běžných protivníků.
