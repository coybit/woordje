'use strict';
/* Sound native: informal everyday Dutch. Diminutives, the spoken -ie ending, praise words and the little words.
   Card: { t, r: rule, table: [head, ...rows], ex: [[Dutch with [marked] words, English]], tip } */
const NATIVE = [
  { nl: [0, 1], t: 'Make it small: -je', r: 'Add -je to a noun to make it small, cute or casual. Dutch speakers use it all the time, far more than English uses "little".',
    table: [['Word', 'Small', 'Meaning'], ['het huis', 'het huisje', 'little house'], ['de kop', 'het kopje', 'cup'], ['de boom', 'het boompje', 'small tree'], ['de bal', 'het balletje', 'small ball'], ['de man', 'het mannetje', 'little man'], ['het moment', 'het momentje', 'a moment']],
    ex: [['Ze wonen in een klein [huisje].', 'They live in a little house.'], ['Wil je een [kopje] thee?', 'Would you like a cup of tea?']],
    tip: 'Every diminutive is a het-word, even if the normal word is a de-word: de man → het mannetje.' },
  { nl: [2], t: 'Which ending?', r: 'The ending changes with the sound at the end of the word. Say it out loud and it usually feels natural.',
    table: [['Ending', 'When', 'Example'], ['-je', 'most words', 'boekje, kopje, huisje'], ['-tje', 'after a vowel, or a long vowel + l, n, r', 'autootje, stoeltje, deurtje'], ['-pje', 'after m', 'boompje, filmpje'], ['-etje', 'after a short vowel + l, m, n, r, ng', 'balletje, kammetje, ringetje'], ['-kje', 'after -ing (ng becomes nk)', 'koninkje, woninkje']],
    ex: [['Ik heb een [filmpje] gemaakt.', 'I made a (short) video.'], ['Wat een mooi [ringetje]!', 'What a pretty ring!']] },
  { t: 'Not just small', r: 'A diminutive often has nothing to do with size. It makes things friendly, casual, or a single portion, and it softens bad news.',
    ex: [['Zullen we een [biertje] drinken?', 'Shall we have a beer?'], ['Ik wil graag een [ijsje].', "I'd like an ice cream."], ['Even een [praatje] maken.', 'Just having a quick chat.'], ['Ik maak een [rondje] door het park.', "I'm taking a walk round the park."], ['[Momentje], alsjeblieft.', 'Just a moment, please.'], ['Het is maar een [probleempje].', "It's only a small problem."], ['Dag [schatje]!', 'Bye, darling!']],
    tip: 'Ordering with a diminutive sounds relaxed and natural: een biertje, een kopje koffie, een patatje.' },
  { nl: [0, 1], t: 'The -ie twist', r: 'In casual speech, especially in Holland and Amsterdam, -je often becomes -ie. The consonant often doubles to keep the vowel short: bak → bakkie.',
    table: [['Standard', 'Spoken', 'Meaning'], ['een bakje koffie', 'een bakkie', 'a cup of coffee'], ['een meisje', 'een meissie', 'a girl'], ['een jongetje', 'een jochie', 'a little boy'], ['schatje', 'schattie', 'darling'], ['een koekje', 'een koekie', 'a cookie'], ['een sjekje', 'een sjekkie', 'a rolled cigarette']],
    ex: [['Zullen we even een [bakkie] doen?', 'Shall we have a quick coffee?'], ['Kom maar hier, [jochie].', 'Come here, little man.'], ['Wat een lief [meissie].', 'What a sweet girl.']],
    tip: 'The -ie forms are warm and informal. Use them with friends, never in a formal email. Nicknames often get it too: Hennie, Gerrie, Robbie.' },
  { nl: [0], t: 'Praise like a native', r: 'Short, cheerful words for "great", "thanks" and "all good". You will hear these every day.',
    table: [['Word', 'Meaning', 'Tone'], ['een topper', 'a star, a legend (person or thing)', 'warm'], ['toppie!', 'great! perfect!', 'playful'], ['top!', 'great!', 'neutral'], ['prima', 'fine, good', 'neutral'], ['lekker', 'nice, tasty, great', 'casual'], ['helemaal goed', 'all good, totally fine', 'neutral']],
    ex: [['Bedankt voor je hulp, je bent een [topper]!', "Thanks for your help, you're a star!"], ['Ik kom om acht uur. [Toppie]!', "I'll come at eight. Great!"], ['[Top], tot morgen!', 'Great, see you tomorrow!'], ['Alles goed? Ja, [prima].', 'All good? Yes, fine.'], ['[Lekker] weer vandaag, hè?', 'Lovely weather today, isn\'t it?'], ['Dat is [helemaal goed].', "That's totally fine."]],
    tip: 'Toppie sounds a bit cheesy to some people. Topper is used for people and for hits: de topper van de avond, the highlight of the evening.' },
  { nl: [0], t: 'The little words', r: 'Words like even, maar, hoor and toch have no exact English translation. They soften a sentence and add tone. Leaving them out makes you sound blunt.',
    table: [['Word', 'What it adds'], ['even', 'just, quickly: makes a request lighter'], ['maar', 'go ahead: encouraging'], ['hoor', 'reassuring, friendly'], ['toch', '…right? You expect agreement'], ['wel', 'actually, sure: a mild yes'], ['nou', 'well…'], ['gewoon', 'just, simply'], ['eens', 'just (try): softens a command']],
    ex: [['Kun je me [even] helpen?', 'Could you just help me for a moment?'], ['Kom [maar] binnen.', 'Do come in.'], ['Dat is goed [hoor].', "That's fine, really."], ['Je komt [toch] ook?', "You're coming too, right?"], ['Dat kan [wel].', "Sure, that's possible."], ['[Nou], ik weet het niet.', "Well, I don't know."], ['Ik doe het [gewoon].', "I'll just do it."], ['Probeer het [eens].', 'Give it a try.'], ['Kom [maar] [even] zitten.', 'Come and sit down for a bit.']],
    tip: 'The quickest win: add even to requests. "Kun je het raam dichtdoen?" sounds blunt; "Kun je even het raam dichtdoen?" sounds natural.' },
  { t: "Careful: -ie that isn't small", r: 'Many words from Latin or French also end in -ie. They are normal words, not diminutives. Words in -tie are said "tsie".',
    ex: [['Mijn [familie] woont in Utrecht.', 'My family lives in Utrecht.'], ['Mijn [studie] is leuk.', 'My studies are fun.'], ['Bel de [politie]!', 'Call the police!'], ['Heeft u meer [informatie]?', 'Do you have more information?']] }
];

