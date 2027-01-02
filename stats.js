'use strict';
/* Stats screen (Explore > You): practice days, progress per course, what is marked as known, and how much the app holds.
   Everything is worked out when the screen opens, from what the other screens already save on this device. Nothing new is stored. */
const sxN = (n) => n.toLocaleString('en');

function sxDays() {
  const days = [...new Set(lsGet('woordje.days', []))].sort(); let best = 0, run = 0, prev = '';
  for (const d of days) {
    const before = new Date(d + 'T12:00:00'); before.setDate(before.getDate() - 1);
    run = dayStr(before) === prev ? run + 1 : 1; best = Math.max(best, run); prev = d;
  }
  return { set: new Set(days), best, n: days.length };
}

/* The last 5 weeks, Monday first. A practised day has a filled circle and a tick, so it does not depend on colour alone. */
function sxCalendar(set) {
  const box = mtEl('div', 'gcard'); box.append(mtEl('h3', null, 'Last 5 weeks'));
  const g = mtEl('div', 'sxcal'), now = new Date(), today = dayStr(now), d = new Date(now); let n = 0;
  d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 - 28);
  for (const w of ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']) { const h = mtEl('small', null, w); h.setAttribute('aria-hidden', 'true'); g.append(h); }
  for (let i = 0; i < 35; i++, d.setDate(d.getDate() + 1)) {
    const k = dayStr(d), on = set.has(k), c = mtEl('span', 'sxday' + (on ? ' on' : '') + (k === today ? ' now' : '') + (k > today ? ' next' : ''), String(d.getDate()));
    if (on) { n++; c.append(mtEl('i', null, '✓')); }
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (k > today ? '' : on ? ': practised' : ': no practice'));
    g.append(c);
  }
  box.append(mtEl('p', 'grule', n ? 'You practised on ' + n + (n === 1 ? ' day.' : ' days.') : 'Days you practise get a tick here.'), g);
  return box;
}

function sxBars(title, sub, rows) {
  const box = mtEl('div', 'gcard'); box.append(mtEl('h3', null, title), mtEl('p', 'grule', sub));
  for (const [name, done, total, note] of rows) {
    const r = mtEl('div', 'sxrow'), top = mtEl('div', 'sxtop'), val = mtEl('span', null, sxN(done) + ' of ' + sxN(total));
    top.append(mtEl('b', null, name), val);
    const bar = progBar(done, total, ''); bar.lastChild.remove();
    r.append(top, bar); if (note) r.append(mtEl('small', null, note)); box.append(r);
  }
  return box;
}

function renderStats() {
  const box = $('#sxBody'); box.textContent = '';
  const days = sxDays(), tiles = mtEl('div', 'mestats');
  for (const [n, l] of [[streak(), 'day streak'], [days.best, 'best streak'], [days.n, 'total days']]) { const t = mtEl('div', 'mestat'); t.append(mtEl('b', null, sxN(n)), mtEl('span', null, l)); tiles.append(t); }
  box.append(tiles, sxCalendar(days.set));

  const flagged = prFlagged();
  box.append(sxBars('Practice', 'Items you have tried at least once.', ['w', 's', 'g'].map(k => {
    const all = prPool(k), miss = flagged.filter(x => x.k.startsWith(k + ':')).length;
    return [PR_META[k].t, all.filter(x => PR_SEEN[x.k]).length, all.length, miss ? miss + " on your Couldn't answer list" : ''];
  })));

  const known = (set, words) => { let n = 0; for (const w of words) if (wkKnown[set].has(w)) n++; return n; };
  box.append(sxBars('Words you know', 'Marked with the tick, or learned in Flashcard review.', [
    ['Everyday phrases', PHRASES.filter(p => phKnown.has(p.nl)).length, PHRASES.length],
    ['De sprong', known('sprong', SPR.map(w => w.nl)), SPR.length],
    ['Verbs', known('verbs', VERBS.map(v => v.inf)), VERBS.length],
    ['Adjectives', known('adj', AA.adj.words.map(w => w.nl)), AA.adj.words.length],
    ['Adverbs', known('adv', AA.adv.words.map(w => w.nl)), AA.adv.words.length]
  ]));

  let right = 0, tries = 0;
  for (const v of Object.values(vScore)) for (const [r, w] of Object.values(v)) { right += r; tries += r + w; }
  const ew = ewTotals(), heard = adDone(), tracks = DRILLS.filter(t => DRILL_AUDIO[t.id]);
  const les = sxBars('Lessons and audio', 'Finished so far.', [
    ['Sentence builder lessons', MT.filter((_, i) => lessonDone(i)).length, MT.length],
    ['Earworm patterns that stuck', ew.stuck, ew.pats],
    ['Audio drills', tracks.filter(t => heard[t.id]).length, tracks.length]
  ]);
  if (tries) les.append(mtEl('p', 'gtip', 'Verb drills: ' + Math.round(100 * right / tries) + '% right, out of ' + sxN(tries) + (tries === 1 ? ' answer.' : ' answers.')));
  box.append(les);

  const inApp = mtEl('div', 'gcard'), dl = mtEl('dl', 'sxlist'); inApp.append(mtEl('h3', null, 'In the app'), mtEl('p', 'grule', 'Some words are in more than one list.'), dl);
  const mins = tracks.reduce((s, t) => s + DRILL_AUDIO[t.id].dur, 0) / 60;
  for (const [l, v] of [
    ['Slang and sayings', STREET.length], ['Fillers', FILLERS.reduce((n, g) => n + g.list.length, 0)], ['Easily confused words', CF.reduce((n, g) => n + g.w.length, 0)], ['Everyday phrases', PHRASES.length], ['Playlist words', PLW.length], ['De sprong', SPR.length],
    ['Verbs, adjectives and adverbs', VERBS.length + AA.adj.words.length + AA.adv.words.length],
    ['Sentence builder sentences', MT.reduce((n, L) => n + L.steps.length, 0)], ['Grammar questions', allQ().length], ['Hours of audio drills', Math.round(mins / 6) / 10]
  ]) dl.append(mtEl('dt', null, l), mtEl('dd', null, sxN(v)));
  box.append(inApp);
}
$('#btnStats').onclick = () => navOpen(() => { show('stats'); renderStats(); });
$('#sxBack').onclick = () => show('home');
