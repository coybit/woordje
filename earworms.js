'use strict';
/* Earworms: drill a sentence pattern by its rhythm, then swap words into the blank so new vocabulary arrives inside
   a frame you already know. Pattern: [nl frame, en frame, fills]. Frames use _ (one blank) or _1 _2 (two blanks).
   Fills: "nl=gloss~note; …", two blanks as "a/b=gloss a/gloss b". A leading * marks a stretch (new) word. */

const EW = [
  { t: 'Asking', s: [
    { id: 'want', name: "I'd like…", lv: 'A1', g: 'willen, mogen, nodig hebben', r: 'o:7', p: [
      ['Ik wil graag _.', "I'd like _.", 'een koffie=a coffee; betalen=to pay; de rekening=the bill; een kaartje=a ticket; naar huis=to go home; even zitten=to sit down for a bit; *een retourtje=a return ticket~retour: there and back; *pinnen=to pay by card~pinnen: pay with a bank card; een glas water=a glass of water'],
      ['Mag ik _?', 'Could I have _?', 'de rekening=the bill; een tasje=a bag; het zout=the salt; de menukaart=the menu; *een bonnetje=a receipt~bon: receipt; een glas water=a glass of water; *de wifi-code=the wifi password; nog een koffie=another coffee'],
      ['Ik heb _ nodig.', 'I need _.', 'hulp=help; een pen=a pen; meer tijd=more time; een dokter=a doctor; *een oplader=a charger~opladen: to charge; even rust=a bit of rest; *een handtekening=a signature; geld=money']] },
    { id: 'could', name: 'Could you…?', lv: 'A2', g: 'Polite requests: kunt u, zou je … kunnen', r: 'o:3', p: [
      ['Kunt u _?', 'Could you _?', 'dat herhalen=repeat that; langzamer praten=speak more slowly; me helpen=help me; even wachten=wait a moment; dat opschrijven=write that down; *de deur openhouden=hold the door~openhouden: hold open; *een foto van ons maken=take a photo of us; me de weg wijzen=show me the way'],
      ['Zou je me kunnen _?', 'Could you _?', 'helpen=help me; bellen=call me; *terugbellen=call me back; ophalen=pick me up; mailen=email me; *doorverbinden=put me through~on the phone; laten weten=let me know~laten weten: let someone know'],
      ['Zou het mogelijk zijn om _?', 'Would it be possible to _?', 'later te komen=come later; een afspraak te maken=make an appointment; *de afspraak te verzetten=move the appointment~verzetten: reschedule; vandaag te betalen=pay today; thuis te werken=work from home; *een factuur te sturen=send an invoice; het raam open te doen=open the window']] },
    { id: 'there', name: 'Is there…?', lv: 'A1', g: 'er is, er zijn; waar kan ik …', r: 'e:sub', p: [
      ['Is er hier _?', 'Is there _ here?', 'een wc=a toilet; een supermarkt=a supermarket; een apotheek=a pharmacy; wifi=wifi; een bushalte=a bus stop; *een pinautomaat=a cash machine; een parkeerplaats=a parking space; *een stopcontact=a power socket'],
      ['Waar kan ik _?', 'Where can I _?', 'een kaartje kopen=buy a ticket; betalen=pay; mijn fiets parkeren=park my bike; *me aanmelden=sign up~zich aanmelden: to register; de bus nemen=take the bus; *mijn jas ophangen=hang up my coat; iets eten=get something to eat; mijn telefoon opladen=charge my phone']] },
    { id: 'know', name: 'Do you know…?', lv: 'A2', g: 'Indirect questions: the verb goes last', r: 'o:16', p: [
      ['Weet jij _?', 'Do you know _?', 'waar het station is=where the station is; hoe laat het is=what time it is; wie dat is=who that is; wanneer de winkel opengaat=when the shop opens; *hoeveel het kost=how much it costs; of hij komt=if he is coming; *waarom de trein vertraging heeft=why the train is delayed; hoe dat werkt=how that works'],
      ['Kun je me zeggen _?', 'Can you tell me _?', 'waar de wc is=where the toilet is; hoe laat de bus gaat=what time the bus goes; wat dit betekent=what this means; hoe je dat zegt=how you say that; *hoe lang het duurt=how long it takes; *welk perron het is=which platform it is; waar ik moet uitstappen=where I have to get off; of dit klopt=if this is right']] }] },

  { t: 'Now and the past', s: [
    { id: 'now', name: "Right now I'm…", lv: 'A2', g: 'aan het + infinitive, bezig met', p: [
      ['Ik ben aan het _.', "I'm _.", 'koken=cooking; werken=working; lezen=reading; afwassen=doing the dishes; *opruimen=tidying up; *verhuizen=moving house; leren=studying; wachten=waiting'],
      ['Ik ben bezig met _.', "I'm busy with _.", 'mijn huiswerk=my homework; de was=the laundry; een project=a project; *de belastingaangifte=my tax return; het eten=dinner; *een sollicitatie=a job application; de verbouwing=the renovation; een cursus=a course']] },
    { id: 'did', name: 'Yesterday I…', lv: 'A2', g: 'Perfect tense: heb / ben + participle', r: 'o:6', p: [
      ['Ik heb gisteren _.', 'Yesterday I _.', 'gekookt=cooked; gewerkt=worked; hardgelopen=went running~hardlopen: to run; tv gekeken=watched TV; mijn moeder gebeld=called my mother; *boodschappen gedaan=did the shopping; *uitgeslapen=had a lie-in~uitslapen: sleep in; een boek gelezen=read a book'],
      ['Ik ben _ gegaan.', 'I went _.', 'naar huis=home; naar de markt=to the market; vroeg naar bed=to bed early; met de trein=by train; naar Utrecht=to Utrecht; *uit eten=out for dinner; *op vakantie=on holiday'],
      ['Ik heb het _.', "I've _ it.", 'gedaan=done; gezien=seen; gekocht=bought; vergeten=forgotten; *verloren=lost; gehoord=heard; *geregeld=sorted~regelen: to arrange; gevonden=found']] },
    { id: 'back', name: 'Back when I…', lv: 'A2', g: 'Past tense: vroeger, toen ik … was, weet je nog', r: 't', p: [
      ['Vroeger _.', 'I used to _.', 'woonde ik in Rotterdam=live in Rotterdam; rookte ik=smoke; speelde ik voetbal=play football; werkte ik in een winkel=work in a shop; *fietste ik elke dag naar school=cycle to school every day; *had ik een hond=have a dog; was ik heel verlegen=be very shy; ging ik elk jaar kamperen=go camping every year'],
      ['Toen ik _1 was, _2.', 'When I was _1, _2.', 'klein/speelde ik altijd buiten=little/I always played outside; student/had ik weinig geld=a student/I had little money; jong/wilde ik piloot worden=young/I wanted to be a pilot; ziek/bleef ik thuis=ill/I stayed home; *zestien/kreeg ik mijn eerste baantje=sixteen/I got my first job; moe/ging ik vroeg slapen=tired/I went to bed early; *op vakantie/at ik elke dag ijs=on holiday/I ate ice cream every day'],
      ['Weet je nog toen _?', 'Remember when _?', 'we verdwaalden in Antwerpen=we got lost in Antwerp; het zo hard sneeuwde=it snowed so hard; we elkaar voor het eerst zagen=we first met; de auto kapotging=the car broke down; je je sleutels kwijt was=you lost your keys; *we de laatste trein misten=we missed the last train; *we op het strand sliepen=we slept on the beach'],
      ['Ik weet nog dat _.', 'I remember that _.', 'het regende=it was raining; je jarig was=it was your birthday; we samen kookten=we cooked together; ik heel zenuwachtig was=I was really nervous; ze moest lachen=she burst out laughing; *de stroom uitviel=the power went out~uitvallen: cut out; *we tot laat buiten speelden=we played outside till late']] },
    { id: 'since', name: 'For years now', lv: 'A2', g: 'al = already, for (a while)', r: 'l:0', p: [
      ['Ik woon hier al _.', "I've lived here for _.", 'twee jaar=two years; een paar maanden=a few months; heel lang=a long time; tien jaar=ten years; drie weken=three weeks; *mijn hele leven=my whole life; een half jaar=six months'],
      ['Ik leer al _ Nederlands.', "I've been learning Dutch for _.", 'een jaar=a year; zes maanden=six months; drie weken=three weeks; een tijdje=a while; *anderhalf jaar=a year and a half; twee jaar=two years; *een paar dagen=a few days'],
      ['Hoe lang _ al?', 'How long _?', 'woon je hier=have you lived here; werk je daar=have you worked there; wacht je=have you been waiting; ken je haar=have you known her; *zit je hier=have you been sitting here; heb je die auto=have you had that car; *rook je=have you been smoking']] }] },

  { t: 'The future', s: [
    { id: 'lets', name: "Let's…", lv: 'A1', g: 'zullen, zin hebben om te', p: [
      ['Zullen we _?', 'Shall we _?', 'iets drinken=get a drink; gaan wandelen=go for a walk; om acht uur afspreken=meet at eight; pizza bestellen=order pizza; *een rondje fietsen=go for a bike ride; naar huis gaan=go home; *het samen doen=do it together; morgen bellen=call tomorrow'],
      ['Heb je zin om _?', 'Do you feel like _?', 'mee te gaan=coming along; te zwemmen=swimming; uit eten te gaan=eating out; een film te kijken=watching a film; *te gaan schaatsen=going skating; koffie te drinken=having a coffee; *langs te komen=coming over~langskomen: drop by; te dansen=dancing']] },
    { id: 'going', name: "I'm going to…", lv: 'A1', g: 'gaan + infinitive, van plan zijn om te', r: 'o:7', p: [
      ['Ik ga _.', "I'm going to _.", 'morgen werken=work tomorrow; vroeg slapen=go to bed early; koken=cook; verhuizen=move house; *een cursus doen=take a course; mijn moeder bellen=call my mother; *stoppen met roken=quit smoking; boodschappen doen=do the shopping'],
      ['Ik ben van plan om _.', "I'm planning to _.", 'te verhuizen=move; een fiets te kopen=buy a bike; meer te sporten=exercise more; *mijn examen te doen=take my exam; naar Spanje te gaan=go to Spain; *een eigen bedrijf te beginnen=start my own business; vroeger op te staan=get up earlier; Nederlands te leren=learn Dutch'],
      ['Over _ ben ik thuis.', "I'll be home in _.", 'een uur=an hour; tien minuten=ten minutes; een halfuur=half an hour; twee dagen=two days; *een kwartier=a quarter of an hour; een week=a week; vijf minuten=five minutes']] },
    { id: 'predict', name: "It'll probably…", lv: 'B1', g: 'Predictions: gaan, zal wel, volgens mij', p: [
      ['Het gaat _.', "It's going to _.", 'regenen=rain; sneeuwen=snow; druk worden=get busy; lukken=work out; *onweren=thunder~onweer: thunderstorm; laat worden=be a late one; *uitlopen=run late~uitlopen: overrun; mooi weer worden=be nice weather'],
      ['Het zal wel _.', "It'll probably _.", 'goed komen=be fine; *meevallen=not be so bad~meevallen: turn out better than feared; lukken=work out; regenen=rain; *tegenvallen=be disappointing~tegenvallen: turn out worse than hoped; druk zijn=be busy; laat worden=get late'],
      ['Volgens mij _.', 'I think _.', 'komt hij niet=he isn\'t coming; is het dicht=it\'s closed; klopt dat niet=that isn\'t right; gaat het regenen=it\'s going to rain; *heb je gelijk=you\'re right; is ze ziek=she\'s ill; *is de trein al weg=the train has already left; wordt het druk=it\'s going to be busy']] },
    { id: 'about', name: 'About to…', lv: 'A2', g: 'op het punt staan, net, zo', r: 'l:0', p: [
      ['Ik sta op het punt om _.', "I'm about to _.", 'te vertrekken=leave; te eten=eat; te slapen=go to sleep; je te bellen=call you; *de deur uit te gaan=head out the door; te beginnen=start; *op te geven=give up~opgeven: to give up; te verhuizen=move'],
      ['Ik heb net _.', "I've just _.", 'gegeten=eaten; gebeld=called; gedoucht=had a shower; *afgewassen=done the dishes; koffie gezet=made coffee; je bericht gelezen=read your message; *opgeruimd=tidied up; gesport=worked out'],
      ['Ik ga zo _.', "I'm going to _ in a minute.", 'eten=eat; weg=head off; slapen=sleep; douchen=shower; *boodschappen doen=do the shopping; koken=cook; *de hond uitlaten=walk the dog; bellen=call']] }] },

  { t: 'Must and advice', s: [
    { id: 'must', name: 'Gotta, can, may', lv: 'A2', g: 'moeten, hoeven te, mogen, lukken', r: 'o:7', p: [
      ['Ik moet nog _.', 'I still have to _.', 'boodschappen doen=do the shopping; mijn huiswerk maken=do my homework; koken=cook; *de huur betalen=pay the rent; afwassen=do the dishes; mijn moeder bellen=call my mother; *een cadeautje kopen=buy a present; inpakken=pack'],
      ['Je hoeft niet te _.', "You don't have to _.", 'betalen=pay; komen=come; wachten=wait; bellen=call; koken=cook; werken=work; *reserveren=book~reserveren: make a reservation; *verhuizen=move'],
      ['Mag ik hier _?', 'Am I allowed to _ here?', 'roken=smoke; parkeren=park; zitten=sit; foto\'s maken=take photos; *mijn fiets neerzetten=leave my bike; eten=eat; *mijn laptop opladen=charge my laptop; wachten=wait'],
      ['Het lukt me niet om _.', "I can't manage to _.", 'te slapen=sleep; het te vinden=find it; op tijd te komen=be on time; *in te loggen=log in~inloggen: to log in; te stoppen=stop; het te openen=open it; *een afspraak te krijgen=get an appointment; Nederlands te praten=speak Dutch']] },
    { id: 'advice', name: 'You should…', lv: 'B1', g: 'zou … moeten, als ik jou was', r: 'k:6', p: [
      ['Je zou _1 moeten _2.', 'You should _2 _1.', 'meer/slapen=more/sleep; naar de dokter/gaan=to the doctor/go; het/proberen=it/try; vaker/sporten=more often/exercise; *een pauze/nemen=a break/take; haar/bellen=her/call; *minder/werken=less/work; eerlijk/zijn=honest/be'],
      ['Als ik jou was, zou ik _.', 'If I were you, I would _.', 'het gewoon vragen=just ask; meer rusten=rest more; naar huis gaan=go home; het niet doen=not do it; *er een nachtje over slapen=sleep on it; wachten=wait; *een second opinion vragen=get a second opinion'],
      ['Je moet echt eens _.', 'You really should _ some time.', 'naar het Rijksmuseum gaan=go to the Rijksmuseum; naar Groningen gaan=go to Groningen; *stamppot proberen=try stamppot; langskomen=come over; *stroopwafels bakken=bake stroopwafels; *bij die bakker gaan kijken=check out that bakery; met haar praten=talk to her']] }] },

  { t: 'Opinions and questions', s: [
    { id: 'think', name: 'I think…', lv: 'A2', g: 'dat, omdat: the verb goes last', r: 'o:10', p: [
      ['Ik denk dat _.', 'I think _.', 'het gaat regenen=it\'s going to rain; hij gelijk heeft=he\'s right; het klopt=it\'s right; ze thuis is=she\'s home; *het te duur is=it\'s too expensive; we te laat zijn=we\'re too late; *het wel meevalt=it won\'t be so bad; dat een goed idee is=that\'s a good idea'],
      ['Ik kom niet, omdat ik _.', "I'm not coming, because I _.", 'ziek ben=am ill; moe ben=am tired; geen tijd heb=have no time; moet werken=have to work; *al iets anders heb=already have something else; geen zin heb=don\'t feel like it; *op mijn kinderen moet passen=have to look after my kids; geen geld heb=have no money']] },
    { id: 'fond', name: 'I like, I hate', lv: 'A1', g: 'vinden, zin hebben in, een hekel hebben aan', p: [
      ['Ik vind _ leuk.', 'I like _.', 'koken=cooking; dansen=dancing; mijn werk=my job; deze stad=this city; *wandelen in de regen=walking in the rain; Nederlands=Dutch; *puzzelen=doing puzzles; muziek=music'],
      ['Ik heb zin in _.', "I'm in the mood for _.", 'pizza=pizza; een biertje=a beer; vakantie=a holiday; *iets lekkers=something tasty; koffie=a coffee; een ijsje=an ice cream; *een terrasje=a drink outside~terras: café terrace; patat=fries'],
      ['Ik heb een hekel aan _.', 'I hate _.', 'regen=rain; wachten=waiting; vroeg opstaan=getting up early; spinnen=spiders; *files=traffic jams; liegen=lying; *strijken=ironing; koud weer=cold weather']] },
    { id: 'ask', name: 'How often, how much?', lv: 'A2', g: 'Question words: hoe vaak, hoeveel, wat vind je van', r: 'o:4', p: [
      ['Hoe vaak _?', 'How often do you _?', 'sport je=exercise; ga je naar de sportschool=go to the gym; bel je je moeder=call your mother; kook je=cook; *ga je op vakantie=go on holiday; werk je thuis=work from home; *eet je buiten de deur=eat out; lees je=read'],
      ['Wat vind je van _?', 'What do you think of _?', 'mijn plan=my plan; het weer=the weather; deze jas=this coat; het eten=the food; *de nieuwe collega=the new colleague; Amsterdam=Amsterdam; dat idee=that idea; de film=the film'],
      ['Hoeveel kost _?', 'How much is _?', 'dit=this; een kaartje=a ticket; een kilo appels=a kilo of apples; de huur=the rent; *een abonnement=a subscription; een koffie=a coffee; *de reparatie=the repair; een fiets=a bike']] },
    { id: 'seems', name: 'Looks like, sounds like', lv: 'A2', g: 'eruitzien, klinken, ruiken naar, lijken op', r: 'l:8', p: [
      ['Je ziet er _ uit.', 'You look _.', 'moe=tired; goed=good; blij=happy; ziek=ill; anders=different; geweldig=great; *gestrest=stressed; *uitgerust=well rested'],
      ['Dat klinkt _.', 'That sounds _.', 'goed=good; leuk=fun; lekker=tasty; raar=weird; spannend=exciting; als een goed plan=like a good plan; *ingewikkeld=complicated; *als een smoesje=like an excuse~smoesje: a lame excuse'],
      ['Het ruikt naar _.', 'It smells of _.', 'koffie=coffee; vers brood=fresh bread; regen=rain; rook=smoke; vis=fish; de zee=the sea; *knoflook=garlic; *wasverzachter=fabric softener'],
      ['Hij lijkt op _.', 'He looks like _.', 'zijn vader=his father; zijn moeder=his mother; zijn broer=his brother; een filmster=a film star; mijn neef=my cousin; *zijn opa=his grandpa'],
      ['Het lijkt erop dat _.', 'It looks like _.', "het gaat regenen=it's going to rain; hij niet komt=he isn't coming; de trein vertraging heeft=the train is delayed; we te laat zijn=we're too late; *het gelukt is=it worked; *iedereen al weg is=everyone has already left"]] }] },

  { t: 'Agree and complain', s: [
    { id: 'agree', name: 'Agree or not', lv: 'A2', g: 'het eens zijn met, gelijk hebben', p: [
      ['Ik ben het _ met je eens.', 'I _ agree with you.', 'helemaal=completely; niet=don\'t; deels=partly; *volkomen=totally; wel=do; niet helemaal=don\'t completely; *grotendeels=mostly'],
      ['Je hebt _ gelijk.', "You're _ right.", 'helemaal=completely; wel=actually; *volkomen=totally; een beetje=a bit; zeker=certainly; *honderd procent=a hundred percent']] },
    { id: 'moan', name: 'Complaining', lv: 'A2', g: 'te + adjective, balen van, alweer', r: 'l:2', p: [
      ['Het is veel te _.', "It's way too _.", 'duur=expensive; druk=busy; koud=cold; laat=late; *benauwd=stuffy~benauwd: stuffy, close; warm=hot; *lawaaierig=noisy; ver=far'],
      ['Ik baal ervan dat _.', "I'm gutted that _.", 'het regent=it\'s raining; de trein te laat is=the train is late; ik moet werken=I have to work; het voorbij is=it\'s over; *mijn fiets gestolen is=my bike has been stolen; ik ziek ben=I\'m ill; *de winkel al dicht is=the shop is already closed; we verloren hebben=we lost'],
      ['Alweer _!', '_ again!', 'regen=rain; vertraging=a delay; file=a traffic jam; maandag=Monday; *een storing=a breakdown~storing: fault, outage; spruitjes=Brussels sprouts; *werk aan het spoor=work on the tracks']] }] },

  { t: 'More and less', s: [
    { id: 'more', name: 'More and more', lv: 'A2', g: 'steeds, veel meer, een stuk …er', r: 'l:2', p: [
      ['Het wordt steeds _.', "It's getting _.", 'drukker=busier and busier; duurder=more and more expensive; beter=better and better; *kouder=colder and colder; makkelijker=easier and easier; later=later and later; *gezelliger=more and more fun; moeilijker=harder and harder'],
      ['Veel meer _1 dan _2.', 'Lots more _1 than _2.', 'mensen/vorig jaar=people/last year; werk/ik dacht=work/I thought; regen/normaal=rain/normal; *toeristen/vroeger=tourists/before; geld/gepland=money/planned; tijd/verwacht=time/expected'],
      ['Het is een stuk _1 dan _2.', "It's a lot _1 than _2.", 'rustiger/vroeger=quieter/before; goedkoper/hier=cheaper/here; *gezelliger/thuis=cosier/at home; drukker/gisteren=busier/yesterday; warmer/vorige week=warmer/last week; makkelijker/ik dacht=easier/I thought']] },
    { id: 'compare', name: 'Comparing', lv: 'A2', g: 'net zo … als, net zoveel als, …er dan, het …ste', p: [
      ['Hij is net zo _1 als _2.', "He's just as _1 as _2.", 'groot/zijn vader=tall/his father; slim/zijn zus=smart/his sister; oud/ik=old/me; *eigenwijs/zijn moeder=stubborn/his mother; snel/jij=fast/you; *verlegen/vroeger=shy/before; grappig/zijn broer=funny/his brother'],
      ['Zij is _ dan ik.', "She's _ than me.", 'ouder=older; groter=taller; sneller=faster; slimmer=smarter; *handiger=handier~handig: handy, practical; beter=better; *geduldiger=more patient; jonger=younger'],
      ['Dit is de _ stad van Nederland.', 'This is the _ city in the Netherlands.', 'mooiste=most beautiful; oudste=oldest; drukste=busiest; *gezelligste=most fun; grootste=biggest; *duurste=most expensive; kleinste=smallest; leukste=nicest'],
      ['Ik _ net zoveel als jij.', 'I _ as much as you.', 'werk=work; eet=eat; slaap=sleep; verdien=earn; sport=exercise; lees=read; *betaal=pay; *klaag=complain'],
      ['Ik heb net zoveel _ als jij.', 'I have just as _ as you.', 'geld=much money; tijd=much time; vrienden=many friends; werk=much work; boeken=many books; ervaring=much experience; *vakantiedagen=many days off'],
      ['Ik heb niet zoveel _ als vroeger.', "I don't have as _ as I used to.", 'tijd=much time; energie=much energy; geld=much money; vrienden=many friends; geduld=much patience; *vrije tijd=much free time; *haar=much hair']] },
    { id: 'themore', name: 'The more, the better', lv: 'B1', g: 'hoe … hoe, niet alleen … maar ook', r: 'k:4', p: [
      ['Hoe _1, hoe _2.', 'The _1, the _2.', 'meer/beter=more/better; eerder/liever=sooner/better; vaker/makkelijker=more often/easier; *ouder/wijzer=older/wiser; langer/leuker=longer/more fun; *drukker/gezelliger=busier/more fun; minder/beter=less/better'],
      ['Niet alleen _1, maar ook _2.', 'Not only _1, but also _2.', 'duur/lelijk=expensive/ugly; slim/grappig=smart/funny; mooi/praktisch=beautiful/practical; *lekker/gezond=tasty/healthy; snel/goedkoop=fast/cheap; *saai/te lang=boring/too long']] }] },

  { t: 'If and would', s: [
    { id: 'if', name: 'If…, then…', lv: 'A2', g: 'Real conditionals: als + verb last', r: 'k:5', p: [
      ['Als het _1, _2.', 'If it _1, _2.', 'regent/blijf ik thuis=rains/I\'ll stay home; mooi weer is/gaan we fietsen=is nice out/we\'ll go cycling; druk is/kom ik later=is busy/I\'ll come later; *meezit/zijn we om zes uur klaar=goes well/we\'ll be done at six; lukt/bel ik je=works out/I\'ll call you; koud is/neem ik de bus=is cold/I\'ll take the bus'],
      ['Als je _1, _2.', 'If you _1, _2.', 'vragen hebt/bel me=have questions/call me; hulp nodig hebt/zeg het maar=need help/just say so; moe bent/ga slapen=are tired/go to sleep; *trek hebt/pak iets uit de koelkast=are hungry/grab something from the fridge; tijd hebt/kom langs=have time/come over; zin hebt/doe mee=feel like it/join in']] },
    { id: 'would', name: 'I would…', lv: 'B1', g: 'zou, als … zou', r: 'k:6', p: [
      ['Ik zou graag _.', "I'd love to _.", 'meer willen reizen=travel more; een afspraak willen maken=make an appointment; *willen weten hoe dat zit=know how that works; een cursus willen doen=take a course; Japans willen leren=learn Japanese; *een eigen tuin willen hebben=have my own garden; willen komen=come'],
      ['Als ik _1 had, zou ik _2.', 'If I had _1, I would _2.', 'tijd/vaker sporten=time/exercise more often; geld/een huis kopen=money/buy a house; een auto/naar Spanje rijden=a car/drive to Spain; *een tuin/groenten kweken=a garden/grow vegetables; meer vrije tijd/gaan schilderen=more free time/take up painting; *een hond/elke dag wandelen=a dog/walk every day'],
      ['Ik zou het _.', 'I would _ it.', 'niet doen=not do; proberen=try; *nog even afwachten=wait and see about~afwachten: to wait and see; gewoon vragen=just ask about; kopen=buy; *laten zitten=leave~laten zitten: leave alone; niet zeggen=not say']] },
    { id: 'should', name: "Should've, could've", lv: 'B1', g: 'had + modal + infinitive', r: 'o:8', p: [
      ['Het had _ kunnen zijn.', 'It could have been _.', 'beter=better; erger=worse; anders=different; *gezelliger=more fun~gezellig: cosy, fun; makkelijker=easier; *rampzalig=a disaster~ramp: disaster; veel slechter=much worse; een stuk duurder=a lot more expensive'],
      ['Ik had _1 moeten _2.', 'I should have _2 _1.', 'eerder/komen=earlier/come; harder/werken=harder/worked; het/zeggen=it/said; *eerlijker/zijn=more honest/been; je/bellen=you/called; *een jas/meenemen=a coat/brought; op tijd/vertrekken=on time/left'],
      ['Je had het me _ kunnen zeggen.', 'You could have told me _.', 'eerder=earlier; meteen=straight away; gisteren=yesterday; *vooraf=beforehand; *in je mail=in your email; op tijd=in time'],
      ['Ik had je willen _.', 'I wanted to _ you.', 'bellen=call; helpen=help; zien=see; bedanken=thank; *verrassen=surprise; vragen=ask; *feliciteren=congratulate; spreken=speak to']] },
    { id: 'ifonly', name: 'If only…', lv: 'B2', g: 'Had ik maar…, als ik dat had geweten', r: 'k:7', p: [
      ['Had ik maar _.', 'If only I had _.', 'meer geslapen=slept more; beter geluisterd=listened better; eerder gevraagd=asked earlier; *een paraplu meegenomen=brought an umbrella; eerder gebeld=called earlier; *nee gezegd=said no; meer gespaard=saved more; Nederlands geleerd=learned Dutch'],
      ['Als ik dat had geweten, had ik _.', 'If I had known that, I would have _.', 'je gebeld=called you; het nooit gedaan=never done it; niets gekocht=bought nothing; *een jas aangetrokken=put on a coat; iets gezegd=said something; *het anders aangepakt=handled it differently']] }] },

  { t: 'Everyday chunks', s: [
    { id: 'domore', name: 'Do it more', lv: 'A2', g: 'vaker, meer, minder, nog', p: [
      ['Ik moet vaker _.', 'I should _ more often.', 'sporten=exercise; bellen=call; koken=cook; *buiten wandelen=walk outside; Nederlands praten=speak Dutch; lezen=read; *mijn ouders opzoeken=visit my parents; water drinken=drink water'],
      ['Ik wil meer _.', 'I want to _ more.', 'lezen=read; slapen=sleep; reizen=travel; *buiten zijn=be outside; Nederlands praten=speak Dutch; *tijd met mijn kinderen doorbrengen=spend time with my kids; sporten=exercise; koken=cook'],
      ['Ik ga minder _.', "I'm going to _ less.", '*snoepen=eat sweets~snoep: sweets; werken=work; *op mijn telefoon zitten=be on my phone; koffie drinken=drink coffee; vlees eten=eat meat; klagen=complain; uitgeven=spend; tv kijken=watch TV'],
      ['Mag ik nog _?', 'Could I have _?', 'een koffie=another coffee; wat water=some more water; een stukje=another piece; *een rondje=another round; wat brood=some more bread; wat ijs=some more ice cream']] },
    { id: 'openers', name: 'Handy openers', lv: 'B1', g: 'Fixed chunks with om te, of, dat', p: [
      ['Wat dacht je van _?', 'How about _?', 'een wandeling=a walk; pizza=pizza; zaterdag=Saturday; *een spelletje=a game; morgenavond=tomorrow evening; een kopje thee=a cup of tea; *de bioscoop=the cinema; Italiaans=Italian food'],
      ['Het hangt ervan af of _.', 'It depends on whether _.', 'het regent=it rains; ik tijd heb=I have time; hij meekomt=he comes along; *het doorgaat=it goes ahead~doorgaan: go ahead; het duur is=it\'s expensive; ik vrij ben=I\'m free; *de trein rijdt=the train runs'],
      ['Het is tijd om _.', "It's time to _.", 'te gaan=go; te slapen=sleep; te eten=eat; *op te ruimen=tidy up; aan het werk te gaan=get to work; *knopen door te hakken=make a decision~knopen doorhakken: cut knots, decide; naar huis te gaan=go home'],
      ['Ik ben gewend om _.', "I'm used to _.", 'vroeg op te staan=getting up early; te fietsen=cycling; alleen te wonen=living alone; *in de regen te fietsen=cycling in the rain; laat te eten=eating late; *thuis te werken=working from home'],
      ['Het maakt niet uit _.', "It doesn't matter _.", 'wat je kiest=what you choose; hoe laat je komt=what time you come; waar we eten=where we eat; *wie er wint=who wins; of het regent=if it rains; hoeveel het kost=how much it costs']] }] },

  { t: 'Longer sentences', s: [
    { id: 'link', name: 'Linking ideas', lv: 'B1', g: 'zodra, voordat, hoewel, terwijl', r: 'k:1', p: [
      ['Zodra ik _, bel ik je.', "As soon as I _, I'll call you.", 'thuis ben=get home; klaar ben=am done; het weet=know; *geland ben=have landed; wakker ben=wake up; *uit de vergadering kom=get out of the meeting'],
      ['Voordat ik ga slapen, _.', 'Before I go to sleep, I _.', 'lees ik even=read for a bit; poets ik mijn tanden=brush my teeth; drink ik thee=drink tea; *zet ik de wekker=set the alarm; kijk ik op mijn telefoon=check my phone; *doe ik de deur op slot=lock the door'],
      ['Hoewel het _1 was, _2.', 'Although it was _1, _2.', 'koud/gingen we zwemmen=cold/we went swimming; *vroeg/stond iedereen al klaar=early/everyone was already waiting; laat/bleef ik nog even=late/I stayed a bit longer; duur/heb ik het gekocht=expensive/I bought it; *druk/was het gezellig=busy/it was fun; moeilijk/is het gelukt=hard/it worked out'],
      ['Terwijl ik _1, _2.', 'While I was _1, _2.', 'kookte/belde mijn moeder=cooking/my mother called; *wachtte/las ik de krant=waiting/I read the paper; fietste/begon het te regenen=cycling/it started to rain; *sliep/is er ingebroken=asleep/someone broke in; werkte/luisterde ik naar muziek=working/I listened to music; douchte/ging de bel=in the shower/the doorbell rang']] },
    { id: 'passive', name: 'It gets done', lv: 'B1', g: 'Passive: worden, er wordt, is + participle', r: 'v:now', p: [
      ['Het moet vandaag _ worden.', 'It has to be _ today.', 'gedaan=done; betaald=paid; *ingeleverd=handed in; gerepareerd=repaired; verstuurd=sent; *ondertekend=signed; opgeruimd=tidied up; besteld=ordered'],
      ['Er wordt _.', 'People are _.', 'gedanst=dancing; gelachen=laughing; gekookt=cooking; hard gewerkt=working hard; *gestaakt=on strike~staken: to go on strike; gezongen=singing; *aan de weg gewerkt=working on the road; veel gepraat=talking a lot'],
      ['Mijn fiets is _.', 'My bike has been _.', 'gestolen=stolen; gerepareerd=repaired; verkocht=sold; *weggesleept=towed away; gevonden=found; *in beslag genomen=impounded; schoongemaakt=cleaned; opgehaald=picked up']] }] },

  { t: 'Building blocks', s: [
    { id: 'split', name: 'Pick you up', lv: 'A2', g: 'Split verbs: ophalen → ik haal je op → opgehaald', r: 'o:9', p: [
      ['Ik _1 je morgen _2.', "I'll _1 you _2 tomorrow.", 'haal/op=pick/up; bel/terug=call/back; maak/wakker=wake/up; zet/af=drop/off~afzetten: drop someone off; laat/binnen=let/in; breng/terug=bring/back; *zoek/op=look/up~opzoeken: drop in on someone'],
      ['Ik heb het al _.', "I've already _.", 'opgehaald=picked it up; opgeruimd=tidied it up; opgeschreven=written it down; aangezet=switched it on; uitgezet=switched it off; *uitgezocht=sorted it out~uitzoeken: figure out; *ingevuld=filled it in~invullen: fill in a form; teruggebracht=brought it back'],
      ['Ik kijk erg naar _ uit.', "I'm really looking forward to _.", 'het weekend=the weekend; de zomer=summer; je bezoek=your visit; onze vakantie=our holiday; het feest=the party; *de bruiloft=the wedding; *mijn pensioen=my retirement']] },
    { id: 'erop', name: 'On it, about it', lv: 'A2', g: 'er + preposition: erop, ernaar, ermee, erover', r: 'e:prep', p: [
      ['Ik ben er _.', "I'm _ it.", 'blij mee=happy with; trots op=proud of; bang voor=scared of; boos over=angry about; tevreden mee=satisfied with; *gek op=crazy about; *klaar mee=fed up with; klaar voor=ready for'],
      ['Ik heb er geen _.', 'I _ it.', "zin in=don't feel like; tijd voor=have no time for; probleem mee=have no problem with; last van=am not bothered by; spijt van=don't regret; *verstand van=know nothing about~verstand: understanding"],
      ['Kun je _?', 'Can you _?', 'er even naar kijken=take a look at it; erop letten=keep an eye on it; erover nadenken=think about it; ermee stoppen=stop doing it; erom lachen=laugh about it; *eraan wennen=get used to it; *ermee leven=live with it']] },
    { id: 'swap', name: 'Tomorrow I will…', lv: 'A2', g: 'Start with time or place: the verb stays second', r: 'o:1', p: [
      ['_ ga ik naar de markt.', "_ I'm going to the market.", 'Morgen=tomorrow; Vandaag=today; Zaterdag=on Saturday; Straks=later; Na het werk=after work; Misschien=maybe; *Overmorgen=the day after tomorrow; Elke week=every week'],
      ['Gisteren _.', 'Yesterday _.', 'was ik moe=I was tired; heb ik gekookt=I cooked; ben ik thuisgebleven=I stayed home; regende het=it rained; zag ik je broer=I saw your brother; werkte ik thuis=I worked from home; *had ik een sollicitatiegesprek=I had a job interview'],
      ['Dat _ ik al.', 'I already _ that.', 'weet=know; heb=have; dacht=thought; zag=saw; hoorde=heard; *snap=get~snappen: to get, understand; *vermoedde=suspected']] },
    { id: 'hoeven', name: 'No need to…', lv: 'A2', g: 'hoeven niet te, geen … te: the opposite of moeten', r: 'o:7', p: [
      ['Ik hoef vandaag niet te _.', "I don't have to _ today.", 'werken=work; koken=cook; rijden=drive; studeren=study; betalen=pay; wachten=wait; *sporten=work out; *strijken=iron'],
      ['Je hoeft geen _ mee te nemen.', "You don't need to bring _.", 'eten=any food; geld=any money; jas=a coat; cadeau=a present; stoelen=chairs; *handdoeken=towels; *slaapzak=a sleeping bag'],
      ['Hoef je morgen _?', 'Do you have to _ tomorrow?', 'te werken=work; naar school=go to school; vroeg op=get up early; naar kantoor=go to the office; te koken=cook; *naar de tandarts=go to the dentist; *op te passen=babysit~oppassen: babysit']] },
    { id: 'laten', name: 'Have it done', lv: 'B1', g: 'laten + infinitive: have something done, let someone', r: 'o:7', p: [
      ['Ik laat mijn _.', "I'm having my _.", 'haar knippen=hair cut; fiets repareren=bike repaired; auto wassen=car washed; ogen testen=eyes tested; *jas stomen=coat dry-cleaned; *huis schilderen=house painted; tanden nakijken=teeth checked'],
      ['Laat me even _.', 'Let me just _.', 'kijken=have a look; nadenken=think; helpen=help you; raden=guess; iets proberen=try something; betalen=pay; *uitpraten=finish~uitpraten: finish what you are saying'],
      ['Kun je het me laten _?', 'Can you _?', "weten=let me know; zien=show me; horen=let me hear it; proeven=let me taste it; lezen=let me read it; *proberen=let me try it"]] },
    { id: 'twoverbs', name: 'I always wanted to…', lv: 'B1', g: 'Two verbs in the past: heb willen doen, heb niet kunnen komen', r: 'o:8', p: [
      ['Ik heb het altijd al willen _.', "I've always wanted to _ it.", 'proberen=try; zien=see; leren=learn; doen=do; vragen=ask; lezen=read; *bezoeken=visit'],
      ['Ik heb niet kunnen _.', "I wasn't able to _.", 'slapen=sleep; komen=come; bellen=call; werken=work; betalen=pay; eten=eat; *inloggen=log in; *parkeren=park'],
      ['We hebben het moeten _.', 'We had to _.', 'betalen=pay for it; verkopen=sell it; doen=do it; repareren=repair it; opgeven=give it up; *afzeggen=call it off~afzeggen: cancel; *uitstellen=put it off~uitstellen: postpone']] },
    { id: 'zijnheb', name: 'I went, I did', lv: 'A2', g: 'Perfect with zijn (moving, changing, staying) or hebben', r: 'o:6', p: [
      ['Ik ben gisteren _.', 'Yesterday I _.', 'thuisgebleven=stayed home; vroeg vertrokken=left early; gevallen=fell; laat thuisgekomen=got home late; naar Gent gefietst=cycled to Ghent; gestopt met roken=quit smoking; *verhuisd=moved house; *ziek geworden=got ill'],
      ['Hoe laat ben je _?', 'What time did you _?', 'aangekomen=arrive; vertrokken=leave; opgestaan=get up; thuisgekomen=get home; begonnen=start; gaan slapen=go to bed; *weggegaan=head off'],
      ['We hebben _ en zijn toen naar huis gegaan.', 'We _ and then went home.', 'gegeten=ate; gedanst=danced; gezwommen=swam; gewandeld=went for a walk; koffie gedronken=had coffee; gewinkeld=went shopping; *afgerekend=settled the bill']] },
    { id: 'vowels', name: 'Understood, drank', lv: 'B1', g: 'Vowel shifts: ij → e (begrepen), i → o (gedronken)', r: 't', p: [
      ['Ik heb het nooit _.', "I've never _ it.", 'begrepen=understood; gekregen=got; geschreven=written; bewezen=proved~bewijzen: prove; *vergeleken=compared; *vermeden=avoided~vermijden: avoid'],
      ['Wie heeft _?', 'Who _?', 'gewonnen=won; mijn koffie gedronken=drank my coffee; de sleutels gevonden=found the keys; dit liedje gezongen=sang this song; *het hardst gezwommen=swam the fastest; *de wijn ingeschonken=poured the wine~inschenken: to pour']] },
    { id: 'diedat', name: 'The one that…', lv: 'B1', g: 'die for de words and plurals, dat for het words; verb goes last', r: 'o:15', p: [
      ['Dat is de man die _.', "That's the man who _.", 'hier woont=lives here; me geholpen heeft=helped me; altijd zingt=always sings; mijn fiets gerepareerd heeft=fixed my bike; de bakkerij heeft=owns the bakery; *naast ons woont=lives next door; *op de markt staat=has a stall at the market'],
      ['Dit is het boek dat _.', 'This is the book _.', "ik gekocht heb=I bought; ik nu lees=I'm reading now; je me gaf=you gave me; iedereen leest=everyone is reading; mijn vader schreef=my father wrote; *ik al jaren zoek=I've been looking for for years; *net uitgekomen is=that just came out"],
      ['Waar is _1 _2 ik gisteren gekocht heb?', 'Where is _1 _2 I bought yesterday?', 'de jas/die=the coat/that; het brood/dat=the bread/that; de kaas/die=the cheese/that; het boek/dat=the book/that; het cadeau/dat=the present/that; de lamp/die=the lamp/that; *het tijdschrift/dat=the magazine/that']] },
    { id: 'toenals', name: 'When: toen or als', lv: 'B1', g: 'toen = one time in the past; als = whenever, or in the future', r: 'o:12', p: [
      ['Toen ik binnenkwam, _.', 'When I came in, _.', 'was iedereen stil=everyone was quiet; rook het naar koffie=it smelled of coffee; stond het eten klaar=dinner was ready; ging de telefoon=the phone rang; zag ik het meteen=I saw it right away; *sliep de kat op de bank=the cat was asleep on the sofa; *was er niemand thuis=nobody was home'],
      ['Als het regent, _.', 'When it rains, _.', 'blijf ik thuis=I stay home; neem ik de bus=I take the bus; lees ik een boek=I read a book; pak ik een paraplu=I grab an umbrella; kijken we een film=we watch a film; *wordt het druk in de trein=the train gets busy; *wordt de hond gek=the dog goes crazy'],
      ['Bel me als je _.', 'Call me when you _.', 'thuis bent=are home; klaar bent=are done; er bent=are there; tijd hebt=have time; wakker bent=are awake; *het weet=know; *geland bent=have landed']] }] }
];

