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

/* Expressions tab. list rows: [Dutch, English, optional note, optional Dutch example, its English]. Examples use [marked] words. */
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
    list: [['Succes!', 'Good luck!', 'Before an exam, interview, match.'], ['Sterkte!', 'Be strong.', 'When someone has a hard time or bad news.'], ['Beterschap!', 'Get well soon!'], ['Eet smakelijk!', 'Enjoy your meal!', 'Said before eating together. Short: Smakelijk!'], ['Proost!', 'Cheers!'], ['Fijne dag!', 'Have a nice day!'], ['Fijn weekend!', 'Have a nice weekend!'], ['Lekker slapen!', 'Sleep well!'], ['Werk ze!', 'Have a good day at work!', 'Casual, to someone off to work. Same pattern: Fiets ze! Leer ze! Reply: Dank je! or Jij ook!'], ['Eet ze!', 'Enjoy your food!', 'Casual and playful, the [verb] ze! version of Eet smakelijk. Use it with friends, not in a restaurant.'], ['Rij ze!', 'Drive safe!', 'To someone getting in the car. Same family as Werk ze!'], ['Gefeliciteerd!', 'Congratulations!', "At a birthday, you also congratulate the family: Gefeliciteerd met je moeder!"], ['Tot zo!', 'See you in a bit!', 'Within minutes.'], ['Tot straks!', 'See you later!', 'Later today.'], ['Doei!', 'Bye!', 'Informal. Also: doeg, dag!']] },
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
    list: [['Lekker belangrijk.', 'Like that matters.'], ['Nou, lekker dan!', 'Well, great!', 'When something goes wrong.'], ['Ja hoor…', 'Yeah, right…'], ['Goh, wat verrassend.', 'Gee, what a surprise.'], ['Lekker bezig!', 'Nice going!', 'Real praise, or sarcastic after a mistake.']] },
  { lv: 'A2', t: 'Maar: go ahead, just, only', r: 'Besides "but", maar after the verb turns an order into a friendly invitation: go ahead, feel free. It also means "only", and it turns up in lots of sayings.',
    list: [['Kom maar binnen.', 'Come on in.', 'A friendly invitation, not an order.'], ['Ga maar zitten.', 'Have a seat. Go ahead and sit.'], ['Zeg het maar.', 'Go ahead, tell me. What can I get you?', 'What staff say at the counter. Polite: Zegt u het maar.'],
      ['Doe mij maar een koffie.', "I'll have a coffee."], ['Doe maar.', 'Go ahead. Sure.'], ['Laat maar.', 'Never mind. Forget it.'], ['Neem maar.', 'Take it, go ahead.'], ['Probeer maar.', 'Go on, try it.'], ['Vraag maar.', 'Feel free to ask.'],
      ['Rustig maar.', 'Easy now. Calm down.'], ['Wacht maar.', "Just wait. You'll see.", 'Can sound like a playful warning.'], ['Zie maar.', "Up to you. See what you can do."], ['Dat zou ik maar niet doen.', "I wouldn't do that if I were you.", 'A polite warning.'],
      ['Maar goed…', 'Anyway…', 'To move on in a story.'], ['Het is maar een spelletje.', "It's only a game."], ['Het is maar vijf minuten lopen.', "It's only a five-minute walk."], ['Als het maar leuk is.', 'As long as it is fun.'],
      ['Was het maar weekend!', 'If only it were the weekend!'], ['Je moet het maar durven!', 'The nerve! Some people!', 'About cheeky behaviour.'], ['Dat moet je zelf maar weten.', "That's up to you.", 'Can sound a bit cool or annoyed.'],
      ['Doe maar gewoon, dan doe je al gek genoeg.', "Just act normal, that's crazy enough.", 'The national motto.']],
    tip: 'Ga zitten! is an order. Ga maar zitten is an invitation. One small word, very different feeling.' },
  { lv: 'A2', t: 'Hoor: friendly, reassuring', r: 'Hoor (literally "hear") at the very end of a sentence adds warmth. It reassures, softens a no, or makes a statement friendlier. Said flat, it can sound annoyed or sarcastic. Mostly spoken.',
    list: [['Ja hoor!', 'Sure! Of course!', 'A warm yes.'], ['Nee hoor.', 'No, not at all.', 'A friendly no.'], ['Ja hoor…', 'Yeah, right…', 'Flat tone: sarcastic.'], ['Geen probleem hoor.', 'No problem at all.'],
      ['Het geeft niet hoor.', "Don't worry, it's fine."], ['Het is goed hoor.', "It's fine, really."], ['Hij doet niks hoor!', "Don't worry, he doesn't bite!", 'What every Dutch dog owner says.'], ['Ik ben niet boos hoor.', "I'm not angry, really."],
      ['Dat valt wel mee hoor.', "It's not that bad, really."], ['Ik kom zo hoor!', "I'm coming, don't worry!"], ['Doe maar rustig aan hoor.', 'Take your time.'], ['Lekker hoor!', 'Really tasty! Lovely!'],
      ['Mooi hoor!', 'Very nice!', 'Also sarcastic with a flat tone.'], ['Dank je wel hoor!', 'Thanks a lot!'], ['Succes hoor!', 'Good luck!'], ['Tot morgen hoor!', 'See you tomorrow!'],
      ['Nou, dat weet ik niet hoor.', "Well, I'm not so sure about that.", 'Polite doubt.'], ['Ik zeg het maar even hoor.', 'Just saying.', 'Gentle criticism.']],
    tip: 'Hoor always goes last. Keep it for speech and chat: in an email it can sound old-fashioned or patronising.' },
  { lv: 'A1', t: 'Even: just, quickly, a moment', r: 'Even makes a request or action small and quick: "just for a sec". It is the most useful word for sounding polite and relaxed. On its own, Even… means "Hang on, let me…".',
    list: [['Even kijken.', 'Let me see.'], ['Even denken…', 'Let me think…'], ['Wacht even!', 'Wait a sec!'], ['Heb je even?', 'Got a minute?'], ['Mag ik er even langs?', 'Can I just get past?'], ['Kun je even helpen?', 'Could you give me a hand?'],
      ['Ik ga even boodschappen doen.', "I'm just popping to the shops."], ['Ik moet even naar de wc.', 'I just need the toilet.'], ['Ik bel je zo even terug.', "I'll call you back in a minute."], ['Even voorstellen: ik ben Sara.', "Let me introduce myself: I'm Sara."],
      ['Even geduld, alstublieft.', 'One moment, please.', 'Shops, phone queues.'], ['Even niet.', 'Not now. Not right now.', "When you can't deal with something."], ['Ik ben er even niet.', "I'm away for a bit.", 'Voicemail, out of office.'],
      ['Even ter info: …', 'Just so you know: …', 'Chat and email.'], ['Doe even normaal!', 'Just behave! Act normal!', 'Irritated.'], ['Effe chillen.', 'Just chilling.', 'Effe = spoken even, very casual.'], ['ff', 'even, in texts', 'ff wachten = wait a sec, ff bellen = quick call.']],
    tip: 'Even + adjective can also mean "just as": Ik ben even oud als jij = I am just as old as you. The English word "even" is zelfs.' },
  { lv: 'B1', t: 'Stack them: maar even … hoor', r: 'Natives stack these words. The order is fixed: maar before even, and hoor at the very end.',
    list: [['Kom maar even kijken.', 'Come and have a look.'], ['Ga maar even zitten hoor.', 'Do sit down for a moment.'], ['Wacht maar even hoor.', "Just wait a moment, it's fine."], ['Doe maar even rustig aan.', 'Just take it easy for a bit.'],
      ['Laat maar even.', 'Leave it for now.'], ['Zeg het maar even.', 'Go on, tell me.'], ['Ik kijk het nog wel even na hoor.', "I'll check it, don't worry."], ['Probeer het maar eens.', 'Go on, give it a try.', 'Eens: like even, softens a suggestion.']],
    tip: 'Kom maar even, never "kom even maar". Hoor never goes in the middle.' },
  { lv: 'A2', nl: [1], t: 'Short pronouns: je, ze, we, me', r: 'Most pronouns have a short form without stress. It is the normal choice in speech, and these four are fine in writing too. Use the full form to stress the person.',
    table: [['Full → short', 'Example', 'English'], ['jij → je', 'Kom je ook?', 'Are you coming too?'], ['jou → je', 'Ik zie je morgen.', "I'll see you tomorrow."], ['jouw → je', 'Is dit je fiets?', 'Is this your bike?'], ['zij (she) → ze', 'Ze woont in Utrecht.', 'She lives in Utrecht.'], ['zij (they) → ze', 'Ze komen later.', "They're coming later."], ['hen / hun → ze', 'Ik ken ze niet.', "I don't know them."], ['wij → we', 'We gaan naar huis.', "We're going home."], ['mij → me', 'Hij belt me vanavond.', "He's calling me tonight."]],
    ex: [['Ik bel [je].', "I'll call you. (neutral)"], ['Ik bel [jou], niet Tom.', "I'll call you, not Tom. (stressed)"], ['Ga je met [me] mee?', 'Are you coming with me?'], ['Hebben jullie [je] jas?', 'Do you all have your coats?']],
    tip: 'U, uw, ons and onze have no short form. Jullie stays jullie, but "your" after it is often je.' },
  { lv: 'B1', nl: [1], t: "Spoken short forms: ie, 'm, d'r, 't", r: 'You hear these all day, in shows and on the street. In normal writing, use the full form. Learn to recognise them first.',
    table: [['Full → short', 'Example', 'English'], ['hij → ie', 'Wat doet ie?', "What's he doing?"], ["hem → 'm", "Ik ken 'm goed.", 'I know him well.'], ["haar → d'r", "Ik heb d'r gebeld.", 'I called her.'], ["het → 't", "Ik weet 't niet.", "I don't know."], ["ik → 'k", "'k Heb geen idee.", 'I have no idea.'], ["mijn → m'n", "M'n broer woont hier.", 'My brother lives here.'], ["zijn → z'n", "Z'n auto is kapot.", 'His car has broken down.']],
    ex: [['Komt [ie] morgen?', 'Is he coming tomorrow?'], ['Ik weet dat [ie] ziek is.', "I know that he's ill."], ['Waar is mijn fiets? Daar staat [ie]!', "Where's my bike? There it is!"]],
    tip: 'Ie never starts a sentence. It follows the verb or a linking word: Hij komt, but Komt ie? You also see it written as -ie: heeft-ie.' }
];

