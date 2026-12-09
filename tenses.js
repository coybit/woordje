'use strict';
/* Verb trainer → Tenses: a one-screen cheat sheet of every tense, active and passive.
   Row: [name, CEFR level, formula, Dutch example with [verb parts] marked, English]. */
const TENSE_SHEET = [
  { t: 'Now and future', rows: [
    ['Present', 'A1', 'stem (+t / +en)', 'Ik [werk] thuis. Hij [werkt] thuis.', 'I work / I am working at home.'],
    ['Right now', 'A2', 'zijn aan het + infinitive', 'Ik [ben] aan het [werken].', 'I am (busy) working.'],
    ['Future (spoken)', 'A1', 'gaan + infinitive', 'Ik [ga] morgen [werken].', "I'm going to work tomorrow."],
    ['Future (promise, formal)', 'A2', 'zullen + infinitive', 'Ik [zal] het morgen [doen].', "I'll do it tomorrow."],
    ['Future with a time word', 'A1', 'present + time', 'Morgen [werk] ik thuis.', "I'm working at home tomorrow."]
  ], tip: 'Dutch often uses the plain present for the future when a time word makes it clear.' },
  { t: 'Past', rows: [
    ['Perfect', 'A2', 'hebben / zijn + participle', 'Ik [heb] [gewerkt]. Ik [ben] [gegaan].', 'I worked / I have worked. I went.'],
    ['Imperfect', 'A2', 'stem + te(n) / de(n), or strong form', 'Ik [werkte]. Wij [gingen].', 'I worked. We went.'],
    ['Past perfect', 'B1', 'had / was + participle', 'Ik [had] al [gegeten].', 'I had already eaten.'],
    ['Was doing', 'B1', 'was aan het + infinitive', 'Ik [was] aan het [koken].', 'I was cooking.']
  ], tip: 'In conversation the perfect is the normal past. The imperfect is for stories, descriptions and was/had.' },
  { t: 'Would and could have', rows: [
    ['Would', 'B1', 'zou + infinitive', 'Ik [zou] graag [komen].', "I'd like to come."],
    ['Would have', 'B1', 'zou + participle + hebben/zijn, or had/was + participle', 'Ik [zou] het [gedaan] [hebben]. Ik [had] het [gedaan].', 'I would have done it.'],
    ['Should / could have', 'B1', 'had + infinitive + moeten/kunnen', 'Je [had] me [moeten] [bellen].', 'You should have called me.'],
    ['Future perfect', 'B2', 'zal + participle + hebben/zijn', 'Morgen [zal] ik het [gedaan] [hebben].', 'By tomorrow I will have done it.']
  ], tip: null },
  { t: 'Passive', rows: [
    ['Present', 'B1', 'wordt / worden + participle', 'Het huis [wordt] [gebouwd].', 'The house is being built.'],
    ['Imperfect', 'B1', 'werd / werden + participle', 'Het huis [werd] in 1990 [gebouwd].', 'The house was built in 1990.'],
    ['Perfect', 'B1', 'is / zijn + participle', 'Het huis [is] [gebouwd].', 'The house has been built.'],
    ['Past perfect', 'B2', 'was / waren + participle', 'Het huis [was] al [gebouwd].', 'The house had already been built.'],
    ['Future', 'B2', 'zal + participle + worden', 'Het huis [zal] [gebouwd] [worden].', 'The house will be built.'],
    ['With a modal', 'B1', 'moet / kan + participle + worden', 'Het huis [moet] [geverfd] [worden].', 'The house must be painted.'],
    ['Would', 'B2', 'zou + participle + worden', 'Het huis [zou] [verkocht] [worden].', 'The house would be sold.'],
    ['No one named', 'B1', 'er wordt + participle', 'Er [wordt] hier veel [gefietst].', 'People cycle a lot here.']
  ], tip: 'Add who did it with door: Het huis is door mijn opa gebouwd. In the perfect passive, geworden is usually dropped.' }
];
const TENSE_RULES = [
  ['Hebben or zijn?', 'Most verbs take hebben. Zijn is for moving to a place or a change of state. See the full list in "Perfect with zijn" above.'],
  ["'t kofschip: -te or -de, -t or -d?", "If the stem ends in a letter of 't kofschip (t, k, f, s, ch, p), use -te(n) and -t: werkte, gewerkt. Otherwise -de(n) and -d: woonde, gewoond. Check the letter before -en in the infinitive: leven → leefde, verhuizen → verhuisde."],
  ['When is there no ge-?', 'Verbs starting with be-, ge-, her-, er-, ver- or ont- get no extra ge-: betaald, gebeurd, herhaald, vertrokken, ontmoet. Separable verbs put ge- in the middle: opgebeld, meegenomen.'],
  ['Where do the verbs go?', 'The conjugated verb is second; all other verbs go to the end. In a side clause (omdat, dat…) they all go to the end: omdat het huis gebouwd wordt.']
];

