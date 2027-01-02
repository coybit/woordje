'use strict';
/* Easily confused words: very common words that are close in meaning, in groups.
   "# Heading" starts a part of the menu.
   "## id|icon|Title|level|the words, for the menu|how to tell them apart" starts a group.
   "word|English|when to use it|example = English|example = English": one word, with [the word] marked in the example.
   "~ sentence = meaning": the same sentence with a different word, so you see what changes.
   "? sentence with ___|right word|wrong, wrong|English|why": a question. The English must leave only one right answer, and the wrong words must really be wrong. */
window.CONFUSED_DATA = `
# Small words
## just|👌|Just|A2|even, net, pas, maar, gewoon|English uses "just" for all five. Ask what you mean: for a moment, a moment ago, later than expected, only this much, or simply.
even|for a moment|It won't take long. It also makes a request friendlier.|Ik ga [even] naar buiten. = I'm just going outside for a bit.|Kun je me [even] helpen? = Could you help me for a second?
net|a moment ago|It has only just happened. It can also mean "exactly".|Ik heb [net] gegeten. = I've just eaten.|Ze is [net] haar moeder. = She's just like her mother.
pas|only, not until|Less, later or more recent than you would expect.|Hij is [pas] drie. = He's only three.|De winkel gaat [pas] om tien uur open. = The shop doesn't open until ten.
maar|only; go ahead|The amount is small. In an order, it is a friendly invitation.|Ik heb [maar] vijf minuten. = I only have five minutes.|Ga [maar] zitten. = Go ahead, have a seat.
gewoon|simply|There is nothing special or difficult about it.|Vraag het [gewoon]. = Just ask.|Ik ga [gewoon] met de fiets. = I'm just going by bike.
~ Ik ben [net] thuis. = I got home a moment ago.
~ Ik ben [even] thuis. = I'm home for a short while.
~ Ik ben [pas] om acht uur thuis. = I won't be home until eight.
~ Ik ben [maar] een uurtje thuis. = I'm only home for an hour.
~ Ik ben [gewoon] thuis. = I'm simply at home, nothing special.
? Wacht ___, ik pak mijn jas.|even|net, pas|Wait a second, I'm getting my coat.|It won't take long: even.
? De trein is ___ vertrokken.|net|maar, even|The train left a moment ago.|A moment ago: net.
? Ik ben ___ om elf uur thuis.|pas|even, gewoon|I won't be home until eleven.|Later than you would expect: pas.
? Het kost ___ twee euro.|maar|even, net|It's only two euros.|A small amount: maar.
? Doe ___ normaal!|gewoon|pas, net|Just act normal!|Simply, nothing special: gewoon.
## only|☝️|Only|A2|alleen, maar, pas, slechts, enige|Maar is about a small number, pas about "so far", and alleen shuts out everything else.
alleen|only, nothing else; alone|It shuts out everything else. On its own it means alone.|Ik drink [alleen] water. = I only drink water.|Ze woont [alleen]. = She lives alone.
maar|only (a small amount)|The number is small.|Er waren [maar] drie mensen. = There were only three people.
pas|only (so far)|The number will still go up.|Het is [pas] negen uur. = It's only nine o'clock.|Ik heb [pas] tien bladzijdes gelezen. = I've only read ten pages so far.
slechts|only (formal)|The same as maar, for news and letters.|[Slechts] tien procent is het ermee eens. = Only ten percent agree.
enige|the only one|Before a noun, or with die.|Dit is de [enige] sleutel. = This is the only key.|Jij bent de [enige] die het weet. = You're the only one who knows.
~ Ik heb [maar] één boek gelezen. = I read just one book, and that isn't much.
~ Ik heb [pas] één boek gelezen. = I've read one book so far, more will follow.
~ Ik heb [alleen] het boek gelezen. = I only read the book, I didn't see the film.
? Ik eet ___ groente, geen vlees.|alleen|pas, enige|I only eat vegetables, no meat.|Nothing else: alleen.
? Het duurt ___ vijf minuten.|maar|alleen, enige|It only takes five minutes.|A small amount: maar.
? Mijn zoon is ___ twee.|pas|alleen, enige|My son is only two.|He will get older, so the number goes up: pas.
? Zij is de ___ die Farsi spreekt.|enige|alleen, maar|She's the only one who speaks Farsi.|After de, it has to be enige.
## again|🔁|Again|A2|weer, alweer, opnieuw, nog een keer|Weer is the normal one. The others add something: so soon, from the start, or one more time.
weer|again; back|It happens once more, or things are back to how they were.|Het regent [weer]. = It's raining again.|De lift doet het [weer]. = The lift is working again.
alweer|again, already|It is sooner than expected, or you've had enough of it.|Ben je [alweer] ziek? = Are you ill again?|Het is [alweer] vrijdag. = It's Friday already.
opnieuw|again, from the start|You do it over.|We moeten [opnieuw] beginnen. = We have to start over.
nog een keer|one more time|You repeat it once.|Kun je dat [nog een keer] zeggen? = Could you say that one more time?
~ Hij belt [weer]. = He's calling again.
~ Hij belt [alweer]. = He's calling again, and so soon!
~ Hij belt [nog een keer]. = He calls one more time.
? Mijn telefoon doet het ___!|weer|opnieuw, nog een keer|My phone is working again!|Back to how it was: weer.
? Alles is weg, ik moet ___ beginnen.|opnieuw|alweer, nog|Everything is gone, I have to start over.|From the start: opnieuw.
? Mag ik het ___ proberen?|nog een keer|alweer, al|Can I try one more time?|One more time: nog een keer.
## still|⏳|Still and already|A2|nog, nog steeds, al, niet meer|Nog means it isn't over, al means it has started, and niet meer means it has stopped.
nog|still, yet|It isn't over. With niet: not yet.|Slaapt hij [nog]? = Is he still asleep?|Ik ben [nog] niet klaar. = I'm not ready yet.
nog steeds|still (stronger)|It lasts longer than you would expect.|Het regent [nog steeds]. = It's still raining.
al|already; for|It is sooner than expected. With a period: for, since then.|Ben je er [al]? = Are you there already?|Ik woon hier [al] vijf jaar. = I've lived here for five years.
niet meer|no longer|It has stopped. This is the opposite of nog.|Ik rook [niet meer]. = I don't smoke any more.
nog maar|only … left|There is little left.|Ik heb [nog maar] vijf euro. = I only have five euros left.
~ De winkel is [nog niet] open. = The shop isn't open yet.
~ De winkel is [al] open. = The shop is open already.
~ De winkel is [nog] open. = The shop is still open.
~ De winkel is [niet meer] open. = The shop isn't open any more.
? Het is zes uur en hij is ___ wakker.|al|niet meer, nog steeds|It's six in the morning and he's awake already.|Sooner than expected: al.
? Na al die jaren woont ze ___ in Delft.|nog steeds|al, niet meer|After all those years she still lives in Delft.|Longer than expected: nog steeds.
? Ik werk daar ___.|niet meer|nog, al|I don't work there any more.|It has stopped: niet meer.
## actually|🧐|Actually and really|A2|eigenlijk, echt, inderdaad, trouwens, juist|Eigenlijk corrects, echt insists, inderdaad agrees, trouwens adds, and juist turns it around.
eigenlijk|actually|The truth is a little different. In a question it shows friendly curiosity.|[Eigenlijk] heb ik geen zin. = Actually, I don't feel like it.|Wat doe je [eigenlijk] voor werk? = What do you actually do for work?
echt|really|It is true, or it is very much so.|Is dat [echt] gebeurd? = Did that really happen?|Het was [echt] leuk. = It was really fun.
inderdaad|indeed|You agree with what was said.|Dat is [inderdaad] duur. = You're right, that is expensive.
trouwens|by the way|You add something, or change the subject.|[Trouwens], heb je Lisa nog gezien? = By the way, have you seen Lisa?
juist|quite the opposite; exactly|It is not what someone expected.|Saai? Ik vind het [juist] leuk! = Boring? No, I actually like it!
~ Hij is [eigenlijk] kok. = He's actually a cook, but he does something else now.
~ Hij is [echt] kok. = He really is a cook, I'm not joking.
~ Hij is [inderdaad] kok. = He is a cook, you're right.
~ Hij is [trouwens] kok. = He's a cook, by the way.
? Koud, hè? Ja, ___!|inderdaad|eigenlijk, trouwens|Cold, isn't it? Yes, it is!|You agree: inderdaad.
? Ik heb ___ geen tijd, maar kom maar binnen.|eigenlijk|inderdaad, trouwens|I don't actually have time, but come in.|The truth is a bit different from what you do: eigenlijk.
? Leuk feest! Waar is Tim ___?|trouwens|inderdaad, juist|Great party! Where's Tim, by the way?|A new subject: trouwens.
## tone|🤗|Tone words|B1|toch, wel, hoor, eens|These have no fixed English word. They tell the listener how you mean it.
toch|right?; anyway|You expect a yes, or it happens in spite of something.|Je komt [toch]? = You're coming, right?|Het regende, maar we gingen [toch]. = It was raining, but we went anyway.
wel|do, am, is (not "not")|The opposite of niet. It also reassures.|Ik vind het [wel] leuk. = I do like it.|Het komt [wel] goed. = It'll be fine.
hoor|don't worry|It goes at the end and sounds friendly.|Geen probleem, [hoor]. = No problem at all.
eens|some time; just|It makes an order or an idea lighter.|Kijk [eens]! = Just look at this!
~ Kom [eens] langs. = Come by some time.
~ Kom [even] langs. = Pop in for a minute.
~ Kom [maar] langs. = Sure, feel free to come by.
~ Kom [toch] langs! = Oh, do come by!
? Jij houdt niet van kaas? Ik ___!|wel|hoor, eens|You don't like cheese? I do!|The opposite of niet: wel.
? Ik was moe, maar ik ging ___.|toch|eens, hoor|I was tired, but I went anyway.|In spite of something: toch.
? Het geeft niet, ___.|hoor|eens, wel|It doesn't matter, don't worry.|At the end, friendly and reassuring: hoor.
## also|➕|Also and even|A2|ook, zelfs, bovendien, verder|Ook adds one more, zelfs adds a surprise, and bovendien adds another reason.
ook|also, too|One more of the same. With niet: not either.|Ik kom [ook]. = I'm coming too.|Ik weet het [ook] niet. = I don't know either.
zelfs|even|It is surprising. Don't mix it up with even, which means "for a moment".|[Zelfs] mijn oma danste mee. = Even my grandma joined the dancing.
bovendien|besides, what's more|It adds another reason.|Het is ver, en [bovendien] regent het. = It's far, and besides, it's raining.
verder|else, apart from that|The rest.|[Verder] nog iets? = Anything else?
~ [Ook] Tim was er. = Tim was there too.
~ [Zelfs] Tim was er. = Even Tim was there, and nobody expected him.
? ___ de baas moest lachen.|Zelfs|Even, Bovendien|Even the boss had to laugh.|A surprise: zelfs. The Dutch word even means "for a moment".
? Het is te klein en ___ veel te duur.|bovendien|zelfs, verder|It's too small, and what's more, far too expensive.|Another reason: bovendien.
? Ik heb hem ___ niet gezien.|ook|bovendien, verder|I didn't see him either.|Not either: ook niet.
## another|🍪|Another|A2|nog een, een andere, anders|English "another" can mean one more or a different one. Dutch makes you choose.
nog een|another, one more|You get an extra one.|Wil je [nog een] koekje? = Would you like another biscuit?
een andere|another, a different one|You swap it. With a het-word: een ander boek.|Ik zoek [een andere] baan. = I'm looking for another job.
anders|different; or else|It follows a verb, or iets and niets. At the start: otherwise.|Ik wil iets [anders]. = I want something else.|Schiet op, [anders] missen we de trein. = Hurry up, or we'll miss the train.
~ Ik wil [nog een] tas. = I want one more bag.
~ Ik wil [een andere] tas. = I want a different bag.
? Heerlijk! Mag ik ___ kopje?|nog een|een andere, anders|Delicious! Can I have one more cup?|An extra one: nog een.
? Deze kamer is te klein. Heeft u ___ kamer?|een andere|nog een, anders|This room is too small. Do you have a different one?|Swapping it: een andere.
? Hij is heel ___ dan zijn broer.|anders|een andere, nog een|He's very different from his brother.|After the verb: anders.
# Time
## then|🕰️|Then and when|A2|dan, toen, als, wanneer|Toen is the past. Dan and als are now, always or later. Wanneer asks the question.
dan|then|Later, or "in that case".|Eerst eten we, [dan] gaan we weg. = First we eat, then we leave.|Als het regent, [dan] blijf ik thuis. = If it rains, I'll stay home.
toen|then; when|The past, one time or one period.|[Toen] woonde ik in Utrecht. = I lived in Utrecht then.|[Toen] ik thuiskwam, sliep hij. = When I got home, he was asleep.
als|when; if|Every time, or later, or maybe.|[Als] ik thuiskom, zet ik thee. = When I get home, I make tea.|[Als] je wilt, help ik je. = If you like, I'll help you.
wanneer|when?|You ask for a time, or don't know it.|[Wanneer] kom je? = When are you coming?|Ik weet niet [wanneer] hij komt. = I don't know when he's coming.
~ [Toen] ik in Parijs was, regende het. = When I was in Paris, it rained. That one time.
~ [Als] ik in Parijs ben, regent het. = When I'm in Paris, it rains. Every time.
? ___ ik klein was, had ik een hond.|Toen|Als, Dan|When I was little, I had a dog.|The past: toen.
? Bel me ___ je thuis bent.|als|toen, dan|Call me when you're home.|Later, not in the past: als.
? Weet jij ___ de film begint?|wanneer|toen, dan|Do you know when the film starts?|You ask for a time: wanneer.
? Eerst werken, ___ koffie.|dan|toen, als|First work, then coffee.|What comes next: dan.
## soon|🏃|Soon|A2|meteen, zo, straks, later, binnenkort|These run from now to far away: meteen, zo, straks, binnenkort. Later can be any time.
meteen|right away|No waiting.|Ik kom [meteen]. = I'm coming right away.
zo|in a minute|Within a few minutes.|Ik ben [zo] terug. = I'll be right back.
straks|later today|In a while, but still today.|Tot [straks]! = See you later!
later|later|Any time after now, even years.|[Later] wil ik in Spanje wonen. = Later on, I want to live in Spain.
binnenkort|soon|In the coming days or weeks.|We gaan [binnenkort] verhuizen. = We're moving soon.
~ Ik bel je [meteen]. = I'll call you right now.
~ Ik bel je [zo]. = I'll call you in a few minutes.
~ Ik bel je [straks]. = I'll call you later today.
~ Ik bel je [binnenkort]. = I'll call you one of these days.
? Ze gaan ___ trouwen, over drie weken.|binnenkort|zo, straks|They're getting married soon, in three weeks.|Coming weeks: binnenkort.
? Momentje, ik kom ___.|zo|later, binnenkort|One moment, I'll be there in a minute.|Within minutes: zo.
? Ik bel je ___, na het avondeten.|straks|meteen, binnenkort|I'll call you later today, after dinner.|Still today: straks.
? Er is brand! Bel ___ 112!|meteen|straks, binnenkort|There's a fire! Call 112 right away!|No waiting: meteen.
## ago|⏪|Just now and recently|B1|net, daarnet, zojuist, pas, laatst|Net, daarnet and zojuist are minutes ago. Pas and laatst are days or weeks ago.
net|just now|A moment ago.|Hij is [net] weg. = He's just left.
daarnet|just now, a minute ago|A moment ago too, used like a time word.|Ik zag hem [daarnet] nog. = I saw him just a minute ago.
zojuist|just now (formal)|For news and announcements.|De trein is [zojuist] vertrokken. = The train has just left.
pas|recently|Days or weeks ago. Often with nog.|Ik heb haar [pas] nog gesproken. = I spoke to her only recently.
laatst|the other day|Days or weeks ago, when you tell a story.|[Laatst] zag ik Tom in de stad. = I saw Tom in town the other day.
~ Ik zag hem [daarnet]. = I saw him a minute ago.
~ Ik zag hem [pas] nog. = I saw him only recently.
~ Ik zag hem [laatst]. = I saw him the other day.
? ___ kwam ik mijn oude buurman tegen.|Laatst|Daarnet, Zojuist|The other day I ran into my old neighbour.|Days or weeks ago, in a story: laatst.
? Hij was hier ___ nog, zijn koffie is nog warm.|daarnet|laatst, later|He was here just a minute ago, his coffee is still warm.|Minutes ago: daarnet.
? Dames en heren, de koning is ___ aangekomen.|zojuist|laatst, later|Ladies and gentlemen, the king has just arrived.|A formal announcement: zojuist.
## often|📅|How often|A2|altijd, meestal, vaak, soms, steeds|From every time to now and then: altijd, meestal, vaak, soms. Steeds is different: it keeps happening or keeps growing.
altijd|always|Every time.|Hij is [altijd] te laat. = He's always late.
meestal|usually|Most of the time.|We eten [meestal] om zes uur. = We usually eat at six.
vaak|often|Many times.|Ik ga [vaak] naar de markt. = I often go to the market.
soms|sometimes|Now and then. Af en toe means the same.|[Soms] werk ik thuis. = Sometimes I work from home.
steeds|again and again; more and more|It keeps happening. With beter, kouder and so on: more and more.|Hij belt me [steeds]. = He keeps calling me.|Het wordt [steeds] kouder. = It's getting colder and colder.
~ Ze belt me [altijd] op zondag. = She always calls me on Sunday.
~ Ze belt me [meestal] op zondag. = She usually calls me on Sunday.
~ Ze belt me [steeds]. = She keeps calling me.
? Mijn Nederlands wordt ___ beter.|steeds|altijd, vaak|My Dutch is getting better and better.|More and more: steeds.
? Ik ontbijt ___ thuis, maar vandaag niet.|meestal|altijd, steeds|I usually have breakfast at home, but not today.|Most of the time: meestal.
? Hoe ___ sport je?|vaak|meestal, steeds|How often do you work out?|How often is always hoe vaak.
## ever|🌍|Ever and never|A2|ooit, weleens, nooit, een keer|Ooit is big: ever in your life, or one day. Weleens is small: now and then, or at least once.
ooit|ever; one day|Any time in your life, or far in the future.|Ben je [ooit] in Japan geweest? = Have you ever been to Japan?|[Ooit] koop ik een boot. = One day I'll buy a boat.
weleens|ever; now and then|At least once, for everyday things. Also written wel eens.|Eet je [weleens] vis? = Do you ever eat fish?|Ik ben daar [weleens] geweest. = I've been there before.
nooit|never|Not one time.|Ik eet [nooit] vlees. = I never eat meat.
een keer|once; some time|One time, in the past or in the future.|We moeten [een keer] afspreken. = We should meet up some time.
~ Ik ben er [weleens] geweest. = I've been there before.
~ Ik ben er [een keer] geweest. = I've been there once.
~ Ik ben er [nooit] geweest. = I've never been there.
? Kijk je ___ naar het nieuws?|weleens|een keer, later|Do you ever watch the news?|Now and then, something everyday: weleens.
? We moeten ___ samen koffie drinken.|een keer|nooit, steeds|We should have coffee together some time.|One time in the future: een keer.
? ___ word ik rijk!|Ooit|Nooit, Weleens|One day I'll be rich!|Far in the future: ooit.
# Linking words
## because|❓|Because|A2|want, omdat, doordat, vanwege, namelijk|Want and omdat mean the same, but omdat sends the verb to the end. Vanwege goes before a noun.
want|because|Normal word order after it. It never starts the sentence.|Ik blijf thuis, [want] ik ben ziek. = I'm staying home, because I'm ill.
omdat|because|The verb goes to the end. It answers waarom?|Ik blijf thuis [omdat] ik ziek ben. = I'm staying home because I'm ill.
doordat|because (a cause)|It just happened, nobody chose it. The verb goes to the end.|[Doordat] het vroor, was de weg glad. = Because it was freezing, the road was slippery.
vanwege|because of|Before a noun, not before a whole sentence.|We blijven binnen [vanwege] de regen. = We're staying inside because of the rain.
namelijk|you see|It explains what you just said. It never comes first.|Ik kan niet komen. Ik moet [namelijk] werken. = I can't come. I have to work, you see.
~ Ik ga weg, [want] ik ben moe. = I'm leaving, because I'm tired.
~ Ik ga weg [omdat] ik moe ben. = The same meaning, but the verb moves.
~ Ik ga weg. Ik ben [namelijk] moe. = I'm leaving. I'm tired, you see.
? Ik ga naar bed, ___ ik ben moe.|want|omdat, doordat|I'm going to bed, because I'm tired.|Ik ben moe is normal order, so it is want.
? Ik ga naar bed ___ ik moe ben.|omdat|want, namelijk|I'm going to bed because I'm tired.|The verb is at the end, so it is omdat.
? De wedstrijd gaat niet door ___ het weer.|vanwege|omdat, want|The match is off because of the weather.|Only a noun follows: vanwege.
## so|➡️|So|B1|dus, daarom, daardoor, zodat|Dus is your conclusion, daarom points to a reason, daardoor to a cause, and zodat to a goal or result.
dus|so|Your conclusion. Normal word order is fine after it.|Het regent, [dus] ik blijf thuis. = It's raining, so I'm staying home.
daarom|that's why|It points back to your reason. The verb comes next.|Ik ben ziek. [Daarom] blijf ik thuis. = I'm ill. That's why I'm staying home.
daardoor|because of that|The result just happened, nobody chose it.|De brug was open. [Daardoor] was ik te laat. = The bridge was open. That made me late.
zodat|so that|A goal or a result. The verb goes to the end.|Praat wat harder, [zodat] ik je kan horen. = Speak up a bit, so that I can hear you.
~ Ik was ziek. [Daarom] bleef ik thuis. = I was ill. That's why I chose to stay home.
~ Ik was ziek. [Daardoor] miste ik het feest. = I was ill. That made me miss the party.
? Ik heb honger, ___ ik ga koken.|dus|daarom, zodat|I'm hungry, so I'm going to cook.|Ik ga is normal order, so it is dus.
? Ze is jarig. ___ heeft ze taart gekocht.|Daarom|Zodat, Want|It's her birthday. That's why she bought cake.|It points to her reason: daarom.
? Schrijf het op, ___ je het niet vergeet.|zodat|daarom, daardoor|Write it down, so that you don't forget.|A goal, with the verb at the end: zodat.
## if|🔀|If, whether, that|A2|als, of, dat|If you can say "whether" in English, use of. Als is a condition and dat is a fact.
als|if, when|A condition.|[Als] het regent, nemen we de bus. = If it rains, we'll take the bus.
of|whether; or|The answer is yes or no. It also means "or".|Ik weet niet [of] hij komt. = I don't know if he's coming.|Koffie [of] thee? = Coffee or tea?
dat|that|A fact. English often drops "that", Dutch never does.|Ik denk [dat] hij komt. = I think he's coming.
~ Laat het weten [als] je komt. = Let me know if you're coming. Otherwise you don't need to say anything.
~ Laat het weten [of] je komt. = Let me know whether you're coming, yes or no.
~ Ik heb gezegd [dat] je komt. = I told them that you're coming.
? Weet jij ___ de winkel open is?|of|als, want|Do you know if the shop is open?|Whether, yes or no: of.
? ___ je tijd hebt, bel me dan even.|Als|Of, Dat|If you have time, give me a call.|A condition: als.
? Ik hoop ___ je snel beter bent.|dat|of, als|I hope you get well soon.|Dutch never drops dat.
# How much, how sure
## very|🌶️|Very and quite|A2|heel, erg, best, vrij, nogal, te|Heel and erg are strong. Best, vrij and nogal are weaker, and each has its own mood. Te is too much.
heel|very|The normal one in speech. Only before words like groot and mooi.|Het was [heel] lekker. = It was very tasty.
erg|very; very much|The same as heel, but it also works with a verb.|Het is [erg] koud. = It's very cold.|Ik mis je [erg]. = I miss you very much.
best|quite, pretty|More than you expected. It is not English "best".|Dat is [best] moeilijk. = That's quite difficult.
vrij|fairly|Neutral, less than heel.|Het is [vrij] rustig vandaag. = It's fairly quiet today.
nogal|rather|Often a little negative.|Hij is [nogal] koppig. = He's rather stubborn.
te|too|More than is good.|De soep is [te] heet. = The soup is too hot.
~ De film was [heel] lang. = The film was very long.
~ De film was [best] lang. = The film was pretty long, longer than I thought.
~ De film was [nogal] lang. = The film was rather long, and I didn't love that.
~ De film was [te] lang. = The film was too long.
? De thee is ___ heet, ik kan hem niet drinken.|te|best, vrij|The tea is too hot, I can't drink it.|More than is good: te.
? Ik verheug me er ___ op.|erg|heel, best|I'm looking forward to it very much.|With a verb only erg works, not heel.
? Je Nederlands is ___ goed!|best|te, nogal|Your Dutch is pretty good!|Better than expected, and positive: best.
## maybe|🎲|Maybe and surely|A2|misschien, wellicht, waarschijnlijk, vast, zeker|From unsure to sure: misschien, waarschijnlijk, vast, zeker. Vast is a strong guess, zeker is when you know.
misschien|maybe|It could go either way.|[Misschien] kom ik morgen. = Maybe I'll come tomorrow.
wellicht|perhaps (formal)|The same as misschien, for letters and emails.|[Wellicht] kunt u mij helpen. = Perhaps you can help me.
waarschijnlijk|probably|More likely than not.|Het gaat [waarschijnlijk] regenen. = It's probably going to rain.
vast|surely, I bet|A strong guess. Often with wel.|Je bent [vast] moe. = You must be tired.|Het komt [vast] wel goed. = I'm sure it'll be fine.
zeker|definitely, sure|You know it.|Ik kom [zeker]. = I'm definitely coming.|Weet je het [zeker]? = Are you sure?
~ Ze komt [misschien]. = Maybe she'll come.
~ Ze komt [waarschijnlijk]. = She'll probably come.
~ Ze komt [vast]. = I bet she'll come.
~ Ze komt [zeker]. = She's definitely coming.
? Weet je het ___?|zeker|vast, misschien|Are you sure?|Zeker weten is a fixed pair.
? Ik weet het nog niet. ___ ga ik mee.|Misschien|Zeker, Vast|I don't know yet. Maybe I'll come along.|Either way: misschien.
? Je hebt ___ honger na die lange reis.|vast|misschien, wellicht|You must be hungry after that long journey.|A strong guess: vast.
## all|🧺|All and every|A2|alle, alles, allemaal, iedereen, elke|Alle needs a noun, alles is things, iedereen is people, and allemaal comes after the verb.
alle|all|Before a plural noun.|[Alle] winkels zijn dicht. = All the shops are closed.
alles|everything|Things. It stands alone.|[Alles] is duur. = Everything is expensive.
allemaal|all|After the verb, for three or more. For two: allebei.|We gaan [allemaal]. = We're all going.
iedereen|everyone|People, with a singular verb.|[Iedereen] is er. = Everyone is here.
elke|every|Before a singular noun. With a het-word: elk huis. Iedere means the same.|Ik fiets [elke] dag. = I cycle every day.
~ [Alle] gasten zijn er. = All the guests are here.
~ De gasten zijn er [allemaal]. = The guests are all here.
~ [Iedereen] is er. = Everyone is here.
~ [Alles] is er. = Everything is here.
? ___ kinderen krijgen een ijsje.|Alle|Alles, Elke|All the children get an ice cream.|Before a plural noun: alle.
? Ik heb ___ opgegeten.|alles|alle, iedereen|I ate everything.|Things, standing alone: alles.
? Mijn zussen zijn ___ getrouwd.|allemaal|alle, iedereen|My sisters are all married.|After the verb: allemaal.
? Ik sport ___ week.|elke|alle, alles|I work out every week.|Before a singular noun: elke.
## least|📏|At least|B1|minstens, tenminste, in ieder geval, hooguit|Minstens is for numbers. Tenminste softens what you said. In ieder geval is "whatever happens".
minstens|at least (a number)|That many or more. Ten minste, in two words, means the same.|Het kost [minstens] honderd euro. = It costs at least a hundred euros.
tenminste|at least, or so|It softens what you just said. One word.|Ze komt morgen, dat zei ze [tenminste]. = She's coming tomorrow, or at least that's what she said.
in ieder geval|in any case|Whatever else happens.|[In ieder geval] bedankt! = Thanks anyway!
hooguit|at most|That many or fewer.|Het duurt [hooguit] een uur. = It takes an hour at most.
~ Het duurt [minstens] een uur. = It takes an hour or more.
~ Het duurt [hooguit] een uur. = It takes an hour or less.
? Je moet ___ achttien zijn.|minstens|hooguit, in ieder geval|You have to be at least eighteen.|A number, or more: minstens.
? De bus komt zo, dat denk ik ___.|tenminste|minstens, hooguit|The bus is coming soon, at least I think so.|It softens what you said: tenminste.
? Ik blijf ___ tien minuten, niet langer.|hooguit|minstens, tenminste|I'm staying ten minutes at most, no longer.|That many or fewer: hooguit.
# Verbs
## know|🧠|Know and can|A1|weten, kennen, kunnen|You weet a fact, you kent a person or a place, and you kunt do something.
weten|to know (a fact)|Often with dat, waar, wie, hoe or of.|Ik [weet] waar hij woont. = I know where he lives.
kennen|to know (a person, a place)|You have met it before.|Ik [ken] haar goed. = I know her well.|[Ken] je dit liedje? = Do you know this song?
kunnen|can|You are able to do it.|Zij [kan] goed zwemmen. = She can swim well.
~ Ik [weet] wie zij is. = I know who she is, maybe only her name.
~ Ik [ken] haar. = I know her, we've met.
~ Ik [kan] haar helpen. = I can help her.
? ___ jij een goede tandarts?|Ken|Weet, Kan|Do you know a good dentist?|A person: kennen.
? Ik ___ niet hoe laat het is.|weet|ken, kan|I don't know what time it is.|A fact: weten.
? Hij ___ heel goed koken.|kan|kent, weet|He can cook really well.|A skill: kunnen.
## think|💭|Think|A2|denken, vinden, geloven, nadenken|Vinden is your opinion. Denken is what you suppose is true.
denken|to think, suppose|You think it is true, but you don't know.|Ik [denk] dat hij ziek is. = I think he's ill.
vinden|to think, find|Your opinion or taste.|Ik [vind] het mooi. = I think it's beautiful.
geloven|to believe; to think|You trust it is true. In speech also "I think".|Ik [geloof] je. = I believe you.|Ik [geloof] dat ze Anna heet. = I think her name is Anna.
nadenken|to think it over|You take time for it. Often with over.|Ik moet er even over [nadenken]. = I need to think about it.
~ Ik [denk] dat het duur is. = I think it's expensive, but I haven't seen the price.
~ Ik [vind] het duur. = I've seen the price, and it's too much for me.
? Ik ___ deze film saai.|vind|denk, geloof|I think this film is boring.|Your opinion: vinden.
? Ik ___ dat het morgen gaat regenen.|denk|vind, ken|I think it's going to rain tomorrow.|You suppose it is true: denken.
? Goede vraag. Ik moet even ___.|nadenken|vinden, geloven|Good question. I need to think for a moment.|You take time: nadenken.
## mean|💬|Mean|A2|bedoelen, betekenen, menen|A person bedoelt something, a word betekent something, and if you're serious you meent it.
bedoelen|to mean (a person)|What someone wants to say.|Wat [bedoel] je? = What do you mean?
betekenen|to mean (a word, a sign)|What something stands for.|Wat [betekent] dit woord? = What does this word mean?
menen|to mean it|You are serious. Almost always with het or dat.|Ik [meen] het! = I'm serious!|[Meen] je dat? = Do you mean that?
~ Wat [bedoelt] hij? = What is he trying to say?
~ Wat [betekent] het? = What does it stand for?
~ [Meent] hij het? = Is he serious?
? Wat ___ "gezellig"?|betekent|bedoelt, meent|What does "gezellig" mean?|A word: betekenen.
? Ik begrijp je niet. Wat ___ je?|bedoel|beteken, meen|I don't understand you. What do you mean?|A person: bedoelen.
? Ik maak geen grapje, ik ___ het.|meen|beteken, vind|I'm not joking, I mean it.|You are serious: menen.
## see|👀|See and hear|A1|zien, kijken, horen, luisteren|Zien and horen happen by themselves. Kijken and luisteren you do on purpose.
zien|to see|It happens by itself.|Ik [zie] een vogel. = I see a bird.
kijken|to look, watch|On purpose. With naar before a thing.|We [kijken] naar een film. = We're watching a film.
horen|to hear|It happens by itself.|[Hoor] je dat? = Do you hear that?
luisteren|to listen|On purpose. With naar before a thing.|Ik [luister] naar muziek. = I'm listening to music.
~ Ik [kijk], maar ik [zie] niets. = I'm looking, but I don't see anything.
~ Ik [luister], maar ik [hoor] niets. = I'm listening, but I don't hear anything.
? Ik ___ elke avond naar het nieuws op tv.|kijk|zie, hoor|I watch the news on TV every evening.|On purpose, with naar: kijken.
? ___ je die regenboog?|Zie|Kijk, Luister|Can you see that rainbow?|It happens by itself: zien.
? Sorry, ik ___ je niet goed, de muziek is te hard.|hoor|luister, kijk|Sorry, I can't hear you well, the music is too loud.|It happens by itself: horen.
## say|🗣️|Say, tell, talk|A2|zeggen, vertellen, praten, spreken|Zeggen is the words, vertellen is the story, praten is the chat, and spreken is a language or a formal talk.
zeggen|to say|The exact words.|Wat [zeg] je? = What did you say?
vertellen|to tell|A story or information.|Ze [vertelt] een verhaal. = She's telling a story.
praten|to talk|Chatting. With iemand: met. About something: over.|We [praten] over het weer. = We're talking about the weather.
spreken|to speak|Languages, and more formal talks.|Ik [spreek] een beetje Nederlands. = I speak a little Dutch.|Kan ik de dokter [spreken]? = Can I speak to the doctor?
~ Hij [zegt] niets. = He says nothing.
~ Hij [vertelt] niets. = He won't tell us anything about it.
~ Hij [praat] veel. = He talks a lot.
? Ze ___ drie talen.|spreekt|zegt, vertelt|She speaks three languages.|A language: spreken.
? Opa ___ over vroeger.|vertelt|zegt, kijkt|Grandpa is telling us about the old days.|A story: vertellen.
? Hij ___ "goedemorgen".|zegt|vertelt, praat|He says "good morning".|The exact words: zeggen.
## live|🏠|Live and stay|A2|wonen, leven, blijven, logeren|Wonen is your address and leven is being alive. Blijven is not leaving, logeren is sleeping over.
wonen|to live (somewhere)|Where your home is.|Ik [woon] in Utrecht. = I live in Utrecht.
leven|to live, be alive|Being alive, or how you live.|Mijn oma [leeft] nog. = My grandma is still alive.
blijven|to stay|You don't leave, or it doesn't change.|Ik [blijf] vandaag thuis. = I'm staying home today.
logeren|to stay (overnight)|You sleep at someone's home, or in a hotel.|We [logeren] bij vrienden. = We're staying with friends.
~ Ze [woont] bij haar zus. = Her sister's house is her home.
~ Ze [logeert] bij haar zus. = She's sleeping there for a few nights.
~ Ze [blijft] bij haar zus. = She's staying with her sister, she isn't leaving.
? Ik ___ in een klein appartement.|woon|leef, logeer|My home is a small apartment.|Your address: wonen.
? We ___ dit weekend bij mijn ouders.|logeren|wonen, leven|We're sleeping over at my parents' this weekend.|Sleeping over: logeren.
? De vis ___ nog!|leeft|woont, logeert|The fish is still alive!|Being alive: leven.
## must|🚦|Must, may, need not|A2|moeten, niet hoeven, mogen, kunnen|The trap is "don't have to": that is niet hoeven, not niet moeten.
moeten|must, have to|It is necessary. Niet moeten: you shouldn't.|Ik [moet] nu weg. = I have to go now.
niet hoeven|don't have to|It isn't necessary. Te comes before the next verb.|Je [hoeft] niet te komen. = You don't have to come.
mogen|may, be allowed to|Someone says it's fine. Niet mogen: it's forbidden.|[Mag] ik hier zitten? = May I sit here?|Je [mag] hier niet roken. = You can't smoke here.
kunnen|can|You are able to, or it is possible.|Ik [kan] morgen niet. = I can't make it tomorrow.
~ Je [moet] komen. = You have to come.
~ Je [hoeft] niet te komen. = You don't have to come.
~ Je [mag] komen. = You're allowed to come.
~ Je [mag] niet komen. = You're not allowed to come.
? Het is gratis, je ___ niet te betalen.|hoeft|moet, mag|It's free, you don't have to pay.|Not necessary, and te follows: niet hoeven.
? Je ___ hier niet parkeren, dat is verboden.|mag|hoeft, bent|You're not allowed to park here, it's forbidden.|Forbidden: niet mogen.
? Je ___ stoppen bij rood licht.|moet|hoeft, bent|You have to stop at a red light.|Necessary: moeten.
## take|🎒|Take, bring, get|A2|nemen, pakken, meenemen, brengen, halen|Brengen goes there and leaves it. Halen goes there and comes back with it. Meenemen is having it with you.
nemen|to take (choose, use)|The train, a break, a coffee.|Ik [neem] de trein. = I'm taking the train.
pakken|to grab|With your hands.|Ik [pak] even mijn jas. = I'm just getting my coat.
meenemen|to take along|You have it with you when you go.|[Neem] een paraplu [mee]. = Take an umbrella with you.
brengen|to take, bring (there)|You go there and leave it there.|Ik [breng] je naar het station. = I'll take you to the station.
halen|to get, pick up|You go there and come back with it.|Ik [haal] even brood. = I'm going to get some bread.
~ Ik [breng] de kinderen naar school. = I take the children to school, in the morning.
~ Ik [haal] de kinderen van school. = I pick the children up from school, in the afternoon.
~ Ik [neem] de kinderen [mee]. = I'm taking the children along with me.
? Ik ___ de kinderen om drie uur van school.|haal|breng, pak|I pick the children up from school at three.|There and back with them: halen.
? Kun je dit pakje naar de buren ___?|brengen|halen, pakken|Could you take this parcel to the neighbours?|You leave it there: brengen.
? Zullen we de lift ___?|nemen|brengen, meenemen|Shall we take the lift?|You use it: nemen.
## where|🪑|It is there|A2|staan, liggen, zitten, hangen|Dutch rarely just says is for things. It says how they are there: upright, flat, inside or hanging.
staan|to be (upright)|On legs, wheels or a base. Also for text.|De fles [staat] op tafel. = The bottle is on the table.|Het [staat] in de krant. = It's in the newspaper.
liggen|to be (flat)|Flat on something. Also for places on the map.|Je telefoon [ligt] op tafel. = Your phone is on the table.|Delft [ligt] bij Den Haag. = Delft is near The Hague.
zitten|to be (inside)|In a bag, a pocket, a box, a drink.|De sleutels [zitten] in mijn tas. = The keys are in my bag.
hangen|to hang|On a wall, a hook or a line.|Je jas [hangt] in de gang. = Your coat is in the hall.
~ De sleutels [liggen] op tafel. = The keys are on the table.
~ De sleutels [zitten] in je jas. = The keys are in your coat.
~ De sleutels [hangen] aan de haak. = The keys are on the hook.
? Je portemonnee ___ in je tas.|zit|staat, hangt|Your wallet is in your bag.|Inside something: zitten.
? De auto ___ voor de deur.|staat|ligt, zit|The car is outside the door.|On wheels: staan.
? Er ___ een brief op de mat.|ligt|staat, hangt|There's a letter on the mat.|Flat: liggen.
## put|📦|Put|B1|zetten, leggen, doen, stoppen|Zetten makes it stand, leggen makes it lie, and doen or stoppen gets it inside something.
zetten|to put (upright)|After that it staat.|Ik [zet] de vaas op tafel. = I'm putting the vase on the table.
leggen|to put (flat)|After that it ligt.|Ik [leg] het boek op tafel. = I'm putting the book on the table.
doen|to put (in)|Everyday word for putting something in or on.|[Doe] je melk in je koffie? = Do you put milk in your coffee?
stoppen|to put (away, into)|Into a tight place, like a pocket or a bag.|Hij [stopt] zijn telefoon in zijn zak. = He puts his phone in his pocket.
~ Ik [zet] de fles neer. = I put the bottle down, upright.
~ Ik [leg] de fles neer. = I put the bottle down on its side.
? ___ je fiets maar in de schuur.|Zet|Leg, Hang|Just put your bike in the shed.|Upright, on its wheels: zetten.
? Ik ___ je sleutels op tafel.|leg|zet, stop|I'm putting your keys on the table.|Flat: leggen.
? Wil je suiker in je thee ___?|doen|zetten, leggen|Do you want to put sugar in your tea?|Putting something in: doen.
## remember|🪢|Remember|B1|onthouden, zich herinneren, nog weten, denken aan|Onthouden keeps it for later. Zich herinneren and nog weten look back.
onthouden|to remember, keep in mind|You keep it in your head for later.|Ik kan geen namen [onthouden]. = I can't remember names.
zich herinneren|to remember, recall|You look back at the past. With me, je, zich.|Ik [herinner] me die dag goed. = I remember that day well.
nog weten|to remember (everyday)|The most normal way to say it in speech.|[Weet] je [nog] hoe hij heet? = Do you remember his name?
denken aan|to remember, not forget|A reminder to do or bring something.|[Denk] je [aan] de melk? = You won't forget the milk, will you?
~ [Onthoud] dit goed! = Remember this for later!
~ [Weet] je dit [nog]? = Do you remember this from before?
? Ik kan mijn wachtwoord nooit ___.|onthouden|herinneren, denken|I can never remember my password.|Keeping it in your head: onthouden.
? Ik ___ me onze eerste ontmoeting nog.|herinner|onthoud, weet|I still remember when we first met.|Looking back, with me: zich herinneren.
? ___ jij nog waar we geparkeerd hebben?|Weet|Onthoud, Denk|Do you remember where we parked?|Everyday speech, with nog: nog weten.
## leave|🚪|Leave|B1|weggaan, vertrekken, verlaten, laten|You gaat weg, a train vertrekt, you verlaat a person or a place, and you laat something behind.
weggaan|to leave, go away|The everyday word. It splits: ik ga weg.|Ik [ga] nu [weg]. = I'm leaving now.
vertrekken|to leave, depart|Trains, planes and journeys.|De trein [vertrekt] om negen uur. = The train leaves at nine.
verlaten|to leave (someone, a place)|It always needs an object. Quite serious.|Ze heeft haar man [verlaten]. = She left her husband.
laten|to leave (it there); to let|You don't take it with you, or you don't touch it.|Ik [laat] mijn jas hier. = I'm leaving my coat here.
~ Hij [gaat weg]. = He's leaving.
~ Hij [verlaat] haar. = He's leaving her, for good.
~ Hij [laat] haar met rust. = He leaves her alone, in peace.
? Hoe laat ___ het vliegtuig?|vertrekt|verlaat, laat|What time does the plane leave?|A journey: vertrekken.
? ___ je schoenen maar bij de deur.|Laat|Verlaat, Vertrek|Just leave your shoes by the door.|They stay there: laten.
? Iedereen moet het gebouw ___.|verlaten|vertrekken, weggaan|Everyone has to leave the building.|There is an object, het gebouw: verlaten.
## do|🛠️|Do and make|A1|doen, maken|Doen is an activity. Maken gives you something new at the end. A few pairs you just have to learn.
doen|to do|An activity. Also: boodschappen doen, een cursus doen.|Wat [doe] je vandaag? = What are you doing today?|Ik [doe] de afwas. = I'm doing the dishes.
maken|to make; to fix|Something new comes out of it, or it works again. Also: huiswerk, een foto, een afspraak maken.|Ze [maakt] soep. = She's making soup.|Ik [maak] mijn huiswerk. = I'm doing my homework.
~ Ik [doe] een cursus. = I'm taking a course.
~ Ik [maak] een cursus. = I'm creating a course.
? Mag ik een foto ___?|maken|doen, zetten|Can I take a photo?|A photo is something new: een foto maken.
? Ik moet nog boodschappen ___.|doen|maken, zetten|I still have to do the shopping.|An activity: boodschappen doen.
? Heb je je huiswerk ___?|gemaakt|gezet, gehad|Have you done your homework?|A pair to learn: huiswerk maken.
`;
