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
    table: [['Standard', 'Spoken', 'Meaning'], ['een bakje koffie', 'een bakkie', 'a cup of coffee'], ['een meisje', 'een meissie', 'a girl'], ['een jongetje', 'een jochie', 'a little boy'], ['schatje', 'schattie', 'darling'], ['een koekje', 'een koekie', 'a cookie'], ['een sjekje', 'een sjekkie', 'a rolled cigarette'], ['een dutje', 'een slaapie', 'a nap (baby talk)'], ['slap (weak)', 'een slappie', 'a wimp, a softie']],
    ex: [['Zullen we even een [bakkie] doen?', 'Shall we have a quick coffee?'], ['Kom maar hier, [jochie].', 'Come here, little man.'], ['Wat een lief [meissie].', 'What a sweet girl.'], ['Tijd voor een [slaapie]!', 'Time for a nap! (to a child)'], ['Ik ga even een [dutje] doen.', "I'm going to take a nap. (normal adult version)"], ['Doe niet zo\'n [slappie]!', "Don't be such a wimp!"]],
    tip: 'The -ie forms are warm and informal. Use them with friends, never in a formal email. Nicknames often get it too: Hennie, Gerrie, Robbie. Listen for the vowel: slaapie (long aa, sleep) and slappie (short a, weak) are different words.' },
  { t: "Careful: -ie that isn't small", r: 'Many words from Latin or French also end in -ie. They are normal words, not diminutives. Words in -tie are said "tsie".',
    ex: [['Mijn [familie] woont in Utrecht.', 'My family lives in Utrecht.'], ['Mijn [studie] is leuk.', 'My studies are fun.'], ['Bel de [politie]!', 'Call the police!'], ['Heeft u meer [informatie]?', 'Do you have more information?']] }
];

