'use strict';
/* Spaced-repetition review for phrases.
   Card state per phrase (key = Dutch text): i = interval in days (0 = learning), e = ease, d = due timestamp, r = reps, l = lapses. */
const PH_BY_NL = new Map(PHRASES.map(p => [p.nl, p]));
const DAYMS = 86400000, MINMS = 60000, KNOWN_AT_DAYS = 21, SESSION_DUE_CAP = 30;
let srs = lsGet('woordje.srs', {});
const srsCfg = Object.assign({ newPerDay: 10, dir: 'en2nl', typing: false, cats: null }, lsGet('woordje.srsCfg', {}));
const saveSrs = () => lsSet('woordje.srs', srs);
const saveCfg = () => lsSet('woordje.srsCfg', srsCfg);
const dayKey = () => new Date().toLocaleDateString('en-CA');
const newToday = () => { const d = lsGet('woordje.srsDay', {}); return d.date === dayKey() ? d.n : 0; };
const bumpNew = () => lsSet('woordje.srsDay', { date: dayKey(), n: newToday() + 1 });
const catOn = (c) => !srsCfg.cats || srsCfg.cats.includes(c);

function fmtInterval(ms) {
  const m = ms / MINMS; if (m < 60) return Math.max(1, Math.round(m)) + 'm';
  if (ms < DAYMS * 0.95) return Math.round(ms / 3600000) + 'h';
  const d = ms / DAYMS; if (d < 14) return Math.round(d) + 'd'; if (d < 60) return Math.round(d / 7) + 'w'; return Math.round(d / 30) + 'mo';
}

/* Returns { s: new state, ms: delay until next review }. */
function schedule(card, rating) {
  const s = card ? Object.assign({}, card) : { i: 0, e: 2.5, r: 0, l: 0, d: 0 };
  const learning = s.i === 0; let ms;
  if (rating === 'again') { if (card) s.l++; s.e = Math.max(1.3, s.e - 0.2); s.i = 0; ms = MINMS; }
  else if (learning) {
    if (rating === 'hard') ms = 10 * MINMS;
    else if (rating === 'good') { s.i = 1; ms = DAYMS; }
    else { s.i = 4; s.e += 0.15; ms = 4 * DAYMS; }
  } else if (rating === 'hard') { s.e = Math.max(1.3, s.e - 0.15); s.i = Math.max(1, Math.round(s.i * 1.2)); ms = s.i * DAYMS; }
  else if (rating === 'good') { s.i = Math.max(s.i + 1, Math.round(s.i * s.e)); ms = s.i * DAYMS; }
  else { s.e += 0.15; s.i = Math.max(s.i + 2, Math.round(s.i * s.e * 1.3)); ms = s.i * DAYMS; }
  if (rating !== 'again') s.r++;
  s.d = Date.now() + ms;
  return { s, ms };
}

/* ---------- queues and counts ---------- */
/* Everything starred anywhere (Sound natural, Slang & sayings) joins the review too, and saved items come first. */
function rvSaved() {
  const out = [];
  if (typeof nvStars !== 'undefined' && nvStars.size) { const m = new Map(nvIndex().map(x => [x.nl, x])); for (const nl of nvStars) { const x = m.get(nl); if (x) out.push({ nl, en: x.en, cat: 'Sound natural' }); } }
  if (typeof stSaved !== 'undefined' && stSaved.size) { const m = new Map(STREET.map(x => [x.nl, x])); for (const nl of stSaved) { const x = m.get(nl); if (x) out.push({ nl, en: x.fig, cat: 'Slang & sayings' }); } }
  if (typeof ewSavedMap !== 'undefined') for (const nl in ewSavedMap) out.push({ nl, en: ewSavedMap[nl], cat: 'Earworms' });
  for (const p of out) if (!PH_BY_NL.has(p.nl)) PH_BY_NL.set(p.nl, p);
  return out;
}
const dueList = () => { rvSaved(); return Object.keys(srs).filter(k => srs[k].d <= Date.now() && PH_BY_NL.has(k)).sort((a, b) => srs[a].d - srs[b].d); };
/* A shuffle that stays the same all day and changes tomorrow, so new phrases come from every category. */
function dayShuffle(a, salt) {
  const d = new Date(), key = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate() + '|' + (salt || 0); let h = 1779033703;
  for (let k = 0; k < key.length; k++) { h = Math.imul(h ^ key.charCodeAt(k), 3432918353); h = (h << 13) | (h >>> 19); }
  const rnd = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let k = 0; k < 4; k++) rnd();
  a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
}
const newList = () => {
  const extra = rvSaved().filter(p => !srs[p.nl] && !phKnown.has(p.nl)).map(p => p.nl);
  const all = dayShuffle(PHRASES.filter(p => !srs[p.nl] && !phKnown.has(p.nl) && catOn(p.cat)));
  return [...new Set([...extra, ...all.filter(p => phSaved.has(p.nl)).map(p => p.nl), ...all.map(p => p.nl)])];
};
const newQuota = () => Math.max(0, srsCfg.newPerDay - newToday());
function srsCounts() { const due = dueList().length, fresh = Math.min(newList().length, newQuota()); return { due, fresh, total: due + fresh }; }