/* Perfect with zijn. [infinitive, participle, English] */
const ZIJN_PERFECT = [
  { t: 'Going somewhere', r: 'Movement away, towards or to a place.', w: [['gaan', 'gegaan', 'to go'], ['komen', 'gekomen', 'to come'], ['vertrekken', 'vertrokken', 'to leave'], ['aankomen', 'aangekomen', 'to arrive'], ['weggaan', 'weggegaan', 'to go away'], ['terugkomen', 'teruggekomen', 'to come back'], ['vallen', 'gevallen', 'to fall'], ['instappen', 'ingestapt', 'to get on'], ['uitstappen', 'uitgestapt', 'to get off'], ['verhuizen', 'verhuisd', 'to move house']] },
  { t: 'Changing', r: 'Something becomes different, starts or ends.', w: [['worden', 'geworden', 'to become'], ['beginnen', 'begonnen', 'to begin'], ['stoppen (met)', 'gestopt', 'to stop, to quit'], ['opstaan', 'opgestaan', 'to get up'], ['wakker worden', 'wakker geworden', 'to wake up'], ['in slaap vallen', 'in slaap gevallen', 'to fall asleep'], ['groeien', 'gegroeid', 'to grow'], ['trouwen', 'getrouwd', 'to get married'], ['sterven', 'gestorven', 'to die'], ['overlijden', 'overleden', 'to pass away'], ['verdwijnen', 'verdwenen', 'to disappear'], ['ontstaan', 'ontstaan', 'to arise'], ['stijgen', 'gestegen', 'to rise'], ['dalen', 'gedaald', 'to fall, drop'], ['afvallen', 'afgevallen', 'to lose weight'], ['slagen', 'geslaagd', 'to pass (exam)'], ['zakken', 'gezakt', 'to fail (exam)']] },
  { t: 'Staying and being', r: 'Zijn itself and blijven.', w: [['zijn', 'geweest', 'to be'], ['blijven', 'gebleven', 'to stay']] },
  { t: 'Happening and turning out', r: 'Things that happen to you.', w: [['gebeuren', 'gebeurd', 'to happen'], ['lukken', 'gelukt', 'to succeed'], ['mislukken', 'mislukt', 'to fail'], ['vergeten', 'vergeten', 'to forget'], ['meevallen', 'meegevallen', 'to be better than expected'], ['tegenvallen', 'tegengevallen', 'to be disappointing'], ['bevallen', 'bevallen', 'to please / to give birth']] }
];
const ZIJN_HET = new Set(['gebeuren', 'lukken', 'mislukken', 'meevallen', 'tegenvallen', 'ontstaan', 'stijgen', 'dalen', 'verdwijnen']);
const ZIJN_BOTH = [['lopen', 'gelopen'], ['rijden', 'gereden'], ['fietsen', 'gefietst'], ['zwemmen', 'gezwommen'], ['vliegen', 'gevlogen'], ['rennen', 'gerend'], ['wandelen', 'gewandeld']];
function renderZijn(box) {
  const card = mtEl('section', 'gcard');
  const h = mtEl('h3', null, 'Perfect with zijn'); h.append(lvlTag('A2')); card.append(h);
  card.append(mtEl('p', 'grule', 'Most verbs use hebben. These use zijn: they show movement to a place or a change of state. Tap a word to hear it.'));
  const ex = mtEl('button', 'gex tsrow'); const s = mtEl('div', 'ernl');
  s.append(document.createTextNode('Ik '), mtEl('mark', 'erhl', 'ben'), document.createTextNode(' naar huis '), mtEl('mark', 'erhl', 'gegaan'), document.createTextNode('.'));
  ex.append(s, mtEl('div', 'gen', 'I went home.')); ex.onclick = () => speakNl('Ik ben naar huis gegaan.'); card.append(ex);
  for (const g of ZIJN_PERFECT) {
    const sub = mtEl('div', 'tshead'); sub.style.marginTop = '12px'; sub.append(mtEl('b', null, g.t), mtEl('span', 'tsform', g.r)); card.append(sub);
    const grid = mtEl('div', 'lkwords');
    for (const [inf, part, en] of g.w) {
      const b = mtEl('button', 'lkw'); b.append(mtEl('b', null, 'is ' + part), mtEl('span', null, inf + ' · ' + en));
      const say = (ZIJN_HET.has(inf) ? 'Het is ' : 'Ik ben ') + part + '.'; b.setAttribute('aria-label', 'Hear: ' + say); b.onclick = () => speakNl(say); grid.append(b);
    }
    card.append(grid);
  }
  const sub = mtEl('div', 'tshead'); sub.style.marginTop = '12px'; sub.append(mtEl('b', null, 'Both: hebben or zijn'), mtEl('span', 'tsform', 'Hebben for the activity, zijn when you go somewhere.')); card.append(sub);
  for (const [inf, part] of ZIJN_BOTH.slice(0, 2)) {
    for (const [txt, en] of [['Ik heb vandaag veel ' + part + '.', 'I ' + (inf === 'lopen' ? 'walked' : 'drove') + ' a lot today.'], ['Ik ben naar huis ' + part + '.', 'I ' + (inf === 'lopen' ? 'walked' : 'drove') + ' home.']]) {
      const r = mtEl('button', 'gex tsrow'); r.append(mtEl('div', 'ernl', txt), mtEl('div', 'gen', en)); r.onclick = () => speakNl(txt); card.append(r);
    }
  }
  card.append(mtEl('p', 'gtip', 'Same for ' + ZIJN_BOTH.slice(2).map(x => x[0]).join(', ') + '. Quick test: is there a destination (naar…, weg, terug) or a change? Then use zijn.'));
  box.append(card);
}

