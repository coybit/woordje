'use strict';
/* Grammar section: Dutch word order (colour-coded sentence blocks) and a personal pronoun table. */
const ROLES = { S: 'subject', V: 'verb', E: 'verb (end)', O: 'object', T: 'time', M: 'manner', P: 'place', C: 'connector', N: 'negation', L: 'little word', X: 'other' };

/* Example format: "word:ROLE|word:ROLE|..." */
const ORDER = [
  { t: 'Main clause: the verb is in second place', r: 'Subject, verb, then the rest. In a normal statement the conjugated verb is always the 2nd element.',
    ex: [['Ik:S|drink:V|koffie:O', 'I drink coffee.'], ['Zij:S|woont:V|in Utrecht:P', 'She lives in Utrecht.'], ['De kinderen:S|spelen:V|buiten:P', 'The children play outside.']],
    tip: 'Second place means second element, not second word: "De kinderen" counts as one element.' },
  { t: 'Inversion: something else comes first', r: 'If you start with something other than the subject, the verb stays in second place and the subject moves behind it.',
    ex: [['Morgen:T|drink:V|ik:S|koffie:O', 'Tomorrow I drink coffee.'], ['In Utrecht:P|woont:V|zij:S', 'In Utrecht she lives.'], ['Gisteren:T|ging:V|hij:S|naar huis:P', 'Yesterday he went home.'], ['Koffie:O|drink:V|ik:S|elke dag:T', 'Coffee I drink every day.']],
    tip: 'English adds nothing here, but Dutch always flips: never say "Morgen ik drink".' },
  { t: 'Time, manner, place', r: 'When a sentence has several adverbials, the default order is: time (when), manner (how), place (where).',
    ex: [['Ik:S|ga:V|morgen:T|met de fiets:M|naar school:P', "I'm going to school by bike tomorrow."], ['Wij:S|werken:V|vandaag:T|hard:M|op kantoor:P', 'We are working hard at the office today.'], ['Hij:S|wandelt:V|elke dag:T|rustig:M|in het park:P', 'He walks calmly in the park every day.']],
    tip: 'It is a default, not a law. You can move something to the front for emphasis (see inversion).' },
  { t: 'Yes/no questions: the verb comes first', r: 'Put the conjugated verb first, then the subject.',
    ex: [['Drink:V|je:S|koffie:O', 'Do you drink coffee?'], ['Woont:V|zij:S|in Utrecht:P', 'Does she live in Utrecht?'], ['Heb:V|je:S|honger:X', 'Are you hungry?']],
    tip: 'Dutch has no "do/does" helper. The verb itself moves.' },
  { t: 'Question words: question word, verb, subject', r: 'Start with the question word (wie, wat, waar, wanneer, waarom, hoe). The verb stays in second place.',
    ex: [['Wat:C|drink:V|je:S', 'What are you drinking?'], ['Waar:C|woon:V|jij:S', 'Where do you live?'], ['Waarom:C|ben:V|je:S|zo moe:X', 'Why are you so tired?'], ['Hoe laat:C|begint:V|de film:S', 'What time does the film start?']],
    tip: null },
  { t: 'Commands: the verb comes first', r: 'For orders and requests, start with the verb. There is no subject for jij or u.',
    ex: [['Kom:V|hier:P', 'Come here.'], ['Neem:V|een stoel:O', 'Take a chair.'], ['Doe:V|de deur:O|dicht:X', 'Close the door.'], ['Wees:V|voorzichtig:X', 'Be careful.']],
    tip: 'Add "alsjeblieft" (please) to be polite: "Kom hier, alsjeblieft."' },
  { t: 'Perfect tense: the participle goes to the end', r: 'The helper verb (hebben or zijn) is in second place. The past participle goes to the very end.',
    ex: [['Ik:S|heb:V|gisteren:T|koffie:O|gedronken:E', 'I drank coffee yesterday.'], ['Zij:S|is:V|naar huis:P|gegaan:E', 'She went home.'], ['Wij:S|hebben:V|de film:O|gezien:E', 'We have seen the film.']],
    tip: 'Everything else sits between the helper verb and the participle.' },
  { t: 'Modal verbs and "gaan": the infinitive goes to the end', r: 'The modal verb (willen, moeten, kunnen, mogen, zullen) or gaan is in second place. The infinitive goes to the end.',
    ex: [['Ik:S|wil:V|koffie:O|drinken:E', 'I want to drink coffee.'], ['Je:S|moet:V|morgen:T|naar de dokter:P|gaan:E', 'You have to go to the doctor tomorrow.'], ['Hij:S|kan:V|goed:M|zwemmen:E', 'He can swim well.'], ['Ik:S|ga:V|morgen:T|koffie:O|drinken:E', "I'm going to drink coffee tomorrow."]],
    tip: 'The same pattern works for the future with gaan.' },
  { t: 'Perfect tense with a modal verb: two infinitives at the end', r: 'When a modal verb (willen, kunnen, moeten, mogen) is used with another verb in the perfect tense, the modal stays an infinitive instead of becoming a participle. So it is "heb willen doen", never "heb gewild doen". The same goes for laten, gaan, zien, horen, blijven and komen.',
    ex: [['Ik:S|heb:V|het:O|willen:E|doen:E', 'I wanted to do it.'], ['Ik:S|heb:V|gisteren:T|moeten:E|werken:E', 'I had to work yesterday.'], ['Ik:S|heb:V|niet:N|kunnen:E|slapen:E', "I couldn't sleep."], ['Ik:S|heb:V|mijn fiets:O|laten:E|repareren:E', 'I had my bike repaired.'], ['Heb:V|ik:S|het:O|willen:E|doen:E', 'Did I want to do it?'], ['Ik:S|heb:V|het:O|gewild:E', 'I wanted it. (modal on its own, so ge- is fine)']],
    tip: 'Only use gewild, gekund, gemoeten or gemogen when the modal stands alone. In everyday speech the simple past is more common: "Ik wilde het doen."' },
  { t: 'Separable verbs: the prefix goes to the end', r: 'In a main clause the prefix (op, mee, aan, uit...) is split off and placed at the end.',
    ex: [['Ik:S|sta:V|om zeven uur:T|op:E', 'I get up at seven.'], ['Hij:S|belt:V|zijn moeder:O|op:E', 'He calls his mother.'], ['Ik:S|neem:V|mijn laptop:O|mee:E', "I'm taking my laptop."]],
    tip: 'In a subordinate clause the verb stays whole: "omdat ik om zeven uur opsta".' },
  { t: 'Subordinate clauses: the verb goes to the end', r: 'After connectors like dat, omdat, als, toen, terwijl, hoewel and of, the conjugated verb goes to the end of the clause.',
    ex: [['Ik:S|blijf:V|thuis:P|omdat:C|het:S|regent:E', "I'm staying home because it's raining."], ['Ik:S|weet:V|dat:C|hij:S|koffie:O|drinkt:E', 'I know that he drinks coffee.'], ['Ik:S|ben:V|moe:X|omdat:C|ik:S|om zeven uur:T|opsta:E', "I'm tired because I get up at seven."]],
    tip: 'Inside the subordinate clause the subject comes straight after the connector.' },
  { t: 'Subordinate clauses with two verbs', r: 'Both verbs go to the end. With a helper verb the conjugated verb comes first, then the participle or infinitive.',
    ex: [['Ik:S|ben:V|moe:X|omdat:C|ik:S|slecht:M|heb:E|geslapen:E', "I'm tired because I slept badly."], ['Ik:S|weet:V|dat:C|hij:S|koffie:O|wil:E|drinken:E', 'I know that he wants to drink coffee.'], ['Zij:S|zegt:V|dat:C|ze:S|morgen:T|kan:E|komen:E', 'She says she can come tomorrow.']],
    tip: null },
  { t: 'Subordinate clause first', r: 'A subordinate clause at the start counts as the first element, so the main verb comes next, then the subject.',
    ex: [['Als:C|het:S|regent:E|blijf:V|ik:S|thuis:P', 'If it rains, I stay home.'], ['Omdat:C|ik:S|moe:X|ben:E|ga:V|ik:S|naar bed:P', "Because I'm tired, I'm going to bed."], ['Toen:C|ik:S|thuiskwam:E|was:V|het:S|al:X|donker:X', 'When I came home it was already dark.']],
    tip: 'Note the verb-verb meeting in the middle: "ben, ga".' },
  { t: 'And, but, or, because, so: no change', r: 'The connectors en, maar, of, want and dus do not change the word order. Each part is a normal main clause.',
    ex: [['Ik:S|ben:V|moe:X|, want:C|ik:S|heb:V|slecht:M|geslapen:E', "I'm tired, because I slept badly."], ['Het:S|regent:V|, maar:C|wij:S|gaan:V|toch:X|wandelen:E', "It's raining, but we're going for a walk anyway."], ['Hij:S|is:V|ziek:X|, dus:C|hij:S|blijft:V|thuis:P', "He's ill, so he's staying home."]],
    tip: 'Compare "want" (no change) with "omdat" (verb to the end). Both mean "because".' },
  { t: 'Negation: niet and geen', r: 'Geen replaces "een" or no article. Niet usually goes near the end, but before a place or a verb at the end.',
    ex: [['Ik:S|heb:V|geen:N|tijd:O', "I don't have time."], ['Ik:S|werk:V|vandaag:T|niet:N', "I'm not working today."], ['Ik:S|ga:V|niet:N|naar school:P', "I'm not going to school."], ['Ik:S|begrijp:V|het:O|niet:N', "I don't understand it."]],
    tip: 'A quick check: niet usually comes after the object but before the place.' },
  { t: 'Relative clauses', r: 'Words like dat, die, wat and waar start a relative clause. The verb goes to the end. Use die for de-words and dat for het-words.',
    ex: [['Dit:S|is:V|het boek:X|dat:C|ik:S|lees:E', 'This is the book that I am reading.'], ['De man:S|die:C|daar:P|woont:E|is:V|mijn buurman:X', 'The man who lives there is my neighbour.']],
    tip: null },
  { t: 'Indirect questions', r: 'When a question is embedded in a sentence, it becomes a subordinate clause: question word, subject, then the verb at the end.',
    ex: [['Ik:S|weet:V|niet:N|wat:C|hij:S|wil:E', "I don't know what he wants."], ['Weet:V|je:S|waar:C|mijn sleutels:S|zijn:E', 'Do you know where my keys are?']],
    tip: 'Compare the direct version: "Wat wil hij?" (verb second).' }
];