function updateDue() {
  const c = srsCounts(), badge = $('#dueBadge');
  badge.textContent = c.total ? c.total : ''; badge.hidden = !c.total;
  const line = $('#dueLine');
  if (line) line.textContent = c.total ? c.total + (c.total === 1 ? ' phrase' : ' phrases') + ' ready today. A few minutes keeps them fresh.' : 'All done for today. Come back tomorrow, or browse phrases below.';
}

/* ---------- dashboard and settings ---------- */
function seg(id, opts, get, set) {
  const box = $(id); box.textContent = '';
  for (const [val, label] of opts) {
    const b = document.createElement('button'); b.className = 'learning'; b.textContent = label; b.setAttribute('aria-pressed', String(get() === val));
    b.onclick = () => { set(val); saveCfg(); renderRvHome(); }; box.appendChild(b);
  }
}
function renderRvHome() {
  const c = srsCounts();
  $('#rvDue').textContent = c.due; $('#rvNew').textContent = c.fresh; $('#rvKnown').textContent = phKnown.size;
  const start = $('#rvStart'); start.disabled = !c.total; start.textContent = c.total ? 'Start review (' + c.total + ')' : 'Nothing to review right now';
  const next = Object.values(srs).filter(x => x.d > Date.now()).map(x => x.d).sort((a, b) => a - b)[0];
  $('#rvNext').textContent = !c.total && next ? 'Next review in ' + fmtInterval(next - Date.now()) + '.' : (!c.total ? 'Pick more categories or raise the daily new phrases below.' : '');
  seg('#rvPerDay', [[5, '5'], [10, '10'], [20, '20'], [30, '30']], () => srsCfg.newPerDay, (v) => { srsCfg.newPerDay = v; });
  seg('#rvDir', [['en2nl', 'English → Dutch'], ['nl2en', 'Dutch → English']], () => srsCfg.dir, (v) => { srsCfg.dir = v; });
  const ty = $('#rvTyping'); ty.setAttribute('aria-pressed', srsCfg.typing); ty.textContent = srsCfg.typing ? 'On' : 'Off';
  const box = $('#rvCats'); box.textContent = '';
  for (const cat of PH_CATS) {
    const l = document.createElement('label'); l.className = 'rvcat'; const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = catOn(cat.name);
    cb.onchange = () => { const cur = srsCfg.cats || PH_CATS.map(x => x.name); srsCfg.cats = cb.checked ? [...new Set([...cur, cat.name])] : cur.filter(x => x !== cat.name); if (srsCfg.cats.length === PH_CATS.length) srsCfg.cats = null; saveCfg(); renderRvHome(); updateDue(); };
    l.append(cb, ' ' + cat.name + ' (' + cat.n + ')'); box.appendChild(l);
  }
  $('#rvCatSum').textContent = srsCfg.cats ? srsCfg.cats.length + ' of ' + PH_CATS.length : 'all';
  updateDue();
}

