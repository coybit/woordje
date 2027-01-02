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

const plwState = { day: PLW_DAYS.length ? PLW_DAYS[0].id : 'all', term: '', test: false };
const plwLabel = (id) => { const d = new Date(id + 'T12:00:00'); if (isNaN(d)) { const x = PLW_DAYS.find(y => y.id === id); return x ? x.title : id; } return d.toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }); };

/* ---- Chapters: previous and next arrows at the top, the next one and the full list at the end. Also used by De sprong. ----
   o: { items: [{ id, t: title, sub, n }], cur, all: { t, n }, prev, next: step in items for the left and right arrow, go(id), term, nextLabel, listTitle } */
const chapIdx = (o) => o.items.findIndex(x => x.id === o.cur);
function chapHead(box, o) {
  box.textContent = ''; box.hidden = !!o.term || !o.items.length; if (box.hidden) return;
  const i = chapIdx(o), it = o.items[i];
  const arrow = (step, sign, word) => {
    const to = it && o.items[i + step], b = document.createElement('button'); b.className = 'charr'; b.textContent = sign; b.disabled = !to;
    b.setAttribute('aria-label', to ? word + ': ' + to.t : word); if (to) b.onclick = () => o.go(to.id); return b;
  };
  const mid = document.createElement('button'); mid.className = 'chmid'; mid.setAttribute('aria-label', (it ? it.t : o.all.t) + '. Show the full list');
  const b = document.createElement('b'), sm = document.createElement('small'); b.textContent = it ? it.t : o.all.t; sm.textContent = it ? it.sub : 'Tap to pick one'; mid.append(b, sm);
  mid.onclick = () => { const h = document.querySelector('#' + box.id + 'End'); if (h) window.scrollTo(0, h.getBoundingClientRect().top + scrollY - box.parentElement.offsetHeight - 12); };
  box.append(arrow(o.prev, '‹', 'Previous'), mid, arrow(o.next, '›', 'Next'));
}
function chapEnd(list, box, o) {
  if (o.term || !o.items.length) return;
  const i = chapIdx(o), nx = i < 0 ? null : o.items[i + 1];
  if (nx) {
    const c = document.createElement('button'), tx = document.createElement('span'), sm = document.createElement('small'), b = document.createElement('b'), ar = document.createElement('i');
    c.className = 'chnext'; sm.textContent = o.nextLabel; b.textContent = nx.t; ar.textContent = '›'; ar.setAttribute('aria-hidden', 'true'); tx.append(sm, b); c.append(tx, ar); c.onclick = () => o.go(nx.id); list.append(c);
  }
  const h = document.createElement('h2'); h.className = 'hsect'; h.id = box.id + 'End'; h.textContent = o.listTitle; list.append(h);
  const row = (id, t, n) => {
    const b = document.createElement('button'), a = document.createElement('span'), s = document.createElement('small'); b.className = 'chrow'; a.textContent = t; s.textContent = n.toLocaleString('en');
    if (id === o.cur) b.setAttribute('aria-current', 'true'); b.append(a, s); b.onclick = () => o.go(id); return b;
  };
  list.append(row('all', o.all.t, o.all.n));
  const MAX = 14, rows = o.items.map(x => row(x.id, x.t, x.n)), cut = rows.length > MAX + 3 ? Math.max(MAX, i + 3) : rows.length;
  list.append(...rows.slice(0, cut));
  if (cut < rows.length) { const m = document.createElement('button'); m.className = 'btn'; m.textContent = 'Show ' + (rows.length - cut) + ' older'; m.onclick = () => m.replaceWith(...rows.slice(cut)); list.append(m); }
}

const plwDate = (id) => !isNaN(new Date(id + 'T12:00:00'));
const plwChap = () => ({
  items: PLW_DAYS.map((d, i) => ({ id: d.id, t: plwLabel(d.id).replace('Klokhuis: ', ''), sub: (plwDate(d.id) ? '' : plwLabel(d.id.slice(0, 10)) + ' · ') + (i ? 'List ' + (PLW_DAYS.length - i) + ' of ' + PLW_DAYS.length : 'Newest list'), n: d.n })),
  cur: plwState.day, term: plwState.term, prev: 1, next: -1, all: { t: 'All words', n: PLW.length }, nextLabel: 'Older list', listTitle: 'All lists',   // newest first, so left goes back in time
  go: (id) => { plwState.day = id; plwState.term = ''; $('#plwSearch').value = ''; plwHead(); plwList(); window.scrollTo(0, 0); }
});
const plwHead = () => chapHead($('#plwNav'), plwChap());

function plwList() {
  const list = $('#plwList'); list.textContent = '';
  const t = normA(plwState.term);
  const items = PLW.filter(p => t ? [p.nl, p.en, p.src].some(x => normA(x).includes(t)) : plwState.day === 'all' || p.day === plwState.day)
    .sort((a, b) => b.day.localeCompare(a.day));
  const day = PLW_DAYS.find(d => d.id === plwState.day);
  $('#plwCount').textContent = t ? items.length + ' results' : items.length + ' words';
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
  chapEnd(list, $('#plwNav'), plwChap());
}

$('#plwCountHome').textContent = PLW.length.toLocaleString('en');
$('#btnPlaylist').onclick = () => { if (PLW_DAYS.length && !plwState.term) plwState.day = PLW_DAYS[0].id; show('plwords'); plwHead(); plwList(); };
$('#plwBack').onclick = () => show('home');
$('#plwSearch').oninput = (e) => { plwState.term = e.target.value; plwHead(); plwList(); };
$('#plwTest').onclick = () => { plwState.test = !plwState.test; $('#plwTest').setAttribute('aria-pressed', plwState.test); plwList(); };
