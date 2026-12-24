'use strict';
/* Phrases screen: browse by category, search, listen, save favourites, and test yourself. */
const PHRASES = [];
const PH_CATS = [];
(() => {
  let cat = '';
  for (const part of (window.PHRASE_PARTS || [])) for (const line of part.split('\n')) {
    if (line.startsWith('## ')) { cat = line.slice(3).trim(); PH_CATS.push({ name: cat, n: 0 }); continue; }
    const f = line.split('|'); if (f.length !== 2 || !f[0].trim()) continue;
    PHRASES.push({ nl: f[0].trim(), en: f[1].trim(), cat });
    PH_CATS[PH_CATS.length - 1].n++;
  }
})();

let phSaved = new Set(lsGet('woordje.phrases', []));
let phKnown = new Set(lsGet('woordje.phrasesKnown', []));
const phState = { hideKnown: false, cat: PH_CATS.length ? PH_CATS[0].name : 'all', term: '', test: false };
const PH_LIMIT = 300;

function phSave() { lsSet('woordje.phrases', [...phSaved]); lsSet('woordje.phrasesKnown', [...phKnown]); }
async function speakNl(text) {
  if (piperVoice()) {
    const hooks = {}; markTalking(hooks); if ('speechSynthesis' in window) speechSynthesis.cancel();
    try { return await piperSpeak(text, 0, hooks); } catch (e) { hooks.onend && hooks.onend(); }
  }
  if (!('speechSynthesis' in window)) return toast('Speech is not supported in this browser.');
  await voicesReady();
  const voice = dutchVoice();
  if (!voice) return toast('No Dutch voice on this device. See Voice settings on the home screen.');
  const u = nlUtter(text, voice);
  u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') toast('Could not play audio (' + (e.error || 'unknown') + ').'); };
  markTalking(u);
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

function phChips() {
  const box = $('#phChips'); box.textContent = '';
  const add = (id, label, n) => {
    const b = document.createElement('button'); b.className = 'chip'; b.setAttribute('aria-pressed', phState.cat === id && !phState.term);
    b.textContent = label + ' '; const s = document.createElement('small'); s.textContent = n; b.appendChild(s);
    if (PH_LV[id]) b.append(lvlTag(PH_LV[id]));
    b.onclick = () => { phState.cat = id; phState.term = ''; $('#phSearch').value = ''; phChips(); phList(); };
    box.appendChild(b);
  };
  add('saved', 'Saved', phSaved.size);
  for (const c of PH_CATS) add(c.name, c.name, c.n);
  add('all', 'All', PHRASES.length);
  const on = box.querySelector('[aria-pressed=true]'); if (on) box.scrollLeft = Math.max(0, on.offsetLeft - 20);
}

function phList() {
  const list = $('#phList'); list.textContent = '';
  const t = normA(phState.term);
  let items = PHRASES.filter(p => t ? (normA(p.nl).includes(t) || normA(p.en).includes(t)) : phState.cat === 'all' ? true : phState.cat === 'saved' ? phSaved.has(p.nl) : p.cat === phState.cat);
  const unknown = items.filter(p => !phKnown.has(p.nl)), known = items.filter(p => phKnown.has(p.nl));
  items = phState.hideKnown ? unknown : unknown.concat(known);
  const total = items.length;
  $('#phCount').textContent = t ? total + ' results' : (phState.cat === 'saved' ? 'Saved phrases' : phState.cat === 'all' ? 'All phrases' : phState.cat) + ' · ' + total + (known.length ? ' · ' + known.length + ' known' : '');
  if (!total) { list.innerHTML = '<div class="empty">' + (phState.cat === 'saved' && !t ? 'Tap the star on a phrase to save it here.' : 'No phrases match.') + '</div>'; return; }
  items = items.slice(0, PH_LIMIT);
  const frag = document.createDocumentFragment();
  let divided = false;
  for (const p of items) {
    const isKnown = phKnown.has(p.nl);
    if (isKnown && !divided && unknown.length) { divided = true; const d = document.createElement('div'); d.className = 'phdiv'; d.textContent = 'Known (' + known.length + ')'; frag.appendChild(d); }
    const c = document.createElement('div'); c.className = 'phcard' + (isKnown ? ' known' : '');
    const tx = document.createElement('div'); tx.className = 'phtx';
    const nl = document.createElement('div'); nl.className = 'phnl'; nl.textContent = p.nl;
    const en = document.createElement('div'); en.className = 'phen' + (phState.test ? ' hide' : ''); en.textContent = p.en;
    const hk = hookEl(p.nl); if (hk) hk.hidden = phState.test;
    if (phState.test) { en.tabIndex = 0; en.setAttribute('role', 'button'); en.setAttribute('aria-label', 'Show translation'); const rev = () => { en.classList.remove('hide'); if (hk) hk.hidden = false; }; en.onclick = rev; en.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rev(); } }; }
    tx.append(nl, en); if (hk) tx.append(hk);
    const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + p.nl);
    sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'; sp.onclick = () => speakNl(p.nl);
    const st = document.createElement('button'); st.className = 'phbtn star'; const on = phSaved.has(p.nl);
    st.setAttribute('aria-pressed', on); st.setAttribute('aria-label', on ? 'Remove from saved' : 'Save phrase');
    st.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/></svg>';
    st.onclick = () => { if (phSaved.has(p.nl)) phSaved.delete(p.nl); else phSaved.add(p.nl); phSave(); const now = phSaved.has(p.nl); st.setAttribute('aria-pressed', now); st.setAttribute('aria-label', now ? 'Remove from saved' : 'Save phrase'); if (phState.cat === 'saved' && !phState.term && !now) c.remove(); phChips(); };
    const kn = document.createElement('button'); kn.className = 'phbtn know'; kn.setAttribute('aria-pressed', isKnown);
    kn.setAttribute('aria-label', isKnown ? 'Mark as not known yet: ' + p.nl : 'I know this: ' + p.nl);
    kn.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>';
    kn.onclick = () => { if (phKnown.has(p.nl)) phKnown.delete(p.nl); else phKnown.add(p.nl); phSave(); const y = window.scrollY; phChips(); phList(); window.scrollTo(0, y); };
    c.append(tx, sp, st, kn); frag.appendChild(c);
  }
  list.appendChild(frag);
  if (total > PH_LIMIT) { const m = document.createElement('div'); m.className = 'empty'; m.textContent = 'Showing the first ' + PH_LIMIT + '. Search or pick a category to narrow down.'; list.appendChild(m); }
}