/* ---- Parsing ---- */
const EW_SECS = [];
for (const T of EW) for (const s of T.s) {
  s.topic = T.t;
  s.pats = s.p.map(([nl, en, fills], i) => ({
    key: s.id + ':' + i, nl, en, slots: (nl.match(/_\d?/g) || []).length,
    fills: fills.split(';').map(x => x.trim()).filter(Boolean).map(f => {
      const stretch = f[0] === '*'; if (stretch) f = f.slice(1);
      const [l, r0] = f.split('='); const [r, note] = (r0 || '').split('~');
      return { w: l.split('/').map(x => x.trim()), gl: r.split('/').map(x => x.trim()), note: note ? note.trim() : '', stretch };
    })
  }));
  EW_SECS.push(s);
}
const ewFill = (tpl, parts) => parts.length === 1 ? tpl.replace('_', parts[0]) : tpl.replace(/_(\d)/g, (_, n) => parts[n - 1]);
const ewNl = (p, f) => ewFill(p.nl, f.w);
const ewEn = (p, f) => { const s = ewFill(p.en, f.gl); return s[0].toUpperCase() + s.slice(1); };
const ewFrame = (p) => p.nl.replace(/_\d?/g, '…');
const ewEnFrame = (p) => p.en.replace(/_\d?/g, '…').replace(/…\./g, '…');

