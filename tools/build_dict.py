#!/usr/bin/env python3
"""Build the offline Dutch-English dictionary (dict/nl-en-N.txt) from Wiktionary.

Usage: python3 tools/build_dict.py dutch.jsonl dict/nl-en-1.txt
dutch.jsonl holds the Dutch entries of a wiktextract dump (https://kaikki.org/dictionary/rawdata.html), e.g.
  curl -L https://huggingface.co/datasets/DataDock/wiktextract/resolve/main/2026-10-01.jsonl.gz | gzip -dc \
    | grep -F '", "lang": "Dutch", "lang_code": "nl"' > dutch.jsonl
Needs `pip install wordfreq` (word frequencies, used to rank search results).

One entry per line, tab separated: word, part of speech, article (de, het, de/het or empty),
frequency (zipf x 10), meanings joined by "|", other forms.
Forms look like "p:~en d:~je": a kind (see KINDS) and a form, where ~ stands for the word itself.
The data is cached for good by the service worker, so give a changed file a new number
and change that number in dict.js and sw.js.
"""
import json, re, sys
from collections import defaultdict
from wordfreq import zipf_frequency

POS = {'noun': 'noun', 'verb': 'verb', 'adj': 'adjective', 'adv': 'adverb', 'name': 'name', 'intj': 'interjection', 'phrase': 'phrase',
       'proverb': 'proverb', 'prep_phrase': 'phrase', 'pron': 'pronoun', 'prep': 'preposition', 'postp': 'postposition', 'num': 'number',
       'det': 'determiner', 'conj': 'conjunction', 'article': 'article', 'contraction': 'contraction', 'particle': 'particle',
       'circumpos': 'circumposition', 'prefix': 'prefix', 'suffix': 'suffix'}
OLD = {'obsolete', 'archaic'}
LABELS = ['informal', 'colloquial', 'slang', 'vulgar', 'offensive', 'derogatory', 'formal', 'dated', 'historical', 'archaic', 'obsolete',
          'rare', 'dialectal', 'Belgium', 'Suriname', 'figuratively', 'reflexive']
RARE = re.compile(r'\([^)]*(Belgium|Suriname|dated|historical|rare|dialectal)')
SKIP_FORM = {'obsolete', 'archaic', 'with-gij', 'subjunctive', 'table-tags', 'inflection-template', 'class', 'dated', 'genitive', 'dative',
             'accusative', 'partitive', 'error-unrecognized-form', 'romanization', 'auxiliary', 'alternative', 'misspelling'}
# er-, daar-, hier-, waar- words ("daarmee"): Wiktionary only says "form of met + dat", so spell the meaning out
STEM = {'er': 'it', 'daar': 'that', 'hier': 'this', 'waar': 'what, which', 'ergens': 'something', 'nergens': 'nothing', 'overal': 'everything'}
PREP = {'aan': 'on, to', 'achter': 'behind', 'af': 'off', 'beneden': 'below', 'bij': 'with, at', 'binnen': 'within', 'boven': 'above', 'buiten': 'outside',
        'door': 'through, by', 'heen': 'to', 'in': 'in', 'langs': 'along', 'mee': 'with', 'na': 'after', 'naar': 'to', 'naast': 'next to', 'om': 'around, for',
        'omheen': 'around', 'onder': 'under', 'op': 'on', 'over': 'about, over', 'tegen': 'against', 'tegenover': 'opposite', 'toe': 'to', 'tot': 'until, to',
        'tussen': 'between', 'uit': 'out of, from', 'van': 'of, from', 'vandaan': 'from', 'voor': 'for, before', 'zonder': 'without'}
MAX_SENSES, MAX_LEN = 5, 120

def kind(tags):
    """p plural, d diminutive, v past participle, t past, c comparative, s superlative, x anything else"""
    if 'diminutive' in tags: return 'd'
    if 'participle' in tags: return 'v' if 'past' in tags else 'x'
    if 'past' in tags: return 't'
    if 'comparative' in tags: return 'c'
    if 'superlative' in tags: return 's'
    if 'plural' in tags and not tags & {'present', 'indefinite', 'definite', 'first-person'}: return 'p'
    return 'x'

def clean(g):
    g = re.sub(r'\s+', ' ', g.replace('|', '/')).strip().rstrip('.')
    if len(g) > MAX_LEN:
        cut = g[:MAX_LEN]
        at = max(cut.rfind('; '), cut.rfind(', '), cut.rfind(' ('))
        g = cut[:at if at > 50 else cut.rfind(' ')].rstrip(' ,;(') + '…'
    return g

def pronominal(word, sense):
    m = re.fullmatch('(' + '|'.join(STEM) + ')(' + '|'.join(PREP) + ')', word)
    extra = sense['form_of'][0].get('extra', '').partition(';')[2].strip()
    out = [clean(extra)] if extra else []
    if m: out.append(f'{PREP[m[2]]} + {STEM[m[1]]}')
    return out