/* Personal pronouns: [person (English), subject, object, possessive, reflexive] */
const PRON = [
  ['I', 'ik', 'mij / me', 'mijn', 'me / mezelf'],
  ['you (informal)', 'jij / je', 'jou / je', 'jouw / je', 'je / jezelf'],
  ['you (formal)', 'u', 'u', 'uw', 'zich / uzelf'],
  ['he', 'hij', 'hem', 'zijn', 'zich / zichzelf'],
  ['she', 'zij / ze', 'haar', 'haar', 'zich / zichzelf'],
  ['it', 'het', 'het', 'zijn', 'zich'],
  ['we', 'wij / we', 'ons', 'ons / onze', 'ons / onszelf'],
  ['you (plural)', 'jullie', 'jullie', 'jullie', 'je / jezelf'],
  ['they', 'zij / ze', 'hen / hun / ze', 'hun', 'zich / zichzelf']
];
const PRON_NOTES = [
  ['Full or short form', 'jij, mij, zij, wij are stressed forms for emphasis or contrast. je, me, ze, we are the normal spoken forms.', 'Jij wilt koffie, maar ik wil thee. · Je wilt koffie.'],
  ['Formal u', 'Use u with strangers, older people and in formal situations. It takes the same verb form as jij or hij: "u heeft" or "u hebt". Its possessive is uw.', 'Heeft u een momentje? · Is dit uw tas?'],
  ['Hij and het for things', 'Dutch refers to de-words as hij/hem/zijn and to het-words as het, even when they are objects.', 'De fiets is nieuw. Hij is rood. · Het huis is groot. Het is oud.'],
  ['Hem, haar, hen and hun', 'Hem and haar are the object forms for he and she. For they, hen is the direct object and hun the indirect object; in speech many people just say ze.', 'Ik ken hem. · Ik zie hen. · Ik geef hun het boek.'],
  ['Ons or onze', 'Our is ons with a het-word and onze with a de-word (singular). With plurals it is always onze.', 'ons huis · onze fiets · onze kinderen'],
  ['Zich', 'Zich is the reflexive for hij, zij, het, u and zij (they). For ik, jij and wij the normal object pronouns are used.', 'Hij wast zich. · Ik was me. · Wij wassen ons.'],
  ['Things with a preposition', 'For things you cannot say "met het". Use er plus the preposition instead.', 'Ik werk ermee. · Wat denk je ervan? · Ik ben er blij mee.']
];

function renderOrder() {
  const box = $('#gOrder'); box.textContent = '';
  const legend = document.createElement('div'); legend.className = 'glegend';
  for (const k of Object.keys(ROLES)) { const s = document.createElement('span'); s.className = 'blk r' + k; s.textContent = ROLES[k]; legend.appendChild(s); }
  box.appendChild(legend);
  const ts = mtEl('button', 'linkbtn', 'Looking for tenses and the passive? Open the tenses cheat sheet →'); ts.style.cssText = 'display:block;margin:0 2px 12px;text-align:left';
  ts.onclick = () => { show('verbs'); renderChips(); $('#vTabs button[data-vt=tenses]').click(); };
  box.appendChild(ts);
  box.appendChild(lvlLegend());
  ORDER.forEach((sec, i) => {
    const card = document.createElement('section'); card.className = 'gcard';
    const h = document.createElement('h3'); h.textContent = (i + 1) + '. ' + sec.t; h.append(lvlTag(LV_ORDER[i])); card.appendChild(h);
    const r = document.createElement('p'); r.className = 'grule'; r.textContent = sec.r; card.appendChild(r);
    for (const [dsl, en] of sec.ex) {
      const ex = document.createElement('div'); ex.className = 'gex';
      const row = document.createElement('div'); row.className = 'blocks';
      for (const part of dsl.split('|')) {
        const j = part.lastIndexOf(':'), word = part.slice(0, j), role = part.slice(j + 1);
        const b = document.createElement('span'); b.className = 'blk r' + role;
        const w = document.createElement('span'); w.className = 'w'; w.textContent = word;
        const l = document.createElement('small'); l.textContent = ROLES[role];
        b.append(w, l); row.appendChild(b);
      }
      const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear this sentence');
      sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
      const plain = dsl.split('|').map(p => p.slice(0, p.lastIndexOf(':'))).join(' ').replace(/ ,/g, ',');
      sp.onclick = () => speakNl(plain);
      const top = document.createElement('div'); top.className = 'gtop'; top.append(row, sp);
      const e = document.createElement('div'); e.className = 'gen'; e.textContent = en;
      ex.append(top, e); card.appendChild(ex);
    }
    if (sec.tip) { const t = document.createElement('p'); t.className = 'gtip'; t.textContent = sec.tip; card.appendChild(t); }
    box.appendChild(card);
  });
}

function renderPron() {
  const box = $('#gPron'); box.textContent = '';
  const wrap = document.createElement('div'); wrap.className = 'gtable';
  const tbl = document.createElement('table'); tbl.className = 'pt';
  const cap = tbl.createCaption(); cap.textContent = 'Personal pronouns';
  const head = tbl.createTHead().insertRow();
  for (const h of ['English', 'Subject', 'Object', 'Possessive', 'Reflexive']) { const th = document.createElement('th'); th.scope = 'col'; th.textContent = h; head.appendChild(th); }
  const body = tbl.createTBody();
  for (const row of PRON) {
    const tr = body.insertRow();
    row.forEach((c, i) => { if (i === 0) { const th = document.createElement('th'); th.scope = 'row'; th.textContent = c; tr.appendChild(th); } else tr.insertCell().textContent = c; });
  }
  wrap.appendChild(tbl); box.appendChild(wrap);
  const ex = document.createElement('section'); ex.className = 'gcard';
  const h = document.createElement('h3'); h.textContent = 'How to use them'; ex.appendChild(h);
  for (const [t, d, e] of PRON_NOTES) {
    const p = document.createElement('div'); p.className = 'pnote';
    const b = document.createElement('b'); b.textContent = t; const dd = document.createElement('p'); dd.textContent = d;
    const em = document.createElement('p'); em.className = 'pex'; em.textContent = e;
    p.append(b, dd, em); ex.appendChild(p);
  }
  box.appendChild(ex);
}

let gRendered = false;
$('#btnGrammar').onclick = () => { show('grammar'); if (!gRendered) { renderOrder(); renderPron(); renderEr(); renderPv(); renderLink(); gRendered = true; } };
$('#gBack').onclick = () => show('home');
$('#gTabs').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#gTabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#gOrder').hidden = b.dataset.gt !== 'order'; $('#gPron').hidden = b.dataset.gt !== 'pron'; $('#gEr').hidden = b.dataset.gt !== 'er'; $('#gPv').hidden = b.dataset.gt !== 'pv'; $('#gLink').hidden = b.dataset.gt !== 'link';
  window.scrollTo(0, 0);
};

