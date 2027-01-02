'use strict';
/* Navigation: two tabs. Library (view id 'home') holds today's cards, the course, practice and all content; Me, a level-based course built from the existing
   lessons, grammar and phrases, one practice hub, one search, one saved list, weak spots and a daily streak.
   Every older screen is still used; this file only decides how you get there and where Back goes. */

const HUBS = ['home', 'explore', 'readHub'];
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const LEVEL_INFO = {
  A1: 'Beginner: short sentences, the basics, first everyday phrases.',
  A2: 'Everyday Dutch: daily life, work and friends. The inburgering level.',
  B1: 'Independent: stories, opinions, longer sentences.',
  B2: 'Fluent and precise: formal Dutch, discussing, presenting.'
};
const CHEV = '<svg class="icon chev" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';

/* ---- The course: each unit of the Sentence builder, plus the grammar, phrases and quizzes that belong to it.
   Refs: o:N word order card · p pronouns · e:job er chapter · k:N linking card · l:N little-words card · t tenses
   v:step passive chapter (now, past, done, door, er, modal, become, alt, fixed)
   ph:Category phrasebook · nv:Title Sound natural card · q:pool quiz (er, er:job, pv, pv:step, link, little). */
const COURSE = {
  0: { g: ['o:0', 'o:7', 'o:6', 'o:14'], ph: ['ph:Greetings and goodbyes', 'ph:Politeness and courtesy', 'nv:One-word reactions'] },
  8: { g: ['p', 'o:4', 'o:3'], ph: ['ph:Introductions and small talk', 'ph:Family and friends'] },
  14: { g: ['o:1', 'o:9', 'o:10', 'e:sub', 't'], ph: ['ph:Time, dates and weather', 'nv:Wat …!'], q: ['er:sub'] },
  19: { g: ['k:0', 'k:1', 'k:5'], ph: ['ph:Feelings and opinions', 'nv:No problem, it\'s fine'], q: ['link'] },
  23: { g: ['o:2', 'o:12', 'o:13'], ph: ['ph:Restaurants and cafés', 'nv:Café and restaurant', 'nv:Thanks and sorry'] },
  27: { g: ['o:2', 'l:0', 'e:place'], ph: ['ph:Shopping and prices', 'ph:Directions and transport', 'ph:Health and emergencies', 'ph:Home and daily life', 'nv:Out and about'], q: ['er:place'] },
  36: { g: ['t', 'o:6', 'o:11', 'v:become'], ph: ['ph:Work and office', 'ph:Phone and internet', 'ph:Learning Dutch', 'nv:At work', 'nv:Phone and messages'] },
  43: { g: ['l:2', 'l:4', 'e:qty'], ph: ['ph:Celebrations and wishes', 'nv:Praise like a native', 'nv:Wishing people well', 'nv:Small talk', 'nv:Making plans'], q: ['er:qty'] },
  50: { g: ['o:15', 'k:6', 'o:8', 'v:now', 'v:door', 'v:fixed', 't'], ph: [], q: ['link', 'pv:now'] },
  58: { g: ['e:prep', 'l:0', 'l:1', 'l:5', 'l:6', 'o:14'], ph: ['nv:The little words', 'nv:Maar: go ahead, just, only', 'nv:Hoor: friendly, reassuring', 'nv:Even: just, quickly, a moment'], q: ['er:prep', 'little'] },
  63: { g: ['o:10', 'l:3'], ph: ['ph:Money, bank and post', 'ph:Hotel and accommodation', 'ph:Travel and sightseeing', 'nv:Moaning (a Dutch hobby)'], q: ['little'] },
  73: { g: ['l:4', 'k:3', 'o:16'], ph: ['ph:Getting help and understanding', 'nv:When you don\'t understand', 'nv:Tags in conversation', 'nv:Agreeing and disagreeing'], q: ['little'] },
  82: { g: ['o:16', 'k:2', 'k:7', 'v:past', 'v:done', 't'], ph: ['nv:Everyday sayings'], q: ['link', 'pv:past', 'pv:done'] },
  86: { g: ['k:3'], ph: ['ph:Dutch idioms and sayings', 'ph:Everyday expressions and slang', 'nv:A bit of irony'] },
  89: { g: ['o:12', 'e:fixed'], ph: ['ph:Dutch life and culture', 'nv:Stack them: maar even … hoor'], q: ['er'] },
  100: { g: ['k:4', 'k:2', 'o:11', 'k:7'], ph: [], q: ['link'] },
  105: { g: ['l:4', 'o:16', 'e:prep', 'p'], ph: ['ph:Feelings and opinions'], q: ['er:prep', 'little'] },
  111: { g: ['v:er', 'v:modal', 'v:alt', 't', 'e:sub', 'e:prep', 'p'], ph: [], q: ['pv', 'er'] },
  115: { g: ['k:4', 'k:8'], ph: ['ph:Dutch idioms and sayings'], q: ['link'] }
};
const UNITS = MT_UNITS.slice().sort((a, b) => a[0] - b[0]).map((u, i, arr) => {
  const m = u[1].match(/^(Unit \d+) · (.+)$/) || [null, 'Unit ' + (i + 1), u[1]];
  return { i, s: u[0], e: i + 1 < arr.length ? arr[i + 1][0] : MT.length, n: m[1], name: m[2], lv: u[2] || (i < 5 ? 'A1' : i < 10 ? 'A2' : 'B1'), c: COURSE[u[0]] || { g: [], ph: [] } };
});
const unitOf = (li) => UNITS.find(u => li >= u.s && li < u.e) || UNITS[0];
const lessonDone = (i) => !!(mtProg[i] && mtProg[i].done);
const unitDone = (u) => { let n = 0; for (let i = u.s; i < u.e; i++) if (lessonDone(i)) n++; return n; };
const allDone = () => MT.every((_, i) => lessonDone(i));
const userLevel = () => { const l = lsGet('woordje.level', ''); return LEVELS.includes(l) ? l : unitOf(mtNext()).lv; };