/* One example sentence with its [marked] words highlighted; tap to hear it. */
function nvEx(src, en) {
  const row = mtEl('button', 'gex nvex'); const s = mtEl('div', 'ernl');
  for (const part of src.split(/(\[[^\]]+\])/)) {
    if (!part) continue;
    if (part[0] === '[') s.append(mtEl('mark', 'erhl', part.slice(1, -1))); else s.append(document.createTextNode(part));
  }
  row.append(s, mtEl('div', 'gen', en)); row.onclick = () => speakNl(src.replace(/[\[\]]/g, ''));
  return row;
}
/* One topic as a card: explanation, table, phrases, examples, tip. Its title is in the bar above. */
function nvCard(c) {
    const card = mtEl('section', 'gcard');
    const body = card; body.append(mtEl('p', 'grule', c.r));
    if (c.table) {
      const wrap = mtEl('div', 'ntwrap'); const tbl = mtEl('table', 'nt');
      const hr = tbl.createTHead().insertRow();
      for (const h of c.table[0]) { const th = mtEl('th', null, h); th.scope = 'col'; hr.append(th); }
      const tb = tbl.createTBody();
      for (const row of c.table.slice(1)) {
        const tr = tb.insertRow(); const say = row[(c.nl || [0]).slice(-1)[0]];
        row.forEach((v, k) => { const td = tr.insertCell(); td.textContent = v; if ((c.nl || []).includes(k)) td.className = 'nl'; });
        tr.className = 'nttap'; tr.onclick = () => speakNl(say);
      }
      wrap.append(tbl); body.append(wrap);
    }
    for (const [nl, en, note, exNl, exEn] of (c.list || [])) {
      body.append(nvRow({ nl, en, note }));
      if (exNl) { const x = nvEx(exNl, exEn); x.classList.add('nvsub'); body.append(x); }
    }
    for (const [src, en] of (c.ex || [])) body.append(nvEx(src, en));
    if (c.tip) body.append(mtEl('p', 'gtip', c.tip));
    return card;
}
/* The menu: [heading, [[topic title, icon, shorter label]]]. Slang categories come from ST_MENU in street.js. */
const NV_CARDS = new Map(NATIVE_EXP.concat(FILLERS, NATIVE).map(c => [c.t, c]));
const NV_MENU = [
  ['React', [['One-word reactions', '⚡'], ['Wat …!', '😮'], ['Praise like a native', '👏', 'Praise'], ['Make it stronger', '💪'], ["No problem, it's fine", '👌', 'No problem'], ['Agreeing and disagreeing', '🤝', 'Agree or disagree'], ['A bit of irony', '🙃', 'Irony'], ['Moaning (a Dutch hobby)', '😩', 'Moaning']]],
  ['Every day', [['Small talk', '💬'], ['Out and about', '🚶'], ['Café and restaurant', '☕', 'Café'], ['Phone and messages', '📱', 'Phone'], ['Making plans', '📅'], ['At work', '💼'], ['Thanks and sorry', '🙏'], ['Wishing people well', '🍀', 'Good wishes'], ["When you don't understand", '❓', "I don't understand"], ['Everyday sayings', '🧀', 'Sayings']]],
  ['Fillers', [['Buying time', '⏳'], ['Starting or changing topic', '↪️', 'Change topic'], ['Explaining yourself', '💡'], ['Softening', '🪶'], ['Adding weight', '🏋️'], ['Checking in', '🫱'], ["Showing you're listening", '👂', 'Listening'], ['Casual', '😎']]],
  ['Little words', [['The little words', '🧩'], ['Maar: go ahead, just, only', '👉', 'Maar'], ['Hoor: friendly, reassuring', '🤗', 'Hoor'], ['Even: just, quickly, a moment', '⏱️', 'Even'], ['Stack them: maar even … hoor', '🥞', 'Stack them'], ['Tags in conversation', '🔖', 'Tags'], ['Short pronouns: je, ze, we, me', '✂️', 'Short pronouns'], ["Spoken short forms: ie, 'm, d'r, 't", '🗣️', 'Spoken short forms']]],
  ['Diminutives', [['Make it small: -je', '🐣', 'Make it small'], ['Which ending?', '🔤'], ['Not just small', '🍺'], ['The -ie twist', '🌀'], ["Careful: -ie that isn't small", '⚠️', 'Not every -ie']]]
];
/* A topic that is missing from the menu still shows up, under More. */
(() => { const known = new Set(NV_MENU.flatMap(g => g[1].map(x => x[0]))); const rest = [...NV_CARDS.keys()].filter(t => !known.has(t)); if (rest.length) NV_MENU.push(['More', rest.map(t => [t, '•'])]); })();