/* ---------- session ---------- */
const rv = { q: [], total: 0, done: 0, rated: 0, again: 0, cur: null, revealed: false, hint: 0, suggest: 'good' };
const isTyping = () => srsCfg.typing;
function startReview() {
  const due = dueList().slice(0, SESSION_DUE_CAP), fresh = newList().slice(0, newQuota());
  const q = due.slice(); for (const f of fresh) q.splice(Math.floor(Math.random() * (q.length + 1)), 0, f);
  if (!q.length) return;
  Object.assign(rv, { q, total: q.length, done: 0, rated: 0, again: 0 });
  $('#rvHome').hidden = true; $('#rvDone').hidden = true; $('#rvSession').hidden = false; nextCard();
}
function sides(p) { return srsCfg.dir === 'en2nl' ? { prompt: p.en, answer: p.nl, answerIsNl: true } : { prompt: p.nl, answer: p.en, answerIsNl: false }; }
function variants(text, isNl) { if (isNl) return [text]; const clean = text.replace(/\(.*?\)/g, '').trim(); return [...new Set([text, clean, ...clean.split('/').map(x => x.trim())])].filter(Boolean); }
const normT = (s) => normA(s).replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
function lev(a, b) { const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; }

function updateProgress() { const left = rv.q.length; $('#rvBar').style.width = (rv.total ? rv.done / rv.total * 100 : 0) + '%'; $('#rvLeft').textContent = rv.done + ' / ' + rv.total; $('#rvBarWrap').setAttribute('aria-valuenow', rv.done); }

function nextCard() {
  if (!rv.q.length) return finishReview();
  rv.cur = rv.q[0]; rv.revealed = false; rv.hint = 0;
  const p = PH_BY_NL.get(rv.cur), sd = sides(p), isNew = !srs[rv.cur];
  $('#rvCat').textContent = p.cat + (isNew ? ' · new' : '');
  $('#rvPrompt').textContent = sd.prompt;
  $('#rvPSpeak').hidden = sd.answerIsNl;                       // Dutch prompt: let them listen
  $('#rvAnswerBox').hidden = true; $('#rvRate').hidden = true; $('#rvResult').textContent = ''; $('#rvResult').className = '';
  $('#rvHintText').textContent = ''; $('#rvHint').disabled = false; $('#rvHint').textContent = 'Hint'; $('.rvhint').hidden = false;
  const typing = isTyping();
  $('#rvTypeRow').hidden = !typing; $('#rvShow').hidden = typing;
  const inp = $('#rvInput'); inp.value = ''; inp.className = ''; inp.placeholder = sd.answerIsNl ? 'Type it in Dutch' : 'Type it in English';
  updateProgress(); if (typing) inp.focus({ preventScroll: true });
}
function reveal(result) {
  if (rv.revealed) return; rv.revealed = true;
  const p = PH_BY_NL.get(rv.cur), sd = sides(p), card = srs[rv.cur];
  $('#rvAns').textContent = sd.answer; $('#rvAnswerBox').hidden = false; $('.rvhint').hidden = true; $('#rvShow').hidden = true; $('#rvTypeRow').hidden = true;
  rv.suggest = result === 'wrong' ? 'again' : 'good';
  if (result) { const r = $('#rvResult'); r.textContent = result === 'exact' ? 'Correct!' : result === 'close' ? 'Almost, mind the spelling.' : 'Not quite.'; r.className = result === 'wrong' ? 'bad' : 'ok'; }
  document.querySelectorAll('#rvRate button').forEach(b => { b.querySelector('small').textContent = fmtInterval(schedule(card, b.dataset.r).ms); b.classList.toggle('sug', !!result && b.dataset.r === rv.suggest); });
  $('#rvRate').hidden = false;
  if (sd.answerIsNl) speakQuiet(p.nl);
}
function checkTyped() {
  if (rv.revealed) return;
  const p = PH_BY_NL.get(rv.cur), sd = sides(p), val = normT($('#rvInput').value); if (!val) return;
  const accepted = variants(sd.answer, sd.answerIsNl).map(normT);
  let result = 'wrong';
  if (accepted.includes(val)) result = 'exact';
  else if (accepted.some(a => { const tol = a.length >= 14 ? 2 : a.length >= 6 ? 1 : 0; return tol && lev(a, val) <= tol; })) result = 'close';
  $('#rvInput').className = result === 'wrong' ? 'bad' : 'ok'; reveal(result);
}
function rate(r) {
  if (!rv.revealed) return;
  const key = rv.cur, wasNew = !srs[key], { s, ms } = schedule(srs[key], r);
  srs[key] = s; saveSrs(); if (wasNew) bumpNew();
  if (s.i >= KNOWN_AT_DAYS) phKnown.add(key); else if (r === 'again') phKnown.delete(key);
  phSave(); rv.rated++; if (r === 'again') rv.again++;
  rv.q.shift();
  if (ms < DAYMS) rv.q.splice(Math.min(rv.q.length, 4), 0, key); else rv.done++;
  nextCard();
}
function finishReview() {
  $('#rvSession').hidden = true; $('#rvDone').hidden = false;
  const good = rv.rated - rv.again;
  $('#rvDoneScore').textContent = rv.total + ' phrases reviewed';
  const next = Object.values(srs).filter(x => x.d > Date.now()).map(x => x.d).sort((a, b) => a - b)[0];
  $('#rvDoneText').textContent = (rv.rated ? good + ' of ' + rv.rated + ' ratings were not "Again". ' : '') + (next ? 'Your next review is in ' + fmtInterval(next - Date.now()) + '.' : '') + ' Known phrases: ' + phKnown.size + '.';
  updateDue();
}
async function speakQuiet(text) {
  if (piperVoice()) try { return await piperSpeak(text); } catch {}
  try {
    if (!('speechSynthesis' in window)) return;
    await voicesReady();
    const v = dutchVoice(); if (!v) return;
    speechSynthesis.cancel(); speechSynthesis.speak(nlUtter(text, v));
  } catch {}
}
function hint() {
  if (rv.revealed) return; rv.hint = Math.min(2, rv.hint + 1);
  const p = PH_BY_NL.get(rv.cur), t = $('#rvHintText'); t.textContent = ''; const b = document.createElement('b'); b.textContent = hintPattern(sides(p).answer, rv.hint); t.appendChild(b);
  $('#rvHint').textContent = rv.hint < 2 ? 'More' : 'Hint'; $('#rvHint').disabled = rv.hint >= 2;
}

