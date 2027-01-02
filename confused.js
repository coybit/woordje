'use strict';
/* Easily confused screen: common words that are close in meaning, one group at a time (data and format in confused1.js).
   A group shows how to tell the words apart, the same sentence with each word, the words with examples, and a short quiz. */
const CF = [], CF_HEADS = [];
for (const line of window.CONFUSED_DATA.trim().split('\n')) {
  const g = CF[CF.length - 1];
  if (line.startsWith('# ')) CF_HEADS.push([line.slice(2), []]);
  else if (line.startsWith('## ')) {
    const [id, icon, t, lv, words, key] = line.slice(3).split('|'), x = { id, icon, t, lv, words, key, w: [], same: [], q: [] };
    CF.push(x); CF_HEADS[CF_HEADS.length - 1][1].push(x);
  } else if (line.startsWith('~ ')) g.same.push(line.slice(2).split(' = '));
  else if (line.startsWith('? ')) { const [s, ok, o, en, why] = line.slice(2).split('|'); g.q.push({ s, ok, o: o.split(', '), en, why }); }
  else { const [nl, en, use, ...ex] = line.split('|'); g.w.push({ nl, en, use, ex: ex.map(e => e.split(' = ')) }); }
}
const cfState = { id: '', fromMenu: false };
function cfGo(id, direct) { cfState.id = id; cfState.fromMenu = !!id && !direct; $('#cfSearch').value = ''; cfRender(); window.scrollTo(0, 0); }
const cfTitle = (g) => g.t + ': ' + g.words;
const cfPick = () => ({ items: CF.map(g => ({ id: g.id, t: g.t, lv: g.lv })), cur: cfState.id, term: $('#cfSearch').value.trim(), extra: {}, go: cfGo });

function cfWord(w, src) {
  const box = mtEl('div', 'cfw'), b = mtEl('button', 'nvtx'), ic = mtEl('span', 'nvspk'); ic.innerHTML = SPK;
  b.setAttribute('aria-label', 'Hear ' + w.nl + ', ' + w.en); b.onclick = () => speakNl(w.nl);
  if (src) b.append(mtEl('span', 'nvsrc', src));
  const nl = mtEl('b', null, w.nl); nl.lang = 'nl'; b.append(nl, mtEl('span', null, w.en), ic);
  box.append(b, mtEl('p', 'cfuse', w.use)); for (const [nl, en] of w.ex) { const x = nvEx(nl, en); x.classList.add('nvsub'); box.append(x); }
  return box;
}
function cfQuiz(g) {
  const card = mtEl('section', 'gcard'), qs = lkShuf(g.q.slice()); let i = 0, right = 0;
  const ask = (focus) => {
    card.textContent = '';
    if (i >= qs.length) {
      card.append(mtEl('h3', null, right + ' of ' + qs.length + ' right'), mtEl('p', 'grule', right === qs.length ? 'You can tell these apart.' : 'Have another look at the sentences above, then try again.'));
      const re = mtEl('button', 'btn', 'Try again'); re.onclick = () => { i = right = 0; lkShuf(qs); ask(true); }; card.append(re); if (focus) re.focus({ preventScroll: true }); return;
    }
    const q = qs[i], s = mtEl('div', 'cfq', q.s), opts = mtEl('div', 'cfopts'), fb = mtEl('div'); s.lang = 'nl'; fb.setAttribute('aria-live', 'polite');
    card.append(mtEl('div', 'eyebrow', 'Which word fits? · ' + (i + 1) + ' / ' + qs.length), s, mtEl('div', 'gen', q.en), opts, fb);
    for (const o of lkShuf([q.ok, ...q.o])) {
      const b = mtEl('button', 'chip', o); b.lang = 'nl'; opts.append(b);
      b.onclick = () => {
        const ok = o === q.ok, full = q.s.replace('___', q.ok); if (ok) right++; dayMark();
        for (const x of opts.children) { x.disabled = true; if (x.textContent === q.ok) x.classList.add('ok'); else if (x === b) x.classList.add('off'); }
        s.textContent = ''; const [a, z] = q.s.split('___'); s.append(a, mtEl('mark', 'erhl', q.ok), z);
        const nx = mtEl('button', 'btn primary', i + 1 < qs.length ? 'Next' : 'See score'); nx.onclick = () => { i++; ask(true); };
        fb.append(mtEl('div', 'mtverdict ' + (ok ? 'ok' : 'off'), ok ? '✓ Correct.' : '✗ Not quite.'), mtEl('p', 'grule', q.why), nx); nx.focus({ preventScroll: true }); speakQuiet(full);
      };
    }
    if (focus) opts.firstChild.focus({ preventScroll: true });
  };
  ask(); return card;
}
function cfFind(term, box) {
  const q = normA(term), groups = CF.filter(g => normA(g.t + ' ' + g.words).includes(q)), words = [];
  for (const g of CF) for (const w of g.w) if (normA(w.nl + ' ' + w.en).includes(q)) words.push([w, g]);
  if (!groups.length && !words.length) { box.append(mtEl('div', 'empty', 'Nothing matches. Try one Dutch or English word.')); return; }
  if (groups.length) pickMenu(box, [['Groups', groups.map(g => [g.id, g.icon, cfTitle(g)])]], cfGo);
  if (words.length) { const c = mtEl('section', 'gcard'); for (const [w, g] of words) c.append(cfWord(w, g.t)); box.append(mtEl('h3', 'hsect', 'Words · ' + words.length), c); }
}
function cfRender() {
  const o = cfPick(), box = $('#cfBody'), g = CF.find(x => x.id === cfState.id); box.textContent = ''; pickHead($('#cfTitle'), 'Easily confused', o);
  if (o.term) return cfFind(o.term, box);
  if (!g) return pickMenu(box, CF_HEADS.map(([h, gs]) => [h, gs.map(x => [x.id, x.icon, cfTitle(x)])]), cfGo);
  const same = mtEl('section', 'gcard'), words = mtEl('section', 'gcard');
  same.append(mtEl('p', 'cfkey', g.key), mtEl('h3', null, 'Change the word, change the meaning')); for (const [nl, en] of g.same) same.append(nvEx(nl, en));
  words.append(mtEl('h3', null, 'One by one')); for (const w of g.w) words.append(cfWord(w));
  box.append(same, words, cfQuiz(g)); pickNext(box, o);
}
$('#btnConfused').onclick = () => { show('confused'); cfGo(''); };
$('#cfBack').onclick = () => { if ($('#cfSearch').value || (cfState.id && cfState.fromMenu)) cfGo(''); else show('home'); };
$('#cfSearch').oninput = cfRender;