/* Linking words (conjunctions), grouped by what they do to word order. */
const LINK = [
  { k: 0, badge: 'No change', t: 'Glue two normal sentences', r: 'Both halves keep normal order: subject, then verb.',
    pat: 'S:S|V:V|…:X|, en:C|S:S|V:V|…:X',
    w: [['en', 'and'], ['maar', 'but'], ['of', 'or'], ['want', 'because'], ['dus', 'so']],
    ex: [['Ik:S|ben:V|moe:X|, want:C|ik:S|heb:V|slecht:M|geslapen:E', "I'm tired, because I slept badly."], ['Het:S|regent:V|, maar:C|we:S|gaan:V|toch:X|wandelen:E', "It's raining, but we're going for a walk anyway."]],
    tip: 'Dus can also act like group 3: "…, dus blijf ik thuis". Both are fine.' },
  { k: 1, badge: 'Verb → end', t: 'The verb jumps to the end', r: 'These start a side clause. Subject comes right after the word, the verb goes to the very end.',
    pat: 'S:S|V:V|…:X|, omdat:C|S:S|…:X|V:E',
    w: [['omdat', 'because'], ['dat', 'that'], ['als', 'if / when'], ['wanneer', 'when'], ['toen', 'when (past)'], ['terwijl', 'while'], ['hoewel', 'although'], ['voordat', 'before'], ['nadat', 'after'], ['zodat', 'so that'], ['totdat', 'until'], ['sinds', 'since'], ['zodra', 'as soon as'], ['of', 'whether / if'], ['tenzij', 'unless'], ['alsof', 'as if'], ['doordat', 'because (cause)'], ['zoals', 'like, as']],
    ex: [['Ik:S|blijf:V|thuis:P|omdat:C|het:S|regent:E', "I'm staying home because it's raining."], ['Ik:S|bel:V|je:O|als:C|ik:S|thuis:P|ben:E', "I'll call you when I'm home."], ['Ze:S|zegt:V|dat:C|ze:S|morgen:T|kan:E|komen:E', 'She says she can come tomorrow.']],
    tip: 'Want and omdat both mean "because": want = no change, omdat = verb to the end.' },
  { k: 1, badge: 'Side clause first', t: 'Start with the side clause', r: 'The whole side clause counts as element 1, so the main verb comes next. Two verbs meet in the middle.',
    pat: 'Omdat:C|S:S|…:X|V:E|, V:V|S:S|…:X',
    w: [],
    ex: [['Omdat:C|het:S|regent:E|, blijf:V|ik:S|thuis:P', "Because it's raining, I'm staying home."], ['Als:C|ik:S|tijd:O|heb:E|, kom:V|ik:S|langs:E', 'If I have time, I will drop by.']],
    tip: 'Listen for the verb-comma-verb: "regent, blijf".' },
  { k: 2, badge: 'Inversion', t: 'The verb comes right after the word', r: 'These link words take first place. The verb stays second, so the subject moves behind it.',
    pat: 'S:S|V:V|…:X|. Daarom:C|V:V|S:S|…:X',
    w: [['daarom', "that's why"], ['dus', 'so'], ['toch', 'still, anyway'], ['dan', 'then'], ['daarna', 'after that'], ['eerst', 'first'], ['bovendien', 'besides'], ['anders', 'otherwise'], ['trouwens', 'by the way'], ['ook', 'also'], ['daardoor', 'because of that'], ['intussen', 'meanwhile'], ['vervolgens', 'next'], ['tenslotte', 'finally']],
    ex: [['Het:S|regent:V|. Daarom:C|blijf:V|ik:S|thuis:P', "It's raining. That's why I'm staying home."], ['Eerst:C|eten:V|we:S|, dan:C|gaan:V|we:S|weg:P', "First we eat, then we leave."], ['Schiet:V|op:E|, anders:C|missen:V|we:S|de trein:O', "Hurry up, otherwise we'll miss the train."]],
    tip: 'Never "Daarom ik blijf": the verb always comes straight after.' },
  { k: 3, badge: 'Pairs', t: 'Two-part linkers', r: 'They come in pairs. Word order stays normal.',
    pat: null,
    w: [['zowel … als', 'both … and'], ['niet alleen … maar ook', 'not only … but also'], ['of … of', 'either … or'], ['noch … noch', 'neither … nor'], ['hoe … hoe', 'the … the']],
    ex: [['Ik:S|spreek:V|zowel:C|Engels:O|als:C|Nederlands:O', 'I speak both English and Dutch.'], ['Hoe:C|eerder:X|hoe:C|beter:X', 'The sooner the better.']],
    tip: null },
  { k: 4, badge: 'If: real', t: 'Conditionals 1: real "if"', r: 'Als is a verb-to-the-end word. Present tense in both halves, even when you mean the future. Dan after the comma is optional.',
    pat: 'Als:C|S:S|…:X|V:E|, (dan):C|V:V|S:S|…:X',
    w: [['als', 'if, when'], ['wanneer', 'if, whenever'], ['tenzij', 'unless'], ['zolang', 'as long as'], ['stel dat', 'suppose that'], ['op voorwaarde dat', 'provided that'], ['voor het geval dat', 'in case']],
    ex: [['Als:C|het:S|mooi weer:X|is:E|, gaan:V|we:S|naar het strand:P', "If the weather's nice, we'll go to the beach."], ['Ik:S|help:V|je:O|als:C|ik:S|tijd:O|heb:E', "I'll help you if I have time."], ['Als:C|je:S|honger:O|hebt:E|, dan:C|eten:V|we:S|nu:T', "If you're hungry, then we'll eat now."], ['We:S|gaan:V|wandelen:E|, tenzij:C|het:S|regent:E', "We'll go for a walk, unless it rains."]],
    tip: 'Use als for "if", not of. Of means "whether": "Ik weet niet of hij komt."' },
  { k: 4, badge: 'If: imagine', t: 'Conditionals 2: imagining (would)', r: 'Als + past tense, then zou(den) in second place and the infinitive at the end.',
    pat: 'Als:C|S:S|…:X|past:E|, zou:V|S:S|…:X|infinitive:E',
    w: [['ik / jij / hij zou', 'I / you / he would'], ['wij / jullie / zij zouden', 'we / you / they would']],
    ex: [['Als:C|ik:S|rijk:X|was:E|, zou:V|ik:S|een boot:O|kopen:E', "If I were rich, I'd buy a boat."], ['Als:C|ik:S|jou:X|was:E|, zou:V|ik:S|het:O|niet:N|doen:E', "If I were you, I wouldn't do it."], ['Ik:S|zou:V|graag:M|komen:E|, maar:C|ik:S|heb:V|geen:N|tijd:O', "I'd love to come, but I don't have time."], ['Zou:V|je:S|het raam:O|open:X|willen:E|doen:E', 'Would you open the window?']],
    tip: 'In everyday speech Dutch often drops zou: "Als ik rijk was, kocht ik een boot."' },
  { k: 4, badge: 'If: regret', t: 'Conditionals 3: the past that did not happen', r: 'Als + had/was + participle. In the main part, had/was comes second and the participle goes to the end.',
    pat: 'Als:C|S:S|…:X|had:E|participle:E|, had:V|S:S|…:X|participle:E',
    w: [],
    ex: [['Als:C|ik:S|het:O|had:E|geweten:E|, was:V|ik:S|gekomen:E', "If I had known, I would have come."], ['Als:C|je:S|eerder:T|was:E|vertrokken:E|, had:V|je:S|de trein:O|gehaald:E', 'If you had left earlier, you would have caught the train.'], ['Ik:S|zou:V|het:O|gedaan:E|hebben:E|als:C|ik:S|tijd:O|had:E|gehad:E', 'I would have done it if I had had time.']],
    tip: 'Had … had is what you hear most. Zou … hebben/zijn is also correct.' },
  { k: 4, badge: 'If: no als', t: 'If without als: verb first', r: 'You can drop als and start with the verb, like a question. The main part then often starts with dan.',
    pat: 'V:V|S:S|…:X|, dan:C|V:V|S:S|…:X',
    w: [['mocht je …', 'should you … / if you happen to'], ['had ik …', 'had I …'], ['was ik …', 'if I had (zijn verbs)']],
    ex: [['Mocht:V|je:S|vragen:O|hebben:E|, bel:V|me:O|dan:C', 'Should you have any questions, call me.'], ['Had:V|ik:S|het:O|geweten:E|, dan:C|was:V|ik:S|gekomen:E', 'Had I known, I would have come.']],
    tip: 'Mocht … is very common in emails and messages: "Mocht je verhinderd zijn, laat het even weten."' }
];
function gBlocks(dsl, small) {
  const row = document.createElement('div'); row.className = small ? 'lkpat' : 'blocks';
  for (const part of dsl.split('|')) {
    const j = part.lastIndexOf(':'), word = part.slice(0, j), role = part.slice(j + 1);
    const b = document.createElement('span'); b.className = 'blk r' + role;
    const w = document.createElement('span'); w.className = 'w'; w.textContent = word; b.append(w);
    if (!small) { const l = document.createElement('small'); l.textContent = ROLES[role]; b.append(l); }
    row.appendChild(b);
  }
  return row;
}
function gExample(dsl, en) {
  const ex = mtEl('div', 'gex'); const top = mtEl('div', 'gtop');
  const plain = dsl.split('|').map(p => p.slice(0, p.lastIndexOf(':'))).join(' ').replace(/ ([,.])/g, '$1');
  top.append(gBlocks(dsl), mtSpk(plain, 'Hear this sentence'));
  ex.append(top, mtEl('div', 'gen', en)); return ex;
}
let lkSub = 'link';
function lkCard(g, box) {
  const card = mtEl('section', 'gcard');
  const h = mtEl('div', 'lkhead'); h.append(mtEl('span', 'lkbadge lk' + g.k, g.badge), mtEl('h3', null, g.t)); h.lastChild.style.margin = '0'; if (g.lv) h.lastChild.append(lvlTag(g.lv));
  card.append(h, mtEl('p', 'grule', g.r));
  if (g.pat) card.append(gBlocks(g.pat, true));
  if (g.w.length) {
    const grid = mtEl('div', 'lkwords');
    for (const [nl, en] of g.w) { const b = mtEl('button', 'lkw'); b.append(mtEl('b', null, nl), mtEl('span', null, en)); b.setAttribute('aria-label', 'Hear ' + nl + ', ' + en); b.onclick = () => speakNl(nl.replace(/ … /g, ', ').replace(/ \/ /g, ', ').replace(/…/g, '').trim()); grid.append(b); }
    card.append(grid);
  }
  for (const [d, e] of g.ex) card.append(gExample(d, e));
  if (g.steps) for (const st of g.steps) {
    const sec = mtEl('div', 'lkstep'); sec.append(mtEl('h4', null, st.h)); if (st.r) sec.append(mtEl('p', 'grule', st.r));
    for (const [nl, en, ex, exEn] of st.rows) {
      const row = mtEl('button', 'lkrow'); row.setAttribute('aria-label', 'Hear ' + ex);
      const top = mtEl('div', 'lkrtop'); top.append(mtEl('b', null, nl), mtEl('span', null, en));
      row.append(top, mtEl('div', 'lkrex', ex), mtEl('div', 'lkren', exEn)); row.onclick = () => speakNl(ex); sec.append(row);
    }
    for (const w of st.warn || []) sec.append(mtEl('p', 'lkwarn', w));
    card.append(sec);
  }
  if (g.dialog) {
    const sec = mtEl('div', 'lkstep'); sec.append(mtEl('h4', null, g.dialog.h));
    for (const [who, nl, en] of g.dialog.lines) { const l = mtEl('button', 'lkdl'); l.append(mtEl('b', null, who), mtEl('span', 'lkdnl', nl), mtEl('span', 'lkren', en)); l.onclick = () => speakNl(nl); sec.append(l); }
    card.append(sec);
  }
  if (g.tip) card.append(mtEl('p', 'gtip', g.tip));
  box.append(card);
}
function renderLink() {
  const box = $('#gLink'); box.textContent = '';
  const seg = mtEl('div', 'seg'); seg.style.marginBottom = '12px';
  for (const [k, label] of [['link', 'Linking words'], ['little', 'Little words']]) {
    const b = mtEl('button', 'learning', label); b.setAttribute('aria-pressed', lkSub === k);
    b.onclick = () => { lkSub = k; renderLink(); window.scrollTo(0, 0); }; seg.append(b);
  }
  box.append(seg);
  const little = lkSub === 'little';
  const qc = mtEl('section', 'gcard');
  qc.append(mtEl('h3', null, 'Practice quiz'), mtEl('p', 'grule', little ? '10 quick questions: pick the right little word, spot where it goes, and build sentences.' : '10 quick questions: pick the linking word, spot the right word order, and build sentences.'));
  const qb = mtEl('button', 'btn primary', 'Start quiz'); qb.onclick = () => lkStart(); qc.append(qb); box.append(qc);
  if (little) {
    const intro = mtEl('section', 'gcard');
    intro.append(mtEl('h3', null, 'Little words, big difference'), mtEl('p', 'grule', 'Words like al, nog, bijna, alleen, allebei, even and gewoon are short but everywhere. Most sit right after the conjugated verb. The yellow blocks show where.'));
    box.append(intro);
    for (const g of LITTLE) lkCard(g, box);
    return;
  }
  const intro = mtEl('section', 'gcard lkcmp');
  intro.append(mtEl('h3', null, 'One idea, three word orders'), mtEl('p', 'grule', 'Linking words fall into groups. The group decides where the verb goes.'));
  [['Ik:S|blijf:V|thuis:P|, want:C|het:S|regent:V', 'want: no change'], ['Ik:S|blijf:V|thuis:P|, omdat:C|het:S|regent:E', 'omdat: verb to the end'], ['Het:S|regent:V|, daarom:C|blijf:V|ik:S|thuis:P', 'daarom: verb before subject']].forEach(([d, e]) => intro.append(gExample(d, e)));
  box.append(intro);
  for (const g of LINK) lkCard(g, box);
}