/* ---- State ---- */
let ewProg = lsGet('woordje.ew', {});            // pattern key → { best, n, stuck, at }
let ewSeen = new Set(lsGet('woordje.ewSeen', [])); // stretch words already met
let ewSavedMap = lsGet('woordje.ewSaved', {});    // sentence → English
function ewSaveStars() { lsSet('woordje.ewSaved', ewSavedMap); }
function ewStar(nl, en) { if (nl in ewSavedMap) delete ewSavedMap[nl]; else { ewSavedMap[nl] = en; toast('Saved ★ It joins your daily review.'); } ewSaveStars(); if (window.updateDue) updateDue(); return nl in ewSavedMap; }
const ewStuck = (s) => s.pats.filter(p => ewProg[p.key] && ewProg[p.key].stuck).length;
const ewTotals = () => ({ stuck: Object.values(ewProg).filter(x => x.stuck).length, words: ewSeen.size, pats: EW_SECS.reduce((n, s) => n + s.pats.length, 0) });
const ew = { sec: null, pat: null, step: 'home', order: [], r: 0, said: 0, turn: null, turnOk: false, rec: null };

/* ---- Speech ---- */
function ewListen(btn, answer, cb) {
  if (ew.rec) { ew.rec.stop(); return; }
  const rec = new SR(); ew.rec = rec; rec.lang = 'nl-NL'; rec.maxAlternatives = 5; rec.interimResults = false;
  let got = null; btn.classList.add('on');
  rec.onresult = (e) => { got = Array.from(e.results[e.results.length - 1]).map(a => a.transcript); };
  rec.onerror = (e) => { const m = { 'not-allowed': 'Microphone blocked. Say it aloud and tap “I said it”.', network: 'Speech recognition needs internet. Say it aloud and tap “I said it”.', 'no-speech': "I didn't hear anything. Try again." }[e.error]; if (m) toast(m); };
  rec.onend = () => { ew.rec = null; btn.classList.remove('on'); if (got) cb(mtGrade(got, answer)); };
  try { rec.start(); } catch { ew.rec = null; btn.classList.remove('on'); toast('Could not start the microphone.'); }
}
function ewStopRec() { if (ew.rec) { try { ew.rec.abort(); } catch {} ew.rec = null; } }

