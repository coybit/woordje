'use strict';
/* De sprong words screen: words from the A2-B1 textbook, by its 8 themes. Each word shows its theme and its type.
   Data comes from sprong1.js as "Dutch|English|type" lines under "## number|Dutch theme|English theme". */
const SPR = [], SPR_THEMES = [];
for (const line of (window.SPRONG_DATA || '').trim().split('\n')) {
  const f = line.replace(/^## /, '').split('|');
  if (line.startsWith('## ')) SPR_THEMES.push({ id: f[0], nl: f[1], en: f[2], n: 0 });
  else if (f.length === 3) { const th = SPR_THEMES[SPR_THEMES.length - 1]; th.n++; SPR.push({ nl: f[0], en: f[1], type: f[2], th }); }
}
const sprState = { theme: '1', term: '' };

function sprChips() {
  const box = $('#sprChips'); box.textContent = '';
  const add = (id, label, n) => {
    const b = document.createElement('button'); b.className = 'chip'; b.setAttribute('aria-pressed', sprState.theme === id && !sprState.term);
    const s = document.createElement('small'); s.textContent = n; b.append(label + ' ', s);
    b.onclick = () => { sprState.theme = id; sprState.term = ''; $('#sprSearch').value = ''; sprRender(); window.scrollTo(0, 0); };
    box.append(b);
  };
  for (const t of SPR_THEMES) add(t.id, t.id + '. ' + t.nl, t.n);
  add('all', 'All', SPR.length);
  const on = box.querySelector('[aria-pressed=true]'); if (on) box.scrollLeft = Math.max(0, on.offsetLeft - 20);
}
function sprRender() {
  sprChips();
  const list = $('#sprList'), t = normA(sprState.term); list.textContent = '';
  const items = SPR.filter(w => t ? normA(w.nl + ' ' + w.en).includes(t) : sprState.theme === 'all' || w.th.id === sprState.theme);
  const th = SPR_THEMES.find(x => x.id === sprState.theme);
  $('#sprCount').textContent = t ? items.length + ' results' : (th ? th.en : 'All themes') + ' · ' + items.length;
  if (!items.length) { list.innerHTML = '<div class="empty">Nothing matches.</div>'; return; }
  for (const w of items) {
    const c = document.createElement('div'); c.className = 'phcard stcard';
    const tx = document.createElement('div'); tx.className = 'phtx';
    const nl = document.createElement('div'); nl.className = 'phnl'; nl.lang = 'nl'; nl.textContent = w.nl;
    const ty = document.createElement('span'); ty.className = 'plwtag'; ty.textContent = w.type; nl.append(' ', ty);
    const en = document.createElement('div'); en.className = 'phen'; en.textContent = w.en;
    const src = document.createElement('div'); src.className = 'nvsrc'; src.textContent = 'Theme ' + w.th.id + ' · ' + w.th.nl;
    tx.append(nl, en, src);
    const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + w.nl);
    sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'; sp.onclick = () => speakNl(w.nl);
    const btns = document.createElement('div'); btns.className = 'stbtns'; btns.append(sp);
    c.append(tx, btns); list.append(c);
  }
}
$('#sprCountHome').textContent = SPR.length;
$('#btnSprong').onclick = () => { show('sprong'); sprRender(); };
$('#sprBack').onclick = () => show('home');
$('#sprSearch').oninput = (e) => { sprState.term = e.target.value; sprRender(); };