/* ---- Streak and weak spots ---- */
const dayStr = (d) => d.toLocaleDateString('en-CA');
function dayMark() { const d = lsGet('woordje.days', []), t = dayStr(new Date()); if (d[d.length - 1] !== t) { d.push(t); lsSet('woordje.days', d.slice(-400)); } }
function streak() {
  const set = new Set(lsGet('woordje.days', [])); const d = new Date(); let n = 0;
  if (!set.has(dayStr(d))) d.setDate(d.getDate() - 1);
  while (set.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const qKey = (it) => (it.u || it.g || it.en) + '|' + (Array.isArray(it.ok) ? it.ok[0] : it.ok);
let weak = lsGet('woordje.weak', {});
window.weakMark = (it, good) => {
  const k = qKey(it);
  if (good) { if (weak[k]) { weak[k]--; if (!weak[k]) delete weak[k]; } } else weak[k] = Math.min(3, (weak[k] || 0) + 1);
  lsSet('woordje.weak', weak); dayMark();
};
const allQ = () => LKQ.concat(ERQ, PVQ);
const weakList = () => allQ().filter(x => weak[qKey(x)]);
{ const _rate = rate; rate = function (r) { dayMark(); return _rate(r); }; }
{ const _done = mtDone; mtDone = function () { dayMark(); return _done(); }; }

/* ---- Navigation core ---- */
let navReturn = 'home', navTab = 'home';
const curView = () => (document.querySelector('.view:not([hidden])') || {}).id || 'home';
const _navShow = show;
show = function (id) {
  if (id === 'home' && navReturn !== 'home') id = navReturn;
  _navShow(id);
  if (HUBS.includes(id)) { navTab = id; navReturn = id; }
  navMark(); navRender(id);
};
function navGo(hub) { navReturn = hub; navTab = hub; show(hub); }
function navOpen(fn) { const from = curView(); navReturn = from; fn(); if (curView() !== from && !HUBS.includes(curView())) navReturn = from; }
function navMark() { document.querySelectorAll('#tabbar button').forEach(b => { if (b.dataset.tab === navTab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); }
function navRender(id) {
  if (id === 'home') { renderToday(); renderPracticeHome(); }
  else if (id === 'explore') { if (typeof EW_SECS !== 'undefined') { const t = ewTotals(); $('#ewCountLib').textContent = 'Listen and repeat one pattern while the words change · ' + EW_SECS.length + ' sections, ' + t.stuck + ' of ' + t.pats + ' patterns stuck'; } }
  else if (id === 'cat') renderCat();
  else if (id === 'readHub') renderHome();
  else if (id === 'me') renderMe();
  else if (id === 'unit') { if (navLesson) renderPathLesson(); else if (navUnit != null) renderUnit(navUnit); }
  else if (id === 'saved') renderSaved();
}
$('#tabbar').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.tab === 'explore' && navTab === 'explore') { $('#libQ').value = ''; libSearch(); } navGo(b.dataset.tab); };

/* ---- Opening things ---- */
function openLesson(i) { show('mt'); mtOpen(i); mtS.fromNav = true; }
function openUnitCheck(u) { show('mt'); mtReview([u.s, u.e]); mtS.fromNav = true; }
function openGrammar(tab) { $('#btnGrammar').onclick(); $('#gTabs [data-gt=' + tab + ']').click(); }
function scrollToTitle(box, title, open) {
  requestAnimationFrame(() => {
    const h = [...document.querySelectorAll(box + ' h3')].find(x => x.textContent.startsWith(title)); if (!h) return;
    const card = h.closest('details, section, .gcard') || h;
    if (open && card.tagName === 'DETAILS') card.open = true;
    card.scrollIntoView({ block: 'start' });
  });
}
function refInfo(r) {
  const i = r.indexOf(':'), k = i < 0 ? r : r.slice(0, i), a = i < 0 ? '' : r.slice(i + 1);
  switch (k) {
    case 'o': return { t: ORDER[+a].t, c: 'Word order', lv: LV_ORDER[+a] };
    case 'p': return { t: 'Pronouns: ik, mij, mijn, zich…', c: 'Pronouns' };
    case 'e': { const j = ER_JOBS.find(x => x.id === a); return j ? { t: 'Er: ' + j.t, c: 'Er · job ' + j.n, lv: j.lv } : { t: 'Everyday expressions with er', c: 'Er', lv: 'A2' }; }
    case 'v': { const s = PV_STEPS.find(x => x.id === a); return s ? { t: 'Passive: ' + s.t, c: 'Passive · step ' + s.n, lv: s.lv } : PV_EXTRA[a]; }
    case 'k': return { t: LINK[+a].t, c: 'Linking words', lv: LINK[+a].lv };
    case 'l': return { t: LITTLE[+a].t, c: 'Little words', lv: LITTLE[+a].lv };
    case 't': return { t: 'Tenses and the passive', c: 'Verbs · cheat sheet' };
    case 'ph': { const c = PH_CATS.find(x => x.name === a); return { t: a, c: 'Everyday phrases' + (c ? ' · ' + c.n : '') }; }
    case 'nv': return { t: a, c: 'Sound natural' };
    case 'ew': { const s = EW_SECS.find(x => x.id === a); return s ? { t: 'Earworms: ' + s.name, c: 'Earworms · ' + s.topic, lv: s.lv } : { t: 'Earworms', c: 'Practice' }; }
    case 'st': return { t: a, c: 'Slang & sayings' };
    case 'cf': return { t: cfTitle(CF.find(g => g.id === a)), c: 'Easily confused', lv: CF.find(g => g.id === a).lv };
  }
  return { t: r, c: '' };
}
function openRef(r) {
  const i = r.indexOf(':'), k = i < 0 ? r : r.slice(0, i), a = i < 0 ? '' : r.slice(i + 1);
  if (k === 'o') { openGrammar('order'); scrollToTitle('#gOrder', (+a + 1) + '. ' + ORDER[+a].t); }
  else if (k === 'p') openGrammar('pron');
  else if (k === 'e') { openGrammar('er'); renderEr(a === 'fixed' ? '' : a); if (a === 'fixed') scrollToTitle('#gEr', 'Everyday expressions'); }
  else if (k === 'v') { openGrammar('pv'); renderPv(a); }
  else if (k === 'k' || k === 'l') { lkSub = k === 'k' ? 'link' : 'little'; openGrammar('link'); renderLink(); scrollToTitle('#gLink', (k === 'k' ? LINK : LITTLE)[+a].t); }
  else if (k === 't') { show('verbs'); renderChips(); $('#vTabs button[data-vt=tenses]').click(); }
  else if (k === 'ph') { phState.cat = a; phState.term = ''; phState.fromMenu = false; const q = $('#phSearch'); if (q) q.value = ''; show('phrases'); phHead(); phList(); }
  else if (k === 'nv') { show('native'); nvGo('nv:' + a, true); }
  else if (k === 'ew') openEw(a);
  else if (k === 'st') { show('native'); nvGo('st:' + a, true); }
  else if (k === 'cf') { show('confused'); cfGo(a, true); }
}

/* ---- Quizzes inside Practice ---- */
const PV_EXTRA = { become: { t: 'Worden: "become" or passive?', c: 'Passive', lv: 'A2' }, alt: { t: 'Passive or not? How people really say it', c: 'Passive', lv: 'B1' }, fixed: { t: 'Everyday passive phrases', c: 'Passive', lv: 'A2' } };
const ER_LV = { sub: 'A1', place: 'A2', qty: 'A2', fixed: 'A2', prep: 'B1' };
function qPool(p) {
  if (p === 'er') return ERQ;
  if (p.startsWith('er:')) return ERQ.filter(x => x.j === p.slice(3));
  if (p === 'pv') return PVQ;
  if (p.startsWith('pv:')) return PVQ.filter(x => x.j === p.slice(3));
  if (p === 'link') return LKQ.filter(x => x.s !== 'l');
  if (p === 'little') return LKQ.filter(x => x.s === 'l');
  return [];
}
const qName = { er: 'Er quiz', link: 'Linking words quiz', little: 'Little words quiz', 'er:sub': 'Er quiz · job 1', 'er:place': 'Er quiz · job 2', 'er:qty': 'Er quiz · job 3', 'er:prep': 'Er quiz · job 4', pv: 'Passive quiz' };
PV_STEPS.forEach(s => { qName['pv:' + s.id] = 'Passive quiz · step ' + s.n; });
function qMake(pool, n) {
  const by = (f) => lkShuf(pool.filter(f));
  const pick = lkShuf([...by(x => x.u).slice(0, 3), ...by(x => x.g).slice(0, 4), ...by(x => !x.u && !x.g && !x.start).slice(0, 3), ...by(x => x.start).slice(0, 3)]);
  return pick.slice(0, n || 10);
}
function pqStart(make, title, doneKey) {
  const list = make(); if (!list.length) return toast('Nothing to practise here yet.');
  show('pq'); $('#pqTitle').textContent = title;
  Object.assign(lkQ, { lesson: null, doneKey: doneKey || null, host: $('#pqBody'), er: true, erJob: '', q: list, i: 0, right: 0, again: () => pqStart(make, title, doneKey), onBack: () => show('home') });
  lkAsk();
}
$('#pqBack').onclick = () => show('home');
function mixList() {
  const L = LEVELS.indexOf(userLevel());
  const er = ERQ.filter(x => LEVELS.indexOf(ER_LV[x.j] || 'A2') <= Math.max(L, 0));
  const little = qPool('little'), link = qPool('link');
  const pv = PVQ.filter(x => LEVELS.indexOf(PV_LV[x.j]) <= Math.max(L, 0));
  return lkShuf([...qMake(er, pv.length ? 3 : 4), ...qMake(pv, 2), ...qMake(little, 3), ...qMake(L >= 1 ? link : little, 3)].filter((x, i, a) => a.indexOf(x) === i)).slice(0, 10);
}
const startMix = () => pqStart(mixList, '5-minute mix');
const startWeak = () => pqStart(() => lkShuf(weakList()).slice(0, 10), 'Weak spots');
const startPool = (p) => pqStart(() => qMake(qPool(p)), qName[p] || 'Quiz');

/* ---- Small builders ---- */
function hubRow(title, sub, onClick, ico, icls) {
  const b = mtEl('button', 'hrow');
  if (ico) { const t = mtEl('span', 'tico ' + (icls || 'phr')); t.innerHTML = ico; b.append(t); }
  const tw = mtEl('span', 'tw'); tw.append(mtEl('b', null, title), mtEl('span', null, sub)); b.append(tw);
  b.insertAdjacentHTML('beforeend', CHEV); b.onclick = onClick; return b;
}
function uLink(title, sub, onClick, lv) {
  const b = mtEl('button', 'ulink'); const tw = mtEl('span', 'tw'); const tb = mtEl('b', null, title); if (lv) tb.append(lvlTag(lv));
  tw.append(tb, mtEl('span', null, sub)); b.append(tw); b.insertAdjacentHTML('beforeend', CHEV); b.onclick = onClick; return b;
}
function progBar(done, total, label) {
  const pr = mtEl('div', 'vprog'); const bar = mtEl('div', 'vbar'); const fill = document.createElement('i'); fill.style.width = (total ? 100 * done / total : 0) + '%';
  bar.append(fill); pr.append(bar, mtEl('small', null, label || done + ' / ' + total)); return pr;
}
function levelStats() {
  return LEVELS.map(l => { const us = UNITS.filter(u => u.lv === l); const tot = us.reduce((s, u) => s + u.e - u.s, 0), done = us.reduce((s, u) => s + unitDone(u), 0); return { l, tot, done }; });
}
function levelBars() {
  const box = mtEl('div', 'lvrows');
  for (const s of levelStats()) { const r = mtEl('div', 'lvrow'); r.append(lvlTag(s.l)); const bar = progBar(s.done, s.tot, ''); bar.lastChild.remove(); r.append(bar, mtEl('small', null, s.done + ' / ' + s.tot)); box.append(r); }
  return box;
}
const savedCount = () => phSaved.size + nvStars.size + stSaved.size + (typeof ewSavedMap !== 'undefined' ? Object.keys(ewSavedMap).length : 0);

/* ---- Today ---- */
function continueCard(compact) {
  const c = mtEl('div', 'tdcont');
  if (allDone()) {
    c.append(mtEl('div', 'eyebrow', 'Course complete'), mtEl('h2', null, 'You finished all ' + MT.length + ' lessons!'), mtEl('p', null, 'Keep it fresh with the daily review and the 5-minute mix.'));
    return c;
  }
  const i = mtNext(), u = unitOf(i), d = unitDone(u);
  c.append(mtEl('div', 'eyebrow', (mtProg[i] || d ? 'Continue' : 'Start') + ' · ' + u.lv + ' · ' + u.n), mtEl('h2', null, MT[i].t), mtEl('p', null, u.name + ' · lesson ' + (i - u.s + 1) + ' of ' + (u.e - u.s)));
  if (!compact) c.append(progBar(d, u.e - u.s, d + ' / ' + (u.e - u.s) + ' in this unit'));
  const btns = mtEl('div', 'btns');
  const go = mtEl('button', 'btn', 'Continue'); go.onclick = () => navOpen(() => openLesson(i));
  const un = mtEl('button', 'linkbtn', 'Open unit'); un.onclick = () => navOpen(() => openUnit(u.i));
  btns.append(go, un); c.append(btns); return c;
}
/* ---- Lesson of the day: a random lesson at or below your level, the same all day, with a reroll ---- */
function dayPick(reroll) {
  const today = dayStr(new Date()), saved = lsGet('woordje.pick', {});
  const L = LEVELS.indexOf(userLevel()), next = allDone() ? -1 : mtNext();
  const pool = MT.map((_, i) => i).filter(i => i !== next && LEVELS.indexOf(unitOf(i).lv) <= L);
  if (!pool.length) return -1;
  if (!reroll && saved.day === today && pool.includes(saved.i)) return saved.i;
  const week = Date.now() - 7 * 864e5;
  const hist = (saved.hist || []).slice(-6);
  const fresh = pool.filter(i => !(mtProg[i] && mtProg[i].at > week) && i !== saved.i && !hist.includes(i));
  const from = fresh.length ? fresh : pool.filter(i => i !== saved.i);
  const i = reroll ? from[Math.floor(Math.random() * from.length)] : dayShuffle(from, 7)[0];
  if (saved.day !== today && saved.i != null) hist.push(saved.i);
  lsSet('woordje.pick', { day: today, i, hist: hist.slice(-6) }); return i;
}
function renderToday() {
  const h = new Date().getHours();
  $('#tdHello').textContent = h < 12 ? 'Goedemorgen!' : h < 18 ? 'Goedemiddag!' : 'Goedenavond!';
  const st = streak();
  $('#tdEyebrow').textContent = new Date().toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#tdSub').textContent = 'Level ' + userLevel() + (st ? ' · 🔥 ' + st + (st === 1 ? ' day' : ' days') + ' in a row' : ' · Do one thing today to start a streak');
  const cont = $('#tdContinue'); cont.textContent = ''; cont.append(continueCard());
  updateDue();
}
function toCourse() { navGo('explore'); }
/* Library has two parts. Practice: the course in three paths (Sentences, Words, Grammar) with its drills.
   Explore by yourself: everything to browse. Back from either goes to Library; Back from deeper goes to them. */
const CATS = {
  s: { t: 'Sentences', intro: 'Build sentences out loud, one lesson at a time.' },
  w: { t: 'Words', intro: 'Phrases, everyday reactions and slang, one topic per lesson.' },
  g: { t: 'Grammar', intro: 'How Dutch works, one idea per lesson: read it, then practise it.' }
};
function openPractice(p) { if (p) { coursePath = p; lsSet('woordje.path', p); } navReturn = 'home'; show('cat'); navReturn = 'cat'; window.scrollTo(0, 0); }
function openExplore() { navReturn = 'home'; show('explore'); navReturn = 'explore'; window.scrollTo(0, 0); }
document.querySelectorAll('[data-subback]').forEach(b => { b.onclick = () => navGo('home'); });
$('#exReview').onclick = () => navOpen(() => $('#btnReview').click());
function renderCat() {
  const ps = $('#lnPaths'); ps.textContent = '';
  for (const k of ['s', 'w', 'g']) {
    const st = pathStats(k), b = mtEl('button', 'learning', CATS[k].t); b.append(mtEl('small', null, st.d + ' / ' + st.n + ' done'));
    b.setAttribute('aria-pressed', k === coursePath); b.onclick = () => { coursePath = k; lsSet('woordje.path', k); renderCat(); }; ps.append(b);
  }
  $('#catIntro').textContent = CATS[coursePath].intro;
  renderLearn(); renderCatMore(coursePath);
}

/* ---- Learn ---- */
let learnLv = null, navUnit = null;
/* ---- Course paths: Sentences (the speaking lessons), Words and Grammar. Every lesson: learn, practise, mark done ---- */
let cDone = lsGet('woordje.done', {}), navLesson = null;
const cIsDone = (k) => k.startsWith('s:') ? lessonDone(+k.slice(2)) : !!cDone[k];
window.cSetDone = function (k, on) {
  if (k.startsWith('s:')) { const i = +k.slice(2); if (on) mtProg[i] = Object.assign({}, mtProg[i], { done: 1, at: Date.now() }); else if (mtProg[i]) delete mtProg[i].done; lsSet('woordje.mt', mtProg); }
  else { if (on) cDone[k] = Date.now(); else delete cDone[k]; lsSet('woordje.done', cDone); }
  if (on) dayMark();
};
window.cDoneBtn = function (k, after) {
  const on = cIsDone(k), b = mtEl('button', 'btn cdone' + (on ? ' on' : ''), on ? '✓ Done · tap to undo' : 'Mark as done');
  b.onclick = () => { cSetDone(k, !cIsDone(k)); toast(cIsDone(k) ? 'Marked as done.' : 'Marked as not done.'); after(); };
  return b;
};
let cPaths = null;
function coursePaths() {
  if (cPaths) return cPaths;
  const W = [], G = [];
  W.push({ name: 'Everyday phrases', items: PH_CATS.map(c => ({ k: 'w:ph:' + c.name, t: c.name, sub: c.n + ' phrases', ref: 'ph:' + c.name, pool: () => PHRASES.filter(p => p.cat === c.name).map(p => ({ en: p.en, nl: p.nl })) })) });
  W.push({ name: 'Sound natural', items: NATIVE_EXP.map(c => ({ k: 'w:nv:' + c.t, t: c.t, sub: 'Everyday reactions', ref: 'nv:' + c.t, pool: () => nvIndex().filter(x => x.src === c.t && x.en).map(x => ({ en: x.en, nl: nvClean(x.nl) })) })) });
  W.push({ name: 'Slang & sayings', items: ST_CATS.map(c => ({ k: 'w:st:' + c.name, t: c.name, sub: c.n + ' expressions', ref: 'st:' + c.name, pool: () => STREET.filter(p => p.cat === c.name && !(stState.clean && p.rude)).map(p => ({ en: p.fig, nl: p.nl })) })) });
  G.push({ name: 'Word order', items: ORDER.map((o, i) => ({ k: 'g:o:' + i, t: o.t, lv: LV_ORDER[i], ref: 'o:' + i })) });
  G.push({ name: 'Pronouns', items: [{ k: 'g:p', t: 'Pronouns: ik, mij, mijn, zich…', ref: 'p' }] });
  G.push({ name: 'Er', items: ER_JOBS.map(j => ({ k: 'g:e:' + j.id, t: 'Job ' + j.n + ': ' + j.name, lv: j.lv, sub: j.gist, ref: 'e:' + j.id, quiz: 'er:' + j.id })) });
  G.push({ name: 'Passive', items: PV_STEPS.map(s => ({ k: 'g:v:' + s.id, t: 'Step ' + s.n + ': ' + s.name, lv: s.lv, sub: s.gist, ref: 'v:' + s.id, quiz: 'pv:' + s.id })) });
  G.push({ name: 'Linking words', items: LINK.map((c, i) => ({ k: 'g:k:' + i, t: c.t, lv: c.lv, ref: 'k:' + i, quiz: 'link' })) });
  G.push({ name: 'Little words', items: LITTLE.map((c, i) => ({ k: 'g:l:' + i, t: c.t, lv: c.lv, ref: 'l:' + i, quiz: 'little' })) });
  G.push({ name: 'Verbs and tenses', items: [{ k: 'g:t', t: 'Tenses and the passive', ref: 't' }, { k: 'g:vb', t: 'Verb forms: 300 verbs', sub: 'Present, past and perfect', learn: () => $('#btnVerbs').onclick() }] });
  cPaths = { w: W, g: G }; return cPaths;
}
function wordQs(pool) {
  return lkShuf(pool.slice()).slice(0, 10).map(x => ({ en: x.en, ok: x.nl, o: lkShuf(pool.filter(y => y.nl !== x.nl)).slice(0, 3).map(y => y.nl) }));
}
function pathStats(p) {
  if (p === 's') { const d = MT.filter((_, i) => lessonDone(i)).length; return { d, n: MT.length }; }
  let d = 0, n = 0; for (const g of coursePaths()[p]) for (const L of g.items) { n++; if (cIsDone(L.k)) d++; }
  return { d, n };
}
function openPathLesson(p, gi, ii) { navUnit = null; navLesson = [p, gi, ii]; show('unit'); renderPathLesson(); window.scrollTo(0, 0); }
function renderPathLesson() {
  const [p, gi, ii] = navLesson, grp = coursePaths()[p][gi], L = grp.items[ii], box = $('#unBody'); box.textContent = '';
  $('#unTitle').textContent = grp.name;
  const head = mtEl('div', 'gcard'); const t = mtEl('h3', null, L.t); if (L.lv) t.append(lvlTag(L.lv)); head.append(t);
  head.append(mtEl('p', 'grule', (p === 'w' ? 'Words' : 'Grammar') + ' · lesson ' + (ii + 1) + ' of ' + grp.items.length + (L.sub ? ' · ' + L.sub : '')));
  box.append(head);
  const step = (n, title) => { const s = mtEl('div', 'ustep'); s.append(mtEl('span', 'n', String(n)), mtEl('b', null, title)); box.append(s); };
  step(1, 'Learn');
  const l = mtEl('div', 'ulist');
  l.append(uLink(p === 'w' ? 'Read and listen' : 'Read the explanation', p === 'w' ? 'Tap a phrase to hear it' : 'With examples you can hear', () => navOpen(() => L.learn ? L.learn() : openRef(L.ref))));
  box.append(l);
  const make = p === 'w' ? () => wordQs(L.pool()) : L.quiz ? () => qMake(qPool(L.quiz), 10) : null;
  if (make && make().length) {
    step(2, 'Practise');
    const q = mtEl('div', 'ulist');
    q.append(uLink('Practise this lesson', 'Answer freely. Stuck? Tap Hint. Score 70% and it is marked done', () => navOpen(() => pqStart(make, L.t, L.k))));
    box.append(q);
  }
  box.append(cDoneBtn(L.k, renderPathLesson));
  let nx = null;
  if (ii + 1 < grp.items.length) nx = [gi, ii + 1]; else if (gi + 1 < coursePaths()[p].length) nx = [gi + 1, 0];
  if (nx) { const N = coursePaths()[p][nx[0]].items[nx[1]]; const b = mtEl('button', 'btn primary', 'Next: ' + N.t); b.style.marginTop = '10px'; b.onclick = () => openPathLesson(p, nx[0], nx[1]); box.append(b); }
}
let coursePath = lsGet('woordje.path', 's');
function renderLearn() {
  $('#lnLevels').hidden = coursePath !== 's';
  if (coursePath !== 's') return renderPathList(coursePath);
  const lv = learnLv || userLevel();
  const seg = $('#lnLevels'); seg.textContent = '';
  const lst = levelStats(); for (const l of LEVELS) { const st = lst.find(x => x.l === l); const b = mtEl('button', 'learning', l + (st.done ? ' · ' + Math.round(100 * st.done / st.tot) + '%' : '')); b.setAttribute('aria-pressed', l === lv); b.onclick = () => { learnLv = l; renderLearn(); }; seg.append(b); }
  const box = $('#lnBody'); box.textContent = '';
  box.append(mtEl('p', 'grule', LEVEL_INFO[lv]));
  const next = allDone() ? -1 : mtNext();
  for (const u of UNITS.filter(x => x.lv === lv)) {
    const d = unitDone(u), tot = u.e - u.s, now = next >= u.s && next < u.e;
    const c = mtEl('button', 'ucard' + (d === tot ? ' done' : now ? ' now' : ''));
    const h = mtEl('div', 'uhead'); h.append(mtEl('b', null, u.name), mtEl('span', 'ust', d === tot ? '✓ Done' : now ? 'Now' : d ? 'Started' : u.n));
    const parts = [tot + ' lessons']; if (u.c.g.length) parts.push(u.c.g.length + ' grammar'); if (u.c.ph.length) parts.push(u.c.ph.length + ' phrase sets'); if (u.c.q && u.c.q.length) parts.push('quiz');
    c.append(h, mtEl('small', 'grule', u.n + ' · ' + parts.join(' · ')), progBar(d, tot));
    c.lastChild.previousSibling.style.margin = '0';
    c.onclick = () => navOpen(() => openUnit(u.i));
    box.append(c);
  }
}
function renderPathList(p) {
  const box = $('#lnBody'); box.textContent = '';
    coursePaths()[p].forEach((g, gi) => {
    const d = g.items.filter(L => cIsDone(L.k)).length;
    const det = mtEl('details', 'lnmore'); const sm = mtEl('summary', null, g.name + ' '); sm.append(mtEl('small', null, d + ' / ' + g.items.length)); det.append(sm);
    if (navLesson && navLesson[0] === p && navLesson[1] === gi) det.open = true;
    const ls = mtEl('div', 'ulist');
    g.items.forEach((L, ii) => {
      const on = cIsDone(L.k), row = mtEl('button', 'mtrow' + (on ? ' done' : ''));
      const tx = mtEl('span', 'mttx'); const tb = mtEl('b', null, L.t); if (L.lv) tb.append(lvlTag(L.lv)); tx.append(tb); if (L.sub) tx.append(mtEl('small', null, L.sub));
      row.append(mtEl('span', 'mtn', on ? '✓' : String(ii + 1)), tx); row.onclick = () => navOpen(() => openPathLesson(p, gi, ii)); ls.append(row);
    });
    det.append(ls); box.append(det);
  });
}
function openUnit(i) { navLesson = null; navUnit = i; show('unit'); renderUnit(i); }
function renderUnit(i) {
  const u = UNITS[i], box = $('#unBody'); box.textContent = '';
  $('#unTitle').textContent = u.n;
  const head = mtEl('div', 'gcard'); const t = mtEl('h3', null, u.name); t.append(lvlTag(u.lv)); head.append(t);
  const d = unitDone(u); head.append(progBar(d, u.e - u.s, d + ' / ' + (u.e - u.s) + ' lessons'));
  box.append(head);
  const step = (n, title) => { const s = mtEl('div', 'ustep'); s.append(mtEl('span', 'n', String(n)), mtEl('b', null, title)); box.append(s); };
  let n = 1;
  step(n++, 'Speak');
  const ls = mtEl('div', 'ulist');
  for (let k = u.s; k < u.e; k++) {
    const p = mtProg[k], row = mtEl('button', 'mtrow' + (p && p.done ? ' done' : ''));
    const tx = mtEl('span', 'mttx'); tx.append(mtEl('b', null, MT[k].t), mtEl('small', null, MT[k].steps.length + ' sentences · ' + MT[k].pieces.map(x => x[0]).slice(0, 3).join(', ')));
    row.append(mtEl('span', 'mtn', p && p.done ? '✓' : String(k - u.s + 1)), tx);
    row.onclick = () => navOpen(() => openLesson(k)); ls.append(row);
  }
  box.append(ls);
  if (u.c.g.length) {
    step(n++, 'Why it works');
    const g = mtEl('div', 'ulist');
    for (const r of u.c.g) { const f = refInfo(r); g.append(uLink(f.t, 'How Dutch works · ' + f.c, () => navOpen(() => openRef(r)), f.lv)); }
    box.append(g);
  }
  if (u.c.ph.length) {
    step(n++, 'Phrases for this unit');
    const g = mtEl('div', 'ulist');
    for (const r of u.c.ph) { const f = refInfo(r); g.append(uLink(f.t, f.c, () => navOpen(() => openRef(r)))); }
    box.append(g);
  }
  step(n++, 'Check yourself');
  const q = mtEl('div', 'ulist');
  q.append(uLink('Unit check: speak 15 sentences', 'Sentences from every lesson in this unit, shuffled', () => navOpen(() => openUnitCheck(u))));
  for (const p of (u.c.q || [])) q.append(uLink(qName[p] || 'Quiz', '10 quick questions', () => navOpen(() => startPool(p))));
  box.append(q);
  if (i + 1 < UNITS.length) { const nx = mtEl('button', 'btn', 'Next: ' + UNITS[i + 1].n + ' · ' + UNITS[i + 1].name); nx.style.marginTop = '18px'; nx.onclick = () => openUnit(i + 1); box.append(nx); }
}
$('#unBack').onclick = toCourse;

/* ---- Practice ---- */
const I = {
  rv: '<svg class="icon" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></svg>',
  mic: '<svg class="icon" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  chat: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  ear: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
  card: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h6M7 14h10"/></svg>'
};
function renderCatMore(p) {
  const box = $('#catMore'); box.textContent = '';
  const group = (title, rows) => { box.append(mtEl('h2', 'hsect', title)); const g = mtEl('div', 'hgroup'); rows.filter(Boolean).forEach(r => g.append(r)); box.append(g); return g; };
  if (p === 's') {
    const doneN = MT.filter((_, i) => lessonDone(i)).length, pi = dayPick();
    group('Drills', [
      pi >= 0 ? hubRow(MT[pi].t, 'Lesson of the day' + (lessonDone(pi) ? ' (review)' : '') + ' · ' + unitOf(pi).lv + ' · ' + unitOf(pi).name, () => navOpen(() => openLesson(pi)), I.mic, 'phr') : null,
      hubRow('Earworms', 'Say a sentence pattern until it sticks', () => navOpen(() => openEw()), EW_ICON, 'ewl'),
      hubRow('Sentence review', doneN ? '15 sentences from lessons you did' : 'Finish a lesson first', () => { if (!doneN) return toast('Finish a lesson first.'); navOpen(() => { show('mt'); mtReview(); mtS.fromNav = true; }); }, I.rv, 'mt'),
      hubRow('Hands-free listening', 'English, pause, Dutch. For walks and commutes', () => navOpen(() => { openLesson(mtNext()); mtListen(); }), I.ear, 'phr'),
      hubRow('What would you say?', 'Real situations: react like a local', () => navOpen(() => { show('native'); nvGo('pr', true); nvPrStart('sit'); }), I.chat, 'nat')
    ]);
  } else if (p === 'w') {
    group('Drills', [
      hubRow('Phrase flashcards', 'Hide the English, test yourself', () => navOpen(() => { $('#btnPhrases').click(); phGo('all'); if (!phState.test) $('#phTest').click(); }), I.card, 'phr'),
      hubRow('Slang flashcards', 'Hide the meaning, test yourself', () => navOpen(() => { show('native'); nvGo('st:all', true); if (!stState.test) $('#stTest').click(); }), I.card, 'st')
    ]);
  } else {
    const wl = weakList().length;
    group('Drills', [
      hubRow('5-minute mix', '10 quick questions at ' + userLevel() + ': er, word order, little words' + (LEVELS.indexOf(userLevel()) ? ', passive' : ''), () => navOpen(startMix), '<svg class="icon" viewBox="0 0 24 24"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>', 'mt'),
      wl ? hubRow('Weak spots', wl + (wl === 1 ? ' question' : ' questions') + ' you missed before', () => navOpen(startWeak), null) : null,
      hubRow('Verb forms', 'Present, past and perfect of 300 verbs', () => navOpen(() => $('#btnVerbs').onclick()), I.rv, 'verbs')
    ]);
    const more = mtEl('details', 'lnmore'); more.append(mtEl('summary', null, 'Quiz one topic'));
    const gr = mtEl('div', 'hgroup');
    gr.append(hubRow('Er · all four jobs', 'There is, there, of them, with it', () => navOpen(() => startPool('er')), null));
    gr.append(hubRow('Passive', 'wordt gemaakt, is gemaakt, door, er wordt…', () => navOpen(() => startPool('pv')), null));
    gr.append(hubRow('Linking words', 'omdat, want, daarom, als, zou…', () => navOpen(() => startPool('link')), null));
    gr.append(hubRow('Little words', 'al, nog, bijna, even, gewoon…', () => navOpen(() => startPool('little')), null));
    more.append(gr); box.append(more);
  }
}

/* ---- Library: one search across everything ---- */
let libIdx = null, libReg = 'All', libLimit = 40, libDict = 4, libT = 0;
function libIndex() {
  if (libIdx) return libIdx;
  const ph = [], gr = [], ls = [], vb = [];
  for (const p of PHRASES) ph.push({ reg: 'Everyday', nl: p.nl, en: p.en, sub: p.cat });
  for (const x of nvIndex()) ph.push({ reg: 'Natural', nl: x.nl, en: x.en, sub: x.src });
  for (const x of STREET) ph.push({ reg: 'Slang', nl: x.nl, en: x.fig, sub: x.cat });
  ORDER.forEach((o, i) => gr.push({ t: o.t, c: 'Word order', r: 'o:' + i, k: o.t + ' ' + (o.r || '') }));
  gr.push({ t: 'Pronouns', c: 'Pronouns', r: 'p', k: 'pronouns ik mij mijn jij jou jouw hij hem zijn zij haar wij ons onze zich u uw hun hen ' + PRON_NOTES.map(x => x.join(' ')).join(' ') });
  for (const j of ER_JOBS) gr.push({ t: 'Er: ' + j.t, c: 'Er · job ' + j.n, r: 'e:' + j.id, k: 'er ' + j.t + ' ' + j.idea + ' ' + (j.forms || []).map(x => x[0]).join(' ') });
  for (const s of PV_STEPS) gr.push({ t: 'Passive: ' + s.t, c: 'Passive · step ' + s.n, r: 'v:' + s.id, k: 'passive passief lijdende vorm worden wordt werd ' + s.t + ' ' + s.idea + ' ' + s.groups.map(g => g.ex.map(e => e[0] + ' ' + e[1]).join(' ')).join(' ') });
  for (const id in PV_EXTRA) gr.push({ t: PV_EXTRA[id].t, c: 'Passive', r: 'v:' + id, k: 'passive worden ' + (id === 'fixed' ? PV_FIXED : id === 'alt' ? PV_ALT : PV_BECOME).map(e => e.join(' ')).join(' ') });
  gr.push({ t: 'Everyday expressions with er', c: 'Er', r: 'e:fixed', k: 'er ' + ER_FIXED.map(x => x[0].replace(/[\[\]]/g, '')).join(' ') });
  LINK.forEach((x, i) => gr.push({ t: x.t, c: 'Linking words', r: 'k:' + i, k: x.t + ' ' + x.r + ' ' + x.w.map(w => w.join(' ')).join(' ') }));
  LITTLE.forEach((x, i) => gr.push({ t: x.t, c: 'Little words', r: 'l:' + i, k: x.t + ' ' + x.r + ' ' + x.w.map(w => w.join(' ')).join(' ') + ' ' + (x.steps || []).map(st => st.rows.map(r => r.join(' ')).join(' ')).join(' ') }));
  CF.forEach(g => gr.push({ t: cfTitle(g), c: 'Easily confused', r: 'cf:' + g.id, k: g.t + ' ' + g.w.map(w => w.nl + ' ' + w.en).join(' ') }));
  gr.push({ t: 'Tenses and the passive', c: 'Verbs · cheat sheet', r: 't', k: 'tenses tense passive present past perfect future would worden zou zal hebben zijn ' + TENSE_SHEET.map(g => g.t).join(' ') });
  if (typeof EW_SECS !== 'undefined') for (const s of EW_SECS) gr.push({ t: 'Earworms: ' + s.name, c: 'Earworms · ' + s.topic, r: 'ew:' + s.id, k: 'earworms pattern rhythm ' + s.name + ' ' + s.g + ' ' + s.pats.map(p => p.nl + ' ' + p.en + ' ' + p.fills.map(f => f.w.join(' ') + ' ' + f.gl.join(' ')).join(' ')).join(' ') });
  MT.forEach((L, i) => ls.push({ t: L.t, c: unitOf(i).n + ' · ' + unitOf(i).name, i, k: L.t + ' ' + L.pieces.map(p => p.join(' ')).join(' ') }));
  for (const v of VERBS) vb.push({ t: v.inf, c: v.en, k: v.inf + ' ' + v.en + ' ' + v.sg + ' ' + v.pl + ' ' + v.pp });
  const aa = Object.keys(AA).flatMap(set => AA[set].words.map(w => ({ t: w.nl, c: w.en, set, k: [w.nl, w.en, w.e, w.more, w.most].join(' ') })));
  for (const a of [ph, gr, ls, vb, aa]) for (const x of a) x.n = normA((x.nl || '') + ' ' + (x.en || '') + ' ' + (x.k || ''));
  return (libIdx = { ph, gr, ls, vb, aa });
}
function saveToggle(x, btn) {
  if (x.reg === 'Earworm') { const on = ewStar(x.nl, x.en); if (btn) btn.setAttribute('aria-pressed', on); return; }
  const set = x.reg === 'Everyday' ? phSaved : x.reg === 'Natural' ? nvStars : stSaved;
  if (set.has(x.nl)) set.delete(x.nl); else { set.add(x.nl); toast('Saved ★ It joins your daily review.'); }
  if (x.reg === 'Everyday') phSave(); else if (x.reg === 'Natural') { lsSet('woordje.nvStars', [...nvStars]); } else stSave();
  if (btn) btn.setAttribute('aria-pressed', set.has(x.nl));
  updateDue();
}
function phraseRow(x, withReg) {
  const row = mtEl('div', 'nvrow'); const tx = mtEl('button', 'nvtx');
  tx.onclick = () => speakNl(x.reg === 'Natural' ? nvClean(x.nl) : x.nl); tx.setAttribute('aria-label', 'Hear ' + x.nl);
  const b = mtEl('b'); if (withReg) b.append(mtEl('span', 'libreg ' + x.reg, x.reg)); b.append(x.nl);
  tx.append(b, mtEl('span', null, x.en)); if (x.sub) tx.append(mtEl('small', null, x.sub));
  const st = mtEl('button', 'phbtn star'); st.innerHTML = STAR_SVG;
  const set = x.reg === 'Earworm' ? { has: (k) => k in ewSavedMap } : x.reg === 'Everyday' ? phSaved : x.reg === 'Natural' ? nvStars : stSaved;
  st.setAttribute('aria-pressed', set.has(x.nl)); st.setAttribute('aria-label', 'Save'); st.onclick = () => saveToggle(x, st);
  row.append(tx, st); return row;
}
function libSearch() {
  const q = normA($('#libQ').value.trim()), res = $('#libRes'), reg = $('#libReg');
  $('#libMain').hidden = !!q; res.hidden = !q; reg.hidden = !q;
  if (!q) return;
  const X = libIndex(), m = (a) => a.filter(x => x.n.includes(q));
  const ph = m(X.ph), gr = m(X.gr), ls = m(X.ls), vb = m(X.vb), aa = m(X.aa);
  if (!dictData) dictLoad().then(d => { if (d) libSearch(); });
  const di = dictData ? dictSearch(q) : [];
  reg.textContent = '';
  for (const r of ['All', 'Everyday', 'Natural', 'Slang']) {
    const n = r === 'All' ? ph.length : ph.filter(x => x.reg === r).length;
    const b = mtEl('button', 'chip', r + ' '); b.append(mtEl('small', null, String(n))); b.setAttribute('aria-pressed', libReg === r);
    b.onclick = () => { libReg = r; libLimit = 40; libSearch(); }; reg.append(b);
  }
  res.textContent = '';
  if (!dictData && dictWait && !ph.length && !gr.length && !ls.length && !vb.length && !aa.length) { res.append(mtEl('div', 'empty', 'Looking in the dictionary…')); return; }
  if (!di.length && !ph.length && !gr.length && !ls.length && !vb.length && !aa.length) { res.append(mtEl('div', 'empty', 'Nothing found. Try a shorter word, in Dutch or English.')); return; }
  if (di.length) {
    res.append(mtEl('div', 'libgrp', 'Dictionary · ' + di.length)); const g = mtEl('div', 'ulist');
    for (const x of di.slice(0, libDict)) g.append(uLink(dictTitle(x.e), (x.f ? q + ': ' + dictForm(x) + '. ' : '') + x.e.s.slice(0, 2).join('; '), () => openSheet(x.e.w.toLowerCase())));
    res.append(g);
    if (di.length > libDict) { const more = mtEl('button', 'btn', 'More from the dictionary'); more.style.marginTop = '8px'; more.onclick = () => { libDict += 20; libSearch(); }; res.append(more); }
    const src = mtEl('p', 'grule', 'Meanings from Wiktionary, CC BY-SA.'); src.style.margin = '8px 2px 0'; res.append(src);
  }
  if (gr.length) { res.append(mtEl('div', 'libgrp', 'Grammar and word groups · ' + gr.length)); const g = mtEl('div', 'ulist'); for (const x of gr.slice(0, 8)) g.append(uLink(x.t, x.c, () => navOpen(() => openRef(x.r)))); res.append(g); }
  if (ls.length) { res.append(mtEl('div', 'libgrp', 'Lessons · ' + ls.length)); const g = mtEl('div', 'ulist'); for (const x of ls.slice(0, 6)) g.append(uLink(x.t, x.c, () => navOpen(() => openLesson(x.i)))); res.append(g); }
  const phF = libReg === 'All' ? ph : ph.filter(x => x.reg === libReg);
  if (phF.length) {
    res.append(mtEl('div', 'libgrp', 'Phrases · ' + phF.length));
    const g = mtEl('section', 'gcard'); for (const x of phF.slice(0, libLimit)) g.append(phraseRow(x, true)); res.append(g);
    if (phF.length > libLimit) { const more = mtEl('button', 'btn', 'Show more'); more.onclick = () => { libLimit += 60; libSearch(); }; res.append(more); }
  }
  if (vb.length) {
    res.append(mtEl('div', 'libgrp', 'Verbs · ' + vb.length)); const g = mtEl('div', 'ulist');
    for (const x of vb.slice(0, 6)) g.append(uLink(x.t, x.c, () => navOpen(() => { show('verbs'); renderChips(); $('#vTabs button[data-vt=browse]').click(); $('#vSearch').value = x.t; renderBrowse(); })));
    res.append(g);
  }
  if (aa.length) {
    res.append(mtEl('div', 'libgrp', 'Adjectives and adverbs · ' + aa.length)); const g = mtEl('div', 'ulist');
    for (const x of aa.slice(0, 6)) g.append(uLink(x.t, x.c, () => navOpen(() => aaOpen(x.set, x.t))));
    res.append(g);
  }
}
$('#libQ').oninput = () => { clearTimeout(libT); libLimit = 40; libDict = 4; libT = setTimeout(libSearch, 120); };
$('#libTenses').onclick = () => navOpen(() => openRef('t'));
$('#libEw').onclick = () => navOpen(() => openEw());

/* ---- Me and Saved ---- */
function renderMe() {
  const box = $('#meBody'); box.textContent = '';
  const st = mtEl('div', 'mestats');
  const stat = (n, l) => { const d = mtEl('div', 'mestat'); d.append(mtEl('b', null, String(n)), mtEl('span', null, l)); st.append(d); };
  stat(streak(), 'day streak'); stat(MT.filter((_, i) => lessonDone(i)).length, 'lessons done'); stat(phKnown.size, 'phrases known');
  box.append(st);
  const lv = mtEl('div', 'gcard'); lv.append(mtEl('h3', null, 'My level'), mtEl('p', 'grule', 'Sets the 5-minute mix and which level Learn opens on. Automatic follows your next lesson.'));
  const seg = mtEl('div', 'seg'); const cur = lsGet('woordje.level', '');
  for (const l of ['', ...LEVELS]) { const b = mtEl('button', 'learning', l || 'Auto'); b.setAttribute('aria-pressed', cur === l); b.onclick = () => { lsSet('woordje.level', l); learnLv = null; renderMe(); }; seg.append(b); }
  lv.append(seg, mtEl('div', null)); lv.lastChild.style.height = '14px'; lv.append(levelBars()); box.append(lv);
  $('#meSavedN').textContent = savedCount() ? savedCount() + ' saved · all part of your daily review' : 'Star phrases anywhere to collect them here';
}
$('#meSaved').onclick = () => navOpen(() => show('saved'));
$('#meReview').onclick = () => navOpen(() => $('#btnReview').click());
function renderSaved() {
  const box = $('#svBody'); box.textContent = '';
  const n = savedCount();
  const top = mtEl('div', 'gcard');
  top.append(mtEl('p', 'grule', n ? 'Everything you star, in one place. Saved items are added to your daily review first.' : 'Nothing saved yet. Tap the ☆ next to any phrase, in Everyday phrases, Sound natural, Slang & sayings or search.'));
  if (n) { const b = mtEl('button', 'btn primary', 'Review now'); b.onclick = () => navOpen(() => $('#btnReview').click()); top.append(b); }
  box.append(top);
  const group = (title, items) => {
    if (!items.length) return;
    box.append(mtEl('div', 'svh', title + ' · ' + items.length));
    const g = mtEl('section', 'gcard'); for (const x of items) g.append(phraseRow(x)); box.append(g);
  };
  const phM = new Map(PHRASES.map(p => [p.nl, p])), nvM = new Map(nvIndex().map(x => [x.nl, x])), stM = new Map(STREET.map(x => [x.nl, x]));
  group('Everyday phrases', [...phSaved].filter(k => phM.has(k)).map(k => ({ reg: 'Everyday', nl: k, en: phM.get(k).en, sub: phM.get(k).cat })));
  group('Sound natural', [...nvStars].filter(k => nvM.has(k)).map(k => ({ reg: 'Natural', nl: k, en: nvM.get(k).en, sub: nvM.get(k).src })));
  if (typeof ewSavedMap !== 'undefined') group('Earworms', Object.keys(ewSavedMap).map(k => ({ reg: 'Earworm', nl: k, en: ewSavedMap[k], sub: 'Earworms' })));
  group('Slang & sayings', [...stSaved].filter(k => stM.has(k)).map(k => ({ reg: 'Slang', nl: k, en: stM.get(k).fig, sub: stM.get(k).cat })));
  box.append(mtEl('div', 'svh', 'Words from your scans'));
  box.append(uLink('Saved words', 'New, learning and learned words from photos you scanned', () => navOpen(() => $('#toWords').click())));
}
$('#svBack').onclick = () => show('home');

/* ---- Start ---- */

/* ==== Practice: three courses of English → Dutch items, in sessions of 10.
   Each item: make it in your head (then say whether you knew it), or build it from word tiles (checked).
   Anything missed goes on the "Couldn't answer" list until you get it right. ==== */
const PR_META = {
  w: { t: 'Words', sub: 'Playlist words, top adjectives and adverbs, and phrases: 80% common, 15% less common, 5% rare.' },
  s: { t: 'Sentences', sub: 'Whole sentences from the 120 speaking lessons, in course order.' },
  g: { t: 'Grammar', sub: 'Example sentences for er, the passive, linking words and little words, A1 to B2.' }
};
const PR_SEEN = lsGet('woordje.prSeen', {}); let prFlags = lsGet('woordje.prFlags', {});
const prSave = () => { lsSet('woordje.prSeen', PR_SEEN); lsSet('woordje.prFlags', prFlags); };
let prItems = null, prMap = null;
function prCourses() {
  if (prItems) return prItems;
  const uniq = (arr) => { const seen = new Set(); return arr.filter(x => x.nl && x.en && !seen.has(x.k) && seen.add(x.k)); };
  let W = uniq(PLW.map(x => ({ k: 'w:' + x.nl, en: x.en, nl: x.nl, src: 'Playlist', tier: freqTier(x.nl, x.idiom ? 'idiom' : 'word') }))
    .concat(PHRASES.map(x => ({ k: 'w:' + x.nl, en: x.en, nl: x.nl, src: x.cat, tier: freqTier(x.nl, x.cat === 'Dutch idioms and sayings' ? 'idiom' : 'phrase') }))));
  // Adjectives and adverbs, taking turns. A word that is also in the playlist or phrasebook is asked once, here, and keeps its progress (same key).
  const dup = new Map(W.map(x => [x.nl.toLowerCase(), x.k])), A = [];
  AA.adj.words.forEach((_, i) => { for (const set of ['adj', 'adv']) {
    const w = AA[set].words[i]; if (!w) continue;
    A.push({ k: dup.get(w.nl) || 'w:' + set + ':' + w.nl, en: w.en, nl: w.nl, src: set === 'adj' ? 'Adjective' : 'Adverb', set, note: w.note, tier: freqTier(w.nl, 'word') });
    dup.delete(w.nl);
  } });
  const taken = new Set(A.map(x => x.nl)); W = W.filter(x => !taken.has(x.nl.toLowerCase())).concat(A);
  const S = [];
  MT.forEach((L, li) => L.steps.forEach(([en, nl, note], j) => S.push({ k: 's:' + li + ':' + j, en, nl: mtAlts(nl)[0], alts: mtAlts(nl), why: note, src: 'Lesson ' + (li + 1) })));
  const lvIx = (l) => Math.max(0, LEVELS.indexOf(l || 'A2'));
  const G0 = [];
  const add = (it, lv, src) => {
    const nl = it.g ? it.g.replace('___', it.ok) : it.start ? it.start + ' ' + it.ok[0] + '.' : it.u ? it.u : it.ok;
    if (typeof nl === 'string' && it.en) G0.push({ k: 'g:' + nl, en: it.en, nl, why: it.why, src, lv: lvIx(lv) });
  };
  ERQ.forEach(x => add(x, ER_LV[x.j], 'Er'));
  PVQ.forEach(x => add(x, PV_LV[x.j], 'Passive'));
  LKQ.forEach(x => add(x, x.lv, x.s === 'l' ? 'Little words' : 'Linking words'));
  const G = uniq(G0.sort((a, b) => a.lv - b.lv));
  prItems = { w: W, s: uniq(S), g: G };
  prMap = new Map(); for (const k in prItems) for (const it of prItems[k]) prMap.set(it.k, it);
  return prItems;
}
// Words marked as known in Adjectives or Adverbs are left out; checked every time, because you can mark them between sessions.
const prKnown = (it) => !!it.set && wkKnown[it.set].has(it.nl);
const prPool = (k) => prCourses()[k].filter(x => !prKnown(x));
const prFlagged = () => { prCourses(); return Object.keys(prFlags).map(k => prMap.get(k)).filter(it => it && !prKnown(it)).sort((a, b) => prFlags[b.k] - prFlags[a.k]); };
// Words keeps a fixed mix of 16 common, 3 less common and 1 rare in every 20 (80 / 15 / 5), so any 10 in a row hold 8 common ones.
// prMixN counts the Words answers, so a session that stops halfway picks the pattern up where it was.
const PR_MIX = 'ccmccccmccccrccccmcc';
let prMixN = lsGet('woordje.prMixN', 0);
// The next items: new ones first. In Words, adjectives and adverbs take every other turn within each level.
function prNext(k) {
  const pool = prPool(k), fresh = pool.filter(x => !PR_SEEN[x.k]);
  if (k !== 'w') return fresh.slice(0, 10);
  const q = {}, out = [];
  for (const t of 'cmr') {
    const f = fresh.filter(x => x.tier === t), a = f.filter(x => x.set), b = f.filter(x => !x.set); q[t] = [];
    while (a.length || b.length) { if (b.length) q[t].push(b.shift()); if (a.length) q[t].push(a.shift()); }
    // When a level has no new words left, ones you had before come back, so the mix stays the same.
    q[t].push(...lkShuf(pool.filter(x => x.tier === t && PR_SEEN[x.k])));
  }
  for (let i = 0; i < 10; i++) {
    const want = PR_MIX[(prMixN + i) % PR_MIX.length], t = [want, 'm', 'c', 'r'].find(x => q[x].length);
    if (!t) break;
    out.push(q[t].shift());
  }
  return out;
}
function renderPracticeHome() {
  const box = $('#prCourses'); box.textContent = '';
  for (const k of ['w', 's', 'g']) {
    const list = prPool(k), done = list.filter(x => PR_SEEN[x.k]).length;
    const c = mtEl('section', 'prc');
    c.append(mtEl('h2', null, PR_META[k].t), mtEl('p', null, PR_META[k].sub), progBar(done, list.length, done.toLocaleString('en') + ' / ' + list.length.toLocaleString('en')));
    const main = k === lsGet('woordje.prLast', 'w');
    const b = mtEl('button', main ? 'btn primary' : 'btn', done ? 'Continue · next 10' : 'Start · first 10'); b.onclick = () => { lsSet('woordje.prLast', k); navOpen(() => prStart(k)); };
    const bt = mtEl('div', 'btns'); bt.append(b); c.append(bt); box.append(c);
  }
  const nf = prFlagged().length;
  const f = mtEl('section', 'prc');
  f.append(mtEl('h2', null, "Couldn't answer"), mtEl('p', null, nf ? nf + (nf === 1 ? ' item' : ' items') + ' to come back to. Get one right and it leaves the list.' : 'Empty for now. Anything you miss lands here.'));
  if (nf) { const b = mtEl('button', 'btn', 'Open the list (' + nf + ')'); b.onclick = () => navOpen(prList); const bt = mtEl('div', 'btns'); bt.append(b); f.append(bt); }
  box.append(f);
}
const pr = { list: [], i: 0, right: 0, missed: 0, course: 'w' };
function prStart(k) {
  let list = prNext(k);
  if (!list.length) list = lkShuf(prPool(k)).slice(0, 10);
  prRun(k, list, PR_META[k].t);
}
function prRun(k, list, title) { Object.assign(pr, { course: k, list, i: 0, right: 0, missed: 0 }); show('drill'); $('#drTitle').textContent = title; prStep(); }
const prWords = (nl) => nl.split(' ').filter(Boolean);
function prStep() {
  const box = $('#drBody'); box.textContent = ''; window.scrollTo(0, 0);
  if (pr.i >= pr.list.length) return prDone();
  const it = pr.list[pr.i];
  box.append(progBar(pr.i, pr.list.length));
  const card = mtEl('div', 'vcard mtcard');
  card.append(mtEl('div', 'eyebrow', 'Say it in Dutch · ' + it.src + (it.tier ? ' · ' + FREQ_LABEL[it.tier] : '')), mtEl('div', 'mten', it.en));
  const area = mtEl('div'); area.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  const row = mtEl('div', 'vrow mtbtns');
  const head = mtEl('button', 'btn', 'In my head'); head.onclick = () => { row.remove(); hint.remove(); prReveal(card, it, null); };
  row.append(head);
  const ws = prWords(it.nl);
  if (ws.length > 1) {
    const build = mtEl('button', 'btn primary', 'Build it');
    build.onclick = () => { row.remove(); hint.remove(); area.append(qTiles(ws, (ans) => prReveal(card, it, (it.alts || [it.nl]).some(a => qSame(ans, a))))); };
    row.append(build);
  } else head.className = 'btn primary';
  const hint = mtEl('p', 'grule mtsmall', ws.length > 1 ? 'Make it in your head, or build it from the words.' : 'Think of the Dutch, then check.');
  card.append(hint, row, area); box.append(card);
}
function prReveal(card, it, good) {
  const fb = mtEl('div'); fb.style.cssText = 'display:flex;flex-direction:column;gap:10px;margin-top:6px';
  if (good != null) fb.append(mtEl('div', 'mtverdict ' + (good ? 'ok' : 'off'), good ? '✓ Right.' : "✗ Not quite. It's on your list now."));
  const r = mtEl('div', 'gtop'); r.append(mtEl('div', 'mtnl', it.nl), mtSpk(it.nl)); r.firstChild.style.flex = '1'; fb.append(r);
  if (it.alts && it.alts.length > 1) fb.append(mtEl('div', 'gen', 'Also right: ' + it.alts.slice(1).join(' · ')));
  if (it.why) fb.append(mtEl('p', 'gtip', it.why));
  const hk = it.note ? noteBox(it.nl, it.note) : it.k.startsWith('w:') && hookEl(it.nl); if (hk) fb.append(hk);
  const row = mtEl('div', 'vrow mtbtns');
  if (good == null) {
    const no = mtEl('button', 'btn', "✗ Didn't know"), yes = mtEl('button', 'btn primary', '✓ I knew it');
    no.onclick = () => prMark(it, false); yes.onclick = () => prMark(it, true); row.append(no, yes);
  } else { const nx = mtEl('button', 'btn primary', 'Next'); nx.onclick = () => prMark(it, good); row.append(nx); }
  fb.append(row); card.append(fb); speakQuiet(it.nl);
  requestAnimationFrame(() => row.scrollIntoView({ block: 'nearest' }));
}
function prMark(it, good) {
  PR_SEEN[it.k] = 1;
  if (pr.course === 'w') lsSet('woordje.prMixN', prMixN = (prMixN + 1) % PR_MIX.length);
  if (good) { pr.right++; delete prFlags[it.k]; } else { pr.missed++; prFlags[it.k] = Date.now(); }
  prSave(); dayMark(); pr.i++; prStep();
}
function prDone() {
  const box = $('#drBody'); box.textContent = '';
  const c = mtEl('div', 'vcard mtcard'), f = pr.course === 'f';
  c.append(mtEl('div', 'eyebrow', 'Session done'), mtEl('div', 'mten', pr.right + ' / ' + pr.list.length),
    mtEl('p', 'grule', pr.missed ? pr.missed + (pr.missed === 1 ? ' item is' : ' items are') + " on your Couldn't answer list." : 'Nothing missed. Lekker bezig!'));
  const again = mtEl('button', 'btn primary', f ? 'Back to the list' : 'Next 10'); again.onclick = () => f ? prList() : prStart(pr.course);
  const back = mtEl('button', 'btn', 'Done for now'); back.onclick = () => navGo('home');
  c.append(again, back); box.append(c); if (pr.right === pr.list.length) cheer(c);
}
function prList() {
  show('drill'); $('#drTitle').textContent = "Couldn't answer";
  const box = $('#drBody'); box.textContent = ''; window.scrollTo(0, 0);
  const items = prFlagged();
  if (!items.length) { box.append(mtEl('div', 'empty', 'Nothing here. Anything you miss lands on this list.')); return; }
  const go = mtEl('button', 'btn primary', 'Practise these (' + Math.min(items.length, 10) + ')');
  go.onclick = () => prRun('f', lkShuf(items.slice()).slice(0, 10), "Couldn't answer");
  box.append(mtEl('p', 'grule', items.length + ' to come back to, newest first. Get one right and it leaves the list.'), go);
  const ls = mtEl('div', 'drlist');
  for (const it of items) {
    const row = mtEl('div', 'drrow'), tx = mtEl('div', 'tx'); tx.append(mtEl('b', null, it.en), mtEl('small', null, it.nl));
    const rm = mtEl('button', 'phbtn', '✕'); rm.setAttribute('aria-label', 'Remove from the list');
    rm.onclick = () => { delete prFlags[it.k]; prSave(); row.remove(); };
    row.append(tx, mtSpk(it.nl), rm); ls.append(row);
  }
  box.append(ls);
}
$('#drBack').onclick = () => navGo('home');

navMark(); navRender('home');