function renderTenses() {
  const box = $('#vTenses'); if (box.dataset.done) return; box.dataset.done = '1';
  const intro = mtEl('p', 'grule', 'Every tense on one page. The marked words are the verb parts. Tap a sentence to hear it.'); intro.style.margin = '0 2px 12px';
  box.append(intro, lvlLegend(true));
  for (const g of TENSE_SHEET) {
    const card = mtEl('section', 'gcard'); card.append(mtEl('h3', null, g.t));
    for (const [name, lv, form, ex, en] of g.rows) {
      const row = mtEl('button', 'gex tsrow');
      const head = mtEl('div', 'tshead'); const nm = mtEl('b', null, name); nm.append(lvlTag(lv)); head.append(nm, mtEl('span', 'tsform', form));
      const s = mtEl('div', 'ernl');
      for (const part of ex.split(/(\[[^\]]+\])/)) { if (!part) continue; if (part[0] === '[') s.append(mtEl('mark', 'erhl', part.slice(1, -1))); else s.append(document.createTextNode(part)); }
      row.append(head, s, mtEl('div', 'gen', en));
      row.onclick = () => speakNl(ex.replace(/[\[\]]/g, ''));
      card.append(row);
    }
    if (g.tip) card.append(mtEl('p', 'gtip', g.tip));
    box.append(card);
    if (g.t === 'Past') renderZijn(box);
  }
  const rules = mtEl('section', 'gcard'); rules.append(mtEl('h3', null, 'Four rules that cover the rest'));
  for (const [q, a] of TENSE_RULES) { const d = mtEl('div', 'gex'); d.append(mtEl('b', null, q), mtEl('p', 'grule', a)); d.lastChild.style.margin = '4px 0 0'; rules.append(d); }
  box.append(rules);
}
