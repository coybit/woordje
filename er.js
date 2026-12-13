/* The "er" chapter, built on one idea: er is a small, unstressed pointer word with four jobs.
   Markup in sentences: [er] = highlighted in the job's colour, {daar} = highlighted as a contrast word. */

const ER_JOBS = [
  { id: 'sub', n: 1, name: 'Holds the seat', gist: 'there is · someone is…', key: '[Er] is koffie.', lv: 'A1',
    t: 'Er holds the first seat: "there is", "someone is…"',
    idea: 'Dutch does not like to open a sentence with something new or unknown: een man, iemand, iets, geen tijd, veel mensen. So er takes the first seat, the verb comes second, and the new thing follows. English does the same with "there is".',
    build: [['Een man staat voor de deur.', '[Er] staat een man voor de deur.', 'Een man is new, so er goes first, then the verb, then the subject.'],
      ['Veel toeristen zijn in Amsterdam.', '[Er] zijn veel toeristen in Amsterdam.', 'The verb agrees with the real subject: toeristen → zijn.']],
    groups: [
      { h: 'There is, there are: er is, er zijn', lv: 'A1', ex: [
        ['[Er] is koffie in de keuken.', "There's coffee in the kitchen."],
        ['[Er] zijn veel fietsen in Nederland.', 'There are a lot of bikes in the Netherlands.'],
        ['Is [er] een apotheek in de buurt?', 'Is there a pharmacy nearby?'],
        ['Zijn [er] nog vragen?', 'Are there any more questions?'],
        ['[Er] is geen melk meer.', "There's no milk left."],
        ['[Er] was niemand thuis.', 'There was nobody home.'],
        ['[Er] waren veel mensen op het feest.', 'There were lots of people at the party.']] },
      { h: 'Where things are: er staat, ligt, zit, hangt', lv: 'A2', note: 'Dutch prefers a position verb over "is": staan (upright), liggen (flat), zitten (inside), hangen (hanging).', ex: [
        ['[Er] staat een fiets voor de deur.', "There's a bike in front of the door."],
        ['[Er] ligt een brief op de mat.', "There's a letter on the doormat."],
        ['[Er] zit een vlieg in mijn soep.', "There's a fly in my soup."],
        ['[Er] hangt een mooie foto aan de muur.', "There's a nice photo on the wall."],
        ['[Er] staan drie glazen op tafel.', 'There are three glasses on the table.']] },
      { h: 'Something happens: er + any verb', lv: 'A2', ex: [
        ['[Er] komt iemand aan.', 'Someone is coming.'],
        ['[Er] belt iemand.', 'Someone is calling.'],
        ['[Er] gebeurt iets geks.', 'Something strange is happening.'],
        ['[Er] wonen veel studenten in Utrecht.', 'Lots of students live in Utrecht.'],
        ['[Er] is iets mis met mijn telefoon.', 'Something is wrong with my phone.'],
        ['[Er] ontbreekt nog een stoel.', 'One chair is still missing.']] },
      { h: 'Another word first? Er moves behind the verb', lv: 'A2', ex: [
        ['Gisteren was [er] een feest.', 'There was a party yesterday.'],
        ['Vandaag is [er] geen les.', "There's no class today."],
        ['Morgen komt [er] een monteur.', 'A mechanic is coming tomorrow.'],
        ['Hoeveel mensen zijn [er]?', 'How many people are there?']] },
      { h: 'After dat, of, als, omdat…', lv: 'A2', ex: [
        ['Ik denk dat [er] iemand thuis is.', "I think someone's home."],
        ['Weet je of [er] een bus gaat?', "Do you know if there's a bus?"],
        ['Bel me als [er] iets is.', "Call me if there's anything."],
        ['Ik ga niet, omdat [er] geen plek meer is.', "I'm not going, because there's no room left."]] },
      { h: 'Nobody named: er wordt…', lv: 'B1', note: 'Er + worden + participle: something is done, and you do not say who does it.', ex: [
        ['[Er] wordt gebeld.', "Someone's ringing the doorbell."],
        ['[Er] wordt hier veel gefietst.', 'People cycle a lot here.'],
        ['[Er] wordt gezegd dat het gaat sneeuwen.', "They say it's going to snow."],
        ['[Er] werd de hele avond gedanst.', 'People danced all evening.'],
        ['[Er] is al betaald.', 'It has already been paid.']] }],
    wrong: [['Er komt de bus.', 'De bus komt.', 'De bus is known (de, het, mijn, a name): no er.'],
      ['Het is een probleem met de verwarming.', 'Er is een probleem met de verwarming.', '"There is" = er is. Het is = "it is".'],
      ['Er zijn een man in de tuin.', 'Er is een man in de tuin.', 'The verb agrees with what follows: een man → is, twee mannen → zijn.'],
      ['Is een supermarkt hier?', 'Is er hier een supermarkt?', 'Questions need er too.']],
    tip: 'Quick test: would English say "there is/are" or "someone/something…"? Then Dutch almost always uses er.' },

  { id: 'place', n: 2, name: 'A place', gist: '"there"', key: 'Ik woon [er].', lv: 'A2',
    t: 'Er = "there": a place you already mentioned',
    idea: 'Once a place has been named, you do not repeat it. A quiet er points back to it, like an unstressed "there". It never starts the sentence and never carries stress.',
    build: [['Ik woon al tien jaar in Utrecht.', 'Ik woon [er] al tien jaar.', 'in Utrecht → er, and er moves up, right after the verb.'],
      ['Ben je in Japan geweest? Ja, ik ben in Japan geweest.', 'Ja, ik ben [er] geweest.', 'No need to say Japan twice.']],
    groups: [
      { h: 'Pointing back to a place', lv: 'A2', ex: [
        ['Ken je Groningen? Ik heb [er] gestudeerd.', 'Do you know Groningen? I studied there.'],
        ['Ben je ooit in Spanje geweest? Nee, ik ben [er] nooit geweest.', "Have you ever been to Spain? No, I've never been there."],
        ['Dat café is gezellig. Ik kom [er] vaak.', 'That café is nice. I go there often.'],
        ['De bakker? Ik koop [er] elke dag brood.', "The baker's? I buy bread there every day."],
        ['Het museum is dicht. We kunnen [er] morgen heen.', 'The museum is closed. We can go there tomorrow.']] },
      { h: 'Going there: er … naartoe / heen', lv: 'A2', note: 'For movement Dutch adds naartoe or heen at the end.', ex: [
        ['Ga je naar de markt? Ja, ik ga [er] nu [naartoe].', "Are you going to the market? Yes, I'm going there now."],
        ['Het strand is mooi. Zullen we [er] morgen [heen] gaan?', 'The beach is lovely. Shall we go there tomorrow?'],
        ['Ik fiets [er] altijd [naartoe].', 'I always cycle there.'],
        ['Hoe kom ik [er]?', 'How do I get there?']] },
      { h: 'Being there: present, arrived', lv: 'A1', ex: [
        ['Is Sanne [er]?', 'Is Sanne in? Is Sanne here?'],
        ['Nee, ze is [er] vandaag niet.', "No, she's not in today."],
        ['Ik ben [er]!', "I'm here! (I've arrived)"],
        ['Ik ben [er] bijna.', "I'm almost there."],
        ['Wie zijn [er] morgen allemaal?', 'Who will all be there tomorrow?']] },
      { h: 'Er, daar or hier?', lv: 'A2', note: 'Er is always quiet. For stress, contrast or the first place in the sentence, use daar (there) or hier (here).', ex: [
        ['Ik woon [er] al jaren.', "I've lived there for years. (quiet)"],
        ['Ik woon {daar}, niet {hier}.', 'I live there, not here. (contrast)'],
        ['{Daar} woon ik.', "That's where I live. (at the start)"],
        ['Kom maar {hier} zitten.', 'Come and sit here.']] }],
    wrong: [['Er woon ik al jaren.', 'Daar woon ik al jaren.', 'Er cannot start the sentence. Use daar at the start.'],
      ['Ik woon al tien jaar er.', 'Ik woon er al tien jaar.', 'Er comes early: right after the verb.'],
      ['Ik woon er, niet hier.', 'Ik woon daar, niet hier.', 'Contrast needs daar. Er is never stressed.']],
    tip: 'Er only works for a place that is already known. For a new place, name it: Ik woon in Delft.' },

  { id: 'qty', n: 3, name: 'A number', gist: '"(of them)"', key: 'Ik heb [er] twee.', lv: 'A2',
    t: 'Er + a number: "(of them)"',
    idea: 'When you say a number or amount without its noun, add er. Er stands for the noun you left out. English says "of them", or nothing at all.',
    build: [['Ik heb twee broers.', 'Ik heb [er] twee.', 'broers is left out, so er takes its place, before the number.'],
      ['Wil je drie koekjes?', 'Ja, ik wil [er] drie.', '']],
    groups: [
      { h: 'Numbers', lv: 'A1', ex: [
        ['Hoeveel kinderen heb je? Ik heb [er] drie.', 'How many children do you have? I have three.'],
        ['Er zijn nog appels. Wil je [er] een?', 'There are some apples left. Do you want one?'],
        ['Wil je [er] nog een?', 'Do you want another one?'],
        ['Ik heb [er] maar één gezien.', 'I only saw one.'],
        ['Hoeveel heb je [er]?', 'How many (of them) do you have?']] },
      { h: 'Amounts: geen, veel, een paar, genoeg…', lv: 'A2', ex: [
        ['Koekjes? Nee, ik heb [er] geen.', 'Cookies? No, I have none.'],
        ['Vrienden? Ik heb [er] veel in Amsterdam.', 'Friends? I have lots in Amsterdam.'],
        ['Ik heb [er] een paar gekocht.', 'I bought a few.'],
        ['Stoelen? We hebben [er] genoeg.', 'Chairs? We have enough.'],
        ['Ik heb [er] te veel gegeten.', 'I ate too many.'],
        ['Ik ken [er] niet veel.', "I don't know many (of them)."]] },
      { h: 'Two ers: er zijn er drie', lv: 'B1', note: 'The first er holds the seat (job 1), the second stands for the noun (job 3). Both are said, with the verb in between.', ex: [
        ['[Er] zijn [er] drie.', 'There are three (of them).'],
        ['Hoeveel studenten zijn er? [Er] zijn [er] twintig.', 'How many students are there? There are twenty.'],
        ['Is er nog brood? Ja, [er] liggen [er] nog twee.', "Is there any bread left? Yes, there are two left."]] }],
    wrong: [['Ik heb twee.', 'Ik heb er twee.', 'Without er it sounds unfinished. Add er when the noun is left out.'],
      ['Ik heb ze drie.', 'Ik heb er drie.', 'With a number use er, not ze.'],
      ['Die fiets? Ik heb er gisteren gekocht.', 'Die fiets? Ik heb hem gisteren gekocht.', 'A specific thing without a number: use hem, het or ze.']],
    tip: 'Words that call for er: numbers, geen, een paar, veel, weinig, genoeg, meer, nog een, te veel, hoeveel.' },

  { id: 'prep', n: 4, name: 'Preposition + it', gist: '"with it, about it…"', key: 'Ik denk [erover].', lv: 'A2',
    t: 'Er + preposition = "preposition + it"',
    idea: 'Dutch never says "preposition + het" for a thing (met het, over het). It glues er to the preposition instead: ermee, erover, ervan. For people you keep the pronoun: met hem, over haar.',
    build: [['*Ik schrijf met het.', 'Ik schrijf [ermee].', 'met + het → ermee (met becomes mee).'],
      ['*Ik denk over het na.', 'Ik denk [erover] na.', 'over + het → erover.'],
      ['Ik ben blij met mijn nieuwe fiets.', 'Ik ben [er] blij [mee].', 'With words in between, er and the preposition split.']],
    forms: [['ermee', 'with it'], ['erover', 'about it'], ['ervan', 'of / from it'], ['eraan', 'on / to it'], ['erop', 'on it'], ['erin', 'in it'], ['eruit', 'out of it'], ['ervoor', 'for it'], ['erachter', 'behind it'], ['erbij', 'with it, near it'], ['erdoor', 'through it'], ['ertegen', 'against it'], ['eronder', 'under it'], ['ernaast', 'next to it'], ['erom', 'about it, for it'], ['erna', 'after it'], ['ernaartoe', 'to it'], ['ertoe', 'to it (formal)']],
    formsNote: 'Three change: met → ermee, naar → ernaartoe, tot → ertoe.',
    groups: [
      { h: 'Together: ermee, erover, ervan…', lv: 'A2', ex: [
        ['Die pen? Ik schrijf [ermee].', 'That pen? I write with it.'],
        ['Het examen? Ik denk [eraan].', "The exam? I'm thinking about it."],
        ['De film? Wat vind je [ervan]?', 'The film? What do you think of it?'],
        ['Mijn tas! Mijn sleutels zitten [erin].', 'My bag! My keys are in it.'],
        ['Zet je kopje [ernaast].', 'Put your cup next to it.'],
        ['Het feest? Ik heb [erover] gehoord.', "The party? I've heard about it."]] },
      { h: 'Split: er … preposition', lv: 'A2', note: 'When other words come in between (niet, an adverb, an object, a participle), er stays early and the preposition goes to the end, right before the last verb.', ex: [
        ['Ik ben [er] heel blij [mee].', "I'm very happy with it."],
        ['Ik heb [er] lang [over] nagedacht.', 'I thought about it for a long time.'],
        ['Ik heb [er] niet [aan] gedacht.', "I didn't think of it."],
        ['Ik heb [er] geen zin [in].', "I don't feel like it."],
        ['Ik ben [er] bang [voor].', "I'm afraid of it."],
        ['Ik weet [er] niets [van].', "I don't know anything about it."],
        ['Kun je [er] even [naar] kijken?', 'Could you take a look at it?']] },
      { h: 'Verbs that come with a preposition', lv: 'B1', note: 'Learn the verb with its preposition. Then er + that preposition comes by itself.', ex: [
        ['Denk [eraan]!', "Remember! Don't forget! · denken aan"],
        ['Ik wacht [er] al een uur [op].', "I've been waiting for it for an hour. · wachten op"],
        ['We praten [er] morgen [over].', "We'll talk about it tomorrow. · praten over"],
        ['Ik hou [ervan].', 'I love it. · houden van'],
        ['Geniet [ervan]!', 'Enjoy it! · genieten van'],
        ['Ik zorg [ervoor].', "I'll take care of it. · zorgen voor"],
        ['Ik ben [er] klaar [mee].', "I'm done with it. I'm fed up with it. · klaar zijn met"],
        ['Ik houd [er] rekening [mee].', "I'll take it into account. · rekening houden met"],
        ['Ik kan [er] niet [tegen].', "I can't stand it. · kunnen tegen"],
        ['Ik erger me [eraan].', 'It annoys me. · zich ergeren aan'],
        ['Ik kijk [er] graag [naar].', 'I like watching it. · kijken naar']] },
      { h: 'Pointing ahead: er + preposition + dat…', lv: 'B1', note: 'Er can also point forward to a whole dat-clause.', ex: [
        ['Ik zorg [ervoor] dat alles klaar is.', "I'll make sure everything is ready."],
        ['Let [erop] dat je de deur dichtdoet.', 'Make sure you close the door.'],
        ['Ik ga [ervan] uit dat je komt.', "I assume you're coming."],
        ['Het gaat [erom] dat je het probeert.', "What matters is that you try."]] },
      { h: 'The same trick with daar-, waar- and hier-', lv: 'A2', note: 'Daar + preposition = "that" with stress or at the start. Waar + preposition asks a question. Hier + preposition = "this".', ex: [
        ['{Daar} ben ik blij {mee}.', "I'm happy with that."],
        ['{Daarover} wil ik niet praten.', "I don't want to talk about that."],
        ['{Waar} denk je {aan}?', 'What are you thinking about?'],
        ['{Waarmee} betaal je?', 'What are you paying with?'],
        ['{Hiermee} kun je het openmaken.', 'You can open it with this.']] }],
    wrong: [['Ik denk over het.', 'Ik denk erover.', 'Never preposition + het for a thing.'],
      ['Mijn broer? Ik praat vaak ermee.', 'Mijn broer? Ik praat vaak met hem.', 'People keep the pronoun: met hem, met haar.'],
      ['Ik heb erover niet nagedacht.', 'Ik heb er niet over nagedacht.', 'With niet in between: split. Er early, over right before the verb at the end.'],
      ['Met wat schrijf je?', 'Waarmee schrijf je?', 'Questions about things: waar + preposition.'],
      ['Ik ben blij met dat.', 'Daar ben ik blij mee.', 'That + preposition → daar + preposition.']],
    tip: 'Er is for things. If you could say "it" in English and there is a preposition, think er + preposition.' }
];

