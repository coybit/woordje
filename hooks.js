'use strict';
/* Memory hooks: a sound-alike clue for each word (data in hooks1.js and hooks2.js).
   hookFor(nl) returns the clue for a word, or for the rarest word with a clue inside a phrase. */
const HOOKS = new Map();
for (const part of (window.HOOK_PARTS || [])) for (const line of part.split('\n')) {
  const i = line.indexOf('|'); if (i < 1) continue;
  // a comma without a space separates words; "ja, leuk" is one entry
  for (const k of line.slice(0, i).toLowerCase().split(/,(?! )/)) if (!HOOKS.has(k)) HOOKS.set(k, line.slice(i + 1).trim());
}
// Everyday words that never carry the clue for a whole phrase.
const HK_SKIP = new Set('ik jij mij ja nee niet moet moeten kunt kunnen kom komt doe doet doen gaat gaan dag dagen neem alstublieft alsjeblieft zal zullen zult mogen wordt word ermee erop erin over door uit maar'.split(' '));
// a clue that is one bare English word is shown as: sounds like "fish"
const hkText = (t) => t === '=' ? 'almost the same as in English' : /^(\p{Extended_Pictographic}\uFE0F? )?[a-z-]+!?$/iu.test(t) ? 'sounds like "' + t + '"' : t;
const hkTok = (s) => s.toLowerCase().match(/[a-zà-ÿ]+(?:['’][a-z]+)?/g) || [];
const hkKey = (s) => s.toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/^(de|het|een) (?=\S)/, '').trim();
let hkFreq = null;
function hookFor(nl) {
  const key = hkKey(nl), bare = key.replace(/[!.?]+$/, '');
  const hit = HOOKS.get(nl.toLowerCase()) || HOOKS.get(key) || HOOKS.get(bare);
  if (hit) return hkText(hit);
  if (!hkFreq) { hkFreq = {}; for (const x of PHRASES.concat(PLW)) for (const w of new Set(hkTok(x.nl))) hkFreq[w] = (hkFreq[w] || 0) + 1; }
  let best = null;
  for (const w of hkTok(key)) {
    const t = HOOKS.get(w); if (!t || t === '=' || HK_SKIP.has(w)) continue;
    const f = hkFreq[w] || 0;
    if (!best || f < best.f || (f === best.f && w.length > best.w.length)) best = { w, t, f };
  }
  return best ? best.w + ': ' + hkText(best.t) : '';
}
function hookEl(nl) {
  const t = hookFor(nl); if (!t) return null;
  const d = document.createElement('div'); d.className = 'hook'; d.dir = 'ltr'; d.textContent = '💡 ' + t; return d;
}
