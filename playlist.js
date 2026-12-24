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

function plwChips() {
  const box = $('#plwChips'); box.textContent = '';
  const add = (id, label, n) => {
    const b = document.createElement('button'); b.className = 'chip'; b.setAttribute('aria-pressed', plwState.day === id && !plwState.term);
    b.textContent = label + ' '; const s = document.createElement('small'); s.textContent = n; b.appendChild(s);
    b.onclick = () => { plwState.day = id; plwState.term = ''; $('#plwSearch').value = ''; plwChips(); plwList(); window.scrollTo(0, 0); };
    box.appendChild(b);
  };
  PLW_DAYS.forEach((d, i) => add(d.id, i === 0 && !isNaN(new Date(d.id + 'T12:00:00')) ? 'Today · ' + plwLabel(d.id) : plwLabel(d.id), d.n));
  add('all', 'All', PLW.length);
  const on = box.querySelector('[aria-pressed=true]'); if (on) box.scrollLeft = Math.max(0, on.offsetLeft - 20);
}

function plwList() {
  const list = $('#plwList'); list.textContent = '';
  const t = normA(plwState.term);
  const items = PLW.filter(p => t ? [p.nl, p.en, p.src].some(x => normA(x).includes(t)) : plwState.day === 'all' || p.day === plwState.day)
    .sort((a, b) => b.day.localeCompare(a.day));
  const day = PLW_DAYS.find(d => d.id === plwState.day);
  $('#plwCount').textContent = t ? items.length + ' results' : (day ? day.title : 'Every day') + ' · ' + items.length;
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
}

$('#plwCountHome').textContent = PLW.length.toLocaleString('en');
$('#btnPlaylist').onclick = () => { if (PLW_DAYS.length && !plwState.term) plwState.day = PLW_DAYS[0].id; show('plwords'); plwChips(); plwList(); };
$('#plwBack').onclick = () => show('home');
$('#plwSearch').oninput = (e) => { plwState.term = e.target.value; plwChips(); plwList(); };
$('#plwTest').onclick = () => { plwState.test = !plwState.test; $('#plwTest').setAttribute('aria-pressed', plwState.test); plwList(); };