const ER_FIXED = [
  ['Wat is [er]?', "What's wrong? What's up?"],
  ['Wat is [er] aan de hand?', "What's going on?"],
  ['[Er] is niets aan de hand.', "Nothing's wrong."],
  ['Hoe gaat het [ermee]?', 'How are things?'],
  ['Het ziet [er] goed [uit].', 'It looks good.'],
  ['Je ziet [er] moe [uit].', 'You look tired.'],
  ['Ik heb [er] zin [in]!', "I'm looking forward to it!"],
  ['Ik ben [er] klaar [mee].', "I'm fed up with it."],
  ['Ik kan [er] niets [aan] doen.', "I can't help it."],
  ['Het hangt [ervan] af.', 'It depends.'],
  ['Ik zie [er] tegen [op].', "I'm dreading it."],
  ['Ik heb [er] spijt [van].', 'I regret it.'],
  ['Ik ben [er] niet zeker [van].', "I'm not sure about it."],
  ['Ik doe [er] alles [aan].', "I'm doing everything I can."],
  ['Het komt [erop] neer dat…', 'It boils down to…'],
  ['[Er] gaat niets boven thuis.', 'Nothing beats home.'],
  ['Ik ga [ervandoor].', "I'm off."],
  ['[Er] was eens…', 'Once upon a time…']
];