/* ---------- wiring ---------- */
const _show = show;
show = function (id) { _show(id); if (id === 'home') updateDue(); };
$('#btnReview').onclick = () => { show('review'); $('#rvSession').hidden = true; $('#rvDone').hidden = true; $('#rvHome').hidden = false; renderRvHome(); };
$('#rvBack').onclick = () => { document.activeElement && document.activeElement.blur(); show('home'); };
$('#rvStart').onclick = startReview;
$('#rvExit').onclick = () => { $('#rvSession').hidden = true; $('#rvHome').hidden = false; renderRvHome(); };
$('#rvDoneBtn').onclick = () => { $('#rvDone').hidden = true; $('#rvHome').hidden = false; renderRvHome(); };
$('#rvTyping').onclick = () => { srsCfg.typing = !srsCfg.typing; saveCfg(); renderRvHome(); };
$('#rvAll').onclick = () => { srsCfg.cats = null; saveCfg(); renderRvHome(); };
$('#rvNone').onclick = () => { srsCfg.cats = []; saveCfg(); renderRvHome(); };
$('#rvShow').onclick = () => reveal();
$('#rvCheck').onclick = checkTyped;
$('#rvHint').onclick = hint;
$('#rvPSpeak').onclick = () => speakNl(rv.cur);
$('#rvASpeak').onclick = () => speakNl(rv.cur);
for (const id of ['#rvShow', '#rvCheck', '#rvHint']) $(id).addEventListener('pointerdown', (e) => { if (isTyping()) e.preventDefault(); });
$('#rvRate').onclick = (e) => { const b = e.target.closest('button'); if (b) rate(b.dataset.r); };
$('#rvInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); rv.revealed ? rate(rv.suggest) : checkTyped(); } });
document.addEventListener('keydown', (e) => {
  if ($('#review').hidden || $('#rvSession').hidden) return;
  if (e.key === 'Enter' && rv.revealed && !(e.target && /BUTTON|INPUT/.test(e.target.tagName))) { e.preventDefault(); rate(rv.suggest); return; }
  if (e.target && e.target.tagName === 'INPUT') return;
  if (e.key === ' ' && !rv.revealed) { e.preventDefault(); reveal(); }
  else if (rv.revealed && ['1', '2', '3', '4'].includes(e.key)) rate(['again', 'hard', 'good', 'easy'][+e.key - 1]);
});
updateDue();
