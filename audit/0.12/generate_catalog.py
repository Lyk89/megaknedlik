"""Generate Czech Markdown reference from the extracted game catalog."""
from pathlib import Path
import json, math
D=Path(__file__).parent
C=json.loads((D/'catalog.json').read_text())
F=json.loads((D/'weapon-formulas.json').read_text())
A=json.loads((D/'hero-abilities.json').read_text())
assert set(F)==set(C['weapons'])
assert set(A)=={h['id'] for h in C['heroes']}
def fmt(v):
 if isinstance(v,bool):return 'ano' if v else 'ne'
 if isinstance(v,(int,float)):return (f'{v:.4f}'.rstrip('0').rstrip('.') if isinstance(v,float) else str(v)).replace('.',',')
 return str(v or '—').replace('|','\\|').replace('\n',' ')
def tab(headers,rows):
 return '\n'.join(['| '+' | '.join(map(fmt,headers))+' |','| '+' | '.join(['---']*len(headers))+' |']+['| '+' | '.join(map(fmt,r))+' |' for r in rows])+'\n'
def pct(v):return fmt(v*100)+' %'
def mult(v):return '×'+fmt(v)
o=['''# MEGAKNEDLÍK 0.12 – kompletní herní katalog

Katalog verze 0.12 k 19. 12. 2026 vychází z herního kódu v `index.html`. Zahrnuje 21 hrdinů, 26 zbraní s evolucemi, 11 typů statových karet a 23 předmětů z truhel.

- [Kontrolní hry Kutila Jardy](jarda.jsonl)
- [Strojově čitelný katalog](catalog.json)
- [Výpočty parametrů útoků](weapon-formulas.json)
- [Speciální schopnosti](hero-abilities.json)

## 1. Hrdinové – základní statistiky bez trvalých bonusů a mazlíčka

HP = maximální životy; SP = rychlost pohybu v herních jednotkách/s; CD = násobitel doby mezi útoky (nižší je lepší); AoE = násobitel velikosti; CRIT = pravděpodobnost kritu; LUCK = bonus štěstí; XP a bankovky = násobitele výnosu; MAG = dosah sběru; DR = brnění (odečítá se od příchozího poškození). Všichni mají na startu dmgMult 1 a 0 dalších projektilů.
''']
rows=[]
for h in C['heroes']:
 s=h['stats']
 rows.append([h['name'],h['className'],h['weaponName'],s['maxHp'],s['speed'],s['armor'],s['regen'],mult(s['cdMult']),mult(s['area']),pct(s['crit']),pct(s['luck']),mult(s['xpMult']),mult(s['goldMult']),s['magnet']])