function nvRender() {
  const box = $('#nvBody'); box.textContent = '';
  const intro = mtEl('p', 'grule', 'The informal side of Dutch that textbooks skip. Tap the speaker to hear each sentence.'); intro.style.margin = '0 2px 12px';
  box.append(intro);
  for (const c of NATIVE) {
    const card = mtEl('section', 'gcard');
    card.append(mtEl('h3', null, c.t), mtEl('p', 'grule', c.r));
    if (c.table) {
      const wrap = mtEl('div', 'ntwrap'); const tbl = mtEl('table', 'nt');
      const hr = tbl.createTHead().insertRow();
      for (const h of c.table[0]) { const th = mtEl('th', null, h); th.scope = 'col'; hr.append(th); }
      const body = tbl.createTBody();
      for (const row of c.table.slice(1)) { const tr = body.insertRow(); row.forEach((v, k) => { const td = tr.insertCell(); td.textContent = v; if ((c.nl || []).includes(k)) td.className = 'nl'; }); }
      wrap.append(tbl); card.append(wrap);
    }
    for (const [src, en] of c.ex) {
      const row = mtEl('div', 'gex'); const top = mtEl('div', 'gtop'); const s = mtEl('div', 'ernl');
      for (const part of src.split(/(\[[^\]]+\])/)) {
        if (!part) continue;
        if (part[0] === '[') s.append(mtEl('mark', 'erhl', part.slice(1, -1))); else s.append(document.createTextNode(part));
      }
      top.append(s, mtSpk(src.replace(/[\[\]]/g, ''), 'Hear this sentence'));
      row.append(top, mtEl('div', 'gen', en)); card.append(row);
    }
    if (c.tip) card.append(mtEl('p', 'gtip', c.tip));
    box.append(card);
  }
}

let nvDone = false;
$('#btnNative').onclick = () => { show('native'); if (!nvDone) { nvRender(); nvDone = true; } };
$('#nvBack').onclick = () => show('home');