/* Expressions tab. list rows: [Dutch, English, optional note]. Examples use [marked] words. */
const NATIVE_EXP = [
  { t: 'One-word reactions', r: 'Short replies you hear all day. Saying these instead of a full sentence instantly sounds more Dutch.',
    list: [['Lekker!', 'Nice! Great!', 'For food, weather, a holiday, almost anything pleasant.'], ['Gezellig!', 'Cosy, fun, nice company', 'The most Dutch word there is. A good evening, a café, a chat: all gezellig.'], ['Jammer!', 'What a pity!'], ['Klopt.', "That's right."], ['Precies!', 'Exactly!'], ['Echt?', 'Really?'], ['Gaaf!', 'Cool!'], ['Tof!', 'Great! Cool!'], ['Vet!', 'Cool!', 'Young people.'], ['Te gek!', 'Awesome!'], ['Hè hè!', 'Finally!', 'Relief after waiting or hard work.'], ['Jeetje!', 'Gosh! Wow!'], ['Mwah.', 'Meh. So-so.']] },
  { t: 'Wat …!', r: 'Wat + adjective (or wat een + noun) is the standard way to react to something. Use it constantly.',
    list: [['Wat leuk!', 'How nice! How fun!'], ['Wat jammer!', 'What a pity!'], ['Wat lekker!', 'How tasty! How nice!'], ['Wat gezellig!', 'How lovely! (company, place)'], ['Wat knap!', 'Well done! How clever!'], ['Wat mooi!', 'How beautiful!'], ['Wat een weer!', 'What weather!', 'Usually about bad weather.'], ['Wat een gedoe!', 'What a hassle!']],
    ex: [['Je hebt een nieuwe baan? [Wat leuk]!', "You've got a new job? How nice!"], ['Het concert is afgelast. [Wat jammer]!', "The concert's cancelled. What a pity!"]] },
  { nl: [0], t: 'Praise like a native', r: 'Short, cheerful words for "great", "thanks" and "all good". You will hear these every day.',
    table: [['Word', 'Meaning', 'Tone'], ['een topper', 'a star, a legend (person or thing)', 'warm'], ['toppie!', 'great! perfect!', 'playful'], ['top!', 'great!', 'neutral'], ['prima', 'fine, good', 'neutral'], ['lekker', 'nice, tasty, great', 'casual'], ['helemaal goed', 'all good, totally fine', 'neutral'], ['goed bezig!', 'nice work! keep it up!', 'warm']],
    ex: [['Bedankt voor je hulp, je bent een [topper]!', "Thanks for your help, you're a star!"], ['Ik kom om acht uur. [Toppie]!', "I'll come at eight. Great!"], ['[Top], tot morgen!', 'Great, see you tomorrow!'], ['Alles goed? Ja, [prima].', 'All good? Yes, fine.'], ['[Lekker] weer vandaag, hè?', "Lovely weather today, isn't it?"], ['Dat is [helemaal goed].', "That's totally fine."]],
    tip: 'Toppie sounds a bit cheesy to some people. Topper is used for people and for hits: de topper van de avond, the highlight of the evening.' },
  { t: 'Make it stronger', r: 'Instead of "heel" every time, natives mix their intensifiers.',
    list: [['hartstikke', 'really, totally', 'hartstikke leuk, hartstikke bedankt'], ['super-', 'super', 'superleuk, supergoed: written as one word'], ['heel erg', 'very much', 'heel erg bedankt'], ['echt', 'really', 'echt lekker'], ['ontzettend', 'incredibly', 'ontzettend aardig'], ['best', 'quite, rather', 'best duur = quite expensive. Not "the best"!'], ['mega-', 'mega', 'megadruk = super busy. Young people.']],
    ex: [['[Hartstikke] bedankt!', 'Thanks so much!'], ['Het was [superleuk].', 'It was great fun.'], ['Dat is [best] duur.', "That's quite expensive."]] },
  { t: "No problem, it's fine", r: 'Reassuring replies. Dutch people use these to keep things relaxed.',
    list: [['Geen punt.', 'No problem.'], ['Geen probleem.', 'No problem.'], ['Komt goed.', "It'll be fine."], ['Komt voor elkaar.', 'Consider it done.', 'When someone asks you to do something.'], ['(Het) maakt niet uit.', "It doesn't matter.", 'Not "het maakt niet verschillende". The literal version is: Het maakt geen verschil.'], ['Het maakt mij niet uit.', "I don't mind.", 'Answer to: Koffie of thee?'], ['Geeft niks.', 'Never mind. No harm done.', 'The reply to "sorry".'], ['Kan gebeuren.', 'These things happen.'], ['Valt mee.', 'Not as bad as I thought.'], ['Dat zit wel goed.', "That'll be fine."], ['Rustig aan.', 'Take it easy. Slow down.']],
    ex: [['Sorry, ik ben te laat! — [Geeft niks].', "Sorry, I'm late! — No worries."], ['Kun je dit morgen sturen? — [Komt voor elkaar].', 'Can you send this tomorrow? — Will do.']] },
  { t: 'Wishing people well', r: 'Dutch has a ready-made wish for almost every moment.',
    list: [['Succes!', 'Good luck!', 'Before an exam, interview, match.'], ['Sterkte!', 'Be strong.', 'When someone has a hard time or bad news.'], ['Beterschap!', 'Get well soon!'], ['Eet smakelijk!', 'Enjoy your meal!', 'Said before eating together. Short: Smakelijk!'], ['Proost!', 'Cheers!'], ['Fijne dag!', 'Have a nice day!'], ['Fijn weekend!', 'Have a nice weekend!'], ['Lekker slapen!', 'Sleep well!'], ['Gefeliciteerd!', 'Congratulations!', "At a birthday, you also congratulate the family: Gefeliciteerd met je moeder!"], ['Tot zo!', 'See you in a bit!', 'Within minutes.'], ['Tot straks!', 'See you later!', 'Later today.'], ['Doei!', 'Bye!', 'Informal. Also: doeg, dag!']] },
  { t: 'Out and about', r: 'Polite little phrases for the bus, the shop and the street. Even makes each one softer.',
    list: [['Mag ik er even langs?', 'Can I get past, please?', 'Er = past there. Often with Pardon first.'], ['Pardon!', 'Excuse me!', 'To get attention or to get by.'], ['Sorry, mag ik even?', 'Sorry, may I?', 'Short version: reaching past someone, getting by.'], ['Is deze plek vrij?', 'Is this seat free?'], ['Wie is er aan de beurt?', "Who's next?", 'What the shop assistant says.'], ['Ik ben aan de beurt.', "It's my turn."], ['Ik kijk even rond.', "I'm just looking.", 'Reply when a shop assistant asks if you need help.'], ['Mag ik pinnen?', 'Can I pay by card?', 'Pinnen = pay with a debit card.'], ['Zo is het goed.', 'Keep the change. / That\'s fine like this.']],
    ex: [['Pardon, mag ik [er even langs]?', 'Excuse me, can I just get past?'], ['Wilt u een tasje? — Nee, [het hoeft niet], dank u.', "Would you like a bag? — No, that's not necessary, thanks."]],
    tip: 'Het hoeft niet = it is not needed. A very handy polite no.' },
  { t: 'Café and restaurant', r: 'Ordering like a local is mostly about doe maar and graag.',
    list: [['Doe mij maar een koffie.', "I'll have a coffee.", 'The most native way to order. Also: Doe maar een biertje.'], ['Ik wil graag een thee.', "I'd like a tea."], ['Mag ik bestellen?', 'Can I order?'], ['Nog iets?', 'Anything else?'], ['Nee, dat was het.', "No, that's all."], ['Mag ik de rekening?', 'Can I have the bill?'], ['Kunnen we afrekenen?', 'Can we pay?'], ['Samen of apart?', 'Together or separately?'], ['Lekker gegeten?', 'Did you enjoy your meal?', 'What the waiter asks. Answer: Ja, heerlijk!'], ['Zit er vlees in?', 'Is there meat in it?']] },
  { t: 'Phone and messages', r: 'The Dutch answer the phone with their own name, and app (WhatsApp) all day.',
    list: [['Met Sara.', 'Sara speaking.', 'Answer the phone with "Met" + your name.'], ['Spreek ik met Tom?', 'Am I speaking to Tom?'], ['Ik bel je zo terug.', "I'll call you right back."], ['Ik app je!', "I'll message you!", 'Appen = to WhatsApp. Een appje = a message.'], ['Stuur maar een appje.', 'Just send me a message.'], ['Ben je al onderweg?', 'Are you on your way yet?'], ['Ik zit in de trein.', "I'm on the train."], ['Ik ben er bijna.', "I'm almost there."], ['Ik sta voor de deur.', "I'm at the door."]] },
  { t: 'Small talk', r: 'Greetings and chat for neighbours, colleagues and friends.',
    list: [['Hoi! / Hé!', 'Hi! / Hey!'], ['Alles goed?', 'All good?', 'Answer: Ja hoor, en met jou?'], ['Hoe is het?', "How's it going?"], ['Lang niet gezien!', 'Long time no see!'], ['Goed weekend gehad?', 'Good weekend?', 'The Monday-morning question.'], ['Druk? — Ja, lekker druk.', 'Busy? — Yes, nicely busy.', 'Lekker druk = busy in a good way.'], ['Nou, ik ga weer eens.', "Well, I'll be off then."], ['Ik ga ervandoor.', "I'm off."], ['Doe de groeten aan je moeder.', 'Say hi to your mother.']] },
  { t: 'Agreeing and disagreeing', r: 'The Dutch are direct, but these keep it friendly.',
    list: [['Mee eens.', 'Agreed.'], ['Daar heb je gelijk in.', "You're right about that."], ['Dat denk ik ook.', 'I think so too.'], ['Daar zit wat in.', "There's something in that."], ['Ik ben het er niet mee eens.', "I don't agree."], ['Dat klopt niet helemaal.', "That's not quite right."], ['Dat ligt eraan.', 'It depends.'], ['Geen idee.', 'No idea.'], ['Geen flauw idee.', 'Not the faintest idea.'], ['Weet ik veel!', 'How should I know!']] },
  { t: 'Making plans', r: 'Dutch people plan ahead and love their agenda. These help you fit in.',
    list: [['Zullen we koffie drinken?', 'Shall we get a coffee?'], ['Heb je zin om mee te gaan?', 'Do you fancy coming along?'], ['Wanneer kun jij?', 'When can you?'], ['Komt het je uit?', 'Does it suit you?'], ['Ik moet even in mijn agenda kijken.', 'I need to check my diary.', 'Very Dutch: even spontaneous plans go in the agenda.'], ['Ik kan niet, ik heb al iets.', "I can't, I've already got something."], ['Zullen we het verzetten?', 'Shall we reschedule?'], ['Ik laat het je nog weten.', "I'll let you know."], ['Afgesproken!', "Deal! It's a date!"]] },
  { t: 'At work', r: 'Short phrases you will hear around the office and the coffee machine.',
    list: [['Heb je even?', 'Do you have a minute?'], ['Ik kom erop terug.', "I'll get back to you on that."], ['Hoe staat het ermee?', "How's it going with it?"], ['Ik heb het druk.', "I'm busy."], ['Zal ik even meekijken?', 'Shall I take a look with you?'], ['Zullen we gaan lunchen?', 'Shall we go for lunch?'], ['Fijne avond!', 'Have a nice evening!', 'Said when leaving work.']] },
  { t: 'Thanks and sorry', r: 'Small but important. Alsjeblieft is the trickiest one.',
    list: [['Dankjewel! / Dank u wel!', 'Thank you! (informal / formal)'], ['Bedankt!', 'Thanks!'], ['Heel lief van je.', "That's so kind of you."], ['Graag gedaan.', "You're welcome."], ['Geen dank.', "Don't mention it."], ['Alsjeblieft.', 'Please. / Here you are.', 'Also said when handing something over. Formal: alstublieft.'], ['Sorry hoor!', "Sorry! (friendly)"], ['Mijn fout.', 'My mistake.']] },
  { t: 'Moaning (a Dutch hobby)', r: 'Complaining about the weather is a national sport. Join in.',
    list: [['Balen!', 'Bummer!'], ['Ik baal ervan.', "I'm gutted about it."], ['Pech!', 'Bad luck!'], ['Ik ben kapot.', "I'm exhausted."], ['Ik heb het koud.', "I'm cold.", 'Not "ik ben koud".'], ['Het regent alweer.', "It's raining again."], ['Typisch!', 'Typical!'], ['Hè, jammer.', 'Oh, what a shame.']] },
  { t: 'When you don\'t understand', r: 'Lifesavers for learners. And the most important one: ask people not to switch to English.',
    list: [['Wat zeg je?', 'What did you say?'], ['Kun je dat herhalen?', 'Can you repeat that?'], ['Kun je wat langzamer praten?', 'Can you speak a bit slower?'], ['Wat betekent dat?', 'What does that mean?'], ['Hoe zeg je dat in het Nederlands?', 'How do you say that in Dutch?'], ['Ik spreek een beetje Nederlands.', 'I speak a little Dutch.'], ['Mag het in het Nederlands? Ik wil oefenen.', 'Can we do it in Dutch? I want to practise.', 'Dutch people switch to English fast. This keeps them in Dutch.']] },
  { t: 'Everyday sayings', r: 'Whole little sentences that natives use as fixed blocks. Learn them as one piece.',
    list: [['Ik heb er zin in!', "I'm looking forward to it!"], ['Ik heb er geen zin in.', "I don't feel like it."], ['Ik ben er klaar mee.', "I'm fed up with it."], ['Ik zie het wel.', "We'll see. I'll play it by ear."], ['Het is niet anders.', 'It is what it is.'], ['Ik ga ervoor!', "I'm going for it!"], ['Doe maar.', "Go ahead. / I'll have that.", 'Also when ordering: Doe maar een koffie.'], ['Laat maar.', 'Never mind. Forget it.'], ['Kom op!', 'Come on!'], ['Even kijken.', 'Let me see.'], ['Doe normaal!', 'Act normal!', 'Famous saying: Doe maar normaal, dan doe je al gek genoeg.'], ['Ik zit er doorheen.', "I'm exhausted. I've had it."]] },
  { nl: [0], t: 'The little words', r: 'Words like even, maar, hoor and toch have no exact English translation. They soften a sentence and add tone. Leaving them out makes you sound blunt.',
    table: [['Word', 'What it adds'], ['even', 'just, quickly: makes a request lighter'], ['maar', 'go ahead: encouraging'], ['hoor', 'reassuring, friendly'], ['toch', '…right? You expect agreement'], ['wel', 'actually, sure: a mild yes'], ['nou', 'well…'], ['gewoon', 'just, simply'], ['eens', 'just (try): softens a command']],
    ex: [['Kun je me [even] helpen?', 'Could you just help me for a moment?'], ['Kom [maar] binnen.', 'Do come in.'], ['Dat is goed [hoor].', "That's fine, really."], ['Je komt [toch] ook?', "You're coming too, right?"], ['Dat kan [wel].', "Sure, that's possible."], ['[Nou], ik weet het niet.', "Well, I don't know."], ['Ik doe het [gewoon].', "I'll just do it."], ['Probeer het [eens].', 'Give it a try.'], ['Kom [maar] [even] zitten.', 'Come and sit down for a bit.']],
    tip: 'The quickest win: add even to requests. "Kun je het raam dichtdoen?" sounds blunt; "Kun je even het raam dichtdoen?" sounds natural.' },
  { t: 'Tags in conversation', r: 'Little words at the start or end of a sentence that make talk flow.',
    list: [['…, joh!', 'mate, come on', 'Friendly and a bit casual: Natuurlijk joh! = Of course!'], ['…, hè?', "…, isn't it? …, right?", 'Mooi weer, hè?'], ['Ja hoor.', 'Sure.', 'Friendly, or sarcastic with the right tone.'], ['Nee hoor.', 'No, not at all.'], ['…, toch?', '…, right?'], ['zeg maar', 'like, sort of', 'Filler: Het is, zeg maar, een soort café.'], ['weet je', 'you know'], ['Nou ja.', 'Oh well.'], ['Ach ja.', 'Oh well. Never mind.']],
    ex: [['Stoor ik? — [Nee hoor], kom binnen.', 'Am I disturbing you? — Not at all, come in.'], ['Lekker weer, [hè]?', "Nice weather, isn't it?"]] },
  { t: 'A bit of irony', r: 'Dutch humour is dry. These say the opposite of what they mean, so watch the tone.',
    list: [['Lekker belangrijk.', 'Like that matters.'], ['Nou, lekker dan!', 'Well, great!', 'When something goes wrong.'], ['Ja hoor…', 'Yeah, right…'], ['Goh, wat verrassend.', 'Gee, what a surprise.'], ['Lekker bezig!', 'Nice going!', 'Real praise, or sarcastic after a mistake.']] }
];

