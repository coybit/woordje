'use strict';
/* Speak Dutch: build sentences out loud, one small piece at a time (inspired by the Michel Thomas method).
   Lesson: { t: title, pieces: [[nl, en]], why: one-line rule, steps: [[English, 'Dutch / alternative', optional note]] } */
const MT = [
  { t: 'I want it', pieces: [['ik wil', 'I want'], ['het', 'it'], ['dat', 'that'], ['niet', 'not'], ['geen', 'no / not any'], ['graag', 'gladly (makes it polite)'], ['koffie', 'coffee'], ['thee', 'tea']],
    why: 'Niet goes after the thing you do not want. Before a noun without "the", Dutch uses geen instead of niet.',
    steps: [
      ['I want it.', 'Ik wil het.'],
      ['I want that.', 'Ik wil dat.'],
      ["I don't want it.", 'Ik wil het niet.', 'Niet comes after it: "I want it not".'],
      ["I don't want that.", 'Ik wil dat niet. / Dat wil ik niet.'],
      ['I want coffee.', 'Ik wil koffie.'],
      ["I don't want coffee.", 'Ik wil geen koffie.', 'A noun without "the" or "a" takes geen, not niet.'],
      ["I don't want tea.", 'Ik wil geen thee.'],
      ['I want tea, not coffee.', 'Ik wil thee, geen koffie.'],
      ["I'd like coffee.", 'Ik wil graag koffie.', 'Graag ("gladly") turns a demand into a polite request.'],
      ["I'd like that.", 'Ik wil dat graag. / Dat wil ik graag.'],
      ["I'd like tea, please.", 'Ik wil graag thee, alsjeblieft. / Ik wil graag thee alstublieft.', 'Alsjeblieft is informal, alstublieft is formal.']
    ] },
  { t: 'Do you want it?', pieces: [['jij wilt / je wilt', 'you want'], ['wil je?', 'do you want?'], ['u wilt / wilt u?', 'you want (formal)'], ['wat', 'what'], ['waarom', 'why']],
    why: 'In a question the verb comes first. When je follows the verb, the -t drops: je wilt, but wil je?',
    steps: [
      ['You want it.', 'Je wilt het. / Jij wilt het.'],
      ['Do you want it?', 'Wil je het?', 'Verb first, and the -t drops before je.'],
      ["Don't you want it?", 'Wil je het niet?'],
      ['Do you want coffee?', 'Wil je koffie?'],
      ["Don't you want coffee?", 'Wil je geen koffie?'],
      ['Would you like coffee? (formal)', 'Wilt u koffie? / Wilt u graag koffie?', 'With u the -t stays: wilt u.'],
      ['What do you want?', 'Wat wil je?'],
      ['What do you want? (formal)', 'Wat wilt u?'],
      ['Why do you want it?', 'Waarom wil je het?'],
      ["Why don't you want it?", 'Waarom wil je het niet?'],
      ["Why don't you want coffee?", 'Waarom wil je geen koffie?']
    ] },
  { t: 'I want to buy it', pieces: [['kopen', 'to buy'], ['hebben', 'to have'], ['doen', 'to do'], ['zien', 'to see'], ['eten', 'to eat'], ['drinken', 'to drink']],
    why: 'After wil, the second verb goes to the very end of the sentence. Everything else sits in between.',
    steps: [
      ['I want to buy it.', 'Ik wil het kopen.', 'Second verb to the end: "I want it buy".'],
      ["I don't want to buy it.", 'Ik wil het niet kopen.'],
      ['I want to have it.', 'Ik wil het hebben.'],
      ['I want to do it.', 'Ik wil het doen.'],
      ["I don't want to do that.", 'Ik wil dat niet doen. / Dat wil ik niet doen.'],
      ['Do you want to see it?', 'Wil je het zien?'],
      ['What do you want to drink?', 'Wat wil je drinken?'],
      ['I want to drink coffee.', 'Ik wil koffie drinken.'],
      ["I don't want to eat.", 'Ik wil niet eten.'],
      ["Why don't you want to eat?", 'Waarom wil je niet eten?'],
      ['What do you want to do?', 'Wat wil je doen?'],
      ["I'd like to see it.", 'Ik wil het graag zien.']
    ] },
  { t: 'Can, must, may', pieces: [['ik kan / je kunt', 'I can / you can'], ['ik moet / je moet', 'I must, have to'], ['ik mag / je mag', 'I may, am allowed'], ['nu', 'now'], ['vandaag', 'today'], ['morgen', 'tomorrow']],
    why: 'Kan, moet and mag work exactly like wil: the main verb goes to the end. Time words come before niet.',
    steps: [
      ['I can do it.', 'Ik kan het doen.'],
      ["I can't do it.", 'Ik kan het niet doen.'],
      ['Can you do it?', 'Kun je het doen? / Kan je het doen?', 'Kun je is standard; kan je is common in speech.'],
      ['I have to do it.', 'Ik moet het doen.'],
      ['I have to do it today.', 'Ik moet het vandaag doen.', 'Time goes before the end verb.'],
      ['I have to buy it now.', 'Ik moet het nu kopen.'],
      ["I can't see it.", 'Ik kan het niet zien.'],
      ['May I see it?', 'Mag ik het zien?'],
      ['Can I have it?', 'Mag ik het hebben? / Kan ik het hebben?'],
      ["You mustn't eat it.", 'Je mag het niet eten.', 'Not allowed = mag niet. (Moet niet means "don\'t have to" in many cases.)'],
      ['Can you do it tomorrow?', 'Kun je het morgen doen? / Kan je het morgen doen?'],
      ["Why can't you do it today?", 'Waarom kun je het vandaag niet doen? / Waarom kan je het vandaag niet doen?', 'Time first, then niet: vandaag niet.']
    ] },
  { t: 'Today I want…', pieces: [['misschien', 'maybe'], ['daarom', "that's why"], ['dan', 'then']],
    why: 'The verb is always the second item. Start with anything other than the subject, and the subject moves behind the verb.',
    steps: [
      ['Today I want to buy it.', 'Vandaag wil ik het kopen.', 'Vandaag takes first place, so ik moves after wil.'],
      ['Tomorrow I can do it.', 'Morgen kan ik het doen.'],
      ['Now I have to eat.', 'Nu moet ik eten.'],
      ['Maybe I can do it tomorrow.', 'Misschien kan ik het morgen doen.'],
      ['Then I want to see it.', 'Dan wil ik het zien.'],
      ["That's why I want to buy it.", 'Daarom wil ik het kopen.'],
      ["That's why I can't do it.", 'Daarom kan ik het niet doen.'],
      ['Maybe you can do it.', 'Misschien kun je het doen. / Misschien kan je het doen.'],
      ["Today I don't want coffee.", 'Vandaag wil ik geen koffie.'],
      ['Tomorrow you have to eat it.', 'Morgen moet je het eten.']
    ] },
  { t: "I'm going to…", pieces: [['ik ga / je gaat', 'I go / you go'], ['ga je?', 'are you going?'], ['we gaan', 'we go'], ['naar huis', 'home (going there)'], ['werken', 'to work'], ['slapen', 'to sleep'], ['later', 'later']],
    why: 'Gaan + a verb at the end means "going to", just like in English.',
    steps: [
      ["I'm going to buy it.", 'Ik ga het kopen.'],
      ["I'm going to do it tomorrow.", 'Ik ga het morgen doen.'],
      ['Are you going to do it?', 'Ga je het doen?', 'Again the -t drops before je: ga je.'],
      ["I'm not going to do it.", 'Ik ga het niet doen.'],
      ["I'm going home.", 'Ik ga naar huis.'],
      ['Are you going home?', 'Ga je naar huis?'],
      ["I'm going to work.", 'Ik ga werken.'],
      ["We're going to eat.", 'We gaan eten. / Wij gaan eten.'],
      ["We're going to eat later.", 'We gaan later eten. / Wij gaan later eten.'],
      ["Later I'm going to sleep.", 'Later ga ik slapen.'],
      ['What are you going to do?', 'Wat ga je doen?'],
      ['What are you going to do tomorrow?', 'Wat ga je morgen doen?']
    ] },
  { t: 'I bought it', pieces: [['ik heb / heb je?', 'I have / have you?'], ['gekocht', 'bought'], ['gedaan', 'done'], ['gezien', 'seen'], ['gegeten', 'eaten'], ['gedronken', 'drunk'], ['gisteren', 'yesterday'], ['al', 'already'], ['nog niet', 'not yet']],
    why: 'For the past, use heb + a past form, and that past form goes to the end like a second verb.',
    steps: [
      ['I bought it.', 'Ik heb het gekocht.', '"I have it bought": gekocht goes to the end.'],
      ['I did it.', 'Ik heb het gedaan.'],
      ["I didn't do it.", 'Ik heb het niet gedaan.'],
      ['Did you see it?', 'Heb je het gezien?'],
      ['Have you eaten?', 'Heb je gegeten?'],
      ["I've already eaten.", 'Ik heb al gegeten.'],
      ["I haven't eaten yet.", 'Ik heb nog niet gegeten.'],
      ['I bought it yesterday.', 'Ik heb het gisteren gekocht.'],
      ['Yesterday I bought it.', 'Gisteren heb ik het gekocht.', 'Verb second again: gisteren heb ik.'],
      ['Why did you do that?', 'Waarom heb je dat gedaan?'],
      ['What did you buy?', 'Wat heb je gekocht?'],
      ["I've already seen it.", 'Ik heb het al gezien.'],
      ['What did you drink?', 'Wat heb je gedronken?']
    ] },
  { t: '…because I am tired', pieces: [['ik ben', 'I am'], ['gegaan', 'gone'], ['gekomen', 'come'], ['komen', 'to come'], ['moe', 'tired'], ['omdat', 'because']],
    why: 'Verbs of moving use ben instead of heb in the past. After omdat, all verbs go to the end of that part.',
    steps: [
      ['I went home.', 'Ik ben naar huis gegaan.', 'Going somewhere takes ben: ik ben gegaan.'],
      ['I came yesterday.', 'Ik ben gisteren gekomen.'],
      ['Did you go home?', 'Ben je naar huis gegaan?'],
      ["I can't come.", 'Ik kan niet komen.'],
      ["I'm tired.", 'Ik ben moe.'],
      ['because I am tired', 'omdat ik moe ben', 'After omdat the verb jumps to the end.'],
      ['because I want it', 'omdat ik het wil'],
      ["because I don't want it", 'omdat ik het niet wil'],
      ["I'm not coming, because I'm tired.", 'Ik kom niet, omdat ik moe ben.'],
      ["I can't come, because I have to work.", 'Ik kan niet komen, omdat ik moet werken. / Ik kan niet komen omdat ik werken moet.'],
      ["I'm going home, because I want to sleep.", 'Ik ga naar huis, omdat ik wil slapen. / Ik ga naar huis omdat ik slapen wil.'],
      ["because I've already eaten", 'omdat ik al gegeten heb / omdat ik al heb gegeten', 'Both orders of the two end verbs are fine.']
    ] }
];

