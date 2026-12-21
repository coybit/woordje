#!/usr/bin/env python3
"""Find new Het Klokhuis episodes on NPO Start and list subtitle words that Woordje doesn't have yet.

Usage: python3 tools/klokhuis.py [max_episodes]
Needs network access to npo.nl and cdn.npoplayer.nl, and `pip install wordfreq`.
Prints, per episode not yet in playlist1.js (matched on its PRID in a "# klokhuis:PRID" comment line),
the date, synopsis and candidate words (zipf frequency, count, word, example line), rarest last.
"""
import datetime, glob, json, os, re, sys, urllib.request
from wordfreq import zipf_frequency

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {'User-Agent': 'Mozilla/5.0'}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode('utf-8', 'replace')

def episodes():
    h = get('https://npo.nl/start/serie/het-klokhuis/afleveringen').replace('\\"', '"')
    out, seen = [], set()
    for m in re.finditer(r'"productId":"(VPWON_\d+)","programKey', h):
        p = m.group(1)
        if p in seen: continue
        seen.add(p)
        seg = h[m.start():m.start() + 3000]
        d = re.search(r'"publishedDateTime":(\d+)', seg)
        s = re.search(r'"short":"([^"]*)"', seg)
        if d: out.append((int(d.group(1)), p, s.group(1) if s else ''))
    return sorted(out, reverse=True)

def subtitle_lines(prid):
    vtt = get(f'https://cdn.npoplayer.nl/subtitles/nl/{prid}.vtt').replace('\r', '')
    lines = []
    for block in vtt.split('\n\n'):
        t = [re.sub(r'<[^>]+>', '', l).strip() for l in block.split('\n') if '-->' not in l and l.strip() and l.strip() != 'WEBVTT']
        if t: lines.append(' '.join(t))
    return [l for l in lines if 'ONDERTITELING' not in l and l != '888']

def known_words():
    k = set()
    for f in glob.glob(os.path.join(ROOT, '*.js')):
        k |= {w.lower() for w in re.findall(r"[a-zA-ZÀ-ÿ']+", open(f, errors='ignore').read())}
    return k

def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 5
    done = open(os.path.join(ROOT, 'playlist1.js')).read()
    known = known_words()
    for ts, prid, syn in episodes()[:n]:
        if f'klokhuis:{prid}' in done: continue
        try: lines = subtitle_lines(prid)
        except Exception as e:
            print(f'=== {prid}: no subtitles yet ({e})'); continue
        date = datetime.datetime.fromtimestamp(ts, datetime.timezone(datetime.timedelta(hours=1))).date()
        print(f'=== {prid} {date}\n{syn}')
        cnt = {}
        for l in lines:
            for w in re.findall(r"[a-zA-ZÀ-ÿ]+(?:-[a-zA-ZÀ-ÿ]+)?", l):
                cnt[w.lower()] = cnt.get(w.lower(), 0) + 1
        rows = []
        for w, c in cnt.items():
            if w in known or len(w) < 3: continue
            ex = next(l for l in lines if re.search(r'\b' + re.escape(w) + r'\b', l, re.I))
            rows.append((zipf_frequency(w, 'nl'), c, w, ex))
        for z, c, w, ex in sorted(rows, key=lambda r: -r[0]):
            if z < 5.0: print(f'{z:.1f}\t{c}\t{w}\t{ex}')

if __name__ == '__main__':
    main()