$('#phCountHome').textContent = PHRASES.length.toLocaleString('en');
$('#btnPhrases').onclick = () => { show('phrases'); phChips(); phList(); };
$('#phBack').onclick = () => show('home');
$('#phSearch').oninput = (e) => { phState.term = e.target.value; phChips(); phList(); };
$('#phHide').onclick = () => { phState.hideKnown = !phState.hideKnown; $('#phHide').setAttribute('aria-pressed', phState.hideKnown); phList(); };
$('#phTest').onclick = () => { phState.test = !phState.test; $('#phTest').setAttribute('aria-pressed', phState.test); phList(); };

/* CEFR level per category (A1 beginner, A2 everyday/inburgering, B1 independent). */
const PH_LV = {
  'Greetings and goodbyes': 'A1', 'Politeness and courtesy': 'A1', 'Introductions and small talk': 'A1', 'Family and friends': 'A1', 'Time, dates and weather': 'A1',
  'Shopping and prices': 'A1', 'Restaurants and cafés': 'A1', 'Getting help and understanding': 'A1', 'Learning Dutch': 'A1',
  'Directions and transport': 'A2', 'Home and daily life': 'A2', 'Health and emergencies': 'A2', 'Hotel and accommodation': 'A2', 'Money, bank and post': 'A2',
  'Phone and internet': 'A2', 'Travel and sightseeing': 'A2', 'Feelings and opinions': 'A2', 'Work and office': 'A2', 'Celebrations and wishes': 'A2', 'Dutch life and culture': 'A2',
  'Everyday expressions and slang': 'B1', 'Dutch idioms and sayings': 'B1'
};