/* Little words: adverbs, quantifiers and particles. */
const LITTLE = [
  { k: 5, badge: 'When', t: 'Time words: al, nog, net, pas', r: 'They sit after the conjugated verb (and after het, me, je…), before niet and before the verb at the end.',
    pat: 'S:S|V:V|al:L|…:X|V:E',
    w: [['al', 'already'], ['nog', 'still, yet'], ['nog niet', 'not yet'], ['net', 'just (now)'], ['pas', 'only, not until'], ['meteen', 'straight away'], ['straks', 'later today'], ['ooit', 'ever'], ['nooit', 'never'], ['altijd', 'always'], ['vaak', 'often'], ['soms', 'sometimes'], ['meestal', 'usually'], ['regelmatig', 'regularly'], ['uiteindelijk', 'in the end, eventually']],
    ex: [['Ik:S|heb:V|het:O|al:L|gedaan:E', "I've already done it."], ['Ik:S|ben:V|nog:L|niet:N|klaar:X', "I'm not ready yet."], ['Hij:S|is:V|net:L|vertrokken:E', "He's just left."], ['De winkel:S|gaat:V|pas:L|om tien uur:T|open:E', "The shop doesn't open until ten."]],
    tip: 'Pas also means "only" for age and time: Hij is pas twintig = He is only twenty.' },
  { k: 5, badge: 'Focus', t: 'Pointing words: bijna, alleen, ook, zelfs', r: 'They point at one thing. Put them right before the word they are about.',
    pat: 'S:S|V:V|bijna:L|klaar:X',
    w: [['bijna', 'almost'], ['alleen', 'only / alone'], ['maar', 'only (amounts)'], ['ook', 'also, too'], ['zelfs', 'even'], ['precies', 'exactly'], ['vooral', 'especially'], ['ongeveer', 'about, roughly'], ['ten minste', 'at least (a minimum)']],
    ex: [['Ik:S|ben:V|bijna:L|klaar:X', "I'm almost done."], ['Ik:S|drink:V|alleen:L|thee:O', 'I only drink tea.'], ['Ik:S|heb:V|maar:L|vijf euro:O', 'I only have five euros.'], ['Ik:S|wil:V|ook:L|koffie:O', 'I want coffee too.'], ['Zelfs:L|mijn oma:S|gebruikt:V|WhatsApp:O', 'Even my grandma uses WhatsApp.']],
    tip: 'Alleen also means "alone": Ik woon alleen. For small amounts, maar sounds more natural: maar twee, maar even.' },
  { k: 5, badge: 'How much', t: 'Strength words: heel, erg, best, te', r: 'Before an adjective, like "very" or "too" in English.',
    pat: 'S:S|V:V|heel:L|adjective:X',
    w: [['heel', 'very'], ['erg', 'very'], ['echt', 'really'], ['best', 'quite, pretty'], ['nogal', 'rather'], ['vrij', 'fairly'], ['te', 'too'], ['zo', 'so'], ['een beetje', 'a bit'], ['behoorlijk', 'quite, pretty (a lot)'], ['helemaal', 'completely']],
    ex: [['Het:S|is:V|heel:L|lekker:X', "It's very tasty."], ['De film:S|was:V|best:L|goed:X', 'The film was pretty good.'], ['Het:S|is:V|te:L|duur:X', "It's too expensive."], ['Ik:S|ben:V|een beetje:L|moe:X', "I'm a bit tired."]],
    tip: 'Best here means "quite, pretty", not "best". Heel is the most common "very" in speech.' },
  { k: 5, badge: 'Who / how many', t: 'Quantity words: allebei, allemaal, iedereen', r: 'Allebei and allemaal usually come after the verb, not at the start of the sentence.',
    pat: 'S:S|V:V|allebei:L|…:X',
    w: [['allebei', 'both (two)'], ['allemaal', 'all (three or more)'], ['iedereen', 'everyone'], ['niemand', 'no one'], ['alles', 'everything'], ['iets', 'something'], ['niets / niks', 'nothing'], ['veel', 'a lot'], ['weinig', 'little, few'], ['genoeg', 'enough'], ['net zoveel als', 'as much / as many as'], ['evenveel', 'just as much / many'], ['niet zoveel als', 'not as much as'], ['een paar', 'a few'], ['sommige', 'some']],
    ex: [['We:S|gaan:V|allebei:L|mee:E', "We're both coming along."], ['Ik:S|wil:V|ze:O|allebei:L', 'I want them both.'], ['Ze:S|komen:V|allemaal:L', "They're all coming."], ['Iedereen:S|is:V|er:X', 'Everyone is here.'], ['Ik:S|heb:V|niets:L|gezien:E', "I didn't see anything."]],
    tip: 'Iedereen and niemand take a singular verb: iedereen is, niemand weet.' },
  { k: 5, badge: 'Opinion', t: 'Attitude words: misschien, eigenlijk, gelukkig', r: 'Your view on what you say. After the verb, or at the start. At the start the verb comes next and the subject moves behind it.',
    pat: 'Misschien:L|V:V|S:S|…:X',
    w: [['misschien', 'maybe'], ['eigenlijk', 'actually'], ['natuurlijk', 'of course'], ['gelukkig', 'luckily'], ['helaas', 'unfortunately'], ['waarschijnlijk', 'probably'], ['zeker', 'definitely'], ['trouwens', 'by the way'], ['toevallig', 'by chance, happen to'], ['tenminste', 'at least (at any rate)']],
    ex: [['Ik:S|kom:V|misschien:L|morgen:T', 'I might come tomorrow.'], ['Misschien:L|kom:V|ik:S|morgen:T', "Maybe I'll come tomorrow."], ['Gelukkig:L|was:V|het:S|droog:X', 'Luckily it was dry.'], ['Ik:S|heb:V|eigenlijk:L|geen:N|tijd:O', "Actually, I don't have time."]],
    tip: 'Never "Misschien ik kom": it works like daarom. Toevallig makes a polite question: Weet jij toevallig hoe laat het is? (Do you happen to know…?). Tenminste (one word) means "at least, at any rate": Het is droog, tenminste. For a minimum amount, write ten minste: ten minste drie keer.' },
  { k: 5, badge: 'Tone', t: 'Tone words: even, maar, toch, wel, hoor', r: 'They add tone, not meaning: friendlier, softer, surprised. They sit after the verb (and after het, me, je…).',
    pat: 'V:V|S:S|even:L|…:X',
    w: [['even', 'for a sec (softens)'], ['maar', 'go ahead (encourages)'], ['toch', 'surely, after all'], ['wel', "it'll be fine / I do"], ['hoor', 'really (reassures, at the end)'], ['nou', 'well, so'], ['eens', 'just, some time'], ['gewoon', 'just, simply'], ['zeker', 'I bet, surely']],
    ex: [['Kom:V|maar:L|binnen:E', 'Come on in.'], ['Kun:V|je:S|even:L|helpen:E', 'Could you help for a sec?'], ['Dat:S|is:V|toch:L|niet:N|waar:X', "Surely that's not true!"], ['Ik:S|kom:V|wel:L', "I'll come, don't worry."], ['Het:S|is:V|goed:X|hoor:L', "It's fine, really."], ['Doe:V|gewoon:L|normaal:X', 'Just act normal.']],
    tip: 'They stack in a fixed order: toch even, maar even, nou eens. "Kom maar even kijken."' },
  { k: 5, badge: 'Three jobs', t: 'Gewoon: just, normal, honestly', r: 'After the verb it is a little word: "just, simply" (it makes things sound easy), or with stress "honestly, really" (surprise or annoyance). Before a noun it is an adjective: normal, ordinary.',
    pat: 'S:S|V:V|gewoon:L|…:X',
    w: [['gewoon', 'just, simply'], ['gewoon!', 'honestly, really'], ['gewoon / gewone', 'normal, ordinary'], ['normaal', 'normal'], ['gewend zijn', 'to be used to'], ['wennen aan', 'to get used to'], ['meestal', 'usually']],
    ex: [['Ik:S|ga:V|gewoon:L|met de fiets:P', "I'll just go by bike."], ['Vraag:V|het:O|gewoon:L', 'Just ask.'], ['Hij:S|kwam:V|gewoon:L|niet:N|opdagen:E', "He just didn't show up!"], ['Het:S|was:V|een gewone dag:X', 'It was an ordinary day.'], ['Ik:S|ben:V|het:O|gewend:X', "I'm used to it."], ['Je:S|went:V|er:X|wel:L|aan:X', "You'll get used to it."]],
    tip: 'As an adjective it takes -e like any other: een gewone dag, but een gewoon huis (het-word). "Usually" is meestal, not gewoon. And "I\'m used to it" is Ik ben het gewend.' },
  { k: 5, badge: 'Many moods', t: 'Nou: well, now, come on', r: 'Nou is the spoken form of nu ("now"), but it is mostly used for tone. At the start it means "well…" and does not count as element 1, so normal order follows. After the verb it adds impatience, surprise or emphasis. The tone of voice does a lot of the work.',
    pat: 'Nou:L|S:S|V:V|…:X',
    w: [['nou', 'well… (to start)'], ['nu / nou', 'now (time)'], ['kom nou', 'oh come on!'], ['nou ja', 'oh well, anyway'], ['nou nou', 'well well / easy now'], ['nou en?', 'so what?'], ['krijg nou wat', 'well I never!'], ['nou, lekker dan!', 'oh great (sarcastic)'], ['nou eenmaal', "that's just how it is"], ['nou eens', 'for once (impatient)']],
    ex: [['Nou:L|ik:S|weet:V|het:O|niet:N', "Well, I don't know."], ['Nou:L|dat:S|valt:V|mee:E', "Well, that's not so bad."], ['Wat:X|doe:V|je:S|nou:L', 'What on earth are you doing?'], ['Ben:V|je:S|nou:L|helemaal:L|gek:X|geworden:E', 'Have you gone completely mad?'], ['Kom:V|nou:L', 'Oh come on!'], ['Nou:L|ja:X|het:S|is:V|niet:N|anders:X', "Oh well, it can't be helped."], ['Krijg:V|nou:L|wat:O', 'Well I never!'], ['Nou:L|lekker:X|dan:L', 'Oh, great. (sarcastic)'], ['Zo:X|is:V|het:S|nou:L|eenmaal:L', "That's just the way it is."], ['Doe:V|nou:L|eens:L|normaal:X', 'Will you just act normal for once!'], ['De trein:S|vertrekt:V|nu:T', 'The train is leaving now.']],
    tip: 'For clock time, write and say nu: "nou" as plain "now" is casual speech. "Nou!" on its own can also mean "Absolutely!" (Was het leuk? Nou!). In a particle stack it comes before eens: Doe nou eens normaal, Kom nou eens kijken.' },
  { k: 5, badge: 'Senses', t: 'Looks like, sounds like: eruitzien, klinken, lijken', r: 'Three patterns. With just an adjective you need no extra word. With a noun you add als or naar. For people who look alike, use lijken op. Tap any example to hear it.',
    w: [],
    ex: [],
    steps: [
      { h: '1. Sense + adjective: no extra word', r: 'How something looks, sounds, smells, tastes or feels: just the adjective.',
        rows: [['er … uitzien', 'to look', 'Je ziet er moe uit.', 'You look tired.'], ['klinken', 'to sound', 'Dat klinkt goed.', 'That sounds good.'], ['ruiken', 'to smell', 'Het ruikt lekker.', 'It smells nice.'], ['smaken', 'to taste', 'De soep smaakt zout.', 'The soup tastes salty.'], ['voelen', 'to feel (a thing)', 'Die trui voelt zacht.', 'That jumper feels soft.'], ['zich voelen', 'to feel (you)', 'Ik voel me ziek.', 'I feel ill.']],
        warn: ['Er … uit wraps around the adjective: Je ziet er goed uit.', 'For how you feel, add me / je / zich: Ik voel me goed. Never "ik voel goed".'] },
      { h: '2. Sense + noun: add a small word', r: 'Smell and taste take naar. Everything else takes als.',
        rows: [['eruitzien als', 'to look like', 'Het ziet eruit als een kasteel.', 'It looks like a castle.'], ['klinken als', 'to sound like', 'Dat klinkt als een plan.', 'That sounds like a plan.'], ['voelen als', 'to feel like', 'Het voelt als thuis.', 'It feels like home.'], ['ruiken naar', 'to smell of / like', 'Het ruikt naar koffie.', 'It smells of coffee.'], ['smaken naar', 'to taste of / like', 'Het smaakt naar kip.', 'It tastes like chicken.']],
        warn: ['Before als, er and uit stay together: eruit.'] },
      { h: '3. Resembles, seems, it looks like…', r: 'For a person who looks like someone, use lijken op, not eruitzien als.',
        rows: [['lijken op', 'to look like, resemble', 'Ze lijkt op haar moeder.', 'She looks like her mother.'], ['lijken', 'to seem', 'Het lijkt me een goed idee.', 'It seems like a good idea to me.'], ['het lijkt erop dat', 'it looks like (that)', 'Het lijkt erop dat het gaat regenen.', "It looks like it's going to rain."], ['het lijkt wel', "it's just like", 'Het lijkt wel zomer!', "It's just like summer!"]] },
      { h: 'Asking', rows: [['Hoe ziet … eruit?', 'What does … look like?', 'Hoe ziet hij eruit?', 'What does he look like?'], ['Hoe smaakt het?', 'How does it taste?', 'Hoe smaakt het?', 'How does it taste?'], ['Hoe voel je je?', 'How are you feeling?', 'Hoe voel je je?', 'How are you feeling?'], ['Op wie lijk jij?', 'Who do you look like?', 'Op wie lijk jij?', 'Who do you look like?']] }],
    dialog: { h: 'Mini conversation', lines: [['A', 'Ik heb pizza gemaakt. Hoe ziet hij eruit?', 'I made pizza. How does it look?'], ['B', 'Hij ziet er heerlijk uit! En hij ruikt naar knoflook.', 'It looks delicious! And it smells of garlic.'], ['A', 'Proef maar. Hoe smaakt het?', 'Go on, taste it. How does it taste?'], ['B', 'Lekker! Het smaakt naar Italië.', 'Tasty! It tastes like Italy.'], ['A', 'Zullen we morgen weer koken?', 'Shall we cook again tomorrow?'], ['B', 'Dat klinkt als een goed plan!', 'That sounds like a good plan!']] },
    tip: 'The trick: adjective → nothing extra. Noun → als, but naar for smell and taste. Person who looks like someone → lijken op. Test yourself with the quiz at the top of this page.' }
];

