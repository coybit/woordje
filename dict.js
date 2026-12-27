'use strict';
/* Offline Dutch-English dictionary: about 70,000 entries from Wiktionary, built by tools/build_dict.py (the file format is described there).
   The data loads on first use and is kept in its own cache, so a new app version doesn't download it again. */
const DICT_FILE = 'dict/nl-en-1.txt', DICT_CACHE = 'woordje-dict-1';   // keep both in step with sw.js
const DICT_KIND = { p: 'plural', d: 'diminutive', v: 'past participle', t: 'past tense', c: 'comparative', s: 'superlative', x: 'form' };
let dictData = null, dictWait = null;                                  // { all: [entry], by: Map(lower-case word or form -> [{ e, f }]) }

function dictParse(text) {
  const all = [], by = new Map();
  const add = (k, v) => { const a = by.get(k); if (a) a.push(v); else by.set(k, [v]); };
  for (const line of text.split('\n')) {
    if (!line) continue;
    const [w, p, a, z, s, f] = line.split('\t');
    const e = { w, p, a, z: +z, s: s.split('|'), n: normA(w), g: normA(s) };
    all.push(e); add(w.toLowerCase(), { e });
    if (f) for (const x of f.split(' ')) add(x.slice(2).replace('~', w).toLowerCase(), { e, f: x[0] });
  }
  return { all, by };
}
function dictLoad() {
  if (dictData) return Promise.resolve(dictData);
  return dictWait || (dictWait = fetch(DICT_FILE).then(r => { if (!r.ok) throw new Error(DICT_FILE + ' ' + r.status); return r.text(); })
    .then(t => (dictData = dictParse(t))).catch(() => { dictWait = null; return null; }));
}
const dictTitle = (e) => (e.a ? e.a + ' ' : '') + e.w;
const dictForm = (x) => DICT_KIND[x.f] + ' of ' + x.e.w;
/* All entries for a word as written in a text ("gelopen" gives lopen), the most common first. */
function dictFind(k) {
  k = k.toLowerCase().replace(/’/g, "'");
  const hit = dictData.by.get(k) || dictData.by.get(normA(k)) || [];
  return [...hit].sort((a, b) => b.e.z - a.e.z);
}
/* The same shape as an online lookup, for the word sheet. */
async function dictLookup(k) {
  if (!await dictLoad()) return null;
  const hit = dictFind(k).slice(0, 4);
  return hit.length ? { pos: hit.map(x => ({ p: x.e.p + (x.e.a ? ' (' + x.e.a + ')' : '') + (x.f ? ', ' + dictForm(x) : ''), defs: x.e.s })) } : null;
}
/* Search both ways. Best first: the Dutch word itself, a form of it, an exact English meaning, then partial matches. */
function dictSearch(q) {
  if (q.length < 2) return [];
  const best = new Map(), put = (e, score, f) => { const o = best.get(e); if (!o || o.score < score) best.set(e, { e, f, score }); };
  for (const x of dictFind(q)) put(x.e, (x.f ? 4000 : 5000) + x.e.z, x.f);
  const verb = q.startsWith('to ');
  const en = q.replace(/^(to|an?|the) /, '');
  for (const e of dictData.all) {
    if (e.n === q) put(e, 5000 + e.z);
    else if (e.n.startsWith(q)) put(e, 2000 + e.z);
    if (!e.g.includes(en)) continue;
    e.g.split('|').forEach((s, i) => {
      if (!s.includes(en)) return;
      const parts = s.replace(/\([^)]*\)/g, '').split(/[;,/]/).map(t => t.trim().replace(/^(to|an?|the) /, ''));
      const at = parts.indexOf(en);
      if (at >= 0) put(e, 3000 + e.z - 8 * i - 3 * at + (verb && e.p === 'verb' ? 100 : 0));
      else if ((' ' + s.replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ').includes(' ' + en + ' ')) put(e, 1000 + e.z - 15 * i);
    });
  }
  return [...best.values()].sort((a, b) => b.score - a.score);
}
/* Fetch the data in the background once, so the dictionary is there when the connection isn't. */
if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(async () => {
  const c = await caches.open(DICT_CACHE); if (!await c.match(DICT_FILE)) await c.add(DICT_FILE);
}).catch(() => {});