function nvCards(cards, box) {
  for (const c of cards) {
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
    for (const [nl, en, note] of (c.list || [])) {
      const row = mtEl('div', 'nvrow'); const tx = mtEl('div', 'nvtx');
      tx.append(mtEl('b', null, nl), mtEl('span', null, en));
      if (note) tx.append(mtEl('small', null, note));
      row.append(tx, mtSpk(nl.replace(/…,?\s*/g, '').trim(), 'Hear ' + nl));
      card.append(row);
    }
    for (const [src, en] of (c.ex || [])) {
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
function nvRender() {
  const intro = (t) => { const p = mtEl('p', 'grule', t); p.style.margin = '0 2px 12px'; return p; };
  const d = $('#nvDim'), e = $('#nvExp'); d.textContent = ''; e.textContent = '';
  d.append(intro('Small words, warm words: the -je and -ie endings Dutch speakers use all day. Tap a speaker to hear it.'));
  nvCards(NATIVE, d);
  e.append(intro('Ready-made reactions and sayings that make you sound like a local. Learn each one as a single block.'));
  const chips = $('#nvJump'); chips.textContent = '';
  nvCards(NATIVE_EXP, e);
  e.querySelectorAll('.gcard').forEach((card, i) => {
    card.id = 'nvc' + i; const b = mtEl('button', 'chip', NATIVE_EXP[i].t); b.setAttribute('aria-pressed', 'false');
    b.onclick = () => { nvSpyOff = Date.now() + 900; nvMark(i); window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - $('#nvHead').offsetHeight - 8, behavior: 'smooth' }); };
    chips.append(b);
  });
  nvMark(0);
}

let nvDone = false;
$('#btnNative').onclick = () => { show('native'); if (!nvDone) { nvRender(); nvDone = true; } };
$('#nvBack').onclick = () => show('home');
$('#nvTabs').onclick = (ev) => {
  const b = ev.target.closest('button'); if (!b) return;
  document.querySelectorAll('#nvTabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#nvDim').hidden = b.dataset.t !== 'dim'; $('#nvExp').hidden = b.dataset.t !== 'exp'; $('#nvJump').hidden = b.dataset.t !== 'exp';
  window.scrollTo(0, 0);
};

/* Keep the chip of the card you are reading highlighted. */
let nvSpyOff = 0, nvTick = false;
function nvMark(i) {
  const chips = $('#nvJump').children; if (!chips.length) return;
  for (let k = 0; k < chips.length; k++) chips[k].setAttribute('aria-pressed', k === i);
  const c = chips[i], box = $('#nvJump');
  if (c.offsetLeft < box.scrollLeft || c.offsetLeft + c.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollTo({ left: c.offsetLeft - 20, behavior: 'smooth' });
}
window.addEventListener('scroll', () => {
  if (nvTick || $('#native').hidden || $('#nvExp').hidden || Date.now() < nvSpyOff) return;
  nvTick = true;
  requestAnimationFrame(() => {
    nvTick = false;
    const lim = $('#nvHead').offsetHeight + 40; let cur = 0;
    document.querySelectorAll('#nvExp .gcard').forEach((c, i) => { if (c.getBoundingClientRect().top <= lim) cur = i; });
    nvMark(cur);
  });
}, { passive: true });
