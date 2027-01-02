'use strict';
/* Slang, part of Sound natural: slang, swearing, idioms and sayings with their literal and real meanings.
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
const stState = { cat: 'all', test: false, clean: lsGet('woordje.streetClean', false) };
const ST_LIMIT = 300;
const stSave = () => lsSet('woordje.street', [...stSaved]);

const ST_MENU = [
  ['Slang', [['Straattaal (youth slang)', '🧢', 'Youth slang'], ['Praise and hype', '🔥', 'Praise and hype'], ['Reactions and exclamations', '😮', 'Reactions'], ['Sarcasm and irony', '🙃', 'Sarcasm'], ['Insults and teasing', '😤', 'Insults']]],
  ['Slang about…', [['Party, drinking and going out', '🍻', 'Going out'], ['Money and work', '💸', 'Money and work'], ['Love, flirting and dating', '😘', 'Love'], ['Feelings and moods', '💭', 'Feelings'], ['Talking and gossip', '🗣️', 'Gossip'], ['Crazy, stupid and clueless', '🤪', 'Crazy people'], ['Trouble and failure', '💥', 'Trouble'], ['Lazy, slow and time', '🐌', 'Lazy and slow'], ['Weather talk', '🌧️', 'Weather']]],
  ['Idioms with…', [['Animal idioms', '🐈', 'Animals'], ['Body idioms', '🦶', 'Body parts'], ['Food idioms', '🧀', 'Food'], ['Proverbs and sayings', '📜', 'Proverbs']]]
];
(() => { const known = new Set(ST_MENU.flatMap(g => g[1].map(x => x[0]))); const rest = ST_CATS.filter(c => !known.has(c.name)); if (rest.length) ST_MENU.push(['More', rest.map(c => [c.name, '•', c.name])]); })();
function stLine(cls, label, text) {
  const d = document.createElement('div'); d.className = cls;
  if (label) { const b = document.createElement('b'); b.textContent = label + ' '; d.appendChild(b); }
  d.appendChild(document.createTextNode(text)); return d;
}

function stCard(p, withCat) {
  const c = document.createElement('div'); c.className = 'phcard stcard';
  const tx = document.createElement('div'); tx.className = 'phtx';
  const nl = document.createElement('div'); nl.className = 'phnl'; nl.textContent = p.nl;
  if (p.rude) { const r = document.createElement('span'); r.className = 'strude'; r.textContent = 'rude'; nl.append(' ', r); }
  const body = document.createElement('div'); body.className = 'stbody' + (stState.test ? ' hide' : '');
  body.append(stLine('stlit', 'Literally:', p.lit), stLine('stfig', 'Means:', p.fig));
  if (p.note) body.append(stLine('stnote', '', p.note));
  if (stState.test) { body.tabIndex = 0; body.setAttribute('role', 'button'); body.setAttribute('aria-label', 'Show meaning'); const rev = () => body.classList.remove('hide'); body.onclick = rev; body.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rev(); } }; }
  if (withCat) { const k = document.createElement('div'); k.className = 'nvsrc'; k.textContent = p.cat; tx.append(nl, body, k); } else tx.append(nl, body);
  const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + p.nl);
  sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'; sp.onclick = () => speakNl(p.nl);
  const st = document.createElement('button'); st.className = 'phbtn star'; const on = stSaved.has(p.nl);
  st.setAttribute('aria-pressed', on); st.setAttribute('aria-label', on ? 'Remove from saved' : 'Save expression');
  st.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/></svg>';
  st.onclick = () => { if (stSaved.has(p.nl)) stSaved.delete(p.nl); else stSaved.add(p.nl); stSave(); const now = stSaved.has(p.nl); st.setAttribute('aria-pressed', now); st.setAttribute('aria-label', now ? 'Remove from saved' : 'Save expression'); };
  const btns = document.createElement('div'); btns.className = 'stbtns'; btns.append(sp, st);
  c.append(tx, btns);
  return c;
}
const stFind = (t) => STREET.filter(p => (!stState.clean || !p.rude) && [p.nl, p.lit, p.fig, p.note].some(x => normA(x).includes(t)));
/* One category (or 'all') in the Sound natural screen; o is its picker, for the Next card. */
function stList(o) {
  const list = $('#stList'), all = stState.cat === 'all'; list.textContent = '';
  const items = STREET.filter(p => (!stState.clean || !p.rude) && (all || p.cat === stState.cat));
  $('#stCount').textContent = items.length.toLocaleString('en') + ' expressions';
  list.append(...items.slice(0, ST_LIMIT).map(p => stCard(p, all)));
  if (items.length > ST_LIMIT) { const m = document.createElement('div'); m.className = 'empty'; m.textContent = 'Showing the first ' + ST_LIMIT + '. Search or pick a category to narrow down.'; list.append(m); }
  pickNext(list, o);
}
$('#stClean').setAttribute('aria-pressed', stState.clean);
$('#stClean').onclick = () => { stState.clean = !stState.clean; lsSet('woordje.streetClean', stState.clean); $('#stClean').setAttribute('aria-pressed', stState.clean); stList(nvPick()); };
$('#stTest').onclick = () => { stState.test = !stState.test; $('#stTest').setAttribute('aria-pressed', stState.test); stList(nvPick()); };