const ER_POS = [
  ['Ik:S|woon:V|er:L|al tien jaar:T', "I've lived there for ten years."],
  ['Ik:S|heb:V|er:L|gisteren:T|drie:O|gekocht:E', 'I bought three yesterday.'],
  ['Ik:S|heb:V|het:O|er:L|gisteren:T|neergelegd:E', 'I put it there yesterday.'],
  ['Ik:S|heb:V|er:L|niet:N|aan:X|gedacht:E', "I didn't think of it."],
  ['Gisteren:T|was:V|er:L|een feest:S', 'There was a party yesterday.'],
  ['Ik:S|denk:V|dat:C|er:L|iemand:S|thuis:P|is:E', "I think someone's home."],
  ['Ik:S|weet:V|dat:C|hij:S|er:L|woont:E', 'I know he lives there.']
];

const ER_COMBO = [
  ['Utrecht? [Er] wonen veel studenten.', 'Utrecht? Lots of students live there. (holds the seat + a place)'],
  ['De doos? [Er] zit niets [in].', "The box? There's nothing in it. (holds the seat + preposition)"],
  ['[Er] zijn [er] drie.', 'There are three of them. (two jobs, both said)']
];

function erLine(src, job) {
  const s = mtEl('div', 'ernl');
  for (const part of src.split(/(\[[^\]]+\]|\{[^}]+\})/)) {
    if (!part) continue;
    if (part[0] === '[') s.append(mtEl('mark', 'erhl' + (job ? ' j' + job : ''), part.slice(1, -1)));
    else if (part[0] === '{') s.append(mtEl('mark', 'eralt', part.slice(1, -1)));
    else s.append(document.createTextNode(part));
  }
  return s;
}
const erPlain = (src) => src.replace(/[\[\]{}]/g, '');
function erEx(src, en, job) {
  const row = mtEl('div', 'gex'), top = mtEl('div', 'gtop');
  top.append(erLine(src, job), mtSpk(erPlain(src).replace(/…/g, ''), 'Hear this sentence'));
  row.append(top, mtEl('div', 'gen', en)); return row;
}
function erWrong(list) {
  const w = mtEl('div', 'erwrong'); w.append(mtEl('h4', null, 'Watch out'));
  for (const [bad, good, why] of list) {
    const r = mtEl('div', 'erw');
    r.append(mtEl('span', 'x', bad), document.createTextNode('  '), mtEl('span', 'ok', '✓ ' + good), mtEl('small', null, why));
    w.append(r);
  }
  return w;
}
function erGo(id) { const el = document.getElementById('er-' + id); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }

function renderEr(focus) {
  const box = $('#gEr'); box.textContent = '';

  // 1. The big picture
  const hero = mtEl('section', 'gcard');
  hero.append(mtEl('h3', null, 'Er in one idea'),
    mtEl('p', 'grule', 'Er is a tiny, quiet pointer word. It is never stressed. It points to something you do not want to name (again): a place, a thing, a number of things, or nothing at all, just holding a seat. That gives it four jobs.'));
  const tiles = mtEl('div', 'ertiles');
  for (const j of ER_JOBS) {
    const t = mtEl('button', 'ertile j' + j.n); t.onclick = () => erGo(j.id);
    t.append(mtEl('span', 'n', 'Job ' + j.n), mtEl('b', null, j.name), erLine(j.key, j.n), mtEl('small', null, j.gist));
    tiles.append(t);
  }
  hero.append(tiles);
  hero.append(mtEl('h4', 'ersub', 'Which er do I need? Ask four questions'));
  const ol = mtEl('ol', 'erask');
  [[1, 'Is the subject new or unknown (een, geen, iemand, iets, veel…)?', 'Start with er: Er staat iemand voor de deur.'],
    [2, 'Do you mean "there", about a place already mentioned?', 'Ik woon er.'],
    [3, 'Is a number or amount standing without its noun?', 'Ik heb er twee.'],
    [4, 'Do you mean "with it, about it, of it…" about a thing?', 'Ik denk erover.']].forEach(([n, q, a]) => {
    const li = mtEl('li', 'j' + n); li.append(mtEl('span', null, q + ' '), mtEl('b', null, '→ ' + a)); ol.append(li);
  });
  hero.append(ol, mtEl('p', 'gtip', 'None of these? Then you do not need er. Learn the jobs in order: 1 → 2 → 3 → 4. Each job has its own short quiz.'));
  const qb = mtEl('button', 'btn primary', 'Mixed quiz · all jobs'); qb.onclick = () => lkStart('er');
  hero.append(qb);
  box.append(hero);

  // 2. One card per job
  for (const j of ER_JOBS) {
    const c = mtEl('section', 'gcard erjob j' + j.n); c.id = 'er-' + j.id;
    const h = mtEl('div', 'erjobhead'); h.append(mtEl('span', 'ernum', String(j.n)));
    const h3 = mtEl('h3', null, j.t); h3.style.margin = '0'; h3.append(lvlTag(j.lv)); h.append(h3);
    c.append(h, mtEl('p', 'grule', j.idea));
    c.append(mtEl('h4', 'ersub', 'How to build it'));
    for (const [from, to, note] of j.build) {
      const b = mtEl('div', 'erbuild');
      const bad = from[0] === '*';
      b.append(mtEl('div', 'from' + (bad ? ' bad' : ''), bad ? from.slice(1) : from), mtEl('div', 'to'));
      b.lastChild.append(erLine(to, j.n));
      if (note) b.append(mtEl('small', null, note));
      c.append(b);
    }
    if (j.forms) {
      c.append(mtEl('h4', 'ersub', 'The forms'));
      const grid = mtEl('div', 'lkwords');
      for (const [nl, en] of j.forms) { const w = mtEl('button', 'lkw'); w.append(mtEl('b', null, nl), mtEl('span', null, en)); w.setAttribute('aria-label', 'Hear ' + nl + ', ' + en); w.onclick = () => speakNl(nl); grid.append(w); }
      c.append(grid, mtEl('p', 'grule ersmall', j.formsNote));
    }
    for (const g of j.groups) {
      const sh = mtEl('h4', 'ersub', g.h); sh.append(lvlTag(g.lv)); c.append(sh);
      if (g.note) c.append(mtEl('p', 'grule ersmall', g.note));
      for (const [nl, en] of g.ex) c.append(erEx(nl, en, j.n));
    }
    c.append(erWrong(j.wrong));
    if (j.tip) c.append(mtEl('p', 'gtip', j.tip));
    const pb = mtEl('button', 'btn erpractice', 'Practise job ' + j.n); pb.onclick = () => lkStart('er', j.id);
    c.append(pb);
    box.append(c);
  }

  // 3. Where er goes
  const pos = mtEl('section', 'gcard'); pos.id = 'er-pos';
  const ph = mtEl('h3', null, 'Where does er go?'); ph.append(lvlTag('A2')); pos.append(ph);
  pos.append(mtEl('p', 'grule', 'Er stands as early as it can, but behind the verb and the subject, and behind little pronouns like het, hem and me. Then come time, niet and the rest. A split preposition goes to the end, just before the last verb.'));
  pos.append(gBlocks('subject:S|verb:V|het / hem:O|er:L|time:T|niet:N|…:X|preposition:X|end verb:E', true));
  for (const [d, en] of ER_POS) pos.append(gExample(d, en));
  pos.append(mtEl('p', 'gtip', 'In a dat-, of- or omdat-clause, er comes right after the subject: … dat hij er woont. If the subject is new, er comes first: … dat er iemand thuis is.'));
  box.append(pos);

  // 4. Two jobs at once
  const cb = mtEl('section', 'gcard');
  const ch = mtEl('h3', null, 'One er, two jobs'); ch.append(lvlTag('B1')); cb.append(ch);
  cb.append(mtEl('p', 'grule', 'Dutch never says "er er". When two jobs meet in the same spot, one er does both. Only when the verb separates them do you hear two: er zijn er drie.'));
  for (const [nl, en] of ER_COMBO) cb.append(erEx(nl, en));
  box.append(cb);

  // 5. Fixed expressions
  const fx = mtEl('section', 'gcard j5');
  const fh = mtEl('h3', null, 'Everyday expressions with er'); fh.append(lvlTag('A2')); fx.append(fh);
  fx.append(mtEl('p', 'grule', 'Learn these as ready-made blocks. You will hear them every day.'));
  for (const [nl, en] of ER_FIXED) fx.append(erEx(nl, en, 5));
  box.append(fx);

  if (focus) requestAnimationFrame(() => { const el = document.getElementById('er-' + focus); if (el) el.scrollIntoView({ block: 'start' }); });
}