/* Anna, the classmate: she answers some sentences herself, sometimes wrongly. You judge her.
   Per lesson: [after step index, English, Anna's wrong Dutch (null = she is right), correct Dutch, why] */
const MATE = 'Anna';
const MATES = [
  [[2, "I don't want it.", 'Ik wil niet het.', 'Ik wil het niet.', 'Niet comes after het: Ik wil het niet.'],
   [5, "I don't want coffee.", 'Ik wil niet koffie.', 'Ik wil geen koffie.', 'Koffie has no "the" or "a", so it takes geen, not niet.'],
   [8, "I'd like tea.", null, 'Ik wil graag thee.', 'Anna is right: graag makes it polite.']],
  [[2, 'Do you want it?', 'Wilt je het?', 'Wil je het?', 'When je comes after the verb, the -t drops: wil je.'],
   [5, 'Would you like tea? (formal)', null, 'Wilt u thee? / Wilt u graag thee?', 'Anna is right: with u the -t stays.'],
   [8, 'Why do you want coffee?', 'Waarom je wil koffie?', 'Waarom wil je koffie?', 'In a question the verb comes straight after the question word: waarom wil je.']],
  [[2, 'I want to buy coffee.', 'Ik wil kopen koffie.', 'Ik wil koffie kopen.', 'The second verb goes to the very end: koffie kopen.'],
   [6, 'What do you want to eat?', null, 'Wat wil je eten?', 'Anna is right: eten sits at the end.'],
   [9, "I don't want to see it.", 'Ik wil niet het zien.', 'Ik wil het niet zien.', 'Het comes first, then niet, then the verb at the end.']],
  [[2, 'Can you see it?', 'Kun je zien het?', 'Kun je het zien? / Kan je het zien?', 'Zien goes to the end, like every second verb.'],
   [5, 'I have to eat today.', 'Ik moet eten vandaag.', 'Ik moet vandaag eten.', 'Time words go before the end verb: vandaag eten.'],
   [8, 'May I have coffee?', null, 'Mag ik koffie hebben? / Mag ik koffie?', 'Anna is right.']],
  [[1, 'Today I want coffee.', 'Vandaag ik wil koffie.', 'Vandaag wil ik koffie.', 'Verb second: after vandaag comes wil, then ik.'],
   [4, 'Maybe I want to buy it.', null, 'Misschien wil ik het kopen.', 'Anna is right: verb second, kopen at the end.'],
   [7, "That's why I have to eat now.", 'Daarom ik moet nu eten.', 'Daarom moet ik nu eten.', 'Daarom takes first place, so moet comes next.']],
  [[2, 'Are you going to eat?', 'Gaat je eten?', 'Ga je eten?', 'The -t drops before je: ga je.'],
   [5, "I'm going home later.", null, 'Ik ga later naar huis.', 'Anna is right: time comes before place.'],
   [9, "Tomorrow we're going to work.", 'Morgen we gaan werken.', 'Morgen gaan we werken. / Morgen gaan wij werken.', 'Verb second: morgen gaan we.']],
  [[2, 'I bought coffee.', 'Ik heb gekocht koffie.', 'Ik heb koffie gekocht.', 'The past form goes to the end: koffie gekocht.'],
   [6, 'Have you already eaten?', null, 'Heb je al gegeten?', 'Anna is right.'],
   [9, 'Yesterday I drank coffee.', 'Gisteren ik heb koffie gedronken.', 'Gisteren heb ik koffie gedronken.', 'Verb second: gisteren heb ik.']],
  [[1, 'I went home yesterday.', 'Ik heb gisteren naar huis gegaan.', 'Ik ben gisteren naar huis gegaan.', 'Gaan is a moving verb, so it takes ben, not heb.'],
   [6, "because I'm going home", 'omdat ik ga naar huis', 'omdat ik naar huis ga', 'After omdat the verb goes to the end: naar huis ga.'],
   [8, "I'm not coming, because I want to sleep.", null, 'Ik kom niet, omdat ik wil slapen. / Ik kom niet omdat ik slapen wil.', 'Anna is right. Both end orders are fine.'],
   [10, "because I didn't eat", 'omdat ik heb niet gegeten', 'omdat ik niet gegeten heb / omdat ik niet heb gegeten', 'After omdat, both verbs go to the end.']]
];