/* Views: '' = the menu, 'nv:' + topic, 'st:' + slang category, 'pr' = practice, 'star' = saved. */
let nvView = '', nvFromMenu = false;
function nvGo(id, direct) { nvView = id; nvFromMenu = !!id && !direct; $('#nvQ').value = ''; nvShow(); window.scrollTo(0, 0); }
const nvPick = () => ({
  items: NV_MENU.flatMap(g => g[1]).map(x => ({ id: 'nv:' + x[0], t: x[0], lv: NV_CARDS.get(x[0]).lv })).concat(ST_MENU.flatMap(g => g[1]).map(x => ({ id: 'st:' + x[0], t: x[0] }))),
  cur: nvView, term: $('#nvQ').value.trim(), extra: { pr: 'Practice', star: 'Saved', 'st:all': 'All slang' }, go: nvGo
});
function nvShow() {
  const o = nvPick(), k = o.term ? 'find' : nvView.slice(0, 2), box = $('#nvBody'); box.textContent = '';
  pickHead($('#nvTitle'), 'Sound natural', o);
  $('#nvFind').hidden = k !== 'find'; box.hidden = k !== '' && k !== 'nv'; $('#nvSlang').hidden = k !== 'st' || nvView === 'star'; $('#nvStar').hidden = k === 'find' || nvView !== 'star'; $('#nvPr').hidden = k !== 'pr';
  if (k === '') {
    pickMenu(box, [['Say it yourself', [['pr', '🎤', 'What would you say?']]]].concat(
      NV_MENU.map(([h, rows]) => [h, rows.map(x => ['nv:' + x[0], x[1], x[2] || x[0]])]),
      ST_MENU.map(([h, rows]) => [h, rows.map(x => ['st:' + x[0], x[1], x[2]])]),
      [['Or', [['star', '⭐', 'Saved (' + (nvStars.size + stSaved.size) + ')'], ['st:all', '📚', 'All slang (' + STREET.length.toLocaleString('en') + ')']]]]), nvGo);
  } else if (k === 'nv') { box.append(nvCard(NV_CARDS.get(nvView.slice(3)))); pickNext(box, o); }
  else if (k === 'find') nvFindRender(o.term);
  else if (nvView === 'star') nvStarRender();
  else if (k === 'st') { stState.cat = nvView.slice(3); stList(o); }
  else if (k === 'pr' && !nvP.q.length) nvPrHome();
}
$('#btnNative').onclick = () => { show('native'); nvGo(''); };
$('#nvBack').onclick = () => { if ($('#nvQ').value || (nvView && nvFromMenu)) nvGo(''); else show('home'); };

