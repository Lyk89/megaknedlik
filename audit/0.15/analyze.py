"""Shrnutí simulací 0.15. Spuštění: python3 audit/0.15/analyze.py <adresář s *.jsonl> <výstupní prefix>"""
import json, sys, glob, statistics as st, pathlib
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

src, prefix = sys.argv[1], sys.argv[2]
here = pathlib.Path(__file__).parent
names = {}
for line in open(here / 'names.json'):
    pass
names = json.load(open(here / 'names.json'))
runs = []
for f in sorted(glob.glob(src + '/*.jsonl')):
    runs += [json.loads(l) for l in open(f) if l.startswith('{')]
(here / f'{prefix}-runs.jsonl').write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in runs))
rows = []
for h in names:
    n = [r for r in runs if r['hero'] == h and r['mode'] == 'normal']
    im = [r for r in runs if r['hero'] == h and r['mode'] == 'immortal']
    if not n or not im:
        continue
    t = [r['t'] for r in n]
    rows.append(dict(id=h, name=names[h]['name'], cls=names[h]['cls'], runs=len(n) + len(im),
                     survival=round(st.mean(t), 1), median=st.median(t), se=round(st.stdev(t) / len(t) ** .5, 1) if len(t) > 1 else 0,
                     win=round(sum(r['win'] for r in n) / len(n), 3), bosses=round(st.mean(r['boss'] for r in n), 2),
                     kills=round(st.mean(r['kills'] for r in im)), kse=round(st.stdev([r['kills'] for r in im]) / len(im) ** .5) if len(im) > 1 else 0,
                     bossDamage=round(st.mean(r['bossDamage'] for r in im))))
ks = sorted(r['kills'] for r in rows); ss = sorted(r['survival'] for r in rows)
med_k, med_s = st.median(ks), st.median(ss)
for r in rows:
    r['score'] = round(50 * r['survival'] / med_s + 50 * r['kills'] / med_k, 1)
rows.sort(key=lambda r: -r['score'])
(here / f'{prefix}-summary.json').write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n')
for r in rows:
    print(f"{r['name']:28s} {r['cls']:10s} přežití {r['survival']:6.1f}±{r['se']:5.1f}  výhry {r['win']:5.0%}  zabití {r['kills']:6d}±{r['kse']:4d}  skóre {r['score']:5.1f}")
COL = {'Tank': '#7fb3d5', 'DPS': '#e59866', 'Support': '#82e0aa', 'Kontrola': '#bb8fce', 'Ekonomika': '#f7dc6f'}
for metric, title, file in [('survival', 'Přežití – průměr ze 20 her (limit 600 s)', 'survival'), ('kills', 'Zabití za 5 minut – průměr z 8 her nesmrtelného bota', 'attack'), ('score', 'Celkové skóre (100 = medián přežití i útoku)', 'score')]:
    a = sorted(rows, key=lambda r: r[metric])
    fig, ax = plt.subplots(figsize=(10, 8.5), layout='constrained')
    ax.barh([r['name'] for r in a], [r[metric] for r in a], color=[COL[r['cls']] for r in a])
    ax.set_title(title); ax.grid(axis='x', alpha=.3)
    for i, r in enumerate(a):
        ax.text(r[metric], i, f" {r[metric]:g}", va='center', fontsize=8)
    fig.savefig(here / f'{prefix}-{file}.png', dpi=110); plt.close(fig)