/* ---- Rendering ---- */
const EW_ICON = '<svg class="icon" viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';
const RELOAD = '<svg class="icon" viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>';
function ewBody() { const b = $('#ewBody'); b.textContent = ''; window.scrollTo(0, 0); return b; }
function ewTitle(t) { $('#ewTitle').textContent = t; }

function openEw(id) { ewStopRec(); show('ew'); if (id) ewSection(id); else ewHome(); }
function ewHome() {
  ew.step = 'home'; ewTitle('Earworms');
  const box = ewBody(), t = ewTotals();
  box.append(mtEl('p', 'grule', 'Say a sentence pattern until its rhythm sticks. The blank changes every round, so new words arrive inside a sentence you already know. Tap a blank to see what it means.'));
  const st = mtEl('div', 'mestats');
  for (const [n, l] of [[t.stuck + ' / ' + t.pats, 'patterns stuck'], [t.words, 'new words met'], [(window.streak ? streak() : 0) || '–', 'day streak']]) { const d = mtEl('div', 'mestat'); d.append(mtEl('b', null, String(n)), mtEl('span', null, l)); st.append(d); }
  box.append(st);
  const L = window.userLevel ? LEVELS.indexOf(userLevel()) : 3;
  let num = 0;
  for (const T of EW) {
    const h = mtEl('div', 'ewtgrp'); h.append(mtEl('b', null, T.t), mtEl('span', null, T.s.length + (T.s.length === 1 ? ' section' : ' sections'))); box.append(h);
    for (const s of T.s) {
      num++;
      const b = mtEl('button', 'ewsec' + (LEVELS.indexOf(s.lv) > L + 1 ? ' later' : ''));
      const tw = mtEl('span', 'tw'); const nm = mtEl('b', null, s.name); nm.append(lvlTag(s.lv));
      const dots = mtEl('span', 'ewdots'); s.pats.forEach(p => dots.append(mtEl('i', ewProg[p.key] && ewProg[p.key].stuck ? 'f' : null)));
      tw.append(nm, mtEl('small', null, s.g), dots);
      b.append(mtEl('span', 'ewnum', String(num)), tw); b.insertAdjacentHTML('beforeend', CHEV);
      b.onclick = () => ewSection(s.id); box.append(b);
    }
  }
}
function ewSection(id) {
  const s = EW_SECS.find(x => x.id === id); if (!s) return ewHome();
  ew.step = 'sec'; ew.sec = s; ewTitle(s.name);
  const box = ewBody();
  if (s.r && typeof refInfo === 'function') {
    const g = mtEl('button', 'ewgram'); g.append(mtEl('span', null, '📘'));
    const t = mtEl('span'); t.append(mtEl('b', null, s.g + '. '), document.createTextNode('Open the grammar card →')); g.append(t);
    g.onclick = () => navOpen(() => openRef(s.r)); box.append(g);
  } else box.append(mtEl('p', 'grule', s.g));
  let first = null;
  s.pats.forEach((p, i) => {
    const pr = ewProg[p.key], b = mtEl('button', 'ewpat');
    const fr = mtEl('div', 'fr'); ewFrameEl(fr, p); b.append(fr);
    b.append(mtEl('div', 'en', ewEnFrame(p)));
    const meta = mtEl('div', 'meta'); meta.append(mtEl('span', null, p.fills.length + ' words · ' + p.fills.filter(f => f.stretch).length + ' new'));
    meta.append(mtEl('span', pr && pr.stuck ? 'ok' : null, pr ? (pr.stuck ? '✓ Stuck' : 'Best ' + pr.best + ' / ' + pr.n) : 'Not started'));
    b.append(meta); b.onclick = () => ewStart(s, i); box.append(b);
    if (first == null && !(pr && pr.stuck)) first = i;
  });
  const go = mtEl('button', 'btn primary', first == null ? 'Practise again' : 'Start: ' + ewFrame(s.pats[first]));
  go.onclick = () => ewStart(s, first == null ? Math.floor(Math.random() * s.pats.length) : first); box.append(go);
}
function ewFrameEl(el, p, filled, onSlot) {
  const parts = p.nl.split(/(_\d?)/);
  for (const part of parts) {
    if (!/^_\d?$/.test(part)) { if (part) el.append(document.createTextNode(part)); continue; }
    const k = part.length > 1 ? +part[1] - 1 : 0;
    if (!filled) { el.append(mtEl('span', 'ewgap')); continue; }
    const isNew = filled.stretch && !ewSeen.has(filled.w.join('/'));
    const b = mtEl('button', 'ewslot' + (isNew ? ' nw' : ''), filled.w[k]);
    b.setAttribute('aria-label', filled.w[k] + ': tap for meaning'); b.onclick = () => onSlot && onSlot(k, b);
    el.append(b);
  }
}
function ewSteps(n) { const s = mtEl('div', 'ewsteps'); for (let i = 0; i < 4; i++) s.append(mtEl('i', i < n ? 'f' : null)); return s; }
function ewBeat(p) {
  const b = mtEl('div', 'ewbeat');
  for (const w of p.nl.replace(/[.,!?]/g, '').split(/\s+/)) b.append(mtEl('i', /^_\d?$/.test(w) ? 'gp' : w.length > 4 ? 'big' : null));
  return b;
}

