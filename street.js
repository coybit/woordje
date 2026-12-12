'use strict';
/* Street talk screen: slang, swearing, idioms and sayings with their literal and real meanings.
   Data comes from street1.js … street4.js as "Dutch|literal|meaning|note" lines grouped by "## Category". */
const STREET = [];
const ST_CATS = [];
(() => {
  const seen = new Set(); let cat = null;
  for (const part of (window.STREET_PARTS || [])) for (const line of part.split('\n')) {
    if (line.startsWith('## ')) { cat = { name: line.slice(3).trim(), n: 0 }; ST_CATS.push(cat); continue; }
    const f = line.split('|'); if (f.length < 3 || !f[0].trim() || !cat) continue;
    const nl = f[0].trim(), key = nl.toLowerCase(); if (seen.has(key)) continue; seen.add(key);
    const note = (f[3] || '').trim();
    STREET.push({ nl, lit: f[1].trim(), fig: f[2].trim(), note, cat: cat.name, rude: /\b(vulgar|rude|offensive|slur)\b/i.test(note) });
    cat.n++;
  }
})();

let stSaved = new Set(lsGet('woordje.street', []));
const stState = { cat: ST_CATS.length ? ST_CATS[0].name : 'all', term: '', test: false, clean: lsGet('woordje.streetClean', false) };
const ST_LIMIT = 300;
const stSave = () => lsSet('woordje.street', [...stSaved]);

function stChips() {
  const box = $('#stChips'); box.textContent = '';
  const add = (id, label, n) => {
    const b = document.createElement('button'); b.className = 'chip'; b.setAttribute('aria-pressed', stState.cat === id && !stState.term);
    b.textContent = label + ' '; const s = document.createElement('small'); s.textContent = n; b.appendChild(s);
    b.onclick = () => { stState.cat = id; stState.term = ''; $('#stSearch').value = ''; stChips(); stList(); window.scrollTo(0, 0); };
    box.appendChild(b);
  };
  add('saved', 'Saved', stSaved.size);
  for (const c of ST_CATS) add(c.name, c.name, c.n);
  add('all', 'All', STREET.length);
  const on = box.querySelector('[aria-pressed=true]'); if (on) box.scrollLeft = Math.max(0, on.offsetLeft - 20);
}

function stLine(cls, label, text) {
  const d = document.createElement('div'); d.className = cls;
  if (label) { const b = document.createElement('b'); b.textContent = label + ' '; d.appendChild(b); }
  d.appendChild(document.createTextNode(text)); return d;
}

function stList() {
  const list = $('#stList'); list.textContent = '';
  const t = normA(stState.term);
  let items = STREET.filter(p => (!stState.clean || !p.rude) && (t
    ? [p.nl, p.lit, p.fig, p.note].some(x => normA(x).includes(t))
    : stState.cat === 'all' ? true : stState.cat === 'saved' ? stSaved.has(p.nl) : p.cat === stState.cat));
  const total = items.length;
  $('#stCount').textContent = t ? total + ' results' : (stState.cat === 'saved' ? 'Saved' : stState.cat === 'all' ? 'Everything' : stState.cat) + ' · ' + total;
  if (!total) { list.innerHTML = '<div class="empty">' + (stState.cat === 'saved' && !t ? 'Tap the star on an expression to save it here.' : 'Nothing matches.') + '</div>'; return; }
  items = items.slice(0, ST_LIMIT);
  const frag = document.createDocumentFragment();
  for (const p of items) {
    const c = document.createElement('div'); c.className = 'phcard stcard';
    const tx = document.createElement('div'); tx.className = 'phtx';
    const nl = document.createElement('div'); nl.className = 'phnl'; nl.textContent = p.nl;
    if (p.rude) { const r = document.createElement('span'); r.className = 'strude'; r.textContent = 'rude'; nl.append(' ', r); }
    const body = document.createElement('div'); body.className = 'stbody' + (stState.test ? ' hide' : '');
    body.append(stLine('stlit', 'Literally:', p.lit), stLine('stfig', 'Means:', p.fig));
    if (p.note) body.append(stLine('stnote', '', p.note));
    if (stState.test) { body.tabIndex = 0; body.setAttribute('role', 'button'); body.setAttribute('aria-label', 'Show meaning'); const rev = () => body.classList.remove('hide'); body.onclick = rev; body.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rev(); } }; }
    if ((t || stState.cat === 'saved' || stState.cat === 'all')) { const k = document.createElement('div'); k.className = 'nvsrc'; k.textContent = p.cat; tx.append(nl, body, k); } else tx.append(nl, body);
    const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + p.nl);
    sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'; sp.onclick = () => speakNl(p.nl);
    const st = document.createElement('button'); st.className = 'phbtn star'; const on = stSaved.has(p.nl);
    st.setAttribute('aria-pressed', on); st.setAttribute('aria-label', on ? 'Remove from saved' : 'Save expression');
    st.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/></svg>';
    st.onclick = () => { if (stSaved.has(p.nl)) stSaved.delete(p.nl); else stSaved.add(p.nl); stSave(); const now = stSaved.has(p.nl); st.setAttribute('aria-pressed', now); st.setAttribute('aria-label', now ? 'Remove from saved' : 'Save expression'); if (stState.cat === 'saved' && !stState.term && !now) c.remove(); stChips(); };
    const btns = document.createElement('div'); btns.className = 'stbtns'; btns.append(sp, st);
    c.append(tx, btns); frag.appendChild(c);
  }
  list.appendChild(frag);
  if (total > ST_LIMIT) { const m = document.createElement('div'); m.className = 'empty'; m.textContent = 'Showing the first ' + ST_LIMIT + '. Search or pick a category to narrow down.'; list.appendChild(m); }
}

$('#stCountHome').textContent = STREET.length.toLocaleString('en');
$('#btnStreet').onclick = () => { show('street'); stChips(); stList(); };
$('#stBack').onclick = () => show('home');
$('#stSearch').oninput = (e) => { stState.term = e.target.value; stChips(); stList(); };
$('#stClean').setAttribute('aria-pressed', stState.clean);
$('#stClean').onclick = () => { stState.clean = !stState.clean; lsSet('woordje.streetClean', stState.clean); $('#stClean').setAttribute('aria-pressed', stState.clean); stList(); };
$('#stTest').onclick = () => { stState.test = !stState.test; $('#stTest').setAttribute('aria-pressed', stState.test); stList(); };