o.append(tab(['Hrdina','Class','Startovní zbraň','HP','SP','DR','HP/s','CD','AoE','CRIT','LUCK','XP','Bankovky','MAG'],rows))
o.append('### Schopnosti a odemykání\n')
o.append(tab(['Hrdina (ID)','Speciální / pasivní schopnost','Odemčení'],[[h['name']+' ('+h['id']+')',A[h['id']],h['unlock']] for h in C['heroes']]))
o.append('Alternativně lze zamčeného hrdinu koupit za **250 zlatých knedlíků**. Role jsou štítky; samy o sobě nemění herní statistiky.\n')
o.append('''## 2. Statistiky hráče a pravidla výpočtů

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
''')
o.append(tab(['ID','Běžné 1×','Vzácné 1,6×','Epické 2,4×','Legendární 3,5×'],[[v,*[r['desc'] for r in x['rarities']]] for v,x in C['stats'].items()]))
o.append('''### Vzácnosti

Váha vzácnosti i = základní váha × (1 + i × luck), i = 0 až 3; nejnižší povolená vzácnost vyřazuje nižší řady. Výsledné váhy jsou normalizovány na 100 %. Karta zbraně přidává 1/1/2/3 úrovně, jednorázová statová karta 1/1/2/3 různých statů.
''')
o.append(tab(['Vzácnost','Základní váha','Násobitel','Počet statů','Úrovně zbraně'],[[r['name'],r['w'],r['mult'],r['stats'],r['lvls']] for r in C['rarities']]))
o.append('''## 3. Všechny útoky: 26 zbraní a 26 evolucí

Značení: **L** = úroveň 1–6, po evoluci efektivní L=9; **m** = min(L,6); **A** = area × (1,25 při EVO), **C** = cdMult × (0,5 v Rage Quit) × (0,8 při EVO); **P** = počet extra projektilů. Uvedeno surové poškození před dmgMult, krity a PvP; tick = opakovaný zásah v zóně. Dosah cílení, reálný dosah zásahu a počet průrazů se mohou lišit. CD je teoretická prodleva při dostupném cíli, nikoli garantované DPS. Pro evoluci musí být zbraň na úrovni 6 a hráč musí mít alespoň jednu úroveň požadovaného pasivu; EVO je nabídnuta v kartách, neproběhne automaticky.

''')
o.append(tab(['Zbraň (ID)','Základní poškození','Prodleva (s)','Mechanika','Evoluce','Vyžaduje pasiv'],[[w['name']+' ('+k+')',*F[k],C['evolutions'][k]['name'],C['passives'][C['evolutions'][k]['need']]['name']] for k,w in C['weapons'].items()]))
o.append('Každá zbraň max. úroveň 6 před evolucí. U průrazných projektilů hra snižuje počítadlo po zásahu a odstraňuje až při hodnotě pod 0; u Florbaláku je princip analogický pro odrazy.\n')
o.append('## 4. Pasivní vylepšení z karet (11)\n\nKaždá karta zaplní/zvyšuje konkrétní pasiv o 1 úroveň; vzácnost násobí účinek, nikoli počet úrovní. U Kopírky se násobitel neuplatní. Prokletá kniha zvyšuje globální obtížnost +0,12 za každou kartu bez ohledu na vzácnost.\n')
o.append(tab(['Pasiv (ID)','Max','Běžné','Vzácné','Epické','Legendární'],[[x['name']+' ('+k+')',x['max'],*[r['desc'] for r in x['rarities']]] for k,x in C['passives'].items()]))
o.append('## 5. Předměty z placených truhel (23)\n\nPředměty se mohou stohovat a nečerpají pasivní slot. Vzácnost určuje typ předmětu, nikoli sílu jednoho kusu. Cena truhly = max(3, zaokrouhleno(8 × 1,4^otevřené × (1 − min(0,6, sleva)))).\n')
o.append(tab(['Předmět (ID)','Vzácnost','Efekt (1 kus)'],[[x['name']+' ('+k+')',x['rarity'],x['desc']] for k,x in sorted(C['items'].items(),key=lambda v:v[1]['r'])]))
o.append('## 6. Trvalá vylepšení v obchodě (13)\n\nPlatí se zlatými knedlíky; ceny jsou vypsány pro všechny úrovně v pořadí nákupu.\n')
o.append(tab(['Vylepšení (ID)','Max úroveň','Efekt / úroveň','Ceny úrovní','Celkem 🥟'],[[x['name']+' ('+k+')',x['max'],x['desc'],', '.join(map(str,x['costs'])),x['total']] for k,x in C['shop'].items()]))
o.append(f"Plně zakoupený obchod stojí **{sum(x['total'] for x in C['shop'].values()):,}** zlatých knedlíků (čárka je oddělovač tisíců).\n")
o.append('### Individuální perky hrdiny (5)\n\nÚroveň hrdiny = min(10, floor(√(XP / 40))); úroveň dává 1 bod; všech 14 možných bodů nelze vyčerpat najednou. XP hrdiny po hře = round(zabití/20 + čas/10 + 50 při výhře).\n')
o.append(tab(['Perk','Max','Efekt za bod'],[[p['name'],p['max'],p['desc']] for p in C['perks']]))
o.append('## 7. Mazlíčci a skiny\n')
o.append(tab(['Mazlíček','Efekt','Odemčení'],[[x['name'],x.get('desc','Bez bonusu'),x.get('t','Od začátku')] for x in C['pets'].values()]))
o.append('Kočka: každých 1,1 s nejbližší cíl do 7 jednotek za 6 + 1,2×úroveň v běhu. Holub přičte 1 bankovku každých 8 s. Výchozí volba při novém uložení je pes.\n')
o.append(tab(['Skin','Odemčení/cena'],[[x['name'],x.get('how',str(x.get('price'))+' 🥟' if x.get('price') else 'Od začátku')] for x in C['skins'].values()]))
o.append('Skiny jsou kosmetické.\n')
o.append('## 8. Nepřátelé a bossové (33 definic)\n\nZákladní parametry před násobiteli mapy, obtížnosti, časem a elitou. Loot je základní parametr: běžný loot má skutečnou šanci ×0,8 a při prokletí ×1,4, elity mají zvláštní pravidla. Reach je vertikální dosah běžného kontaktního zásahu po hotfixu, ne horizontální melee dosah. Horizontální dosah je přibližně součet poloměru nepřítele a hráče +0,05.\n')
enemy_names={'holub':'Holub','revizor':'Revizor','turista':'Turista','exekutor':'Exekutor','kuna':'Kuna','pes':'Pes','delnik':'Dělník','puberta':'Puberťák','voziky':'Vozíky','popelar':'Popeláři','babka':'Babka','zak':'Žák','kacenka':'Kačenka','opalovac':'Opalovač','smrtka':'Smrtka','cert':'Čert','snehulak':'Sněhulák','kaprik':'Kapřík','darek':'Dárek','popelnice':'Popelnice','kvetinac':'Květináč'}
o.append(tab(['ID','Název','HP','Rychlost','Dmg','Radius','XP','Loot parametr','Reach','AI / speciál'],[[k,x.get('boss',enemy_names.get(k,k)),x['hp'],x['speed'],x['dmg'],x['r'],x['xp'],pct(x.get('loot',.01)) if not x.get('static') and not x.get('boss') else '—',x.get('reach',1) if not x.get('static') else '—',', '.join(x.get('abil',[])) if x.get('boss') else ('statický' if x.get('static') else 'smrtka' if x.get('reaper') else (x.get('ai','kontakt')+(' / štít' if x.get('shield') else '')))] for k,x in C['enemyTypes'].items()]))
o.append('''### Škálování nepřátel

- Normální HP: základ × (1 + čas/70 + (čas/200)^2,4) × obtížnost G.diff × mapa HP × stupeň HP; prokletí ×1,4; elita ×5 HP a XP, ×1,1 speed, ×1,5 dmg a ×1,3 radius.
- Boss HP: základ × (1 + 0,7 × (hráči−1)) × stupeň HP × (1 + (G.diff−1)×0,5) × mapa HP.
- Poškození: základ × (1 + čas/220) u normálních, ×1 u bossů; × mapa dmg × stupeň dmg × (1 + (G.diff−1)×0,5).
- Rychlost: základ × náhodný faktor 0,9–1,1 × (1 + (G.diff−1)×0,3), elita ×1,1. Boss pod 50 % životů +30 % rychlost, charge ×2,7; používá přidělené schopnosti.
- Základní cap mobů = min(380, 260 + 60 × (hráči−1)); spawn/s = (1 + čas×0,06) × (1 + 0,5 × (hráči−1)) × stupeň spawn × G.diff; prokletí ×1,6, PvP ×0,6. Horde každých 60 s; bossové na 120/300/480 s. Bossové a hordy mohou přidat další jednotky.
- Smrtka po vítězství: prakticky nesmrtelná; normální zbraně ji necílí. Speciální schopnosti bosse: déšť varovaných zón, úder do kruhu, volání posil, nova, tři směrové vlny.
- Štít vozíků snižuje specifické směrové poškození na 40 %. Statické objekty se rozbíjejí jedním zásahem. Nepřátelé mohou po 0.10.1 šplhat na plošiny s definovanou výškou.

## 9. Mapy, obtížnosti, výzvy
''')
o.append(tab(['Mapa','HP ×','Dmg ×','Skóre ×','Bossové v 120 / 300 / 480 s','Odemčení'],[[m['name'],m['hp'],m['dmg'],m['sc'],' / '.join(C['enemyTypes'][b['type']]['boss'] for b in m['bosses']),C['maps'][[x['id'] for x in C['maps']].index(m['unlock'])]['name']+' – vítězství' if m.get('unlock') else 'Vánoční event (prosinec/leden) nebo dřívější výhra' if m.get('event') else 'Od začátku'] for m in C['maps']]))
o.append(tab(['Stupeň','HP ×','Dmg ×','Spawn ×','Skóre ×','Knedlíky ×'],[[t['name'],t['hp'],t['dmg'],t['spawn'],t['sc'],t['kn']] for t in C['tiers']]))
o.append('Vyšší stupeň se odemyká vítězstvím na předchozím stupni stejné mapy.\n')
o.append(tab(['Mapa','Výzva','Odměna 🥟'],[[m['name'],c['t'],c['kn']] for m in C['maps'] for c in C['challenges'].get(m['id'],[])]))
o.append('''## 10. Ekonomika, objekty, dropy a události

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
''')
(D/'KATALOG.md').write_text('\n'.join(o),encoding='utf-8')
