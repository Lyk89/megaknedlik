"""Generate summary and charts from retained observations. Run in repository root."""
import csv,json,statistics, pathlib
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
p=pathlib.Path(__file__).parent
catalog=json.loads((p/'catalog.json').read_text())
hero={x['id']:x for x in catalog['heroes']}
rows=list(csv.DictReader((p/'observed-summary.csv').open()))
normal=list(map(json.loads,(p/'vrchni-normal.jsonl').read_text().splitlines())) if (p/'vrchni-normal.jsonl').exists() else []
immortal=list(map(json.loads,(p/'vrchni-immortal.jsonl').read_text().splitlines())) if (p/'vrchni-immortal.jsonl').exists() else []
final=len(normal)==3 and len(immortal)==2
results=[];stats=[]
for row in rows:
    id=row['hero'];v=list(map(int,list(row.values())[1:]))
    if id=='vrchni' and final:
        v=[x['t'] for x in normal]+[x['kills'] for x in immortal]
    for i, t in enumerate(v[:3]):
        results.append(dict(hero=id,mode='normal',seed=10101+i,strategy=['balanced','defensive','aggressive'][i],t=t))
    for i,k in enumerate(v[3:]):
        results.append(dict(hero=id,mode='immortal',seed=20101+i,strategy=['balanced','defensive'][i],t=300,kills=k))
    stats.append(dict(id=id,name=hero[id]['name'],survival=statistics.mean(v[:3]),kills=statistics.mean(v[3:]),min_t=min(v[:3]),max_t=max(v[:3]),min_k=min(v[3:]),max_k=max(v[3:])))
(p/'runs.jsonl').write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in results))
stats.sort(key=lambda x:x['survival'],reverse=True)
(p/'heroes-summary.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2)+'\n')
for metric,lo,hi,title,label,c,file in [('survival','min_t','max_t','Přežití – 3 hry na Sídlišti','Průměr (s), limit 300 s','#70adcf','survival.png'),('kills','min_k','max_k','Zabití za 5 minut – 2 hry nesmrtelného bota','Průměr zabití','#d9a057','attack.png')]:
    a=sorted(stats,key=lambda x:x[metric])
    fig,ax=plt.subplots(figsize=(10.5,9),layout='constrained');fig.patch.set_facecolor('#162138');ax.set_facecolor('#162138')
    ys=range(len(a));vals=[x[metric] for x in a]
    ax.barh(list(ys),vals,color=[('#a5d699' if x['id']=='lavicky' else c) for x in a])
    ax.errorbar(vals,list(ys),xerr=[[x[metric]-x[lo] for x in a],[x[hi]-x[metric] for x in a]],fmt='none',ecolor='#e6e9f1',capsize=3,linewidth=.9)
    ax.set_yticks(list(ys),[x['name'] for x in a]);ax.tick_params(colors='#eaf2f8',labelsize=9)
    ax.set_title(title,fontsize=15,color='#fff');ax.set_xlabel(label,color='#fff');ax.grid(axis='x',alpha=.15);ax.set_axisbelow(True)
    for spine in ax.spines.values():spine.set_visible(False)
    fig.savefig(p/file,dpi=100);plt.close(fig)
msg='Pan Vrchní byl po opravě resetování série zásahů znovu změřen stejnými pěti běhy.' if final else 'U Pana Vrchního jsou zaznamenány hodnoty před drobnou opravou resetování zásahové série.'
out=['# MEGAKNEDLÍK 0.14 – Legendy sídliště','',
'## Změny','',
'- Král laviček má vlastní ID lavicky, 115 HP, +3 brnění, plnou igelitku a ujetý vozík. Sekuriťák zůstává hratelný; starým uloženým profilům zůstává odemčený. Ostatní ID zůstala zachována.',
'- 22 příběhů, 22 individuálních PvE výzev, nový kosmetický skin Legenda sídliště, 22 NPC v lobby, dialog pomocí F, krátká reakce mezi spoluhráči.',
'- 28 zbraní, 28 evolucí, 23 předmětů. Nové zbraně Těžká igelitka a Pivní tácek. 5 nových portrétů a odpovídající změny 3D modelů.',
'- Nové schopnosti mají omezené buffy a cooldowny, v PvP se podpora aplikuje pouze na sebe. U starých silných schopností je zachován původní princip. Změny protokolu: PeerJS v6 a realtime lobby v5.','',
'## Příběhy a schopnosti','',
'| Hrdina | Classa | Útok | Schopnosti | Osobní výzva |','|---|---|---|---|---|']
for h in catalog['heroes']:
    out.append('| '+ ' | '.join([h['name'],h['className'],h['weaponName'],h['desc'],h['feat']])+' |')
out+=['','### Životopisy','']+[f"- **{h['name']}:** {h['story']}" for h in catalog['heroes']]
out+=['','## Orientační simulace vyvážení','',
'Sídliště, obtížnost 1, bez meta vylepšení, časový strop 300 s. Každý hrdina: 3 normální hry (seedy 10101–10103; vyvážený, obranný, agresivní bot) a 2 nesmrtelné (seedy 20101–20102; vyvážený, obranný). Celkem 110 započítaných běhů. V nesmrtelném režimu jsou povolená normální herní vylepšení, takže počet zabití není izolované DPS. Rozsah mezi minimem a maximem ukazují úsečky na grafech.','',
'Původní dočasné detailní JSONL výstupy se při restartu pracovního prostředí nezachovaly. Soubor runs.jsonl je přepis skutečně pozorovaných 110 hodnot přežití / zabití podle jednotlivých seedů, bez nedostupných metrik. '+msg,
'Výsledky nejsou statisticky spolehlivým žebříčkem: vzorek je malý a doba přežití je useknutá na 300 s. Opakování: node audit/0.10.1/simulate.cjs all 3 2.','',
'![Přežití](survival.png)','','![Útok](attack.png)','','| Hrdina | Ø přežití (s) | Ø zabití (5 min) |','|---|---:|---:|']
for x in stats:out.append(f"| {x['name']} | {x['survival']:.0f} | {x['kills']:.0f} |")
out+=['','### Interpretace','',
'- Král laviček je přibližně uprostřed výdrží, útok má pod průměrem. Pro začátečnického tanka je to přijatelný výsledek.',
'- Babička přežila limit ve všech 3 hrách; jde o cenzorovaný výsledek, ne přesnou maximální výdrž.',
'- Školní uklízečka a jezevčíci mají v malém vzorku vysoký počet zabití, trenér nižší. Ředitel a pařan mají nižší výdrž. Doporučeno zopakovat s 20/8 hrami a více mapami před dalším plošným nerfem/buffem.','',
'## Testy','',
'Všech osm testovacích skriptů v tests/ prošlo, včetně nových schopností, neporušené migrace uloženého profilu, modelových multiplayer scénářů, PvP, pohybu, hudby a historie předmětů. Skutečné geometrie modelů byly zkontrolovány v Three.js r128 (132 kombinací hrdiny a skinu, 22 statických NPC a likvidace mapy bez odstranění sdílených geometrií). Grafický WebGL výstup a živé propojení na veřejném serveru se v tomto prostředí nepodařilo ověřit.']
(p/'PATCH.md').write_text('\n'.join(out)+'\n')