/* ---- Every expression, flattened: for search, stars and practice ---- */
const nvClean = (nl) => nl.replace(/…,?\s*|,?\s*…/g, '').trim();
let nvIdx = null;
function nvIndex() {
  if (nvIdx) return nvIdx;
  const seen = new Set(); nvIdx = [];
  const add = (nl, en, note, src) => { if (!nl || seen.has(nl)) return; seen.add(nl); nvIdx.push({ nl, en, note, src }); };
  for (const c of NATIVE_EXP.concat(NATIVE, FILLERS)) {
    for (const [nl, en, note, exNl, exEn] of (c.list || [])) { add(nl, en, note, c.t); if (exNl) add(exNl.replace(/[\[\]]/g, ''), exEn, null, c.t); }
    if (c.table && c.nl) for (const row of c.table.slice(1)) add(row[c.nl[c.nl.length - 1]], row[row.length - 1], null, c.t);
    for (const [src, en] of (c.ex || [])) add(src.replace(/[\[\]]/g, ''), en, null, c.t);
  }
  return nvIdx;
}

/* ---- Stars ---- */
let nvStars = new Set(lsGet('woordje.nvStars', []));
const STAR_SVG = '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/></svg>';
function nvRow(it, showSrc) {
  const row = mtEl('div', 'nvrow'); const tx = mtEl('button', 'nvtx'); tx.onclick = () => speakNl(nvClean(it.nl)); tx.setAttribute('aria-label', 'Hear ' + it.nl + ', ' + it.en);
  if (showSrc && it.src) tx.append(mtEl('span', 'nvsrc', it.src));
  tx.append(mtEl('b', null, it.nl), mtEl('span', null, it.en));
  if (it.note) tx.append(mtEl('small', null, it.note));
  const st = mtEl('button', 'phbtn star'); st.innerHTML = STAR_SVG; st.dataset.nl = it.nl;
  const sync = () => { const on = nvStars.has(it.nl); st.setAttribute('aria-pressed', on); st.setAttribute('aria-label', on ? 'Remove from saved' : 'Save'); };
  sync();
  st.onclick = () => {
    if (nvStars.has(it.nl)) nvStars.delete(it.nl); else { nvStars.add(it.nl); toast('Saved ★'); }
    lsSet('woordje.nvStars', [...nvStars]);
    document.querySelectorAll('#native .phbtn.star').forEach(b => { if (b.dataset.nl === it.nl) { const on = nvStars.has(it.nl); b.setAttribute('aria-pressed', on); } });
    sync();
  };
  const ic = mtEl('span', 'nvspk'); ic.innerHTML = SPK; tx.append(ic);
  row.append(tx, st);
  return row;
}
function nvStarRender() {
  const box = $('#nvStar'); box.textContent = '';
  const items = nvIndex().filter(x => nvStars.has(x.nl));
  const slang = STREET.filter(p => stSaved.has(p.nl));
  if (!items.length && !slang.length) {
    const c = mtEl('section', 'gcard'); c.append(mtEl('h3', null, 'Your own list'), mtEl('p', 'grule', 'Tap the ☆ next to any expression to keep it here. Collect the ones you actually want to use, then practise them out loud.'));
    box.append(c); return;
  }
  if (items.length) {
  const go = mtEl('button', 'btn primary', 'Practise these ' + items.length + ' out loud');
  go.onclick = () => { nvGo('pr'); nvPrStart('star'); };
  go.style.marginBottom = '12px'; box.append(go);
  const c = mtEl('section', 'gcard'); for (const it of items) c.append(nvRow(it, true)); box.append(c);
  }
  if (slang.length) box.append(mtEl('h3', 'hsect', 'Slang'), ...slang.map(p => stCard(p, true)));
}

