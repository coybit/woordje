'use strict';
/* De sprong words screen: words, idioms and slang from the A2-B1 textbook, by its 8 themes and then by type (data in sprong1.js).
   A card shows the meaning and how common the word is; open it for the memory clue and the examples. Learned words use the same store as Verbs and Adjectives. */
const SPR = [], SPR_THEMES = [];
for (const line of (window.SPRONG_DATA || '').trim().split('\n')) {
  const f = line.replace(/^## /, '').split('|');
  if (line.startsWith('## ')) SPR_THEMES.push({ id: f[0], nl: f[1], en: f[2], n: 0 });
  else { const th = SPR_THEMES[SPR_THEMES.length - 1]; th.n++; SPR.push({ nl: f[0], en: f[1], type: f[2], tier: f[3], clue: f[4], ex: f.slice(5).map(x => x.split(' = ')), th }); }
}
const SPR_TYPES = [['idiom', 'Idioms and expressions'], ['slang', 'Slang and informal'], ['word', 'Words']];
const SPR_TIERS = { c: 'Common', m: 'Fairly common', r: 'Rare' };
const sprState = { theme: '', term: '', hide: false };
wkKnown.sprong = new Set(wkSaved.sprong || []);
const sprKnown = (w) => wkKnown.sprong.has(w.nl);

const SPR_ICON = { 1: '🎓', 2: '🏘️', 3: '🌦️', 4: '📰', 5: '👥', 6: '🗳️', 7: '🎨', 8: '⚡' };
const sprGo = (id) => { sprState.theme = id; sprState.term = ''; $('#sprSearch').value = ''; sprRender(); window.scrollTo(0, 0); };
const sprPick = () => ({ items: SPR_THEMES.map(t => ({ id: t.id, t: t.nl })), cur: sprState.theme, term: sprState.term, extra: { all: 'All words' }, go: sprGo });
function sprItem(w, withType) {
  const d = document.createElement('details'); d.className = 'vitem spr' + (sprKnown(w) ? ' known' : '');
  const s = document.createElement('summary'), tx = document.createElement('span'), b = document.createElement('b'), en = document.createElement('span'), tag = document.createElement('span');
  tx.className = 'sprtx'; b.lang = 'nl'; b.textContent = w.nl; en.textContent = w.en;
  tag.className = 'sprtier ' + w.tier; tag.textContent = SPR_TIERS[w.tier] + (withType ? ' · ' + w.type + ' · theme ' + w.th.id : '');
  tx.append(b, en, tag); s.append(tx, wkButton('sprong', w.nl, sprRender)); d.append(s);
  d.addEventListener('toggle', () => {
    if (!d.open || d.querySelector('.vnote')) return;
    const bar = document.createElement('div'), sp = document.createElement('button'); bar.className = 'aabar'; sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + w.nl);
    sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'; sp.onclick = () => speakNl(w.nl);
    const th = document.createElement('div'); th.className = 'aakind'; th.textContent = 'Theme ' + w.th.id + ': ' + w.th.nl;
    bar.append(th, sp); d.append(bar, noteBox(w.nl, { clue: w.clue, ex: w.ex }));
  });
  return d;
}
function sprRender() {
  pickHead($('#sprTitle'), 'De sprong', sprPick());
  const list = $('#sprList'), t = normA(sprState.term), flat = !!t || sprState.theme === 'all'; list.textContent = '';
  $('#sprong .phbar').hidden = !t && !sprState.theme;
  if (!t && !sprState.theme) return pickMenu(list, [['Themes', SPR_THEMES.map(x => [x.id, SPR_ICON[x.id] || '•', x.nl])], ['Or', [['all', '📚', 'All words (' + SPR.length + ')']]]], sprGo);
  const items = SPR.filter(w => t ? normA(w.nl + ' ' + w.en).includes(t) : sprState.theme === 'all' || w.th.id === sprState.theme);
  const k = items.filter(sprKnown).length;
  $('#sprHide').setAttribute('aria-pressed', sprState.hide);
  $('#sprCount').textContent = items.length + (t ? ' results' : ' words' + (sprState.theme === 'all' ? '' : ' · ' + SPR_THEMES.find(x => x.id === sprState.theme).en)) + (k ? ' · ' + k + ' known' : '');
  for (const [type, title] of SPR_TYPES) {
    const g = items.filter(w => w.type === type && !(sprState.hide && sprKnown(w))); if (!g.length) continue;
    const h = document.createElement('h2'); h.className = 'hsect'; h.textContent = title + ' · ' + g.length; list.append(h);
    for (const w of g.filter(x => !sprKnown(x)).concat(g.filter(sprKnown))) list.append(sprItem(w, flat));   // learned ones sink to the end of their group
  }
  if (!list.children.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = items.length ? 'You know all of these. Tap "Hide known" to see them again.' : 'Nothing matches.'; list.append(e); }
  pickNext(list, sprPick());
}
$('#sprCountHome').textContent = SPR.length;
$('#btnSprong').onclick = () => { show('sprong'); sprGo(''); };
$('#sprBack').onclick = () => { if (sprState.term || sprState.theme) sprGo(''); else show('home'); };
$('#sprSearch').oninput = (e) => { sprState.term = e.target.value; sprRender(); };
$('#sprHide').onclick = () => { sprState.hide = !sprState.hide; sprRender(); };
