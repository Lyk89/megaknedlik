"""Reproduce the hero tables and charts from runs.jsonl; requires Python, numpy, matplotlib."""
from pathlib import Path
import json,csv,statistics
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
D=Path(__file__).parent
C=json.loads((D/'catalog.json').read_text())
raw=[json.loads(line) for line in (D/'runs.jsonl').read_text().splitlines() if line.strip()]
H={h['id']:h for h in C['heroes']}
assert len(raw)==560, len(raw)
assert len({(r['hero'],r['mode'],r['seed']) for r in raw})==len(raw)
rng=np.random.default_rng(20261219)
def summary(rows,key):
 v=np.array([r[key] for r in rows],dtype=float)
 means=rng.choice(v,(10000,len(v)),replace=True).mean(axis=1)
 return float(v.mean()),float(np.quantile(means,.025)),float(np.quantile(means,.975)),float(np.median(v)),float(v.std(ddof=1))
result=[]
for id,h in H.items():
 n=[r for r in raw if r['hero']==id and r['mode']=='normal'];i=[r for r in raw if r['hero']==id and r['mode']=='immortal']
 assert len(n)==20 and len(i)==8
 assert all(r['t']==300 and not r['dead'] for r in i)
 assert sorted(r['seed'] for r in n)==list(range(10101,10121))
 assert sorted(r['seed'] for r in i)==list(range(20101,20109))
 t,tl,th,med,sd=summary(n,'t');k,kl,kh,km,ks=summary(i,'kills')
 result.append(dict(id=id,name=h['name'],role=h['className'],classId=h['classId'],survival=t,surv_low=tl,surv_high=th,surv_median=med,surv_sd=sd,survived300=sum(not r['dead'] for r in n),normal_kills=statistics.mean(r['kills'] for r in n),immortal_kills=k,kills_low=kl,kills_high=kh,immortal_kills_median=km,immortal_kills_sd=ks,normal_boss_damage=statistics.mean(r['bossDamage'] for r in n),immortal_boss_damage=statistics.mean(r['bossDamage'] for r in i),normal_boss_kills=statistics.mean(r['boss'] for r in n),immortal_boss_kills=statistics.mean(r['boss'] for r in i),normal_level=statistics.mean(r['lv'] for r in n),immortal_level=statistics.mean(r['lv'] for r in i),avg_damage_taken=statistics.mean(r['dmgTaken'] for r in n)))
