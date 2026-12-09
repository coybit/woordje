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
  ['Hebben or zijn?', 'Most verbs take hebben. Zijn is for moving to a place or a change: gaan, komen, vertrekken, worden, blijven, sterven, beginnen. Some take both: Ik heb gefietst (activity) but Ik ben naar huis gefietst (to a place).'],
  ["'t kofschip: -te or -de, -t or -d?", "If the stem ends in a letter of 't kofschip (t, k, f, s, ch, p), use -te(n) and -t: werkte, gewerkt. Otherwise -de(n) and -d: woonde, gewoond. Check the letter before -en in the infinitive: leven → leefde, verhuizen → verhuisde."],
  ['When is there no ge-?', 'Verbs starting with be-, ge-, her-, er-, ver- or ont- get no extra ge-: betaald, gebeurd, herhaald, vertrokken, ontmoet. Separable verbs put ge- in the middle: opgebeld, meegenomen.'],
  ['Where do the verbs go?', 'The conjugated verb is second; all other verbs go to the end. In a side clause (omdat, dat…) they all go to the end: omdat het huis gebouwd wordt.']
];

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
  }
  const rules = mtEl('section', 'gcard'); rules.append(mtEl('h3', null, 'Four rules that cover the rest'));
  for (const [q, a] of TENSE_RULES) { const d = mtEl('div', 'gex'); d.append(mtEl('b', null, q), mtEl('p', 'grule', a)); d.lastChild.style.margin = '4px 0 0'; rules.append(d); }
  box.append(rules);
}
