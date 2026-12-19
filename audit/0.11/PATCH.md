# MEGAKNEDLÍK – patch 0.11

**19. 12. 2026 · základ: audit v0.10.1 (commit 9b8f87d8453d0858b78fbd9dfcaf06dca36cf0ca).**
Zdroj `index.html` blob `d9e8e8f5dd33f8c0a354ab835837ebe224f8d47f`.

## Provedené změny
| Hrdina | Změna |
|---|---|
| Děda Libšo | 100 → 120 základních HP |
| Kungfu Adam | Základní člen dosahu kopu 3,4 → 3,8 (L1: 3,7 → 4,1; L6: 5,2 → 5,6) |
| Paní s jezevčíkama | Základní člen intervalu střelby 2,4 → 2,2 s (L1: 2,25 → 2,05 s), kousání respektuje rychlost útoku |
| Rybář Pepa | Udice přitahuje nejvýše na 2,4 m místo 1,8 m; speciál obdobně 2,2 → 2,4 m |
| Pan Vrchní | +1 brnění |
| Ostatní | Bez přímé změny hrdinů, všech 20 zachováno |

**Vysávání života (11. stat):** běžná 1 %, vzácná 1,6 %, epická 2,4 %, legendární 3,5 %. Stohuje se do 10 %. Počítá skutečně odebraná HP nepříteli po kritu či redukci, bez overkillu a rozbíjecích objektů. Rozpočet léčby roste rychlostí 4 % max. HP/s, rezerva nikdy nepřevyšuje 4 % max. HP (krátký burst tedy může využít dříve uspořenou rezervu). Hráč nemůže překročit max. HP ani se tak oživit. V PvP tato karta není nabízena a efekt je vypnutý. HUD ukazuje hodnotu.

**Opravy z auditu:** Energy drink odpočítáván jen v simulaci; orbitální kontakty Rohlíků a Jezevčíků i aura Ponožek respektují CD, včetně evoluce a rage, s mezí intervalu 0,15 s; Kopírka, Prokletá kniha, Druhá šance mají přesnější tooltipy. Lokální obcházení kolem rohů pevných překážek zachovává šplhání na střechy. Jde o lokální navigaci, nikoliv globální pathfinding; husté překážky a konkrétní mapy se musí dále testovat.

**PvP a síť:** host simuluje směrový vstup, skoky, skluz, kolize a pády. Klient nemůže nastavovat pozici, výšku ani dopad; směrový vektor je normalizován a neplatné hodnoty ignorovány. Bez vstupu 0,25 s je vzdálený hráč zastaven. Při level-up pauze se vstupy ruší. Kontrola viditelnosti a výškového rozdílu (max. 1,4 m) je jen PvP, nikoliv změna lootu či plošného PvE boje. Zbraň netargetuje vlastní proxy. Změna síťového protokolu PeerJS v3 a nového lobby topicu odděluje starší klienty. Všichni se musejí aktualizovat; vzdálený hráč vidí interpolovaný autoritativní stav, takže vyšší latence může být znatelná. P2P host a klientské shop/perk údaje nejsou důvěryhodně ověřitelné, nejde o úplný anti-cheat.

**Žebříček:** UI přiznává neověřený charakter výsledků. Připraven [SQL návrh validace](../../backend/score-validation.sql); nebyl nasazen na Supabase a nemůže ověřit hraní. K odstranění falšování je nutný důvěryhodný server vydávající a ukládající výsledky.

## Kontrolní simulace (54 běhů)
Sídliště, stupeň 1, stejný bot, stejné seedy jako audit, 6 běžných a 3 nesmrtelné běhy každého z uvedených hrdinů. Průměry zaokrouhlené na celé hodnoty. Nové staty a navigace mění průběh i náhodnost; nejde o izolovaný test jednotlivých buffů, ani o náhradu původního 560-herního měření.

| Hrdina | Přežití (s), 0.10.1 → 0.11 | Zabití za 5 min, 0.10.1 → 0.11 |
|---|---:|---:|
| Děda Libšo | 130 → 184 | 914 → 1471 |
| Kungfu Adam | 122 → 182 | 1204 → 1164 |
| Paní s jezevčíkama | 196 → 245 | 735 → 1089 |
| Rybář Pepa | 140 → 231 | 1247 → 1357 |
| Pan Vrchní | 164 → 202 | 1435 → 1484 |
| Paní z jídelny | 259 → 264 | 1528 → 1687 |

Data: [smoke-runs.jsonl](smoke-runs.jsonl). Všech 54 běhů dokončeno.
Reprodukce z kořene repozitáře: pro každého z `libso adam jezkova rybar vrchni jidelna` spustit `node audit/0.10.1/simulate.cjs HERO 6 3`. Původní runner se vždy dívá na aktuální index.html. Pro historické výsledky použít původní commit.

## Testy
- `node tests/balance-0.11.cjs` – HP, brnění, life steal včetně přebytku a rozpočtu, síťové staty, třísekundový buff, kadence, dosah, navigace kolem stěny ze čtyř stran, PvP výška/zeď a vlastní proxy, neplatný síťový vstup, dvojskok/skluz a výpadek vstupu.
- `node tests/roof-movement.cjs` – šplhání/útok u auta, garáže a věže.
- `node tests/input-events.cjs` – reset vstupů a dotyků.
- Mock lobby se třemi klienty prošlo; reálné připojení WebRTC z více prohlížečů ani živá DB nebyly testovány.

[Nový hrdina a 5 navržených předmětů](NAVRHY_OBSAHU.md) jsou samostatné návrhy, zatím nezavedené.