maxkill=max(r['immortal_kills'] for r in result)
for r in result:r['score']=50*r['survival']/300+50*r['immortal_kills']/maxkill
result.sort(key=lambda r:r['score'],reverse=True)
for rank,r in enumerate(result,1):r['rank']=rank
with (D/'heroes-summary.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.DictWriter(f,fieldnames=['rank']+[k for k in result[0] if k!='rank']);w.writeheader();w.writerows([{k:round(v,3) if isinstance(v,float) else v for k,v in r.items()} for r in result])
(D/'heroes-summary.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
with (D/'runs.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.DictWriter(f,fieldnames=list(raw[0].keys()));w.writeheader();w.writerows(raw)
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10,'axes.spines.top':False,'axes.spines.right':False,'axes.facecolor':'#f8fafc','figure.facecolor':'#ffffff','text.color':'#172334','axes.labelcolor':'#334155','xtick.color':'#475569','ytick.color':'#334155','axes.titlecolor':'#172334'})
colors={'tank':'#287cba','dps':'#d34c51','support':'#23976d','control':'#8063c4','economy':'#cb8a24'}
class_names={r['classId']:r['role'] for r in result}
legend=[Line2D([0],[0],marker='s',linestyle='',color=c,label=class_names[k],markersize=9) for k,c in colors.items()]
charts=D/'charts';charts.mkdir(exist_ok=True)
def bar(key,title,sub,filename,xlabel,errors=None,limit=None):
 rs=sorted(result,key=lambda r:r[key],reverse=True)
 fig,ax=plt.subplots(figsize=(11.5,9.3),dpi=135)
 y=np.arange(len(rs));vals=[r[key] for r in rs]
 ax.barh(y,vals,color=[colors[r['classId']] for r in rs],height=.68,zorder=3)
 if errors:
  a,b=errors;ex=np.array([[max(0,r[key]-r[a]) for r in rs],[max(0,r[b]-r[key]) for r in rs]])
  ax.errorbar(vals,y,xerr=ex,fmt='none',ecolor='#243244',elinewidth=1,capsize=3,zorder=4)
 ax.set_yticks(y,[r['name'] for r in rs]);ax.invert_yaxis();ax.grid(axis='x',color='#dbe4ed',zorder=0)
 maxv=max(max(vals), max((r[errors[1]] for r in rs),default=0) if errors else 0)
 ax.set_xlim(0,limit or maxv*1.14)
 for k,r in enumerate(rs):
  n=round(r[key],1) if key=='score' else round(r[key])
  off=maxv*.013
  edge=r[errors[1]] if errors else r[key]
  ax.text(edge+off,k,f'{n:,.1f}'.replace(',',' ').replace('.',',') if key=='score' else f'{n:,}'.replace(',',' '),va='center',fontsize=9,color='#172334')
 ax.set_xlabel(xlabel);fig.text(.06,.975,title,weight='bold',size=19,va='top');fig.text(.06,.908,sub,size=10,color='#475569',va='top')
 fig.legend(handles=legend,loc='lower center',ncol=5,frameon=False,bbox_to_anchor=(.5,.008));fig.subplots_adjust(left=.30,right=.94,top=.855,bottom=.09)
 fig.savefig(charts/filename,bbox_inches='tight',pad_inches=.25);plt.close(fig)
bar('survival','Přežití – který hrdina vydrží nejdéle?','20 běžných her / hrdinu · průměr do 300 s · úsečky = 95% bootstrap intervaly','01-preziti.png','Průměrný čas přežití (s)',('surv_low','surv_high'),340)
bar('immortal_kills','Útočný potenciál – zabití za 5 minut','8 nesmrtelných her / hrdinu · všechny získané zbraně · 95% bootstrap intervaly','02-utok.png','Průměr zabitých nepřátel',('kills_low','kills_high'))
bar('score','Celková síla – orientační kombinované skóre','50 % přežití + 50 % útok · vyšší je lepší; třídy nejsou měřítkem týmové užitečnosti','03-celkove-poradi.png','Body (0–100)',limit=106)
bar('normal_boss_damage','Poškození bossů v běžném zápase','20 her / hrdinu · úsek 0–300 s, druhý boss přichází na hranici konce','04-bossove.png','Průměr skutečně odebraných HP bossům')
fig,ax=plt.subplots(figsize=(11.6,8),dpi=135)
for r in result:
 ax.scatter(r['survival'],r['immortal_kills'],s=90,color=colors[r['classId']],edgecolor='white',linewidth=1,zorder=3)
 # direct label with alternating positions and specific offsets for dense regions
 offsets={'kotlar':(5,-11),'frantisek':(-5,8),'babicka':(5,6),'vrchni':(7,7),'libso':(5,-14),'urednice':(6,7),'filda':(-6,-11),'misa':(7,7),'adam':(5,9),'jidelna':(5,7),'hasic':(5,-10),'trener':(6,6),'uklizecka':(-5,8),'ucitel':(-5,-14),'rybar':(-5,-13),'instalater':(6,7),'jezkova':(5,-12),'ridic':(6,-14),'postarka':(6,-10),'prodavacka':(-5,8)}
 dx,dy=offsets.get(r['id'],(5,5))
 short={'kotlar':'Sekuriťák','frantisek':'Ředitel','babicka':'Babička','vrchni':'Vrchní','libso':'Libšo','urednice':'Úřednice','filda':'Fílda','misa':'Míša','adam':'Adam','jidelna':'Paní z jídelny','hasic':'Hasič','trener':'Trenér','uklizecka':'Uklízečka','ucitel':'Učitel','rybar':'Rybář','instalater':'Instalatér','jezkova':'Paní s jezevčíkama','ridic':'Řidič','postarka':'Pošťačka','prodavacka':'Prodavačka'}
 ax.annotate(short[r['id']],(r['survival'],r['immortal_kills']),xytext=(dx,dy),textcoords='offset points',ha='left' if dx>0 else 'right',fontsize=8)
ax.axvline(np.mean([r['survival'] for r in result]),ls='--',color='#94a3b8');ax.axhline(np.mean([r['immortal_kills'] for r in result]),ls='--',color='#94a3b8')
ax.grid(color='#e2e8f0');ax.set_xlabel('Přežití – průměr běžných her (s)');ax.set_ylabel('Útok – průměr zabití v nesmrtelných hrách');ax.set_xlim(min(r['survival'] for r in result)-30,max(r['survival'] for r in result)+40);ax.set_ylim(min(r['immortal_kills'] for r in result)-180,max(r['immortal_kills'] for r in result)+150)
fig.text(.06,.975,'Útok versus výdrž',weight='bold',size=19,va='top');fig.text(.06,.900,'Vpravo nahoře = oba ukazatele silné · přerušované čáry = průměry hrdinů',size=10,color='#475569',va='top')
fig.legend(handles=legend,loc='lower center',ncol=5,frameon=False,bbox_to_anchor=(.5,.015));fig.subplots_adjust(left=.11,right=.95,top=.845,bottom=.12);fig.savefig(charts/'05-utok-vydrz.png',bbox_inches='tight',pad_inches=.25);plt.close(fig)
def fmt(v):return f'{v:,.0f}'.replace(',',' ')
def rank_line(key):return ', '.join(f"{r['name']} ({fmt(r[key])})" for r in sorted(result,key=lambda r:r[key],reverse=True)[:3])
def low_line(key):return ', '.join(f"{r['name']} ({fmt(r[key])})" for r in sorted(result,key=lambda r:r[key])[:3])
top=result[:3];low=result[-3:][::-1]
rows=['| Pořadí | Hrdina | Class | Přežití s (95% interval) | Dožilo 300 s | Zabití běžně | Zabití nesmrtelný (95% interval) | Boss dmg běžně | Index |','|---:|---|---|---:|---:|---:|---:|---:|---:|']
for r in result:
 rows.append(f"| {r['rank']} | {r['name']} | {r['role']} | {fmt(r['survival'])} ({fmt(r['surv_low'])}–{fmt(r['surv_high'])}) | {r['survived300']}/20 | {fmt(r['normal_kills'])} | {fmt(r['immortal_kills'])} ({fmt(r['kills_low'])}–{fmt(r['kills_high'])}) | {fmt(r['normal_boss_damage'])} | {r['score']:.1f} |")
# per-strategy results avoid Simpson-style mixing; use same seeds per hero.
stratrows=['| Hrdina | Přežití def. (5) | vyvážený (10) | agresivní (5) | Útok def. (2) | vyvážený (4) | agresivní (2) |','|---|---:|---:|---:|---:|---:|---:|']
for r in result:
 values=[]
 for mode,key in [('normal','t'),('immortal','kills')]:
  for s in ['defensive','balanced','aggressive']:
   a=[x[key] for x in raw if x['hero']==r['id'] and x['mode']==mode and x['strategy']==s];values.append(fmt(statistics.mean(a)))
 stratrows.append('| '+r['name']+' | '+' | '.join(values)+' |')
report=f'''# MEGAKNEDLÍK – audit a balanc verze 0.10.1

**19. 12. 2026 · zdrojový commit `e38c12e56e4611cee8e56136d2f7b0c56cb0300b` · 560 dokončených simulací.**
Toto je diagnostický audit, žádný herní parametr nebyl změněn.

## Výsledky v kostce

- Nejlepší kombinované indexy: {', '.join(r['name']+' ('+str(round(r['score'],1))+')' for r in top)}.
- Nejslabší kombinované indexy: {', '.join(r['name']+' ('+str(round(r['score'],1))+')' for r in low)}.
- Nejdelší přežití (sekundy): {rank_line('survival')}.
- Nejvíc zabití v 5 min nesmrtelného režimu: {rank_line('immortal_kills')}.
- Nejnižší přežití (sekundy): {low_line('survival')}.
- Nejméně zabití v nesmrtelném režimu: {low_line('immortal_kills')}.
- Nejlepší poškození bossů v běžném režimu: {rank_line('normal_boss_damage')}.
- Průměrná hodnota všech hrdinů: {fmt(statistics.mean(r['survival'] for r in result))} s přežití, {fmt(statistics.mean(r['immortal_kills'] for r in result))} zabití v nesmrtelném režimu.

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

{chr(10).join(rows)}

**Index** = 50 × (průměr času / 300 s) + 50 × (průměr zabití v nesmrtelném běhu / maximum průměru zabití mezi hrdiny = {fmt(maxkill)}). Není to DPS ani interní herní statistika. Stupnice 0–100; index je relativní k této konkrétní verzi/testovací sadě. 95% intervaly jsou bootstrap průměru (10 000 vzorků, bez stratifikace); neposuzují lidskou hratelnost. U přeživších je čas omezen na 300 s, tedy nejde o očekávaný čas do smrti nad 5 min.

<details>
<summary>Výsledky podle strategie (malé podvzorky)</summary>

{chr(10).join(stratrows)}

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
2. **Hrdinové s nízkým přežitím:** {low_line('survival')}. U těch se zaměřit na obranu, automatické odhození nebo dosah, nikoliv prosté násobení všech útoků.
3. **Hrdinové s nízkou útočnou hodnotou:** {low_line('immortal_kills')}. Ověřit startovní zbraň a chování v 3 strategiích, než se zvýší její základní parametry.
4. **Silní kandidáti ke sledování:** {', '.join(r['name'] for r in top)}. Neoslabovat plošně pouze kvůli indexu, zejména podpůrné role posoudit v co-op.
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

'''
(D/'AUDIT.md').write_text(report)
print('560 runs verified. Top:',[(x['name'],round(x['score'],1)) for x in top],'; bottom:',[(x['name'],round(x['score'],1)) for x in low])