def article(e):
    g = set()
    for h in e.get('head_templates', []):
        x = h.get('expansion', '')
        if x.startswith(e['word']): x = x[len(e['word']):]
        g |= set(re.findall(r'\b([mfnc])\b', x.split('(')[0]))
    if not g:
        t = {t for s in e['senses'] for t in s.get('tags', [])}
        g = {k for k, v in (('m', 'masculine'), ('f', 'feminine'), ('n', 'neuter'), ('c', 'common-gender')) if v in t}
    de, het = bool(g & set('mfc')), 'n' in g
    return 'de/het' if de and het else 'de' if de else 'het' if het else ''

def main(src, out):
    entries, links = [], []                    # links: (form, pos, base word, kind)
    for line in open(src, encoding='utf-8'):
        e = json.loads(line)
        if e.get('lang_code') != 'nl' or e['pos'] not in POS: continue
        senses, old = [], []
        for s in e['senses']:
            tags = set(s.get('tags', []))
            if 'pronominal' in tags and s.get('form_of'): senses += pronominal(e['word'], s); continue
            if s.get('form_of'):
                if not tags & SKIP_FORM:
                    for f in s['form_of']: links.append((e['word'], e['pos'], f['word'], kind(tags)))
                continue
            if not s.get('glosses'): continue
            g = clean(s['glosses'][-1])
            if not g or 'subjunctive of' in g or re.match(r'(a|an) (\w+ )*(surname|given name)', g): continue
            lab = [t for t in LABELS if t in tags]
            if lab: g = '(' + ', '.join(lab) + ') ' + g
            (old if tags & OLD else senses).append(g)
        forms = [(f['form'], kind(set(f.get('tags', [])))) for f in e.get('forms', []) if not set(f.get('tags', [])) & SKIP_FORM]
        if e['pos'] not in ('noun', 'verb', 'adj', 'num'): forms = []     # pronoun and adverb tables list other words
        if not senses and not old:              # e.g. "bedacht" (past participle), which has its own form "bedachte"
            if e['pos'] in ('verb', 'adj'): links += [(f, e['pos'], e['word'], k) for f, k in forms if f != e['word']]
            continue
        entries.append({'w': e['word'], 'p': e['pos'], 'a': article(e) if e['pos'] == 'noun' else '', 's': senses, 'old': old, 'f': forms})

    # an entry with only obsolete senses, e.g. "gelopen" (to walk), must not hide "past participle of lopen"
    is_form = {w for w, *_ in links} | {e['w'] for e in entries if e['s']}
    keep, index = [], {}
    for e in entries:
        if not e['s'] and e['w'] in is_form: continue
        e['s'] = list(dict.fromkeys(sorted(e['s'] or e['old'], key=lambda g: bool(RARE.match(g)))))[:MAX_SENSES]     # everyday meanings first
        prev = index.get((e['w'], e['p']))
        if prev and prev['a'] == e['a'] and len(prev['s']) < MAX_SENSES:
            prev['s'] = list(dict.fromkeys(prev['s'] + e['s']))[:MAX_SENSES]; prev['f'] += e['f']; continue
        index.setdefault((e['w'], e['p']), e); keep.append(e)

    base = defaultdict(list)
    for w, p, b, k in links: base[(w, p)].append((b, k))
    words = {}
    for e in keep: words.setdefault(e['w'], e)
    def root(b, p, depth=0):
        if (b, p) in index: return index[(b, p)]
        for b2, _ in base.get((b, p), []) if depth < 3 else []:
            r = root(b2, p, depth + 1)
            if r: return r
        return words.get(b) if depth == 0 else None
    for w, p, b, k in links:
        r = root(b, p)
        if r: r['f'].append((w, k if (b, p) in index or (b, p) not in base else base[(b, p)][0][1]))

    n = 0
    lines = []
    for e in keep:
        w, seen, fs = e['w'], {e['w']}, []
        for f, k in sorted(e['f'], key=lambda x: x[1] == 'x'):          # a named kind wins over "x"
            if f in seen or not re.fullmatch(r"[^\W\d_][\w'’\-]*", f): continue
            seen.add(f); fs.append(k + ':' + ('~' + f[len(w):] if f.startswith(w) else f)); n += 1
        z = round(zipf_frequency(w, 'nl') * 10)
        lines.append((w.lower(), '\t'.join([w, POS[e['p']], e['a'], str(z), '|'.join(x.replace('\t', ' ') for x in e['s']), ' '.join(fs)])))
    lines.sort(key=lambda x: x[0])
    with open(out, 'w', encoding='utf-8') as f: f.write('\n'.join(x[1] for x in lines) + '\n')
    print(len(lines), 'entries,', len({x[0] for x in lines}), 'words,', n, 'other forms')

if __name__ == '__main__': main(*sys.argv[1:3])