function ewStart(s, i) {
  ewStopRec();
  const p = s.pats[i]; ew.sec = s; ew.pat = p;
  const fills = lkShuf(p.fills);
  // Mostly known words: stretch words that are still new are spread out, never two in a row.
  const known = fills.filter(f => !f.stretch || ewSeen.has(f.w.join('/'))), fresh = fills.filter(f => f.stretch && !ewSeen.has(f.w.join('/')));
  ew.turn = (known.length > 3 ? known : fills).slice(-1)[0];
  const rest = fills.filter(f => f !== ew.turn);
  const k2 = rest.filter(f => !fresh.includes(f)), f2 = rest.filter(f => fresh.includes(f));
  const order = []; while (k2.length || f2.length) { if (k2.length) order.push(k2.shift()); if (k2.length) order.push(k2.shift()); if (f2.length) order.push(f2.shift()); }
  ew.order = order.slice(0, 8); ew.r = 0; ew.said = 0; ew.turnOk = false;
  ewListenStep();
}
function ewHead(box, step, label) {
  ewTitle(ewFrame(ew.pat));
  box.append(ewSteps(step));
  const c = mtEl('div', 'ewcard'); c.append(mtEl('div', 'eyebrow', label)); box.append(c); return c;
}
function ewListenStep() {
  ew.step = 'listen';
  const box = ewBody(), c = ewHead(box, 1, 'Step 1 · Hear the rhythm');
  const fr = mtEl('div', 'ewfr'); ewFrameEl(fr, ew.pat); c.append(fr, mtEl('div', 'ewen', ewEnFrame(ew.pat)));
  c.append(ewBeat(ew.pat), mtEl('p', 'grule mtsmall', 'Listen, then say the frame out loud two or three times, humming the blank. Feel the beat.'));
  const ctrl = mtEl('div', 'ewctrl'); const sp = mtEl('button', 'ewround'); sp.innerHTML = SPK; sp.setAttribute('aria-label', 'Hear the frame');
  sp.onclick = () => speakNl(ewFrame(ew.pat)); ctrl.append(sp); c.append(ctrl);
  const go = mtEl('button', 'btn primary', 'Got the rhythm · start swapping'); go.onclick = () => ewSwap(); box.append(go);
  setTimeout(() => { if (ew.step === 'listen') speakQuiet(ewFrame(ew.pat)); }, 250);
}
function ewSwap() {
  ew.step = 'swap'; ewStopRec();
  const f = ew.order[ew.r]; if (!f) return ewTurn();
  const nl = ewNl(ew.pat, f), en = ewEn(ew.pat, f);
  const box = ewBody(), c = ewHead(box, 2, 'Step 2 · Swap ' + (ew.r + 1) + ' / ' + ew.order.length + ' · say it out loud');
  const fr = mtEl('div', 'ewfr'), pop = mtEl('div', 'ewpop'); pop.hidden = true;
  ewFrameEl(fr, ew.pat, f, (k) => {
    if (!pop.hidden && pop.dataset.k == k) { pop.hidden = true; return; }
    pop.dataset.k = k; pop.textContent = '';
    const t = mtEl('div'); t.append(mtEl('b', null, f.w[k]), mtEl('span', null, f.gl[k] + (f.note ? ' · ' + f.note : '')));
    const st = mtEl('button', 'ewstar', ew.saved(nl) ? '★' : '☆'); st.setAttribute('aria-label', 'Save this sentence');
    st.onclick = () => { st.textContent = ewStar(nl, en) ? '★' : '☆'; };
    pop.append(t, st); pop.hidden = false; speakQuiet(f.w[k]);
  });
  c.append(fr, mtEl('div', 'ewen', en), pop, ewBeat(ew.pat));
  if (f.stretch) ewSeen.add(f.w.join('/')), lsSet('woordje.ewSeen', [...ewSeen]);
  const verdict = mtEl('div', 'ewverdict');
  let counted = false; const count = () => { if (!counted) { counted = true; ew.said++; } };
  const ctrl = mtEl('div', 'ewctrl');
  const sp = mtEl('button', 'ewround'); sp.innerHTML = SPK; sp.setAttribute('aria-label', 'Hear it'); sp.onclick = () => speakNl(nl);
  const mic = mtEl('button', 'ewround ewmic');
  if (SR) {
    mic.innerHTML = MIC; mic.setAttribute('aria-label', 'Say it');
    mic.onclick = () => ewListen(mic, nl, (g) => {
      verdict.className = 'ewverdict ' + g.level;
      verdict.textContent = g.level === 'ok' ? '✓ Goed zo! Same rhythm, new word.' : g.level === 'close' ? '≈ Almost. I heard: “' + g.said + '”' : '✗ I heard: “' + g.said + '”. Listen and try again.';
      if (g.level !== 'off') count();
    });
  } else { mic.textContent = 'I said it'; mic.classList.add('txt'); mic.onclick = () => { count(); verdict.className = 'ewverdict ok'; verdict.textContent = '✓ Nice. Next one.'; }; }
  const nx = mtEl('button', 'ewround'); nx.innerHTML = RELOAD; nx.setAttribute('aria-label', 'Next word');
  nx.onclick = () => { ew.r++; ewSwap(); };
  ctrl.append(sp, mic, nx); c.append(ctrl, verdict);
  const mix = mtEl('div', 'ewmix'); ew.order.forEach((x, i) => mix.append(mtEl('span', i === ew.r ? (x.stretch ? 'nw' : 'on') : i < ew.r ? 'dn' : null, x.w.join(' … ')))); c.append(mix);
  box.append(mtEl('p', 'grule mtsmall ewhint', 'Tap the coloured blank for its meaning. Orange = a new word. ☆ saves the sentence to your daily review.'));
  setTimeout(() => { if (ew.step === 'swap' && ew.order[ew.r] === f) speakQuiet(nl); }, 200);
}
ew.saved = (nl) => nl in ewSavedMap;
function ewTurn() {
  ew.step = 'turn'; ewStopRec();
  const f = ew.turn, nl = ewNl(ew.pat, f), en = ewEn(ew.pat, f);
  const box = ewBody(), c = ewHead(box, 3, 'Step 3 · Your turn');
  const fr = mtEl('div', 'ewfr'); ewFrameEl(fr, ew.pat); c.append(fr, mtEl('div', 'ewen', 'Say: “' + en + '”'));
  const label = (x) => x.w.join(' … ');
  const opts = lkShuf([f, ...lkShuf(ew.pat.fills.filter(x => x !== f)).slice(0, 3)]);
  const ch = mtEl('div', 'ewchoices'), fb = mtEl('div', 'ewverdict');
  const finish = (good, how) => {
    ch.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.textContent === label(f)) b.setAttribute('aria-pressed', 'true'); });
    ew.turnOk = good; fb.className = 'ewverdict ' + (good ? 'ok' : 'off');
    fb.textContent = (good ? '✓ ' : '✗ ') + (how || '') ; fr.textContent = ''; ewFrameEl(fr, ew.pat, f, () => {}); speakQuiet(nl);
    const nx = mtEl('button', 'btn primary', 'See how you did'); nx.onclick = ewDone; box.append(nx);
  };
  for (const o of opts) { const b = mtEl('button', 'chip', label(o)); b.onclick = () => { if (o !== f) b.style.cssText = 'border-color:#C8372D;color:#C8372D;text-decoration:line-through'; finish(o === f, o === f ? 'Right: ' + nl : 'It\'s: ' + nl); }; ch.append(b); }
  c.append(ch);
  if (SR) {
    const ctrl = mtEl('div', 'ewctrl'), mic = mtEl('button', 'ewround ewmic'); mic.innerHTML = MIC; mic.setAttribute('aria-label', 'Say the whole sentence');
    mic.onclick = () => ewListen(mic, nl, (g) => { if (g.level !== 'off') finish(true, 'You said it: ' + nl); else { fb.className = 'ewverdict off'; fb.textContent = 'I heard “' + g.said + '”. Try again, or pick a word.'; } });
    ctrl.append(mic); c.append(mtEl('p', 'grule mtsmall', 'Pick the word, or say the whole sentence.'), ctrl);
  }
  c.append(fb);
}
function ewDone() {
  ew.step = 'done'; ewStopRec();
  const p = ew.pat, n = ew.order.length + 1, got = ew.said + (ew.turnOk ? 1 : 0);
  const stuck = ew.turnOk && got >= Math.ceil(n * 0.75);
  const prev = ewProg[p.key] || {};
  ewProg[p.key] = { n, best: Math.max(prev.best || 0, got), stuck: !!(prev.stuck || stuck), at: Date.now() }; lsSet('woordje.ew', ewProg);
  if (window.dayMark) dayMark();
  const box = ewBody(); ewTitle(ew.sec.name);
  const c = mtEl('div', 'ewcard');
  c.append(mtEl('div', 'eyebrow', stuck ? 'Pattern stuck 🎵' : 'Round done'), mtEl('div', 'ewbig', got + ' / ' + n), mtEl('div', 'ewfr sm', ewFrame(p)), mtEl('div', 'ewen', ewEnFrame(p)));
  c.append(mtEl('p', 'grule mtsmall', stuck ? 'Lekker! Say it once more on your way out the door.' : 'Get 3 out of 4 rounds, plus your turn, to make it stick. Same rhythm, new words next time.'));
  box.append(c);
  box.append(mtEl('div', 'svh', 'Words in this pattern'));
  const wl = mtEl('div', 'ewwords');
  for (const f of [...ew.order, ew.turn]) {
    const nl = ewNl(p, f), en = ewEn(p, f), r = mtEl('div', 'ewword');
    const w = mtEl('button', 'tx'); w.append(mtEl('b', null, f.w.join(' … ')), mtEl('span', null, f.gl.join(' … ') + (f.note ? ' · ' + f.note : ''))); w.onclick = () => speakNl(nl);
    r.append(w); if (f.stretch) r.append(mtEl('em', null, 'NEW'));
    const st = mtEl('button', 'ewstar', ew.saved(nl) ? '★' : '☆'); st.setAttribute('aria-label', 'Save: ' + nl); st.onclick = () => { st.textContent = ewStar(nl, en) ? '★' : '☆'; };
    r.append(st); wl.append(r);
  }
  box.append(wl);
  const i = ew.sec.pats.indexOf(p), nextI = ew.sec.pats.findIndex((x, j) => j > i && !(ewProg[x.key] && ewProg[x.key].stuck));
  if (nextI >= 0) { const nb = mtEl('button', 'btn primary', 'Next: ' + ewFrame(ew.sec.pats[nextI])); nb.onclick = () => ewStart(ew.sec, nextI); box.append(nb); }
  const ag = mtEl('button', 'btn', 'Again, with new order'); ag.onclick = () => ewStart(ew.sec, i); box.append(ag);
  const bk = mtEl('button', 'btn', 'Back to ' + ew.sec.name); bk.onclick = () => ewSection(ew.sec.id); box.append(bk);
  if (stuck) cheer(c);
}
$('#ewBack').onclick = () => {
  ewStopRec();
  if (ew.step === 'home') show('home');
  else if (ew.step === 'sec') ewHome();
  else ewSection(ew.sec.id);
};