/* ---- Search ---- */
$('#nvQ').oninput = () => nvShow();
function nvFindRender(term) {
  const q = normA(term), box = $('#nvFind'); box.textContent = '';
  const hits = nvIndex().filter(x => normA(x.nl + ' ' + x.en + ' ' + (x.note || '')).includes(q)), slang = stFind(q), n = hits.length + slang.length;
  if (!n) { box.append(mtEl('p', 'grule', 'Nothing found for "' + term + '". Try an English word like "sorry", "thanks" or "busy".')); return; }
  box.append(mtEl('p', 'grule', n + (n === 1 ? ' result' : ' results')));
  if (hits.length) { const c = mtEl('section', 'gcard'); for (const it of hits.slice(0, 80)) c.append(nvRow(it, true)); box.append(c); }
  if (slang.length) box.append(mtEl('h3', 'hsect', 'Slang · ' + slang.length), ...slang.slice(0, 80).map(p => stCard(p, true)));
}

/* ---- Practice: "What would you say?" ---- */
const NV_DRILL = [
  ['A friend tells you they got a new job.', 'Wat leuk! / Gefeliciteerd! / Wat goed!'],
  ['Someone is blocking the supermarket aisle.', 'Mag ik er even langs? / Mag ik even langs? / Mag ik er langs?'],
  ['The waiter asks: inside or outside? You really don\'t mind.', 'Maakt niet uit. / Het maakt niet uit. / Maakt me niet uit.'],
  ['A colleague thanks you for your help.', 'Graag gedaan! / Geen probleem! / Geen dank!'],
  ['Your friend tells you the party is cancelled.', 'Wat jammer! / Jammer! / Ah, jammer!'],
  ['You bump into someone by accident.', 'Sorry! / Oh, sorry! / Pardon!'],
  ['You didn\'t catch what your friend just said.', 'Wat zei je? / Sorry, wat zei je? / Hè?'],
  ['Order a coffee, politely.', 'Een koffie, alsjeblieft. / Een koffie, alstublieft. / Mag ik een koffie? / Ik wil graag een koffie.'],
  ['You want to pay at the café.', 'Mag ik afrekenen? / Mag ik de rekening? / Kan ik afrekenen?'],
  ['Someone tells you something surprising.', 'Echt? / Echt waar? / Meen je dat?'],
  ['The food is delicious.', 'Lekker! / Wat lekker! / Heerlijk!'],
  ['Chat to your neighbour about the lovely weather.', 'Lekker weertje, hè? / Lekker weer, hè? / Mooi weer, hè?'],
  ['Wish a colleague a nice weekend.', 'Fijn weekend! / Prettig weekend! / Fijn weekend hè!'],
  ['Say bye to a friend you will see again later today.', 'Tot straks! / Tot zo! / Tot later!'],
  ['Someone sneezes.', 'Gezondheid!'],
  ['Everyone starts eating together.', 'Eet smakelijk! / Smakelijk!'],
  ['You raise your glass.', 'Proost!'],
  ['After a long wait, the train finally arrives.', 'Hè hè! / Eindelijk! / Hè hè, eindelijk!'],
  ['You agree completely.', 'Precies! / Helemaal mee eens! / Klopt!'],
  ['"Am I disturbing you?" They\'re not.', 'Nee hoor! / Nee hoor, kom binnen. / Helemaal niet!'],
  ['Ask a friend casually how things are.', 'Alles goed? / Hoe gaat het? / Hoe is het?'],
  ['Say you\'re fine, and ask back.', 'Goed, en met jou? / Prima, en jij? / Goed hoor, en jij?'],
  ['Something small went wrong. Oh well.', 'Nou ja. / Ach ja. / Jammer dan.'],
  ['Someone apologises. It\'s no problem.', 'Geeft niet! / Geen probleem! / Maakt niet uit!'],
  ['Ask a stranger if this seat is free.', 'Is deze plek vrij? / Zit hier iemand? / Is dit plekje vrij?'],
  ['Ask someone to wait a moment.', 'Momentje! / Eén momentje! / Even wachten!'],
  ['Wish a friend good luck with their exam.', 'Succes! / Veel succes!'],
  ['Friends are off to a concert. Wish them fun.', 'Veel plezier! / Veel plezier hè!'],
  ['Your housemate is heading off to work.', 'Werk ze! / Fijne werkdag! / Succes vandaag!'],
  ['Your friend did a great job.', 'Goed gedaan! / Knap! / Top! / Goed zo!'],
  ['A lovely evening with friends at the café.', 'Gezellig! / Wat gezellig! / Lekker gezellig!'],
  ['Suggest a drink after work.', 'Zullen we wat drinken? / Zin in een biertje? / Zullen we een biertje doen?'],
  ['All this paperwork! Complain about the hassle.', 'Wat een gedoe! / Wat een gedoe zeg!'],
  ['Ask someone to speak more slowly.', 'Kun je wat langzamer praten? / Kunt u wat langzamer praten? / Iets langzamer, alsjeblieft.'],
  ['Someone offers you a biscuit. Yes please!', 'Ja, graag! / Graag! / Lekker, graag!'],
  ['They offer more food, but you\'re full.', 'Nee, dank je. / Nee, dank je wel. / Nee, bedankt.'],
  ['A friend proposes a plan. Sounds good to you.', 'Is goed! / Prima! / Lijkt me leuk! / Goed!'],
  ['A shop assistant asks if they can help. You\'re just looking.', 'Ik kijk even rond. / Ik kijk alleen even. / Nee, ik kijk even.'],
  ['Thank the bus driver as you get off.', 'Dank je wel! / Bedankt! / Dank u wel!'],
  ['A colleague is ill at home.', 'Beterschap!'],
  ['It\'s your friend\'s birthday.', 'Gefeliciteerd! / Van harte gefeliciteerd! / Van harte!'],
  ['You hand someone their keys.', 'Alsjeblieft! / Alsjeblieft. / Hier, alsjeblieft.'],
  ['Someone is rushing for you. No hurry!', 'Rustig aan! / Doe maar rustig aan. / Geen haast!'],
  ['"How was the film?" It was so-so.', 'Mwah. / Gaat wel. / Viel wel mee.'],
  ['Your friend says something you know is true. "That\'s right."', 'Klopt. / Dat klopt. / Precies.'],
  // Dry irony: say the opposite, with a flat tone
  ['Irony: your train is cancelled. "Oh, great…"', 'Nou, lekker dan! / Lekker dan! / Nou, lekker!'],
  ['Irony: it starts pouring the moment you get on your bike.', 'Lekker weertje, hè! / Lekker dan! / Lekker weer, hè!'],
  ['Irony: your friend drops the cake on the floor. Tease them.', 'Lekker bezig! / Nou, lekker bezig! / Goed gedaan, hoor!'],
  ['Irony: someone brags about something you couldn\'t care less about.', 'Lekker belangrijk. / Nou, lekker belangrijk!'],
  ['Irony: "I\'ll be on time tomorrow, promise!" You don\'t believe it.', 'Ja hoor… / Ja ja. / Ja hoor, tuurlijk.'],
  ['Irony: the bus is late again. Of course it is.', 'Goh, wat verrassend. / Wat verrassend. / Hoe verrassend.'],
  // maar, hoor, even
  ['You work at a counter. Invite the next customer to order.', 'Zegt u het maar. / Zeg het maar. / Wat mag het zijn?'],
  ['A friend knocks on your open door. Invite them in warmly.', 'Kom maar binnen! / Kom binnen! / Kom maar!'],
  ['Your dog runs up to a nervous stranger. Reassure them.', 'Hij doet niks hoor! / Hij doet niets hoor! / Hij doet niks!'],
  ['Your friend asks if you are angry. You are not.', 'Nee hoor! / Nee hoor, helemaal niet. / Ik ben niet boos hoor.'],
  ['You need a moment to look something up.', 'Even kijken. / Even kijken hoor. / Momentje, even kijken.'],
  ['Ask a colleague if they have a minute.', 'Heb je even? / Heb je even tijd? / Heb je effe?'],
  ['You asked for something, then changed your mind.', 'Laat maar. / Laat maar zitten. / Nee, laat maar.'],
  ['Someone is in a hurry for you. Tell them to take their time.', 'Doe maar rustig aan. / Rustig aan hoor. / Doe maar rustig aan hoor.'],
  // fillers
  ['Someone asks a hard question. Buy yourself a moment to think.', 'Even denken. / Goeie vraag. / Nou, even denken.'],
  ['You forgot the Dutch word halfway through a sentence.', 'Hoe zeg je dat? / Hoe heet het? / Hoe zeg je dat ook alweer?'],
  ['You drifted off topic. Say "anyway" and move on.', 'Maar goed. / Nou ja, maar goed. / Maar goed, in ieder geval.'],
  ['You suddenly remember something you wanted to ask. "Oh yes, by the way…"', 'Oh ja, trouwens. / Trouwens. / Oh ja.'],
  ['A plan is fine in itself, but you have doubts.', 'Op zich een goed idee, maar… / Op zich wel, maar… / Op zich leuk, maar…'],
  ['Someone asks if you can come tomorrow. Probably, but no promises.', 'In principe wel. / In principe wel, ja. / Volgens mij wel.'],
  ['A friend asks if you liked the film. To be honest, not really.', 'Eerlijk gezegd niet echt. / Niet echt, eerlijk gezegd. / Nou, niet echt.'],
  ['A friend explains why they were late. Now it makes sense!', 'Oh, vandaar! / Ah, vandaar. / Ah, oké, nu snap ik het.']
];
const nvP = { q: [], i: 0, right: 0, mode: 'sit', again: new Set() };
const nvShuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nvOptParen = (nl) => { const m = nl.match(/^\((\w+)\)\s*(.+)$/); return m ? m[1] + ' ' + m[2] + ' / ' + m[2] : nl; };
function nvPrHome() {
  nvP.q = []; const box = $('#nvPr'); box.textContent = '';
  const c = mtEl('section', 'gcard');
  c.append(mtEl('h3', null, 'What would you say?'), mtEl('p', 'grule', 'You get a situation. Say your reaction out loud in Dutch, like you would on the street. Quick, natural answers beat perfect ones.'));
  const b1 = mtEl('button', 'btn primary', 'Situations · 10 random'); b1.onclick = () => nvPrStart('sit');
  const b2 = mtEl('button', 'btn', nvStars.size ? 'My starred · ' + nvStars.size : 'My starred (star some first)'); b2.disabled = !nvStars.size; b2.onclick = () => nvPrStart('star');
  const btns = mtEl('div'); btns.style.cssText = 'display:flex;flex-direction:column;gap:10px;margin-top:12px'; btns.append(b1, b2); c.append(btns);
  if (!SR) c.append(mtEl('p', 'gtip', 'Your browser cannot listen, so say it aloud and tap Show answer.'));
  box.append(c);
}
function nvPrStart(mode) {
  nvP.mode = mode; nvP.i = 0; nvP.right = 0; nvP.again = new Set();
  nvP.q = mode === 'star'
    ? nvShuf(nvIndex().filter(x => nvStars.has(x.nl)).map(x => [x.en + (x.note ? ' (' + x.note.replace(/\.$/, '') + ')' : ''), nvOptParen(nvClean(x.nl))]))
    : nvShuf(NV_DRILL.slice()).slice(0, 10);
  nvPrStep();
}
function nvPrStep() {
  mtStopRec();
  const box = $('#nvPr'); box.textContent = ''; window.scrollTo(0, 0);
  if (nvP.i >= nvP.q.length) return nvPrDone();
  const [sit] = nvP.q[nvP.i];
  const card = mtEl('div', 'vcard mtcard');
  card.append(mtEl('div', 'eyebrow', (nvP.mode === 'star' ? 'Say it in Dutch' : 'What would you say?') + ' · ' + (nvP.i + 1) + ' / ' + nvP.q.length), mtEl('div', 'mten', sit));
  const heard = mtEl('div', 'mtheard'); heard.setAttribute('aria-live', 'polite');
  if (SR) {
    const mic = mtEl('button', 'mtmic'); mic.innerHTML = MIC + '<span>Tap and speak</span>'; mic.setAttribute('aria-label', 'Speak your answer');
    mic.onclick = () => mtListenAnswer(mic, heard, nvPrReveal);
    card.append(mic);
  }
  card.append(heard);
  const sh = mtEl('button', SR ? 'btn' : 'btn primary', 'Show answer'); sh.onclick = () => nvPrReveal(null);
  const quit = mtEl('button', 'linkbtn', 'Stop practice'); quit.onclick = () => { mtStopRec(); nvPrHome(); };
  card.append(sh, quit); box.append(card);
}
function nvPrReveal(spoken) {
  mtStopRec();
  const [sit, ans] = nvP.q[nvP.i];
  const box = $('#nvPr'); box.textContent = '';
  const card = mtEl('div', 'vcard mtcard');
  card.append(mtEl('div', 'mtq', sit));
  const g = spoken ? mtGrade(spoken, ans) : null;
  const main = g ? g.alt : mtAlts(ans)[0];
  const row = mtEl('div', 'gtop'); row.append(mtEl('div', 'mtnl', main), mtSpk(main)); card.append(row);
  const others = mtAlts(ans).filter(a => a !== main);
  if (others.length) card.append(mtEl('div', 'gen', 'Also natural: ' + others.join(' · ')));
  if (g) {
    card.append(mtEl('div', 'mtverdict ' + g.level, g.level === 'ok' ? '✓ Spot on. Very Dutch!' : g.level === 'close' ? 'Almost there.' : 'Not quite. Listen and repeat it.'));
    card.append(mtEl('div', 'gen', 'You said: ' + g.said));
  }
  const btns = mtEl('div', 'mtbtns'); btns.style.cssText = 'display:flex;gap:10px';
  const again = mtEl('button', 'btn', 'Again later'); const ok = mtEl('button', 'btn primary', 'Got it');
  again.onclick = () => { if (!nvP.again.has(nvP.i)) { nvP.again.add(nvP.q.length); nvP.q.push(nvP.q[nvP.i]); } nvP.i++; nvPrStep(); };
  ok.onclick = () => { if (!nvP.again.has(nvP.i)) nvP.right++; nvP.i++; nvPrStep(); };
  btns.append(again, ok); card.append(btns);
  if (g && g.level === 'ok') ok.focus();
  box.append(card);
  speakQuiet(main);
}
function nvPrDone() {
  const box = $('#nvPr'); box.textContent = '';
  const first = nvP.q.length - nvP.again.size;
  const c = mtEl('div', 'vcard mtcard');
  c.append(mtEl('div', 'eyebrow', 'Done'), mtEl('div', 'mten', nvP.right + ' of ' + first + ' first time'),
    mtEl('p', 'grule', nvP.right === first ? 'Lekker bezig! You sound like a local.' : 'Goed zo. The ones you repeated will stick better next time.'));
  const more = mtEl('button', 'btn primary', 'Another round'); more.onclick = () => nvPrStart(nvP.mode);
  const back = mtEl('button', 'btn', 'Back to practice'); back.onclick = nvPrHome;
  c.append(more, back); box.append(c);
  if (nvP.right >= first * 0.7) cheer(c);
  nvP.q = [];
}

/* CEFR levels per topic. */
['A1', 'A2', 'A2', 'B1', 'B1'].forEach((l, i) => { if (NATIVE[i]) NATIVE[i].lv = l; });
['A1', 'A1', 'A2', 'A2', 'A1', 'A1', 'A2', 'A1', 'A2', 'A2', 'A2', 'A2', 'B1', 'A1', 'B1', 'A1', 'B1', 'B1', 'B1', 'B1'].forEach((l, i) => { if (NATIVE_EXP[i]) NATIVE_EXP[i].lv = l; });