/* ---- Linking words quiz ---- */
const LKQ_WHY = { inv: 'The verb comes straight after this word, then the subject.', end: 'This word sends the verb to the end.', none: 'This word keeps normal order: subject, then verb.' };
const LKQ = [
  // gap: pick the linking word that fits the word order
  { g: 'Het regent, ___ blijf ik thuis.', ok: 'daarom', o: ['omdat', 'want'], en: "It's raining, so I'm staying home.", why: 'Blijf ik = verb before subject. Only an inversion word like daarom fits.' },
  { g: 'Ik blijf thuis ___ het hard regent.', ok: 'omdat', o: ['want', 'daarom'], en: "I'm staying home because it's raining hard.", why: 'Regent is at the end, so you need a verb-to-the-end word: omdat.' },
  { g: 'Ik blijf thuis, ___ het regent hard.', ok: 'want', o: ['omdat', 'daarom'], en: "I'm staying home, because it's raining hard.", why: 'Het regent = normal order, so it is want. With omdat it would be "omdat het hard regent".' },
  { g: 'Ik weet ___ hij morgen komt.', ok: 'dat', o: ['want', 'dus'], en: "I know that he's coming tomorrow.", why: 'Dat = "that". It sends komt to the end.' },
  { g: 'Ik weet niet ___ hij morgen komt.', ok: 'of', o: ['als', 'want'], en: "I don't know whether he's coming tomorrow.", why: 'Of = "whether". Als is only for conditions ("if … then").' },
  { g: '___ je honger hebt, eten we nu.', ok: 'Als', o: ['Of', 'Want'], en: "If you're hungry, we'll eat now.", why: 'Als = if (a condition). Of means whether.' },
  { g: 'Hij is ziek, ___ blijft hij thuis.', ok: 'dus', o: ['omdat', 'maar'], en: "He's ill, so he's staying home.", why: 'Blijft hij = inversion. Dus can take inversion; maar and omdat cannot here.' },
  { g: '___ ik rijk was, zou ik een boot kopen.', ok: 'Als', o: ['Toen', 'Dus'], en: "If I were rich, I'd buy a boat.", why: 'Imagining: als + past tense, then zou.' },
  { g: '___ ik thuiskwam, was het al donker.', ok: 'Toen', o: ['Want', 'Daarom'], en: 'When I came home, it was already dark.', why: 'Toen = "when" for one moment in the past. Verb to the end.' },
  { g: 'We gaan wandelen, ___ het regent.', ok: 'tenzij', o: ['want', 'daarom'], en: "We'll go for a walk, unless it rains.", why: 'Tenzij = unless. Verb to the end.' },
  { g: 'Ze werkt door, ___ ze moe is.', ok: 'hoewel', o: ['want', 'daarom'], en: "She keeps working, although she's tired.", why: 'Moe is = verb at the end, and the meaning is "although".' },
  { g: 'Ik lees een boek ___ hij kookt.', ok: 'terwijl', o: ['want', 'dan'], en: "I read a book while he's cooking.", why: 'Terwijl = while. Verb to the end.' },
  { g: 'Eerst eten we, ___ gaan we weg.', ok: 'dan', o: ['als', 'omdat'], en: 'First we eat, then we leave.', why: 'Gaan we = inversion. Dan ("then") takes first place.' },
  { g: 'Schiet op, ___ missen we de trein.', ok: 'anders', o: ['tenzij', 'omdat'], en: "Hurry up, otherwise we'll miss the train.", why: 'Anders = otherwise. Inversion: missen we.' },
  { g: 'Ik spreek ___ Engels als Nederlands.', ok: 'zowel', o: ['of', 'noch'], en: 'I speak both English and Dutch.', why: 'Zowel … als = both … and.' },
  { g: '___ je vragen hebben, bel me dan.', ok: 'Mocht', o: ['Als', 'Want'], en: 'Should you have questions, call me.', why: 'Mocht + infinitive at the end (hebben). With als it would be "als je vragen hebt".' },
  { g: 'Bel me ___ je thuis bent.', ok: 'zodra', o: ['daarna', 'want'], en: "Call me as soon as you're home.", why: 'Zodra = as soon as. Bent is at the end.' },
  // pick: which sentence has the right word order?
  { en: "Because it's raining, I'm staying home.", ok: 'Omdat het regent, blijf ik thuis.', o: ['Omdat het regent, ik blijf thuis.', 'Omdat regent het, blijf ik thuis.'], why: 'The omdat part is element 1, so the main verb (blijf) comes next.' },
  { en: "That's why I'm staying home.", ok: 'Daarom blijf ik thuis.', o: ['Daarom ik blijf thuis.', 'Daarom ik thuis blijf.'], why: LKQ_WHY.inv },
  { en: 'I know that he drinks coffee.', ok: 'Ik weet dat hij koffie drinkt.', o: ['Ik weet dat hij drinkt koffie.', 'Ik weet dat drinkt hij koffie.'], why: LKQ_WHY.end },
  { en: "I'm tired, because I slept badly.", ok: 'Ik ben moe, want ik heb slecht geslapen.', o: ['Ik ben moe, want ik slecht heb geslapen.', 'Ik ben moe, want heb ik slecht geslapen.'], why: LKQ_WHY.none },
  { en: "If I were you, I wouldn't do it.", ok: 'Als ik jou was, zou ik het niet doen.', o: ['Als ik jou was, ik zou het niet doen.', 'Als ik was jou, zou ik het niet doen.'], why: 'Was goes to the end of the als part, then zou comes right after the comma.' },
  { en: 'If I had known, I would have come.', ok: 'Als ik het had geweten, was ik gekomen.', o: ['Als ik had het geweten, was ik gekomen.', 'Als ik het had geweten, ik was gekomen.'], why: 'Had geweten at the end, then the main verb (was) right after the comma.' },
  { en: 'She says she can come tomorrow.', ok: 'Ze zegt dat ze morgen kan komen.', o: ['Ze zegt dat ze kan morgen komen.', 'Ze zegt dat kan ze morgen komen.'], why: 'After dat both verbs go to the end.' },
  { en: "If the weather's nice, we'll go to the beach.", ok: 'Als het mooi weer is, gaan we naar het strand.', o: ['Als het is mooi weer, gaan we naar het strand.', 'Als het mooi weer is, we gaan naar het strand.'], why: 'Is goes to the end of the als part, then gaan we.' },
  { en: "It's raining, but we're going anyway.", ok: 'Het regent, maar we gaan toch.', o: ['Het regent, maar gaan we toch.', 'Het regent, maar we toch gaan.'], why: LKQ_WHY.none },
  { en: "I'll call you when I'm home.", ok: 'Ik bel je als ik thuis ben.', o: ['Ik bel je als ik ben thuis.', 'Ik bel je als ben ik thuis.'], why: LKQ_WHY.end },
  { en: 'After that we went home.', ok: 'Daarna gingen we naar huis.', o: ['Daarna we gingen naar huis.', 'Daarna we naar huis gingen.'], why: LKQ_WHY.inv },
  // build: put the words in order
  { en: "I'm staying home because I'm ill.", start: 'Ik blijf thuis omdat', w: ['ik', 'ziek', 'ben'], ok: ['ik ziek ben'], why: LKQ_WHY.end },
  { en: "I think he's working tomorrow.", start: 'Ik denk dat', w: ['hij', 'morgen', 'werkt'], ok: ['hij morgen werkt'], why: LKQ_WHY.end },
  { en: "It's raining, that's why I'm taking the bus.", start: 'Het regent, daarom', w: ['neem', 'ik', 'de bus'], ok: ['neem ik de bus'], why: LKQ_WHY.inv },
  { en: "If I have time, I'll drop by.", start: 'Als ik tijd heb,', w: ['kom', 'ik', 'langs'], ok: ['kom ik langs'], why: 'After the als part, the main verb comes first.' },
  { en: "I'm tired because I slept badly.", start: 'Ik ben moe omdat', w: ['ik', 'slecht', 'heb', 'geslapen'], ok: ['ik slecht heb geslapen', 'ik slecht geslapen heb'], why: 'Both verbs go to the end.' },
  { en: "If I were rich, I'd travel.", start: 'Als ik rijk was,', w: ['zou', 'ik', 'reizen'], ok: ['zou ik reizen'], why: 'Zou right after the comma, infinitive at the end.' },
  { en: "He's ill, but he's working anyway.", start: 'Hij is ziek, maar', w: ['hij', 'werkt', 'toch'], ok: ['hij werkt toch'], why: LKQ_WHY.none },
  { en: 'Do you know where my keys are?', start: 'Weet je waar', w: ['mijn sleutels', 'zijn'], ok: ['mijn sleutels zijn'], why: 'An embedded question works like omdat: verb to the end.' },
  { en: "I don't know whether she's coming tonight.", start: 'Ik weet niet of', w: ['ze', 'vanavond', 'komt'], ok: ['ze vanavond komt'], why: LKQ_WHY.end },
  { en: "Although it's cold, we're going swimming.", start: 'Hoewel het koud is,', w: ['gaan', 'we', 'zwemmen'], ok: ['gaan we zwemmen'], why: 'The hoewel part is element 1, so the main verb comes next.' },
  // ---- Little words (s: 'l') ----
  { s: 'l', g: 'Ik ben ___ klaar. Nog vijf minuten.', ok: 'bijna', o: ['al', 'allebei'], en: "I'm almost done. Five more minutes.", why: 'Bijna = almost.' },
  { s: 'l', g: 'Ik ben ___ niet klaar.', ok: 'nog', o: ['al', 'ook'], en: "I'm not ready yet.", why: 'Nog niet = not yet.' },
  { s: 'l', g: 'Heb je het ___ gedaan? Ja, gisteren.', ok: 'al', o: ['nog', 'pas'], en: 'Have you done it already? Yes, yesterday.', why: 'Al = already.' },
  { s: 'l', g: 'We gaan ___ mee, mijn vrouw en ik.', ok: 'allebei', o: ['allemaal', 'iedereen'], en: "We're both coming along, my wife and I.", why: 'Two people = allebei. Allemaal is for three or more.' },
  { s: 'l', g: 'De kinderen komen ___: Tim, Eva en Sara.', ok: 'allemaal', o: ['allebei', 'iedereen'], en: 'The children are all coming: Tim, Eva and Sara.', why: 'Three or more = allemaal.' },
  { s: 'l', g: 'Ik drink ___ thee, nooit koffie.', ok: 'alleen', o: ['ook', 'bijna'], en: 'I only drink tea, never coffee.', why: 'Alleen = only, right before the word it is about.' },
  { s: 'l', g: 'Het is ___ duur, ik kan het niet betalen.', ok: 'te', o: ['veel', 'zelfs'], en: "It's too expensive, I can't afford it.", why: 'Te = too. Veel goes with nouns (veel geld), not adjectives.' },
  { s: 'l', g: 'Kun je ___ helpen? Het duurt maar een minuut.', ok: 'even', o: ['nooit', 'allebei'], en: "Could you help for a sec? It'll only take a minute.", why: 'Even makes a request short and friendly.' },
  { s: 'l', g: '___ was het droog, dus we konden fietsen.', ok: 'Gelukkig', o: ['Helaas', 'Niemand'], en: 'Luckily it was dry, so we could cycle.', why: 'Gelukkig = luckily. Note the inversion: was het.' },
  { s: 'l', g: 'Ik heb ___ vijf euro, dat is niet genoeg.', ok: 'maar', o: ['ook', 'veel'], en: "I only have five euros, that's not enough.", why: 'Maar = only, for small amounts.' },
  { s: 'l', g: '___ weet het antwoord. Het is te moeilijk.', ok: 'Niemand', o: ['Iedereen', 'Allebei'], en: 'Nobody knows the answer. It is too hard.', why: 'Niemand = no one. Singular verb: weet.' },
  { s: 'l', g: 'De winkel gaat ___ om tien uur open, niet om negen.', ok: 'pas', o: ['al', 'ook'], en: "The shop doesn't open until ten, not at nine.", why: 'Pas = not until (later than you expect). Al = already (earlier).' },
  { s: 'l', en: "Maybe I'll come tomorrow.", ok: 'Misschien kom ik morgen.', o: ['Misschien ik kom morgen.', 'Misschien ik morgen kom.'], why: 'At the start, misschien is followed by the verb, then the subject.' },
  { s: 'l', en: "I've already done it.", ok: 'Ik heb het al gedaan.', o: ['Ik heb al gedaan het.', 'Ik al heb het gedaan.'], why: 'Al comes after the verb and after het, before the participle.' },
  { s: 'l', en: "We're both going.", ok: 'We gaan allebei.', o: ['Allebei we gaan.', 'We allebei gaan.'], why: 'Allebei comes after the verb.' },
  { s: 'l', en: "I'm not ready yet.", ok: 'Ik ben nog niet klaar.', o: ['Ik ben niet nog klaar.', 'Ik nog ben niet klaar.'], why: 'Nog niet = not yet, always in that order.' },
  { s: 'l', en: 'Luckily it was dry.', ok: 'Gelukkig was het droog.', o: ['Gelukkig het was droog.', 'Gelukkig het droog was.'], why: 'At the start, gelukkig is followed by the verb, then the subject.' },
  { s: 'l', en: 'Could you help for a sec?', ok: 'Kun je even helpen?', o: ['Kun je helpen even?', 'Even kun je helpen?'], why: 'Even sits after the subject, before the verb at the end.' },
  { s: 'l', en: "Actually I don't have time.", start: 'Ik heb', w: ['eigenlijk', 'geen', 'tijd'], ok: ['eigenlijk geen tijd'], why: 'Eigenlijk sits right after the verb, before geen.' },
  { s: 'l', en: 'Come on in.', start: 'Kom', w: ['maar', 'binnen'], ok: ['maar binnen'], why: 'Maar after the verb makes it an inviting "go ahead".' },
  { s: 'l', en: "He's just left.", start: 'Hij is', w: ['net', 'vertrokken'], ok: ['net vertrokken'], why: 'Net after the verb, the participle at the end.' },
  { s: 'l', en: "Unfortunately I can't come.", start: 'Helaas', w: ['kan', 'ik', 'niet', 'komen'], ok: ['kan ik niet komen'], why: 'Helaas first, so the verb comes next, then the subject.' },
  { s: 'l', en: 'Everyone is already here.', start: 'Iedereen', w: ['is', 'er', 'al'], ok: ['is er al'], why: 'Er is a little pronoun, so it comes before al.' },
  { s: 'l', en: "I'm almost done with my homework.", start: 'Ik ben', w: ['bijna', 'klaar', 'met mijn huiswerk'], ok: ['bijna klaar met mijn huiswerk'], why: 'Bijna right before klaar, the word it is about.' },
  // senses: eruitzien, klinken, lijken
  { s: 'l', g: 'Je ziet er moe ___.', ok: 'uit', o: ['als', 'op'], en: 'You look tired.', why: 'Er … uitzien = to look. Er and uit split around the adjective.' },
  { s: 'l', g: 'Hij lijkt ___ zijn vader.', ok: 'op', o: ['als', 'naar'], en: 'He looks like his father.', why: 'Resembling a person: lijken op.' },
  { s: 'l', g: 'Het ruikt hier ___ verse koffie.', ok: 'naar', o: ['als', 'op'], en: 'It smells of fresh coffee here.', why: 'Ruiken and smaken take naar.' },
  { s: 'l', g: 'Deze soep smaakt ___ kip.', ok: 'naar', o: ['als', 'op'], en: 'This soup tastes like chicken.', why: 'Smaken naar = taste of / like.' },
  { s: 'l', g: 'Dat klinkt ___ een goed plan.', ok: 'als', o: ['naar', 'op'], en: 'That sounds like a good plan.', why: 'Klinken + noun takes als.' },
  { s: 'l', g: 'Ik voel ___ niet zo lekker vandaag.', ok: 'me', o: ['het', 'als'], en: "I don't feel very well today.", why: 'For how a person feels, Dutch adds me / je / zich: ik voel me.' },
  { s: 'l', g: 'Het ___ erop dat het gaat regenen.', ok: 'lijkt', o: ['ziet', 'klinkt'], en: "It looks like it's going to rain.", why: 'Het lijkt erop dat … = it looks like (that) …' },
  { s: 'l', g: 'Wat een mooi huis, het ziet ___ als een kasteel!', ok: 'eruit', o: ['er', 'uit'], en: 'What a beautiful house, it looks like a castle!', why: 'With als, er and uit stay together: eruitzien als.' },
  { s: 'l', en: 'What does your sister look like?', ok: 'Hoe ziet je zus eruit?', o: ['Hoe lijkt je zus?', 'Wat ziet je zus eruit als?'], why: 'Asking about looks: Hoe ziet … eruit?' },
  { s: 'l', en: 'That sounds great!', ok: 'Dat klinkt geweldig!', o: ['Dat klinkt als geweldig!', 'Dat klinkt naar geweldig!'], why: 'With only an adjective there is no als.' },
  { s: 'l', en: 'It smells good here.', start: 'Het', w: ['ruikt', 'hier', 'lekker'], ok: ['ruikt hier lekker'], why: 'Verb second, then hier, then the adjective.' },
  { s: 'l', en: 'You look great!', start: 'Je', w: ['ziet', 'er', 'geweldig', 'uit'], ok: ['ziet er geweldig uit'], why: 'Er and uit wrap around the adjective; uit goes to the end.' },
  // more time, strength and attitude words
  { s: 'l', g: 'Weet jij ___ hoe laat de bus gaat?', ok: 'toevallig', o: ['regelmatig', 'uiteindelijk'], en: 'Do you happen to know what time the bus leaves?', why: 'Toevallig = by chance. In a question: "do you happen to…".' },
  { s: 'l', g: 'We hebben lang getwijfeld, maar ___ hebben we het huis gekocht.', ok: 'uiteindelijk', o: ['toevallig', 'meestal'], en: 'We hesitated for a long time, but in the end we bought the house.', why: 'Uiteindelijk = in the end, after a while.' },
  { s: 'l', g: 'Ik sport ___, twee keer per week.', ok: 'regelmatig', o: ['toevallig', 'ongeveer'], en: 'I exercise regularly, twice a week.', why: 'Regelmatig = regularly, again and again.' },
  { s: 'l', g: 'Het was ___ koud gisteren, bijna min tien.', ok: 'behoorlijk', o: ['ongeveer', 'tenminste'], en: 'It was pretty cold yesterday, almost minus ten.', why: 'Behoorlijk = quite, pretty: stronger than best.' },
  { s: 'l', g: 'Het regent, maar het is ___ niet koud.', ok: 'tenminste', o: ['ongeveer', 'behoorlijk'], en: "It's raining, but at least it isn't cold.", why: 'Tenminste = at least, at any rate: the bright side.' },
  { s: 'l', g: 'Je moet ___ drie keer oefenen.', ok: 'ten minste', o: ['ongeveer', 'tenminste'], en: 'You have to practise at least three times.', why: 'For a minimum amount it is two words: ten minste.' },
  { s: 'l', en: 'Do you happen to have a pen?', ok: 'Heb je toevallig een pen?', o: ['Toevallig je hebt een pen?', 'Heb toevallig je een pen?'], why: 'Toevallig comes after the verb and the subject.' },
  { s: 'l', g: 'Ik verdien net ___ als mijn zus.', ok: 'zoveel', o: ['veel', 'meer'], en: 'I earn as much as my sister.', why: 'As much as = net zoveel als.' },
  { s: 'l', g: 'We hebben allebei ___ gewerkt, ieder veertig uur.', ok: 'evenveel', o: ['zoveel', 'ongeveer'], en: 'We both worked the same amount, forty hours each.', why: 'Evenveel = equally much, with no als after it.' },
  // gewoon
  { s: 'l', g: 'Weet je het niet? Vraag het ___ aan de buurvrouw.', ok: 'gewoon', o: ['meestal', 'gewend'], en: "Don't know? Just ask the neighbour.", why: 'Gewoon = just: it makes it sound easy.' },
  { s: 'l', g: 'Het was een ___ dag, er gebeurde niets.', ok: 'gewone', o: ['gewoon', 'gewend'], en: 'It was an ordinary day, nothing happened.', why: 'De dag is a de-word, so the adjective gets -e: een gewone dag.' },
  { s: 'l', g: 'We wonen in een heel ___ huis.', ok: 'gewoon', o: ['gewone', 'gewend'], en: 'We live in a very ordinary house.', why: 'Het huis is a het-word; after een there is no -e: een gewoon huis.' },
  { s: 'l', g: 'Ik woon hier pas twee maanden. Ik ben het nog niet ___.', ok: 'gewend', o: ['gewoon', 'gewone'], en: "I've only lived here two months. I'm not used to it yet.", why: 'To be used to = gewend zijn.' },
  { s: 'l', g: 'Ik fiets ___ naar mijn werk, soms neem ik de bus.', ok: 'meestal', o: ['gewoon', 'gewend'], en: 'I usually cycle to work, sometimes I take the bus.', why: '"Usually" = meestal. Gewoon means just or normal, not usually.' },
  { s: 'l', en: "I'll just do it.", ok: 'Ik doe het gewoon.', o: ['Ik gewoon doe het.', 'Gewoon ik doe het.'], why: 'Gewoon sits after the verb and after het.' },
  { s: 'l', en: "He just didn't show up!", start: 'Hij kwam', w: ['gewoon', 'niet', 'opdagen'], ok: ['gewoon niet opdagen'], why: 'Gewoon before niet; opdagen goes to the end.' },
  { s: 'l', en: "You'll get used to it.", start: 'Je went', w: ['er', 'wel', 'aan'], ok: ['er wel aan'], why: 'Er comes early; aan goes to the end (wennen aan).' }
];
const lkQ = { q: [], i: 0, right: 0 };
const lkShuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function lkStart(mode, job) {
  lkQ.host = null; lkQ.again = null; lkQ.lesson = null; lkQ.doneKey = null;
  lkQ.pv = mode === 'pv'; lkQ.er = mode === 'er' || lkQ.pv; lkQ.erJob = lkQ.er ? job || '' : '';
  const pool = lkQ.pv ? PVQ.filter(x => !lkQ.erJob || x.j === lkQ.erJob) : lkQ.er ? ERQ.filter(x => !lkQ.erJob || x.j === lkQ.erJob) : LKQ.filter(x => (x.s === 'l') === (lkSub === 'little'));
  const by = (f) => lkShuf(pool.filter(f));
  lkQ.q = lkQ.pv
    ? (() => { const pick = [...by(x => x.g).slice(0, 3), ...by(x => x.u).slice(0, 2), ...by(x => !x.u && !x.g && !x.start).slice(0, 2), ...by(x => x.start).slice(0, 3)]; return lkShuf(pick.concat(lkShuf(pool.filter(x => !pick.includes(x)))).slice(0, 10)); })()
    : lkQ.erJob
    ? lkShuf([...by(x => x.g).slice(0, 4), ...by(x => !x.u && !x.g && !x.start).slice(0, 3), ...by(x => x.start).slice(0, 3)])
    : lkQ.er
    ? lkShuf([...by(x => x.u).slice(0, 3), ...by(x => x.g).slice(0, 3), ...by(x => !x.u && !x.g && !x.start).slice(0, 2), ...by(x => x.start).slice(0, 2)])
    : lkShuf([...by(x => x.g).slice(0, 4), ...by(x => !x.g && !x.start).slice(0, 3), ...by(x => x.start).slice(0, 3)]);
  lkQ.i = 0; lkQ.right = 0; lkAsk();
}
const lkBox = () => lkQ.host || (lkQ.pv ? $('#gPv') : lkQ.er ? $('#gEr') : $('#gLink'));
const lkBack = () => lkQ.host ? lkQ.onBack() : lkQ.pv ? renderPv(lkQ.erJob) : lkQ.er ? renderEr(lkQ.erJob) : renderLink();
/* ---- Shared question pieces: answer freely (type), or climb a hint ladder ---- */
function qAnswer(ph, onCheck) {
  const row = mtEl('form', 'qrow'); const inp = mtEl('input', 'qin');
  Object.assign(inp, { type: 'text', placeholder: ph, autocomplete: 'off', spellcheck: false }); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('aria-label', ph); inp.lang = 'nl';
  const go = mtEl('button', 'btn primary', 'Check'); go.type = 'submit';
  row.append(inp, go);
  row.onsubmit = (e) => { e.preventDefault(); const v = inp.value.trim(); if (!v) return inp.focus(); inp.disabled = go.disabled = true; onCheck(v); };
  row.lock = () => { inp.disabled = go.disabled = true; };
  return row;
}
/* steps: functions that each return the next hint (a node). onUse(n) runs after each one. */
function qHints(area, steps, onUse) {
  let n = 0; const b = mtEl('button', 'btn', 'Hint'); b.type = 'button';
  b.onclick = () => { const node = steps[n](); if (node) area.append(node); n++; if (onUse) onUse(n); if (n >= steps.length) b.remove(); else b.textContent = 'More help'; };
  return b;
}
function qPattern(sentence) {
  const ws = sentence.split(' ');
  const pat = ws.map((w, i) => i === 0 ? w : w.replace(/[^\s.,!?;:…"]+/g, '___')).join(' ');
  return mtEl('div', 'qhint', 'Starts with "' + ws[0].replace(/[.,!?]$/, '') + '" · ' + ws.length + (ws.length === 1 ? ' word: ' : ' words: ') + pat);
}
/* Word tiles: tap the words in order. onDone(answer) when every tile is placed. */
function qTiles(words, onDone, start) {
  const wrap = mtEl('div', 'qhint qtiles'); wrap.append(mtEl('div', null, 'Build it from these words:'));
  const line = mtEl('div', 'blocks'); line.style.cssText = 'min-height:44px;align-items:center;border-bottom:2px dashed #CFC8B6;padding-bottom:6px';
  if (start) { const sb = mtEl('span', 'blk rX'); sb.append(mtEl('span', 'w', start)); line.append(sb); }
  const pool = mtEl('div', 'blocks'); pool.style.gap = '8px';
  let order = lkShuf(words); for (let k = 0; k < 5 && words.length > 1 && order.join(' ') === words.join(' '); k++) order = lkShuf(words);
  const picked = [];
  for (const w of order) {
    const b = mtEl('button', 'chip', w); b.type = 'button'; b.style.fontSize = '16px';
    b.onclick = () => {
      if (b.parentNode === pool) { line.append(b); picked.push(b); if (picked.length === words.length) { line.querySelectorAll('button').forEach(x => x.disabled = true); pool.remove(); onDone(picked.map(x => x.textContent).join(' ')); } }
      else if (!b.disabled) { pool.append(b); picked.splice(picked.indexOf(b), 1); }
    };
    pool.append(b);
  }
  wrap.append(line, pool, mtEl('small', 'grule', 'Tap a placed word to take it back.'));
  return wrap;
}
const qSame = (a, b) => mtWords(a).join(' ') === mtWords(b).join(' ');

function lkAsk() {
  const box = lkBox(); box.textContent = ''; window.scrollTo(0, 0);
  if (lkQ.i >= lkQ.q.length) return lkDone();
  const it = lkQ.q[lkQ.i];
  const card = mtEl('div', 'vcard mtcard');
  const L = lkQ.lesson; if (L && L.pre) L.pre(box);
  const kind = it.p ? it.p : it.u ? 'What does er do here?' : it.g ? 'Fill the gap' : it.start ? 'Finish the sentence' : 'Write it in Dutch';
  card.append(mtEl('div', 'eyebrow', L ? 'Grammar check · ' + kind : kind + ' · ' + (lkQ.i + 1) + ' / ' + lkQ.q.length));
  let hinted = 0, done = false;
  const hintArea = mtEl('div'); hintArea.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  const actions = mtEl('div', 'vrow mtbtns');
  const fb = mtEl('div'); fb.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  const finish = (good, full) => {
    if (done) return; done = true; actions.remove(); if (card.ans) card.ans.lock();
    if (good) lkQ.right++;
    if (window.weakMark) weakMark(it, good && !hinted);
    fb.textContent = '';
    fb.append(mtEl('div', 'mtverdict ' + (good ? 'ok' : 'off'), good ? (hinted ? '✓ Correct, with a hint.' : '✓ Correct.') : '✗ Not quite.'));
    const row = mtEl('div', 'gtop'); row.append(mtEl('div', 'mtnl', full), mtSpk(full)); row.firstChild.style.flex = '1';
    fb.append(row); if (it.u) fb.append(mtEl('div', 'gen', it.en));
    if (it.why) fb.append(mtEl('p', 'grule', it.why));
    const nx = mtEl('button', 'btn primary', L || lkQ.i + 1 < lkQ.q.length ? 'Next' : 'See score'); nx.onclick = () => { if (L) return L.next(good && !hinted); lkQ.i++; lkAsk(); };
    fb.append(nx); speakQuiet(full);
  };
  if (it.u) {
    card.append(mtEl('div', 'mten', it.u));
    const opts = mtEl('div'); opts.style.cssText = 'display:flex;flex-direction:column;gap:8px';
    for (const o of lkShuf([it.ok, ...it.o])) {
      const b = mtEl('button', 'btn', o); b.style.cssText = 'justify-content:flex-start;text-align:left;min-height:46px;padding:8px 14px;font-size:15px';
      b.onclick = () => {
        opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.textContent === it.ok) x.style.cssText += ';border-color:var(--known);background:#E3F2E8'; });
        if (o !== it.ok) b.style.cssText += ';border-color:#C8372D;text-decoration:line-through';
        finish(o === it.ok, it.u);
      };
      opts.append(b);
    }
    card.append(opts);
  } else if (it.g) {
    card.append(mtEl('div', 'mten', it.g), mtEl('div', 'gen', it.en));
    card.ans = qAnswer('Type the missing word', (v) => finish(normA(v) === normA(it.ok), it.g.replace('___', it.ok)));
    const choices = () => {
      const opts = mtEl('div'); opts.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';
      for (const o of lkShuf([it.ok, ...it.o])) {
        const b = mtEl('button', 'chip', o); b.style.fontSize = '16px';
        b.onclick = () => {
          opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.textContent === it.ok) x.setAttribute('aria-pressed', 'true'); });
          if (o !== it.ok) b.style.cssText += ';border-color:#C8372D;color:#C8372D;text-decoration:line-through';
          finish(o === it.ok, it.g.replace('___', it.ok));
        };
        opts.append(b);
      }
      const w = mtEl('div', 'qhint'); w.append(mtEl('div', null, 'Pick one:'), opts); return w;
    };
    actions.append(qHints(hintArea, [() => mtEl('div', 'qhint', 'Starts with "' + it.ok[0] + '" · ' + it.ok.length + ' letters'), choices], (n) => hinted = n));
  } else if (it.start) {
    card.append(mtEl('div', 'mten', it.en));
    const full = it.start + ' ' + it.ok[0] + '.';
    const check = (rest) => finish(it.ok.some(o => qSame(rest, o)), full);
    card.append(mtEl('div', 'gen', 'Start with: ' + it.start + ' …'));
    card.ans = qAnswer('Type the rest of the sentence', (v) => check(v.replace(new RegExp('^' + it.start.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), '')));
    actions.append(qHints(hintArea, [() => mtEl('div', 'qhint', 'Next word: "' + it.ok[0].split(' ')[0] + '" · ' + it.w.length + ' words to place'), () => qTiles(it.w, check, it.start)], (n) => hinted = n));
  } else {
    card.append(mtEl('div', 'mten', it.en));
    card.ans = qAnswer('Type it in Dutch', (v) => finish(mtAlts(it.ok).some(a => qSame(v, a)), it.ok));
    const choices = () => {
      const opts = mtEl('div'); opts.style.cssText = 'display:flex;flex-direction:column;gap:8px';
      for (const o of lkShuf([it.ok, ...it.o])) {
        const b = mtEl('button', 'btn', o); b.style.cssText = 'justify-content:flex-start;text-align:left;font-family:Newsreader,Georgia,serif;font-size:17px;min-height:48px;padding:8px 14px';
        b.onclick = () => {
          opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.textContent === it.ok) x.style.cssText += ';border-color:var(--known);background:#E3F2E8'; });
          if (o !== it.ok) b.style.cssText += ';border-color:#C8372D;text-decoration:line-through';
          finish(o === it.ok, it.ok);
        };
        opts.append(b);
      }
      const w = mtEl('div', 'qhint'); w.append(mtEl('div', null, 'Which one is right?'), opts); return w;
    };
    actions.append(qHints(hintArea, [() => qPattern(it.ok), choices], (n) => hinted = n));
  }
  if (card.ans) card.append(card.ans);
  card.append(hintArea);
  if (card.ans) {
    const giveUp = mtEl('button', 'btn', 'Show answer'); giveUp.type = 'button';
    giveUp.onclick = () => { hinted = Math.max(hinted, 1); finish(false, it.g ? it.g.replace('___', it.ok) : it.start ? it.start + ' ' + it.ok[0] + '.' : it.ok); };
    actions.append(giveUp); card.append(actions);
  }
  const quit = mtEl('button', 'linkbtn', 'Stop quiz'); quit.onclick = lkBack;
  card.append(fb); if (!L) card.append(quit); box.append(card);
}
function lkDone() {
  const box = lkBox(); box.textContent = '';
  const n = lkQ.q.length, r = lkQ.right;
  const c = mtEl('div', 'vcard mtcard');
  c.append(mtEl('div', 'eyebrow', 'Quiz done'), mtEl('div', 'mten', r + ' / ' + n),
    mtEl('p', 'grule', r === n ? 'Perfect! Lekker bezig.' : r >= n * 0.7 ? 'Goed zo! Check the cards for the ones you missed.' : 'Keep going: look at the coloured patterns once more, then try again.'));
  const again = mtEl('button', 'btn primary', 'New quiz'); again.onclick = () => lkQ.again ? lkQ.again() : lkStart(lkQ.pv ? 'pv' : lkQ.er ? 'er' : '', lkQ.erJob);
  const back = mtEl('button', 'btn', lkQ.host ? 'Back' : lkQ.pv ? 'Back to the passive' : lkQ.er ? 'Back to er' : lkSub === 'little' ? 'Back to little words' : 'Back to linking words'); back.onclick = lkBack;
  if (lkQ.doneKey && r >= n * 0.7 && window.cSetDone) { cSetDone(lkQ.doneKey, true); c.append(mtEl('p', 'mtverdict ok', '✓ Lesson marked as done.')); }
  c.append(again, back); box.append(c);
  if (r >= n * 0.7) cheer(c);
}

/* CEFR levels per card (A1 beginner, A2 everyday/inburgering, B1 independent). */
const LV_ORDER = ['A1', 'A1', 'A2', 'A1', 'A1', 'A1', 'A2', 'A1', 'B1', 'A2', 'A2', 'B1', 'A2', 'A2', 'A1', 'B1', 'B1'];
['A1', 'A2', 'A2', 'A2', 'B1', 'A2', 'B1', 'B1', 'B1'].forEach((l, i) => { if (LINK[i]) LINK[i].lv = l; });
['A2', 'A2', 'A1', 'A2', 'A2', 'B1', 'A2', 'B1'].forEach((l, i) => { if (LITTLE[i]) LITTLE[i].lv = l; });