/* ---- Er quiz. j = job: sub, place, qty, prep, fixed ---- */
const ERU = { sub: 'Holds the seat: there is / someone…', place: 'A place: there', qty: 'A number: of them', prep: 'Preposition + it: ermee, erover…', fixed: 'Fixed expression' };
const ERQ = [
  // Job 1: holds the seat
  { j: 'sub', u: 'Er staan drie fietsen voor de deur.', en: 'There are three bikes in front of the door.', ok: ERU.sub, o: [ERU.place, ERU.qty], why: 'Er + verb + a new subject (drie fietsen): "there are".' },
  { j: 'sub', u: 'Er is geen melk meer.', en: "There's no milk left.", ok: ERU.sub, o: [ERU.qty, ERU.prep], why: 'Er is + something new: "there is".' },
  { j: 'sub', u: 'Er belt iemand aan.', en: 'Someone is ringing the doorbell.', ok: ERU.sub, o: [ERU.place, ERU.qty], why: 'Iemand is a new, unknown subject, so er holds the first seat.' },
  { j: 'sub', u: 'Er wordt gebeld.', en: 'Someone is ringing the bell.', ok: ERU.sub, o: [ERU.place, ERU.fixed], why: 'Er wordt + participle: something is done, nobody is named. Er holds the seat.' },
  { j: 'sub', u: 'Gisteren was er een feest.', en: 'There was a party yesterday.', ok: ERU.sub, o: [ERU.place, ERU.qty], why: '"There was": er holds the seat, it just moved behind the verb.' },
  { j: 'sub', g: '___ ligt een tas op de stoel.', ok: 'Er', o: ['Het', 'Hij'], en: "There's a bag on the chair.", why: 'A new thing (een tas): open with er.' },
  { j: 'sub', g: '___ wordt hier veel gefietst.', ok: 'Er', o: ['Het', 'Men'], en: 'People cycle a lot here.', why: 'Nobody named: er wordt + participle.' },
  { j: 'sub', g: 'Is ___ een bus naar het centrum?', ok: 'er', o: ['het', 'hij'], en: 'Is there a bus to the centre?', why: '"Is there" = is er.' },
  { j: 'sub', g: 'Er ___ twee katten in de tuin.', ok: 'zijn', o: ['is', 'hebben'], en: 'There are two cats in the garden.', why: 'The verb agrees with the real subject: twee katten → zijn.' },
  { j: 'sub', en: 'The bus is coming.', ok: 'De bus komt.', o: ['Er komt de bus.', 'Er de bus komt.'], why: 'De bus is known, so no er.' },
  { j: 'sub', en: 'Someone is coming.', ok: 'Er komt iemand.', o: ['Er iemand komt.', 'Iemand er komt.'], why: 'Er first, then the verb, then the new subject.' },
  { j: 'sub', en: 'I know someone is coming.', ok: 'Ik weet dat er iemand komt.', o: ['Ik weet dat er komt iemand.', 'Ik weet er dat iemand komt.'], why: 'After dat: er right after it, verb at the end.' },
  { j: 'sub', en: 'There was a party yesterday.', ok: 'Gisteren was er een feest.', o: ['Gisteren er was een feest.', 'Er gisteren was een feest.'], why: 'Gisteren first, then the verb, then er.' },
  { j: 'sub', en: 'There are two cats in the garden.', start: 'Er', w: ['zijn', 'twee katten', 'in de tuin'], ok: ['zijn twee katten in de tuin'], why: 'Er, then the verb, then the real subject.' },
  { j: 'sub', en: 'Nothing is happening.', start: 'Er', w: ['gebeurt', 'niets'], ok: ['gebeurt niets'], why: 'Er, verb, then the new subject.' },
  { j: 'sub', en: 'Is there a pharmacy nearby?', start: 'Is', w: ['er', 'een apotheek', 'in de buurt'], ok: ['er een apotheek in de buurt'], why: 'Is er … = is there …' },
  // Job 2: a place
  { j: 'place', u: 'Utrecht? Ik woon er al vijf jaar.', en: "Utrecht? I've lived there for five years.", ok: ERU.place, o: [ERU.sub, ERU.qty], why: 'Er points back to a place already mentioned (Utrecht).' },
  { j: 'place', u: 'Parijs? Ja, ik ben er vorig jaar geweest.', en: 'Paris? Yes, I was there last year.', ok: ERU.place, o: [ERU.fixed, ERU.qty], why: 'Er = there, the place just mentioned.' },
  { j: 'place', u: 'Is Sanne er vandaag?', en: 'Is Sanne in today?', ok: ERU.place, o: [ERU.sub, ERU.prep], why: 'Er zijn = to be there, to be present.' },
  { j: 'place', u: 'Het strand? Ik fiets er vaak naartoe.', en: 'The beach? I often cycle there.', ok: ERU.place, o: [ERU.prep, ERU.qty], why: 'Er … naartoe = to there, the place mentioned.' },
  { j: 'place', g: 'Leiden? Ik woon ___ graag.', ok: 'er', o: ['het', 'hem'], en: 'Leiden? I like living there.', why: 'Quiet "there" for a place already mentioned → er.' },
  { j: 'place', g: 'Woon je hier? Nee, ik woon ___, aan de overkant.', ok: 'daar', o: ['er', 'het'], en: 'Do you live here? No, I live there, across the road.', why: 'Contrast (there, not here) → daar.' },
  { j: 'place', g: '___ woon ik al jaren, in dat witte huis.', ok: 'Daar', o: ['Er', 'Het'], en: "That's where I've lived for years, in that white house.", why: 'At the start of the sentence: daar, never er.' },
  { j: 'place', g: 'Ik ben ___ bijna! Nog vijf minuten.', ok: 'er', o: ['het', 'hem'], en: "I'm almost there! Five more minutes.", why: 'Er zijn = to be there.' },
  { j: 'place', en: "I've lived there for ten years.", ok: 'Ik woon er al tien jaar.', o: ['Er woon ik al tien jaar.', 'Ik woon al tien jaar er.'], why: 'Er cannot start the sentence and comes right after the verb.' },
  { j: 'place', en: "I'm going there tomorrow.", ok: 'Ik ga er morgen naartoe.', o: ['Ik ga morgen naartoe er.', 'Er ga ik morgen naartoe.'], why: 'Er early, naartoe at the end.' },
  { j: 'place', en: "I'm going there tomorrow.", start: 'Ik ga', w: ['er', 'morgen', 'naartoe'], ok: ['er morgen naartoe'], why: 'Er before time, naartoe at the end.' },
  { j: 'place', en: "I've never been there.", start: 'Ik ben', w: ['er', 'nooit', 'geweest'], ok: ['er nooit geweest'], why: 'Er right after the verb, the participle at the end.' },
  // Job 3: a number
  { j: 'qty', u: 'Appels? Ik heb er nog drie.', en: 'Apples? I have three left.', ok: ERU.qty, o: [ERU.place, ERU.sub], why: 'A number without its noun (drie), so er stands for apples.' },
  { j: 'qty', u: 'Hoeveel broers heb je? Ik heb er geen.', en: 'How many brothers do you have? None.', ok: ERU.qty, o: [ERU.place, ERU.fixed], why: 'Geen without a noun needs er.' },
  { j: 'qty', u: 'Vrienden? Ik heb er veel.', en: 'Friends? I have lots.', ok: ERU.qty, o: [ERU.sub, ERU.prep], why: 'Veel without its noun → er.' },
  { j: 'qty', g: 'Heb je kinderen? Ja, ik heb ___ twee.', ok: 'er', o: ['ze', 'het'], en: 'Do you have children? Yes, I have two.', why: 'Number without a noun → er.' },
  { j: 'qty', g: 'Koekjes? Wil je ___ nog een?', ok: 'er', o: ['het', 'hem'], en: 'Cookies? Do you want another one?', why: 'Nog een without its noun → er.' },
  { j: 'qty', g: 'Die fiets? Ik heb ___ gisteren gekocht.', ok: 'hem', o: ['er', 'ze'], en: 'That bike? I bought it yesterday.', why: 'A specific thing, no number: use hem (de fiets).' },
  { j: 'qty', en: 'I have three.', ok: 'Ik heb er drie.', o: ['Ik heb drie er.', 'Ik heb ze drie.'], why: 'Er comes before the number.' },
  { j: 'qty', en: 'There are five of them.', ok: 'Er zijn er vijf.', o: ['Er zijn vijf er.', 'Er er zijn vijf.'], why: 'First er holds the seat, the second stands for the noun, before the number.' },
  { j: 'qty', en: 'I have two of them.', start: 'Ik heb', w: ['er', 'twee'], ok: ['er twee'], why: 'Er comes before the number.' },
  { j: 'qty', en: 'I bought a few yesterday.', start: 'Ik heb', w: ['er', 'gisteren', 'een paar', 'gekocht'], ok: ['er gisteren een paar gekocht'], why: 'Er early, before time; the participle at the end.' },
  // Job 4: preposition + it
  { j: 'prep', u: 'Die pen? Ik schrijf ermee.', en: 'That pen? I write with it.', ok: ERU.prep, o: [ERU.place, ERU.qty], why: 'Met + it (a thing) → ermee.' },
  { j: 'prep', u: 'Dat plan? Ik denk erover na.', en: "That plan? I'm thinking about it.", ok: ERU.prep, o: [ERU.sub, ERU.place], why: 'Over + it → erover.' },
  { j: 'prep', u: 'Mijn nieuwe baan? Ik ben er blij mee.', en: "My new job? I'm happy with it.", ok: ERU.prep, o: [ERU.place, ERU.qty], why: 'Er … mee = with it, split around blij.' },
  { j: 'prep', u: 'Het examen? Ik heb er niet aan gedacht.', en: "The exam? I didn't think of it.", ok: ERU.prep, o: [ERU.sub, ERU.place], why: 'Er … aan = of it (denken aan).' },
  { j: 'prep', g: 'Mijn nieuwe fiets? Ik ben ___ heel blij mee.', ok: 'er', o: ['het', 'hem'], en: "My new bike? I'm very happy with it.", why: 'Er … mee = with it.' },
  { j: 'prep', g: 'Die film? Wat vind je ___?', ok: 'ervan', o: ['van het', 'van hem'], en: 'That film? What do you think of it?', why: 'For things: er + preposition, never "van het".' },
  { j: 'prep', g: 'Mijn zus? Ik praat vaak met ___.', ok: 'haar', o: ['ermee', 'er'], en: 'My sister? I often talk with her.', why: 'People keep the pronoun: met haar.' },
  { j: 'prep', g: 'De vergadering? Ik heb ___ niet aan gedacht.', ok: 'er', o: ['het', 'hem'], en: "The meeting? I didn't think of it.", why: 'Er … aan, split by niet.' },
  { j: 'prep', g: '___ schrijf je? Met een pen.', ok: 'Waarmee', o: ['Met wat', 'Ermee'], en: 'What are you writing with? With a pen.', why: 'Questions about things: waar + preposition.' },
  { j: 'prep', g: 'Het concert was geweldig. Ik heb ___ echt van genoten.', ok: 'er', o: ['het', 'hem'], en: 'The concert was great. I really enjoyed it.', why: 'Genieten van → er … van.' },
  { j: 'prep', en: "I'm happy with it.", ok: 'Ik ben er blij mee.', o: ['Ik ben blij er mee.', 'Ik ben mee er blij.'], why: 'Er sits early, mee right before the end.' },
  { j: 'prep', en: "I didn't think of it.", ok: 'Ik heb er niet aan gedacht.', o: ['Ik heb eraan niet gedacht.', 'Ik heb niet er aan gedacht.'], why: 'With niet in between: er … niet … aan + participle.' },
  { j: 'prep', en: 'I love it.', ok: 'Ik hou ervan.', o: ['Ik hou van het.', 'Ik hou het van.'], why: 'Van + it → ervan.' },
  { j: 'prep', en: "I don't feel like it.", start: 'Ik heb', w: ['er', 'geen', 'zin', 'in'], ok: ['er geen zin in'], why: 'Er early, in at the end.' },
  { j: 'prep', en: 'I thought about it for a long time.', start: 'Ik heb', w: ['er', 'lang', 'over', 'nagedacht'], ok: ['er lang over nagedacht'], why: 'Er early, over right before the participle.' },
  { j: 'prep', en: "I've been waiting for it for an hour.", start: 'Ik wacht', w: ['er', 'al een uur', 'op'], ok: ['er al een uur op'], why: 'Er early, op at the end (wachten op).' },
  // Fixed expressions
  { j: 'fixed', u: 'Hoe gaat het ermee?', en: 'How are things?', ok: ERU.fixed, o: [ERU.place, ERU.qty], why: 'A fixed everyday phrase.' },
  { j: 'fixed', u: 'Het ziet er goed uit.', en: 'It looks good.', ok: ERU.fixed, o: [ERU.place, ERU.sub], why: 'Er … uitzien = to look (a certain way). Learn it as a block.' },
  { j: 'fixed', u: 'Wat is er aan de hand?', en: "What's going on?", ok: ERU.fixed, o: [ERU.qty, ERU.place], why: 'A fixed question: what is the matter?' },
  { j: 'fixed', g: 'Je ziet ___ moe uit. Slecht geslapen?', ok: 'er', o: ['het', 'je'], en: 'You look tired. Bad night?', why: 'Er … uitzien = to look.' },
  { j: 'fixed', g: 'Gaan we morgen? Het hangt ___ af.', ok: 'ervan', o: ['van het', 'het'], en: 'Are we going tomorrow? It depends.', why: 'Het hangt ervan af = it depends.' }
];
