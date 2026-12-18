#!/usr/bin/env python3
"""Crea src/data/oggi.json: per ogni giorno del calendario gli autori piu' noti nati quel giorno ("accadde oggi").
Uso: python scripts/genera_oggi.py   (legge assets/data/wikidata-libri/autori.json)"""
import json, re, os
LANG = ['en', 'it', 'es', 'fr', 'de']
base = os.path.join(os.path.dirname(__file__), '..')
autori = json.load(open(os.path.join(base, 'assets/data/wikidata-libri/autori.json'), encoding='utf-8'))
giorni = {}
for a in autori:
    m = re.match(r'^(-?\d{4})-(\d\d)-(\d\d)$', a['nas']) if isinstance(a.get('nas'), str) else None
    if not m or not a['n'][0]:
        continue
    y = int(m.group(1))
    if y > 1975:                      # niente autori viventi o quasi
        continue
    nomi = {l: n for l, n in zip(LANG, a['n']) if n}
    giorni.setdefault(f'{m.group(2)}-{m.group(3)}', []).append((a.get('l', 0), {'y': y, 'q': a['i'], 'n': nomi}))
out = {g: [e for _, e in sorted(l, key=lambda t: -t[0])[:4]] for g, l in giorni.items()}
dest = os.path.join(base, 'src/data/oggi.json')
json.dump(out, open(dest, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
print(f'{len(out)} giorni coperti su 366, {sum(len(v) for v in out.values())} fatti -> {dest}')