let mtProg = lsGet('woordje.mt', {});
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const mtS = { li: 0, queue: [], pos: 0, first: 0, missed: new Set(), rec: null, listen: false, mates: 0, judged: 0 };
const SPK = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
const MIC = '<svg class="icon" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

const mtAlts = (s) => s.split(' / ').map(x => x.trim());
const EQ = { jij: 'je', wij: 'we', zij: 'ze', mij: 'me', kun: 'kan', alstublieft: 'alsjeblieft', hen: 'ze', 1: 'een', 2: 'twee', 3: 'drie', 4: 'vier', 5: 'vijf', 6: 'zes', 7: 'zeven', 8: 'acht', 9: 'negen', 10: 'tien' };
function numNl(n) {
  const U = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
  const T = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
  if (n < 20) return U[n];
  if (n < 100) return (n % 10 ? U[n % 10] + 'en' : '') + T[Math.floor(n / 10)];
  if (n === 100) return 'honderd';
  if (n === 1000) return 'duizend';
  return String(n);
}
const mtWords = (s) => normA(s).replace(/[€.,!?;:"'()…]/g, ' ').split(/\s+/).filter(Boolean).map(w => /^\d+$/.test(w) ? numNl(+w) : (EQ[w] || w));
function mtNext() { for (let i = 0; i < MT.length; i++) if (!(mtProg[i] && mtProg[i].done)) return i; return 0; }
function mtEl(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function mtSpk(text, label) { const b = mtEl('button', 'phbtn'); b.innerHTML = SPK; b.setAttribute('aria-label', label || 'Hear ' + text); b.onclick = () => speakNl(text); return b; }

function mtHome() {
  mtStop(); mtS.fromNav = false;
  const box = $('#mtBody'); box.textContent = '';
  $('#mtTitle').textContent = 'Sentence builder';
  const intro = mtEl('div', 'vcard');
  intro.append(mtEl('p', 'grule', 'Build Dutch sentences yourself, one small piece at a time. Read the English, take your time to think it out, then say it out loud. No memorising: each step reuses everything before it.'));
  const nxt = mtNext();
  const go = mtEl('button', 'btn primary', (mtProg[nxt] ? 'Continue: ' : 'Start: ') + MT[nxt].t); go.onclick = () => mtOpen(nxt);
  intro.append(go);
  const nDone = MT.filter((_, i) => mtProg[i] && mtProg[i].done).length;
  const pr = mtEl('div', 'vprog'); const bar = mtEl('div', 'vbar'); const fill = document.createElement('i'); fill.style.width = (100 * nDone / MT.length) + '%';
  bar.append(fill); pr.append(bar, mtEl('small', null, nDone + ' / ' + MT.length + ' lessons')); intro.append(pr);
  if (nDone) {
    const rv = mtEl('button', 'btn', 'Mixed review · 15 sentences'); rv.onclick = mtReview;
    intro.append(rv, mtEl('p', 'grule mtsmall', 'Sentences from the lessons you have done, shuffled. Old pieces stay fresh.'));
  }
  box.append(intro, lvlLegend(true));
  const units = ((typeof MT_UNITS !== 'undefined') ? MT_UNITS : [[0, 'Lessons']]).slice().sort((a, b) => a[0] - b[0]);
  let grp = box;
  MT.forEach((L, i) => {
    const ui = units.findIndex(x => x[0] === i);
    if (ui >= 0) {
      const end = ui + 1 < units.length ? units[ui + 1][0] : MT.length;
      const done = MT.slice(i, end).filter((_, k) => mtProg[i + k] && mtProg[i + k].done).length;
      grp = document.createElement('details'); grp.className = 'mtunit';
      if (nxt >= i && nxt < end) grp.open = true;
      const sm = document.createElement('summary');
      const ut = mtEl('span', null, units[ui][1]); ut.append(lvlTag(units[ui][2] || (ui < 5 ? 'A1' : ui < 10 ? 'A2' : 'B1')));
      sm.append(ut, mtEl('small', null, done + ' / ' + (end - i)));
      grp.append(sm); box.append(grp);
    }
    const p = mtProg[i];
    const row = mtEl('button', 'mtrow' + (p && p.done ? ' done' : ''));
    const n = mtEl('span', 'mtn', p && p.done ? '✓' : String(i + 1));
    const tx = mtEl('span', 'mttx'); tx.append(mtEl('b', null, MT[i].t), mtEl('small', null, MT[i].steps.length + ' sentences · ' + MT[i].pieces.map(x => x[0]).slice(0, 4).join(', ') + (MT[i].pieces.length > 4 ? '…' : '')));
    row.append(n, tx);
    if (p && p.done) row.append(mtEl('span', 'mtsc', p.first + '/' + MT[i].steps.length));
    row.onclick = () => mtOpen(i);
    grp.append(row);
  });
  if (!SR) box.append(mtEl('p', 'gtip', 'Your browser has no speech recognition, so you say each answer aloud and then tap Show answer. It works just as well.'));
}

function mtOpen(i) {
  mtStop();
  mtS.li = i; mtS.review = false; const L = MT[i];
  const box = $('#mtBody'); box.textContent = ''; window.scrollTo(0, 0);
  $('#mtTitle').textContent = (i + 1) + '. ' + L.t;
  const card = mtEl('div', 'vcard');
  card.append(mtEl('div', 'eyebrow', 'New pieces'));
  const list = mtEl('div', 'mtpieces');
  for (const [nl, en] of L.pieces) { const r = mtEl('div', 'mtpiece'); const t = mtEl('div', 'mttx'); t.append(mtEl('b', null, nl), mtEl('small', null, en)); r.append(t, mtSpk(nl.split(' / ')[0].replace('?', ''))); list.append(r); }
  card.append(list, mtEl('p', 'gtip', L.why));
  const start = mtEl('button', 'btn primary', 'Start speaking'); start.onclick = () => mtStart();
  const listen = mtEl('button', 'btn', 'Listen hands-free'); listen.onclick = () => mtListen();
  card.append(start, listen, mtEl('p', 'grule mtsmall', 'Hands-free plays the English, pauses so you can answer aloud, then plays the Dutch. Good for walking or commuting.'));
  if (window.cDoneBtn) card.append(cDoneBtn('s:' + i, () => mtOpen(i)));
  box.append(card);
}

function mtStart() {
  const L = MT[mtS.li]; mtS.steps = L.steps;
  mtS.queue = []; mtS.pos = 0; mtS.first = 0; mtS.missed = new Set(); mtS.mates = 0; mtS.judged = 0;
  const ms = MATES[mtS.li] || [];
  L.steps.forEach((_, j) => { mtS.queue.push(j); ms.forEach((x, k) => { if (x[0] === j) mtS.queue.push({ m: k }); }); });
  mtStep();
}

function mtBar(box) {
  const total = mtS.queue.length;
  const pr = mtEl('div', 'vprog'); const bar = mtEl('div', 'vbar'); const fill = document.createElement('i'); fill.style.width = (100 * mtS.pos / total) + '%';
  bar.append(fill); pr.append(bar, mtEl('small', null, mtS.pos + ' / ' + total)); box.append(pr);
}

function mtStep() {
  mtStopRec();
  if (mtS.pos >= mtS.queue.length) return mtDone();
  if (typeof mtS.queue[mtS.pos] === 'object') return mtMate(MATES[mtS.li][mtS.queue[mtS.pos].m]);
  const j = mtS.queue[mtS.pos], [en] = mtS.steps[j];
  const box = $('#mtBody'); box.textContent = ''; window.scrollTo(0, 0);
  mtBar(box);
  const card = mtEl('div', 'vcard mtcard');
  card.append(mtEl('div', 'eyebrow', 'Say it in Dutch'), mtEl('div', 'mten', en));
  const heard = mtEl('div', 'mtheard'); heard.setAttribute('aria-live', 'polite');
  card.append(mtEl('p', 'grule mtsmall', 'Say it out loud or type it. Stuck? Tap Hint.'));
  if (SR) {
    const mic = mtEl('button', 'mtmic'); mic.innerHTML = MIC + '<span>Tap and speak</span>'; mic.setAttribute('aria-label', 'Speak your answer');
    mic.onclick = () => mtListenAnswer(mic, heard);
    card.append(mic);
  }
  card.append(heard);
  const nl = mtAlts(mtS.steps[j][1])[0];
  mtS.hinted = 0;
  card.append(qAnswer('Type it in Dutch', (v) => mtReveal([v])));
  const hints = mtEl('div'); hints.style.cssText = 'display:flex;flex-direction:column;gap:10px'; card.append(hints);
  const row = mtEl('div', 'vrow mtbtns');
  const show = mtEl('button', 'btn', 'Show answer'); show.onclick = () => mtReveal(null);
  row.append(qHints(hints, [() => qPattern(nl), () => qTiles(nl.split(' '), (v) => mtReveal([v]))], (n) => mtS.hinted = n), show);
  card.append(row);
  box.append(card);
}

function mtListenAnswer(mic, heard, done = mtReveal) {
  if (mtS.rec) { mtS.rec.stop(); return; }
  if (!navigator.onLine) toast('Speech recognition may need internet. If nothing happens, just say it and tap Show answer.');
  const rec = new SR(); mtS.rec = rec;
  rec.lang = 'nl-NL'; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
  let finals = null;
  mic.classList.add('on'); mic.querySelector('span').textContent = 'Listening… tap to stop';
  rec.onresult = (e) => {
    const r = e.results[e.results.length - 1];
    heard.textContent = r[0].transcript;
    if (r.isFinal) finals = Array.from(r).map(a => a.transcript);
  };
  rec.onerror = (e) => {
    const m = { 'not-allowed': 'Microphone blocked. Allow it in your browser settings, or say it aloud and tap Show answer.', 'service-not-allowed': 'Speech recognition is not available here. Say it aloud and tap Show answer.', network: 'Speech recognition needs internet. Say it aloud and tap Show answer.', 'no-speech': "I didn't hear anything. Try again, a bit closer to the mic.", 'language-not-supported': 'Dutch speech recognition is not available on this device.' }[e.error];
    if (m) toast(m);
  };
  rec.onend = () => {
    mtS.rec = null; mic.classList.remove('on'); mic.querySelector('span').textContent = 'Tap and speak';
    if (finals && finals.length) done(finals);
  };
  try { rec.start(); } catch (err) { mtS.rec = null; mic.classList.remove('on'); toast('Could not start the microphone.'); }
}

function mtGrade(spoken, ans) {
  let best = { d: Infinity, alt: mtAlts(ans)[0], said: spoken[0] };
  for (const s of spoken) for (const a of mtAlts(ans)) {
    const d = lev(mtWords(s), mtWords(a));
    if (d < best.d) best = { d, alt: a, said: s };
  }
  const n = mtWords(best.alt).length;
  best.level = best.d === 0 ? 'ok' : (best.d === 1 && n >= 3) ? 'close' : 'off';
  return best;
}

function mtReveal(spoken) {
  mtStopRec();
  const j = mtS.queue[mtS.pos], [en, nl, note] = mtS.steps[j];
  const box = $('#mtBody'); box.textContent = '';
  mtBar(box);
  const card = mtEl('div', 'vcard mtcard');
  card.append(mtEl('div', 'mtq', en));
  const g = spoken ? mtGrade(spoken, nl) : null;
  const main = g ? g.alt : mtAlts(nl)[0];
  const ansRow = mtEl('div', 'gtop');
  const ans = mtEl('div', 'mtnl');
  if (g && g.level !== 'ok') {
    const said = new Set(mtWords(g.said));
    for (const w of main.split(' ')) { const sp = mtEl('span', said.has(mtWords(w)[0]) ? null : 'mtmiss', w); ans.append(sp, document.createTextNode(' ')); }
  } else ans.textContent = main;
  ansRow.append(ans, mtSpk(main));
  card.append(ansRow);
  const others = mtAlts(nl).filter(a => a !== main);
  if (others.length) card.append(mtEl('div', 'gen', 'Also right: ' + others.join(' · ')));
  if (g) {
    const v = mtEl('div', 'mtverdict ' + g.level);
    v.textContent = g.level === 'ok' ? (mtS.hinted ? '✓ Right, with a hint.' : '✓ Spot on.') : g.level === 'close' ? 'Almost there.' : 'Not quite. Compare with the answer.';
    const you = mtEl('div', 'gen', 'You said: ');
    const want = new Set(mtWords(main));
    for (const w of g.said.split(/\s+/)) { const x = mtWords(w)[0]; you.append(mtEl('span', x && !want.has(x) ? 'mtextra' : null, w), document.createTextNode(' ')); }
    card.append(v, you);
    if (g.level !== 'ok') card.append(mtEl('div', 'gen', 'Highlighted in the answer: a word you missed. Struck out in yours: a word that does not belong.'));
  }
  if (note) card.append(mtEl('p', 'gtip', note));
  const row = mtEl('div', 'vrow mtbtns');
  const again = mtEl('button', 'btn', 'Again later'); const got = mtEl('button', 'btn primary', 'Got it');
  if (g && g.level === 'off') { again.className = 'btn primary'; got.className = 'btn'; }
  again.onclick = () => mtRate(false); got.onclick = () => mtRate(true);
  row.append(again, got); card.append(row);
  box.append(card);
  speakQuiet(main);
}

/* Mark the words of a that are not part of the longest common sequence with b. */
function mtDiff(a, b) {
  const A = a.map(w => mtWords(w)[0] || ''), B = b.map(w => mtWords(w)[0] || '');
  const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const keep = new Array(A.length).fill(false); let i = 0, j = 0;
  while (i < A.length && j < B.length) { if (A[i] === B[j]) { keep[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return keep;
}
function mtMarked(text, other, cls) {
  const el = mtEl('div', null); const a = text.split(' '), keep = mtDiff(a, other.split(' '));
  a.forEach((w, k) => el.append(mtEl('span', keep[k] ? null : cls, w), document.createTextNode(' ')));
  return el;
}
function mtAnna(card, en, says) {
  const head = mtEl('div', 'mtmate'); const av = mtEl('span', 'mtav', MATE[0]); av.setAttribute('aria-hidden', 'true');
  const t = mtEl('div', 'mttx'); t.append(mtEl('b', null, MATE + "'s turn"), mtEl('small', null, 'Your classmate tries this one.'));
  head.append(av, t); card.append(head, mtEl('div', 'mtq', en));
  const row = mtEl('div', 'gtop'); const s = mtEl('div', 'mtanna', '“' + says + '”'); row.append(s, mtSpk(says, 'Hear what ' + MATE + ' said')); card.append(row);
  return s;
}
function mtMate(x) {
  mtStopRec();
  const [, en, wrong, right] = x, says = wrong || mtAlts(right)[0];
  const box = $('#mtBody'); box.textContent = ''; window.scrollTo(0, 0);
  mtBar(box);
  const card = mtEl('div', 'vcard mtcard mtcardm');
  mtAnna(card, en, says);
  card.append(mtEl('p', 'grule mtsmall', 'Is ' + MATE + ' right? Listen to the sentence in your head first.'));
  const row = mtEl('div', 'vrow mtbtns');
  const no = mtEl('button', 'btn', 'Wrong'), yes = mtEl('button', 'btn', 'Right');
  no.onclick = () => mtJudge(x, false); yes.onclick = () => mtJudge(x, true);
  row.append(no, yes); card.append(row); box.append(card);
  setTimeout(() => speakQuiet(says), 250);
}
function mtJudge(x, saidRight) {
  const wrong = x[2], good = saidRight === !wrong;
  mtS.mates++; if (good) mtS.judged++;
  if (wrong && good) return mtMateFix(x);
  mtMateResult(x, good, null);
}
function mtMateFix(x) {
  const [, en, wrong] = x;
  const box = $('#mtBody'); box.textContent = '';
  mtBar(box);
  const card = mtEl('div', 'vcard mtcard mtcardm');
  mtAnna(card, en, wrong);
  card.append(mtEl('div', 'mtverdict ok', '✓ Well spotted. ' + MATE + ' made a mistake.'), mtEl('p', 'grule mtsmall', 'Now help her: say the sentence the right way.'));
  const heard = mtEl('div', 'mtheard'); heard.setAttribute('aria-live', 'polite');
  if (SR) { const mic = mtEl('button', 'mtmic'); mic.innerHTML = MIC + '<span>Tap and speak</span>'; mic.setAttribute('aria-label', 'Say the correct sentence'); mic.onclick = () => mtListenAnswer(mic, heard, (f) => mtMateResult(x, true, f)); card.append(mic); }
  card.append(heard);
  const show = mtEl('button', SR ? 'btn' : 'btn primary', 'Show answer'); show.onclick = () => mtMateResult(x, true, null);
  card.append(show); box.append(card);
}
function mtMateResult(x, good, spoken) {
  mtStopRec();
  const [, en, wrong, right, why] = x;
  const box = $('#mtBody'); box.textContent = '';
  mtBar(box);
  const card = mtEl('div', 'vcard mtcard mtcardm');
  card.append(mtEl('div', 'mtq', en));
  const g = spoken ? mtGrade(spoken, right) : null;
  const main = g ? g.alt : mtAlts(right)[0];
  if (!spoken) card.append(mtEl('div', 'mtverdict ' + (good ? 'ok' : 'off'), good ? (wrong ? '✓ Well spotted.' : '✓ Yes, ' + MATE + ' got it right.') : (wrong ? MATE + ' made a mistake here.' : 'Actually, ' + MATE + ' was right.')));
  if (wrong) {
    const a = mtEl('div', 'mtwas'); a.append(mtEl('small', null, MATE + ' said'), mtMarked(wrong, main, 'mtextra')); card.append(a);
  }
  const ansRow = mtEl('div', 'gtop'); const ans = mtEl('div', 'mtnl');
  ans.append(wrong ? mtMarked(main, wrong, 'mtmiss') : document.createTextNode(main));
  ansRow.append(ans, mtSpk(main)); card.append(ansRow);
  const others = mtAlts(right).filter(a => a !== main);
  if (others.length) card.append(mtEl('div', 'gen', 'Also right: ' + others.join(' · ')));
  if (g) {
    card.append(mtEl('div', 'mtverdict ' + g.level, g.level === 'ok' ? '✓ And you fixed it perfectly.' : g.level === 'close' ? 'Almost fixed.' : 'Not quite. Compare with the answer.'));
    card.append(mtEl('div', 'gen', 'You said: "' + g.said + '"'));
  }
  card.append(mtEl('p', 'gtip', why));
  const next = mtEl('button', 'btn primary', 'Continue'); next.onclick = () => { mtS.pos++; mtStep(); };
  card.append(next); box.append(card);
  speakQuiet(main);
}

function mtRate(ok) {
  const j = mtS.queue[mtS.pos];
  if (ok) { if (!mtS.missed.has(j)) mtS.first++; }
  else { mtS.missed.add(j); mtS.queue.push(j); }
  mtS.pos++; mtStep();
}

function mtReview(range) {
  mtStop();
  const pool = []; mtS.range = Array.isArray(range) ? range : null;
  MT.forEach((L, i) => { if (mtS.range ? i >= mtS.range[0] && i < mtS.range[1] : mtProg[i] && mtProg[i].done) L.steps.forEach(s => pool.push(s)); });
  for (let i = pool.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [pool[i], pool[k]] = [pool[k], pool[i]]; }
  mtS.review = true; mtS.steps = pool.slice(0, 15);
  mtS.queue = mtS.steps.map((_, j) => j); mtS.pos = 0; mtS.first = 0; mtS.missed = new Set(); mtS.mates = 0; mtS.judged = 0;
  $('#mtTitle').textContent = mtS.range ? 'Unit check' : 'Mixed review';
  mtStep();
}

function mtDone() {
  if (mtS.review) {
    const n = mtS.steps.length, box = $('#mtBody'); box.textContent = '';
    const card = mtEl('div', 'vcard');
    card.append(mtEl('div', 'eyebrow', 'Review done'), mtEl('div', 'mten', mtS.first + ' of ' + n + ' right first time'));
    card.append(mtEl('p', 'grule', mtS.first === n ? 'Everything is still there. Time for a new lesson.' : 'Good work. Mixing old sentences is how they stick.'));
    const again = mtEl('button', 'btn primary', 'Another review'); again.onclick = () => mtReview(mtS.range);
    const bk = mtEl('button', 'linkbtn', 'All lessons'); bk.onclick = mtHome;
    card.append(again, bk); box.append(card); cheer(card); return;
  }
  const L = MT[mtS.li], n = L.steps.length;
  const prev = mtProg[mtS.li];
  mtProg[mtS.li] = { done: 1, first: Math.max(mtS.first, prev ? prev.first : 0), at: Date.now() }; lsSet('woordje.mt', mtProg);
  const box = $('#mtBody'); box.textContent = '';
  const card = mtEl('div', 'vcard');
  card.append(mtEl('div', 'eyebrow', 'Lesson done'), mtEl('div', 'mten', mtS.first + ' of ' + n + ' right first time'));
  if (mtS.mates) card.append(mtEl('p', 'mtverdict ' + (mtS.judged === mtS.mates ? 'ok' : 'close'), 'You judged ' + mtS.judged + ' of ' + mtS.mates + ' of ' + MATE + "'s answers correctly."));
  card.append(mtEl('p', 'grule', mtS.first === n ? 'Perfect. You built every sentence yourself.' : 'The ones you repeated will come back in later lessons. Doing a lesson twice is normal.'));
  if (mtS.li + 1 < MT.length) { const nx = mtEl('button', 'btn primary', 'Next: ' + MT[mtS.li + 1].t); nx.onclick = () => mtOpen(mtS.li + 1); card.append(nx); }
  const re = mtEl('button', 'btn', 'Do it again'); re.onclick = () => mtStart();
  const bk = mtEl('button', 'linkbtn', 'All lessons'); bk.onclick = mtHome;
  card.append(re, bk); box.append(card); cheer(card);
}

/* Hands-free: English prompt, pause to answer aloud, Dutch answer. */
function englishVoice() { const v = speechSynthesis.getVoices(); return v.find(x => /^en[-_](GB|US)/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)); }
function mtSay(text, voice, rate) {
  if (piperVoice() && voice && /^nl/i.test(voice.lang)) return piperSpeak(text, rate).catch(() => mtSayDevice(text, voice, rate));
  return mtSayDevice(text, voice, rate);
}
function mtSayDevice(text, voice, rate) {
  return new Promise(res => {
    let u;
    if (voice && /^nl/i.test(voice.lang)) u = nlUtter(text, voice, rate);
    else { u = new SpeechSynthesisUtterance(text); if (voice) { u.voice = voice; u.lang = voice.lang; } u.rate = rate || 0.95; }
    u.onend = res; u.onerror = res; speechSynthesis.speak(u);
    setTimeout(res, 15000);
  });
}
const mtWait = (ms) => new Promise(r => { mtS.timer = setTimeout(r, ms); });
async function mtListen() {
  if (!('speechSynthesis' in window)) return toast('Speech is not supported in this browser.');
  await voicesReady();
  const nlV = dutchVoice(); if (!nlV) return toast('No Dutch voice on this device. Add one in your system text-to-speech settings.');
  const enV = englishVoice();
  const L = MT[mtS.li]; const run = {}; mtS.listen = run;
  const box = $('#mtBody'); box.textContent = '';
  const card = mtEl('div', 'vcard mtcard');
  const prog = mtEl('div', 'eyebrow'); const enT = mtEl('div', 'mten'); const nlT = mtEl('div', 'mtnl'); const st = mtEl('p', 'grule mtsmall');
  const stop = mtEl('button', 'btn', 'Stop'); stop.onclick = () => mtOpen(mtS.li);
  card.append(prog, enT, st, nlT, stop); box.append(card);
  for (let k = 0; k < L.steps.length; k++) {
    if (mtS.listen !== run) return;
    const [en, nl] = L.steps[k], ans = mtAlts(nl)[0];
    prog.textContent = 'Hands-free · ' + (k + 1) + ' / ' + L.steps.length; enT.textContent = en; nlT.textContent = ''; st.textContent = '';
    await mtSay(en, enV, 0.95); if (mtS.listen !== run) return;
    st.textContent = 'Your turn. Say it out loud…';
    await mtWait(3000 + 600 * ans.split(' ').length); if (mtS.listen !== run) return;
    st.textContent = ''; nlT.textContent = ans;
    await mtSay(ans, nlV); if (mtS.listen !== run) return;
    await mtWait(900); if (mtS.listen !== run) return;
    await mtSay(ans, nlV); if (mtS.listen !== run) return;
    await mtWait(1500);
  }
  if (mtS.listen === run) { mtS.listen = false; st.textContent = 'Done. Now try it with the mic: Start speaking.'; stop.textContent = 'Back to lesson'; }
}

function mtStopRec() { if (mtS.rec) { try { mtS.rec.abort(); } catch (e) {} mtS.rec = null; } }
function mtStop() { mtStopRec(); if (mtS.listen) { mtS.listen = false; clearTimeout(mtS.timer); speechSynthesis.cancel(); piperStop(); } }

$('#btnMt').onclick = () => { show('mt'); mtHome(); };
$('#mtBack').onclick = () => {
  const inLesson = $('#mtTitle').textContent !== 'Sentence builder';
  if (inLesson && !mtS.fromNav) mtHome(); else { mtStop(); mtS.fromNav = false; show('home'); }
};
