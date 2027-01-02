'use strict';
/* Playlist words screen: the words and idioms from each day's Daily Dutch playlist, newest day first.
   Data comes from playlist1.js as "Dutch|English|word or idiom|source" lines under "## YYYY-MM-DD|Title". */
const PLW = [];
const PLW_DAYS = [];
(() => {
  let day = null;
  for (const part of (window.PLAYLIST_PARTS || [])) for (const line of part.split('\n')) {
    if (line.startsWith('## ')) {
      const [d, title] = line.slice(3).split('|');
      day = PLW_DAYS.find(x => x.id === d.trim());
      if (!day) { day = { id: d.trim(), title: (title || d).trim(), n: 0, seen: new Set() }; PLW_DAYS.push(day); }
      continue;
    }
    const f = line.split('|'); if (f.length < 2 || !f[0].trim() || !day) continue;
    const nl = f[0].trim(), key = nl.toLowerCase(); if (day.seen.has(key)) continue; day.seen.add(key);
    PLW.push({ nl, en: f[1].trim(), idiom: (f[2] || '').trim() === 'idiom', src: (f[3] || '').trim(), day: day.id });
    day.n++;
  }
  PLW_DAYS.sort((a, b) => b.id.localeCompare(a.id));
})();

const plwState = { day: '', term: '', test: false };
const plwLabel = (id) => { const d = new Date(id + 'T12:00:00'); if (isNaN(d)) { const x = PLW_DAYS.find(y => y.id === id); return x ? x.title : id; } return d.toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }); };

/* Menu: the newest list, then Het Klokhuis, the daily lists and the specials, each newest first. The Next card follows the same order. */
const plwTag = (d) => { const m = d.title.replace('Klokhuis: ', '').match(/^([^\p{L}\d\s]+)\s+(.+)$/u); return isNaN(new Date(d.id + 'T12:00:00')) ? [d.id, m ? m[1] : '🎧', m ? m[2] : d.title] : [d.id, '🎧', plwLabel(d.id)]; };
const PLW_MENU = (() => {
  const rest = PLW_DAYS.slice(1), klok = (d) => /-klokhuis$/.test(d.id), day = (d) => !isNaN(new Date(d.id + 'T12:00:00'));
  return [['Newest', PLW_DAYS.slice(0, 1)], ['Het Klokhuis', rest.filter(klok)], ['Daily playlist', rest.filter(day)], ['Special', rest.filter(d => !klok(d) && !day(d))]].map(([t, ds]) => [t, ds.map(plwTag)]);
})();
const plwGo = (id) => { plwState.day = id; plwState.term = ''; $('#plwSearch').value = ''; plwHead(); plwList(); window.scrollTo(0, 0); };
const plwPick = () => ({ items: PLW_MENU.flatMap(g => g[1]).map(([id, icon, t]) => ({ id, t })), cur: plwState.day, term: plwState.term, extra: { all: 'All words' }, go: plwGo });
const plwHead = () => pickHead($('#plwTitle'), 'Playlist words', plwPick());

function plwList() {
  const list = $('#plwList'); list.textContent = '';
  const t = normA(plwState.term);
  $('#plwords .phbar').hidden = !t && !plwState.day;
  if (!t && !plwState.day && PLW.length) return pickMenu(list, PLW_MENU.concat([['Or', [['all', '📚', 'All words (' + PLW.length.toLocaleString('en') + ')']]]]), plwGo);
  const items = PLW.filter(p => t ? [p.nl, p.en, p.src].some(x => normA(x).includes(t)) : plwState.day === 'all' || p.day === plwState.day)
    .sort((a, b) => b.day.localeCompare(a.day));
  $('#plwCount').textContent = t ? items.length + ' results' : items.length + ' words' + (plwState.day === 'all' ? '' : ' · ' + plwLabel(plwState.day.slice(0, 10)));
  if (!items.length) { list.innerHTML = '<div class="empty">' + (PLW.length ? 'Nothing matches.' : 'No words yet. The daily playlist adds new words here every morning.') + '</div>'; return; }
  const frag = document.createDocumentFragment();
  for (const p of items) {
    const c = document.createElement('div'); c.className = 'phcard stcard';
    const tx = document.createElement('div'); tx.className = 'phtx';
    const nl = document.createElement('div'); nl.className = 'phnl'; nl.textContent = p.nl;
    if (p.idiom) { const r = document.createElement('span'); r.className = 'plwtag'; r.textContent = 'idiom'; nl.append(' ', r); }
    const en = document.createElement('div'); en.className = 'phen' + (plwState.test ? ' hide' : ''); en.textContent = p.en;
    const hk = hookEl(p.nl); if (hk) hk.hidden = plwState.test;
    if (plwState.test) { en.tabIndex = 0; en.setAttribute('role', 'button'); en.setAttribute('aria-label', 'Show meaning'); const rev = () => { en.classList.remove('hide'); if (hk) hk.hidden = false; }; en.onclick = rev; en.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rev(); } }; }
    tx.append(nl, en); if (hk) tx.append(hk);
    if (p.src || t || plwState.day === 'all') { const k = document.createElement('div'); k.className = 'nvsrc'; k.textContent = (t || plwState.day === 'all' ? plwLabel(p.day) + ' · ' : '') + p.src; tx.append(k); }
    const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + p.nl);
    sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'; sp.onclick = () => speakNl(p.nl);
    const btns = document.createElement('div'); btns.className = 'stbtns'; btns.append(sp);
    c.append(tx, btns); frag.appendChild(c);
  }
  list.appendChild(frag);
  pickNext(list, plwPick());
}

$('#plwCountHome').textContent = PLW.length.toLocaleString('en');
$('#btnPlaylist').onclick = () => { show('plwords'); plwGo(''); };
$('#plwBack').onclick = () => { if (plwState.term || plwState.day) plwGo(''); else show('home'); };
$('#plwSearch').oninput = (e) => { plwState.term = e.target.value; plwHead(); plwList(); };
$('#plwTest').onclick = () => { plwState.test = !plwState.test; $('#plwTest').setAttribute('aria-pressed', plwState.test); plwList(); };
