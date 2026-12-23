/* Audio drills data: hands-free tracks for walking. Each item is an English prompt, a silent pause to say the Dutch in your
   head, then the Dutch answer twice. Tracks follow sentence structures step by step, not topics.
   Data: '## id|title|what it practises|level', then '> spoken intro (English; {words in braces} are said by the Dutch voice)', then 'English|Dutch' lines.
   A line '+ english|dutch' introduces a new word (no thinking pause); later sentences should use it.
   Lines '= note' are extra grammar notes shown in the app (not spoken; no '|' in them). {Braces} show in bold.
   Lines '! tip' are short spoken tips in the middle of a track (no '|'). Lines '< dutch|english' are flipped:
   you hear the Dutch and say the English.
   To add a track: add a block here, run `python3 tools/render_drills.py`, commit drills-data.js, drills-audio.js and audio/drills/. */
const DRILLS_SRC = `
## basics|Basic sentences|Verb in second place, questions, niet and geen|A2
> Track one. Basic sentences. In Dutch the verb comes second. To ask a question, put the verb first. {Niet} goes near the end, and {geen} goes in front of a noun. You'll hear an English sentence. Say it in Dutch in your head, then listen to the answer. The sentences get harder as we go, and you'll learn a few new words on the way.
= Word order: {person + verb + the rest}. {Ik werk vandaag niet.}
= {Niet} goes after the object and time words, but before places, adjectives and words like {goed}: {Ik ken hem niet zo goed.}
= {Geen} replaces {een} or no article: {een fiets} becomes {geen fiets}. {Geen ... meer} means no more: {geen koffie meer}.
= {Je} and {jij} both mean you. {Jij} is for emphasis: {Erger jij je aan je buren?}
I work at home today.|Ik werk vandaag thuis.
Do you work on Fridays?|Werk je op vrijdag?
I don't drink coffee anymore.|Ik drink geen koffie meer.
I don't understand the question.|Ik begrijp de vraag niet.
She doesn't call me often.|Ze belt me niet vaak.
Why don't you have a bike?|Waarom heb je geen fiets?
+ the rent|de huur
The rent is too high.|De huur is te hoog.
How much rent do you pay?|Hoeveel huur betaal je?
We pay too much rent for this small apartment.|We betalen te veel huur voor dit kleine appartement.
+ to complain|klagen
Everyone complains about the rent.|Iedereen klaagt over de huur.
Why do you always complain?|Waarom klaag je altijd?
I don't complain, but it's expensive.|Ik klaag niet, maar het is duur.
+ actually|eigenlijk
I don't actually know him.|Ik ken hem eigenlijk niet.
What do you actually do for work?|Wat doe je eigenlijk voor werk?
+ to earn|verdienen
He earns more than me, but he works less.|Hij verdient meer dan ik, maar hij werkt minder.
Do you earn enough for the rent?|Verdien je genoeg voor de huur?
+ to be annoyed by|zich ergeren aan
I'm annoyed by the noise.|Ik erger me aan het lawaai.
Are you annoyed by your neighbours?|Erger jij je aan je buren?
My neighbours don't complain, but I'm annoyed by their dog.|Mijn buren klagen niet, maar ik erger me aan hun hond.
We actually don't earn enough, and the rent goes up every year.|We verdienen eigenlijk niet genoeg, en de huur wordt elk jaar hoger.
Why don't you look for a cheaper apartment, or do you like it here?|Waarom zoek je geen goedkoper appartement, of vind je het hier leuk?
I actually don't have time for it, but I'm doing it anyway.|Ik heb er eigenlijk geen tijd voor, maar ik doe het toch.
## timefirst|Time first, verb second|Start with a time or place, the verb stays second|A2
> Track two. Time first, verb second. When a sentence starts with a time word or another phrase, the verb still comes second, so the person moves behind the verb. {Morgen werk ik thuis.} After {en}, {maar} and {want}, nothing changes.
= The verb is always the second piece, not the second word: {Op zaterdag} + {ga} + {ik}.
= {En, maar, want, of} and {dus} don't count as a piece, so the order after them is normal: {..., dus dan werk ik thuis}.
= {'s Ochtends, 's middags, 's avonds} mean in the morning, afternoon, evening.
Tomorrow I'm working at home.|Morgen werk ik thuis.
Today I don't have time.|Vandaag heb ik geen tijd.
Sometimes we eat outside.|Soms eten we buiten.
On Saturday I'm going to the market.|Op zaterdag ga ik naar de markt.
Now I understand it.|Nu begrijp ik het.
Unfortunately the train is late again.|Helaas is de trein weer te laat.
+ the meeting|de vergadering
This afternoon I have a meeting.|Vanmiddag heb ik een vergadering.
After the meeting we're going for a drink.|Na de vergadering gaan we iets drinken.
On Mondays the meeting is always too long.|Op maandag is de vergadering altijd te lang.
+ now and then|af en toe
Now and then I work at home.|Af en toe werk ik thuis.
Now and then she complains about her boss.|Af en toe klaagt ze over haar baas.
+ soon|binnenkort
Soon we're moving.|Binnenkort verhuizen we.
Soon the rent is going up again.|Binnenkort gaat de huur weer omhoog.
+ in the evening|'s avonds
In the evening I'm too tired.|'s Avonds ben ik te moe.
+ by now|inmiddels
By now I know the way.|Inmiddels ken ik de weg.
By now he earns more than his father.|Inmiddels verdient hij meer dan zijn vader.
In the morning I'm annoyed by the noise, but in the evening it's quiet.|'s Ochtends erger ik me aan het lawaai, maar 's avonds is het rustig.
Tonight I'm cooking, and tomorrow you cook.|Vanavond kook ik, en morgen kook jij.
On Fridays I actually never have meetings, so then I work at home.|Op vrijdag heb ik eigenlijk nooit vergaderingen, dus dan werk ik thuis.
Next year we're looking for a bigger house, because by now the apartment is too small.|Volgend jaar zoeken we een groter huis, want het appartement is inmiddels te klein.
Soon we have a meeting about the rent, and then everyone complains again.|Binnenkort hebben we een vergadering over de huur, en dan klaagt iedereen weer.

## questions|Question words|Who, what, where, how often, which, and waar… over|A2
> Track three. Question words. The question word comes first, then the verb, then the person. {Waar woon je?} At the end, you'll learn a very Dutch trick: {waar} at the start and the little word at the end. {Waar wacht je op?}
= Question word + verb + person: {Hoe vaak werk je thuis?} With {je} after the verb, the {t} drops: {werk je}, not {werkt je}.
= {Hoe lang woon je hier al?} uses the present tense with {al} for something that is still going on.
= {Waar ... op / over / aan}: with verbs that take a little word, {waar} goes first and the little word goes to the end: {Waar wacht je op?}
= {Wat voor} means what kind of: {Wat voor werk doe je?}
Who is that?|Wie is dat?
Where do you work?|Waar werk je?
When does the meeting start?|Wanneer begint de vergadering?
How often do you work at home?|Hoe vaak werk je thuis?
How long have you lived here?|Hoe lang woon je hier al?
Which bike is yours?|Welke fiets is van jou?
+ the neighbourhood|de buurt
Do you live in this neighbourhood?|Woon je in deze buurt?
Which neighbourhood do you live in?|In welke buurt woon je?
+ the reason|de reden
What is the reason for the meeting?|Wat is de reden voor de vergadering?
+ to arrange|regelen
Who arranges that?|Wie regelt dat?
How do you arrange that with your boss?|Hoe regel je dat met je baas?
What kind of work do you do?|Wat voor werk doe je?
+ how do you like it|hoe bevalt het
How do you like your new job?|Hoe bevalt je nieuwe baan?
How do you like the neighbourhood?|Hoe bevalt de buurt?
What are you waiting for?|Waar wacht je op?
What are you complaining about?|Waar klaag je over?
What are you annoyed by?|Waar erger je je aan?
How much do you earn, and how much rent do you pay?|Hoeveel verdien je, en hoeveel huur betaal je?
How long have you been waiting, and why don't you call?|Hoe lang wacht je al, en waarom bel je niet?
Why does nobody arrange that, and who actually pays for it?|Waarom regelt niemand dat, en wie betaalt er eigenlijk voor?

## future|Going to and will|Gaan and zullen with the verb at the end|A2
> Track four. Going to and will. For plans, Dutch uses {gaan} with the second verb at the end. {Ik ga koken.} {Zullen} is for promises and suggestions. {Zullen we gaan?}
= {Gaan + infinitive} for plans: {Ik ga verhuizen.} The infinitive goes to the end.
= {Zullen} for promises ({Ik zal je bellen}) and suggestions ({Zullen we gaan?}). {Het zal wel goed gaan} means it'll probably be fine.
= Often Dutch just uses the present with a time word: {Morgen werk ik thuis.}
I'm going to cook.|Ik ga koken.
I'm going to cook tonight.|Ik ga vanavond koken.
What are you going to do tomorrow?|Wat ga je morgen doen?
We're going to eat outside.|We gaan buiten eten.
Shall we go?|Zullen we gaan?
Shall we eat something?|Zullen we iets eten?
I'll call you tomorrow.|Ik zal je morgen bellen.
I won't forget it.|Ik zal het niet vergeten.
+ to move house|verhuizen
We're going to move.|We gaan verhuizen.
When are you going to move?|Wanneer ga je verhuizen?
+ to decide|beslissen
Who's going to decide that?|Wie gaat dat beslissen?
Tomorrow we're going to decide.|Morgen gaan we beslissen.
+ finally|eindelijk
Finally we're going to move.|Eindelijk gaan we verhuizen.
I'm finally going to look for a new job.|Ik ga eindelijk een nieuwe baan zoeken.
+ the future|de toekomst
What are you going to do in the future?|Wat ga je in de toekomst doen?
In the future I'm going to earn more.|In de toekomst ga ik meer verdienen.
Shall we arrange that tomorrow?|Zullen we dat morgen regelen?
It'll probably be fine.|Het zal wel goed gaan.
I'll arrange it, but I'm not going to complain about it.|Ik zal het regelen, maar ik ga er niet over klagen.
Next month we're finally going to move, because the rent is too high.|Volgende maand gaan we eindelijk verhuizen, want de huur is te hoog.
Shall we decide tomorrow, or are you going to think about it first?|Zullen we morgen beslissen, of ga je er eerst over nadenken?

## perfect|What you did|Perfect tense with hebben, past form at the end|A2
> Track five. What you did. To talk about the past, Dutch usually uses {hebben} with the past form at the end. {Ik heb gewerkt.} Most past forms start with {ge}, but many common verbs are irregular, so just listen and copy.
= {hebben} (heb, hebt, heeft, hebben) + past participle at the end: {Ik heb gisteren thuis gewerkt.}
= Regular: {ge + stem + t/d}: {werken} becomes {gewerkt}, {betalen} becomes {betaald}. Verbs starting with {be-, ver-, ont-} get no {ge}: {beloofd, verdiend, ontmoet}.
= Common irregulars: {gedaan, gegeten, geslapen, gekocht, gezien, gehad, besloten}.
I worked.|Ik heb gewerkt.
I worked at home yesterday.|Ik heb gisteren thuis gewerkt.
What did you do this weekend?|Wat heb je dit weekend gedaan?
Did you sleep well?|Heb je goed geslapen?
I didn't sleep well.|Ik heb niet goed geslapen.
We ate outside.|We hebben buiten gegeten.
She bought a new bike.|Ze heeft een nieuwe fiets gekocht.
I've never seen that.|Dat heb ik nog nooit gezien.
+ to meet|ontmoeten
Where did you meet him?|Waar heb je hem ontmoet?
I met her at work.|Ik heb haar op mijn werk ontmoet.
+ the bill|de rekening
Who paid the bill?|Wie heeft de rekening betaald?
I haven't paid the bill yet.|Ik heb de rekening nog niet betaald.
+ the conversation|het gesprek
We had a good conversation.|We hebben een goed gesprek gehad.
After the conversation I called my boss.|Na het gesprek heb ik mijn baas gebeld.
+ to promise|beloven
You promised!|Je hebt het beloofd!
What did you promise him?|Wat heb je hem beloofd?
Did you actually arrange it?|Heb je het eigenlijk geregeld?
Why did you complain about the meeting?|Waarom heb je over de vergadering geklaagd?
We've already decided.|We hebben het al beslist.
I've never paid such a high bill.|Ik heb nog nooit zo'n hoge rekening betaald.
Last year he earned a lot, but he paid too much rent.|Vorig jaar heeft hij veel verdiend, maar hij heeft te veel huur betaald.
Yesterday I had a long conversation with the neighbours, but they didn't understand me.|Gisteren heb ik een lang gesprek met de buren gehad, maar ze hebben me niet begrepen.
Have you finally decided, or haven't you thought about it yet?|Heb je eindelijk beslist, of heb je er nog niet over nagedacht?

## perfectzijn|Where you went|Perfect tense with zijn: going, changing, staying|A2
> Track six. Where you went. Some verbs use {zijn} instead of {hebben}: going from one place to another, changing, and staying. {Ik ben naar huis gegaan.} {Hij is ziek geworden.}
= Use {zijn} for movement to a place ({gaan, komen, vertrekken}), a change ({worden, verhuizen, opgroeien}) and {blijven} and {zijn}: {Waar ben je geweest?}
= {Vergeten} can take {zijn}: {Ik ben het vergeten.}
= One sentence can mix both: {we zijn verdwaald en we hebben de trein gemist}.
I went home.|Ik ben naar huis gegaan.
We went to Utrecht yesterday.|We zijn gisteren naar Utrecht gegaan.
When did you come?|Wanneer ben je gekomen?
She stayed at home.|Ze is thuis gebleven.
He got ill.|Hij is ziek geworden.
Where have you been?|Waar ben je geweest?
They moved last year.|Ze zijn vorig jaar verhuisd.
+ to leave|vertrekken
The train has already left.|De trein is al vertrokken.
When did you leave?|Wanneer ben je vertrokken?
+ to happen|gebeuren
What happened?|Wat is er gebeurd?
It happened yesterday.|Het is gisteren gebeurd.
+ to forget|vergeten
I forgot it.|Ik ben het vergeten.
Did you forget the meeting?|Ben je de vergadering vergeten?
+ to get lost|verdwalen
We got lost.|We zijn verdwaald.
Did you get lost again?|Ben je weer verdwaald?
+ to grow up|opgroeien
Where did you grow up?|Waar ben je opgegroeid?
I grew up in a small village.|Ik ben in een klein dorp opgegroeid.
We went by bike, but we got lost.|We zijn met de fiets gegaan, maar we zijn verdwaald.
What happened after the meeting?|Wat is er na de vergadering gebeurd?
He left early, because he got ill.|Hij is vroeg vertrokken, want hij is ziek geworden.
We moved last year, and by now the rent has gone up again.|We zijn vorig jaar verhuisd, en inmiddels is de huur weer omhoog gegaan.
I grew up here, but I've never been to that neighbourhood.|Ik ben hier opgegroeid, maar ik ben nog nooit in die buurt geweest.
We left too late, we got lost, and we missed the train.|We zijn te laat vertrokken, we zijn verdwaald en we hebben de trein gemist.

## imperfect|How it was|Simple past: was, had, ging, woonde, werkte|A2
> Track seven. How it was. For stories and descriptions, Dutch uses the simple past. Regular verbs add {de} or {te}: {ik woonde, ik werkte}. Common verbs are irregular: {was, had, ging, kwam}.
= Regular past: stem + {te(n)} after the sounds in 't kofschip (k, f, s, ch, p, t): {werkte}; otherwise {de(n)}: {woonde}.
= Irregular: {was/waren, had/hadden, ging, kwam, zei, wist, dacht, wilde, kon, moest}.
= Dutch uses the simple past for stories and descriptions, and the perfect for single facts in conversation.
I was tired.|Ik was moe.
We were at home.|We waren thuis.
I had no time.|Ik had geen tijd.
Yesterday it was cold.|Gisteren was het koud.
She lived in Utrecht.|Ze woonde in Utrecht.
He worked at home.|Hij werkte thuis.
I went by train.|Ik ging met de trein.
What did he say?|Wat zei hij?
I didn't know that.|Dat wist ik niet.
I already thought so.|Dat dacht ik al.
+ in the past, used to|vroeger
I used to live here.|Vroeger woonde ik hier.
We used to have a dog.|Vroeger hadden we een hond.
The rent used to be lower.|Vroeger was de huur lager.
+ back then|toen
Back then I was very young.|Toen was ik heel jong.
Back then we had no money.|Toen hadden we geen geld.
+ afraid|bang
I was afraid.|Ik was bang.
Were you afraid of the dog?|Was je bang voor de hond?
+ busy, crowded|druk
It was very busy in town.|Het was heel druk in de stad.
I wanted to call you, but I couldn't.|Ik wilde je bellen, maar ik kon niet.
I had to work, so I couldn't come.|Ik moest werken, dus ik kon niet komen.
As a child I was always afraid of dogs.|Als kind was ik altijd bang voor honden.
We used to live in a small village, and back then everything was quiet.|Vroeger woonden we in een klein dorp, en toen was alles rustig.
He came late, said nothing, and went home.|Hij kwam te laat, zei niets en ging naar huis.
It was busy, the train was late, and I was annoyed by everything.|Het was druk, de trein was te laat, en ik ergerde me aan alles.

## modals|Want, can, must, may|Willen, kunnen, moeten, mogen with the verb at the end|A2
> Track eight. Want, can, must, may. With {willen, kunnen, moeten} and {mogen}, the second verb goes to the very end. {Ik wil vanavond koken.}
= {willen, kunnen, moeten, mogen} + infinitive at the end, without {te}: {Ik wil vanavond koken.}
= {Mogen} is be allowed to; {niet mogen} is must not: {Je mag hier niet parkeren.}
= Perfect with a modal uses two infinitives: {Ik heb gisteren moeten werken.}
I want to cook.|Ik wil koken.
I want to cook tonight.|Ik wil vanavond koken.
Can you help me?|Kun je me helpen?
I can't come tomorrow.|Ik kan morgen niet komen.
I have to work tomorrow.|Ik moet morgen werken.
May I ask something?|Mag ik iets vragen?
What do you want to drink?|Wat wil je drinken?
+ to park|parkeren
You're not allowed to park here.|Je mag hier niet parkeren.
Where can I park?|Waar kan ik parkeren?
+ the appointment|de afspraak
I have to make an appointment.|Ik moet een afspraak maken.
Can I make an appointment for tomorrow?|Kan ik een afspraak maken voor morgen?
+ to cancel|annuleren
I want to cancel the appointment.|Ik wil de afspraak annuleren.
Can you cancel the meeting?|Kun je de vergadering annuleren?
+ on time|op tijd
You have to be on time.|Je moet op tijd zijn.
Tomorrow I have to be on time.|Morgen moet ik op tijd zijn.
Can I pay the bill later?|Kan ik de rekening later betalen?
I wanted to call you, but I couldn't find your number.|Ik wilde je bellen, maar ik kon je nummer niet vinden.
We wanted to move, but we couldn't find a house.|We wilden verhuizen, maar we konden geen huis vinden.
I had to work yesterday.|Ik heb gisteren moeten werken.
I have to cancel the appointment, because I can't be on time.|Ik moet de afspraak annuleren, want ik kan niet op tijd zijn.
Can you arrange it, or do I have to call the boss myself?|Kun jij het regelen, of moet ik zelf de baas bellen?
You're not allowed to park here, and you have to pay the bill today.|Je mag hier niet parkeren, en je moet de rekening vandaag betalen.

## hoeven|Don't have to, try to, in order to|Hoeven, proberen te, vergeten te, om te|A2
> Track nine. Don't have to, try to, in order to. {Hoeven} means need to. It comes with {niet} or {geen}, and with {te}. {Je hoeft niet te komen.} {Proberen te}, {vergeten te} and {om te} also put {te} in front of the last verb.
= {Niet hoeven te} means don't have to: {Je hoeft niet te komen.} Use {moeten} for the positive.
= {Om te} means in order to: {We sparen om een huis te kopen.} The {te}-verb goes at the very end.
= Other verbs with {te}: {proberen te, vergeten te, beginnen te, van plan zijn om te}.
You don't have to come.|Je hoeft niet te komen.
You don't have to pay.|Je hoeft niet te betalen.
I don't have to work tomorrow.|Ik hoef morgen niet te werken.
I'm trying to understand it.|Ik probeer het te begrijpen.
Try to be on time.|Probeer op tijd te zijn.
I forgot to call you.|Ik ben vergeten je te bellen.
+ to practise|oefenen
I try to practise every day.|Ik probeer elke dag te oefenen.
I listen to this to practise Dutch.|Ik luister hiernaar om Nederlands te oefenen.
+ to save money|sparen
We're saving to buy a house.|We sparen om een huis te kopen.
It's hard to save.|Het is moeilijk om te sparen.
+ to plan to|van plan zijn
I'm planning to move.|Ik ben van plan om te verhuizen.
What are you planning tonight?|Wat ben je vanavond van plan?
+ worth it|de moeite waard
It's worth it.|Het is de moeite waard.
It's worth trying.|Het is de moeite waard om het te proberen.
You don't have to cancel the appointment.|Je hoeft de afspraak niet te annuleren.
We don't need to arrange anything.|We hoeven niets te regelen.
I forgot to pay the bill.|Ik ben vergeten de rekening te betalen.
It started to rain.|Het begon te regenen.
I'm trying to save, but the rent is too high.|Ik probeer te sparen, maar de huur is te hoog.
You don't have to complain, it's worth it.|Je hoeft niet te klagen, het is de moeite waard.
He's trying to earn more money to save for a house.|Hij probeert meer geld te verdienen om voor een huis te sparen.
I'm planning to practise more, to speak better Dutch at work.|Ik ben van plan om meer te oefenen, om op mijn werk beter Nederlands te spreken.

## split|Split verbs|Separable verbs: ik sta op, ik moet opstaan, opgestaan|A2
> Track ten. Split verbs. Many Dutch verbs come apart. In a simple sentence the small front part jumps to the end: {opstaan}, {ik sta vroeg op}. When the verb is at the end, it stays together: {ik moet vroeg opstaan}. In the past, {ge} goes in the middle: {opgestaan}.
= Separable verbs: the stress is on the front part ({OPstaan}). In a main sentence it moves to the end: {Ik sta om zeven uur op.}
= With a modal or {te}, it stays together: {ik moet opstaan}, {om op te ruimen}.
= Past participle: {ge} in the middle: {opgestaan, afgesproken, uitgegeven}.
I get up at seven.|Ik sta om zeven uur op.
Tomorrow I get up early.|Morgen sta ik vroeg op.
I have to get up early.|Ik moet vroeg opstaan.
I got up at six.|Ik ben om zes uur opgestaan.
Are you coming along?|Kom je mee?
I want to come along.|Ik wil meekomen.
+ to arrive|aankomen
When does the train arrive?|Hoe laat komt de trein aan?
We arrived late.|We zijn laat aangekomen.
+ to tidy up|opruimen
I'm tidying up the kitchen.|Ik ruim de keuken op.
Did you tidy up your room?|Heb je je kamer opgeruimd?
I don't feel like tidying up.|Ik heb geen zin om op te ruimen.
+ to agree to meet|afspreken
Shall we meet tomorrow?|Zullen we morgen afspreken?
We've agreed to meet at eight.|We hebben om acht uur afgesproken.
Where are we meeting?|Waar spreken we af?
+ to spend money|uitgeven
I spend too much money.|Ik geef te veel geld uit.
How much did you spend?|Hoeveel heb je uitgegeven?
I try not to spend too much.|Ik probeer niet te veel uit te geven.
She looks tired.|Ze ziet er moe uit.
We arrived too late, and the meeting had already started.|We kwamen te laat aan, en de vergadering was al begonnen.
Yesterday I spent too much, so today I have to save.|Gisteren heb ik te veel uitgegeven, dus vandaag moet ik sparen.
I'm planning to tidy up tonight, but I don't feel like it.|Ik ben van plan om vanavond op te ruimen, maar ik heb er geen zin in.
We had agreed to meet at the station, but he didn't come along.|We hadden op het station afgesproken, maar hij is niet meegekomen.

## reflexive|Myself, yourself (reflexive verbs)|Zich verbs: ik voel me, je vergist je, we haasten ons|A2
> Track eleven. Reflexive verbs. Some Dutch verbs need a little word for yourself: {me, je, zich, ons}. {Ik voel me goed.} You already know one: {ik erger me}.
= Reflexive pronouns: {ik me, jij je, hij/zij zich, wij ons, jullie je, zij zich}.
= Common ones: {zich voelen, zich ergeren aan, zich vervelen, zich haasten, zich vergissen, zich herinneren}.
= The pronoun comes right after the verb: {Ik bereid me voor op de vergadering.}
I feel good.|Ik voel me goed.
How do you feel?|Hoe voel je je?
She doesn't feel well.|Ze voelt zich niet lekker.
We're annoyed by the noise.|We ergeren ons aan het lawaai.
I'm bored.|Ik verveel me.
+ to hurry|zich haasten
I have to hurry.|Ik moet me haasten.
Why are you hurrying?|Waarom haast je je?
+ to be mistaken|zich vergissen
Sorry, I was mistaken.|Sorry, ik vergiste me.
You're mistaken, the meeting is tomorrow.|Je vergist je, de vergadering is morgen.
+ to remember|zich herinneren
I don't remember it.|Ik herinner het me niet.
Do you still remember his name?|Herinner je je zijn naam nog?
+ to prepare for|zich voorbereiden op
I'm preparing for the meeting.|Ik bereid me voor op de vergadering.
Did you prepare for the conversation?|Heb je je voorbereid op het gesprek?
Yesterday I felt tired.|Gisteren voelde ik me moe.
You don't have to hurry.|Je hoeft je niet te haasten.
We hurried, but we missed the train.|We haastten ons, maar we hebben de trein gemist.
I have to prepare well, because the conversation is important.|Ik moet me goed voorbereiden, want het gesprek is belangrijk.
I'm bored at work, and I'm annoyed by my colleagues.|Ik verveel me op mijn werk, en ik erger me aan mijn collega's.
Yesterday he didn't feel well, so he went home.|Gisteren voelde hij zich niet lekker, dus hij is naar huis gegaan.
Maybe I'm mistaken, but I remember it differently.|Misschien vergis ik me, maar ik herinner het me anders.

## compare|Bigger, best, as… as (comparisons)|Groter dan, het grootst, net zo… als, steeds duurder|A2
> Track twelve. Comparisons. Add {er} for more: {groter}. Add {st} for most: {het grootst}. Then use {dan}: {groter dan}. And {net zo groot als} means as big as.
= More: adjective + {er}: {groot, groter}. With r at the end: {duur, duurder}. Most: {het} + adjective + {st}: {het goedkoopst}.
= Irregular: {goed, beter, best}; {veel, meer, meest}; {graag, liever, liefst}.
= {Net zo ... als} = as ... as. {Steeds} + comparative = more and more: {steeds duurder}. {Hoe meer ..., hoe beter ...}
This house is bigger.|Dit huis is groter.
This house is bigger than our house.|Dit huis is groter dan ons huis.
Utrecht is smaller than Amsterdam.|Utrecht is kleiner dan Amsterdam.
Which bike is the cheapest?|Welke fiets is het goedkoopst?
That's the best restaurant in the city.|Dat is het beste restaurant van de stad.
Today it's better than yesterday.|Vandaag is het beter dan gisteren.
I prefer to cycle.|Ik fiets liever.
What do you like best?|Wat vind je het leukst?
+ as… as|net zo… als
She's as tall as her brother.|Ze is net zo lang als haar broer.
The train is not as fast as the car.|De trein is niet zo snel als de auto.
+ cosy, a nice atmosphere|gezellig
This café is cosier.|Dit café is gezelliger.
It was the cosiest evening of the year.|Het was de gezelligste avond van het jaar.
+ the difference|het verschil
What's the difference?|Wat is het verschil?
The difference isn't that big.|Het verschil is niet zo groot.
+ more and more|steeds
The rent is getting more and more expensive.|De huur wordt steeds duurder.
It's getting busier and busier.|Het wordt steeds drukker.
+ about, roughly|ongeveer
It's about twice as expensive.|Het is ongeveer twee keer zo duur.
He earns as much as his boss, but he works less.|Hij verdient net zoveel als zijn baas, maar hij werkt minder.
The new neighbourhood is quieter, but the rent is about twice as high.|De nieuwe buurt is rustiger, maar de huur is ongeveer twee keer zo hoog.
It's getting busier and busier in the city, and everything is getting more expensive.|Het wordt steeds drukker in de stad, en alles wordt duurder.
The more you practise, the better you speak.|Hoe meer je oefent, hoe beter je spreekt.

## because|Because, that, whether|Omdat, dat, of send the verb to the end; want doesn't|B1
> Track thirteen. Because, that, whether. After {omdat}, {dat} and {of}, the verb goes to the very end. {Ik blijf thuis, omdat ik moe ben.} But after {want}, the order stays normal. {Want ik ben moe.}
= After {omdat, dat, of} the verb goes to the end: {..., omdat ik moe ben.}
= {Want} also means because, but keeps normal order: {want ik ben moe}.
= {Of} means whether or if (for yes/no questions): {Ik weet niet of hij komt.} If the sub-clause comes first, the main verb follows right after the comma: {Omdat ik ziek was, ben ik thuis gebleven.}
I'm staying home because I'm tired.|Ik blijf thuis omdat ik moe ben.
I think that he's right.|Ik denk dat hij gelijk heeft.
I know that you're busy.|Ik weet dat je het druk hebt.
She says that she has no time.|Ze zegt dat ze geen tijd heeft.
I don't know if he's coming.|Ik weet niet of hij komt.
I'm learning Dutch because I live here.|Ik leer Nederlands omdat ik hier woon.
Same sentence, now with want.|Ik leer Nederlands, want ik woon hier.
+ sure|zeker
Are you sure that the meeting is today?|Weet je zeker dat de vergadering vandaag is?
I'm not sure if he's coming along.|Ik weet niet zeker of hij meekomt.
+ satisfied, happy with|tevreden
I'm glad that you're satisfied.|Ik ben blij dat je tevreden bent.
I don't think that the boss is satisfied.|Ik denk niet dat de baas tevreden is.
+ clear|duidelijk
It's clear that he doesn't want to.|Het is duidelijk dat hij niet wil.
Is it clear that we have to cancel the meeting?|Is het duidelijk dat we de vergadering moeten annuleren?
I think that she has already left.|Ik denk dat ze al vertrokken is.
He said that he couldn't come.|Hij zei dat hij niet kon komen.
I'm calling because I want to make an appointment.|Ik bel omdat ik een afspraak wil maken.
I hope that it doesn't rain tomorrow.|Ik hoop dat het morgen niet regent.
We're moving because the rent is getting more and more expensive.|We verhuizen omdat de huur steeds duurder wordt.
I don't know if I'm getting up early tomorrow.|Ik weet niet of ik morgen vroeg opsta.
Because I was ill, I stayed at home.|Omdat ik ziek was, ben ik thuis gebleven.
She says that she's satisfied, but I think that she's annoyed by her colleagues.|Ze zegt dat ze tevreden is, maar ik denk dat ze zich aan haar collega's ergert.
I'm not sure if he understood that we had agreed to meet at eight.|Ik weet niet zeker of hij begrepen heeft dat we om acht uur hadden afgesproken.

## when|When, before, after, while|Toen, als, voordat, nadat, terwijl, zodra, tot|B1
> Track fourteen. When, before, after, while. These words also send the verb to the end: {voordat, nadat, terwijl}. For one moment in the past, when is {toen}. If the sentence starts with that part, the main verb comes right after the comma. {Toen ik thuiskwam, was het donker.}
= {Toen} = when, for one moment in the past: {Toen ik thuiskwam, ...} {Als} or {wanneer} = when, for now, the future or repeated actions.
= {voordat, nadat, terwijl, zodra, tot} send the verb to the end.
= Sub-clause first, then the main verb: {Zodra ik thuis ben, bel ik je.}
When I came home, it was dark.|Toen ik thuiskwam, was het donker.
Before I go to work, I drink coffee.|Voordat ik naar mijn werk ga, drink ik koffie.
While he cooks, I tidy up.|Terwijl hij kookt, ruim ik op.
When I was young, I lived in a village.|Toen ik jong was, woonde ik in een dorp.
When it rains, I take the train.|Als het regent, neem ik de trein.
After we had eaten, we went for a walk.|Nadat we gegeten hadden, gingen we wandelen.
+ the groceries|de boodschappen
I'm doing the groceries.|Ik doe de boodschappen.
Before I go home, I do the groceries.|Voordat ik naar huis ga, doe ik de boodschappen.
+ immediately|meteen
Call me right away.|Bel me meteen.
When he heard it, he left immediately.|Toen hij het hoorde, vertrok hij meteen.
+ as soon as|zodra
As soon as I'm home, I'll call you.|Zodra ik thuis ben, bel ik je.
Call me as soon as you arrive.|Bel me zodra je aankomt.
+ until|tot
Wait until I'm back.|Wacht tot ik terug ben.
I'll stay until the meeting is over.|Ik blijf tot de vergadering afgelopen is.
While I was waiting, I read the newspaper.|Terwijl ik wachtte, las ik de krant.
When we arrived, the train had already left.|Toen we aankwamen, was de trein al vertrokken.
I always listen to Dutch while I'm walking.|Ik luister altijd naar Nederlands terwijl ik wandel.
Call the doctor before you cancel the appointment.|Bel de dokter voordat je de afspraak annuleert.
As soon as we've saved enough, we're going to move.|Zodra we genoeg gespaard hebben, gaan we verhuizen.
When I got up this morning, I immediately felt that I was ill.|Toen ik vanochtend opstond, voelde ik meteen dat ik ziek was.
After he had paid the bill, he left without saying anything.|Nadat hij de rekening had betaald, vertrok hij zonder iets te zeggen.

## indirect|I wonder where… (indirect questions)|A question inside a sentence: the verb goes to the end|B1
> Track fifteen. Indirect questions. When you put a question inside a sentence, the verb goes to the end. {Waar woont hij?} becomes {Ik weet niet waar hij woont.}
= A question inside a sentence keeps its question word but puts the verb at the end: {Waar woont hij?} becomes {Ik weet niet waar hij woont.}
= Yes/no questions use {of}: {Ik vraag me af of het de moeite waard is.}
= {zich afvragen} is separable and reflexive: {Ik vraag me af ...}
I don't know where he lives.|Ik weet niet waar hij woont.
Do you know where the station is?|Weet je waar het station is?
I don't know what he wants.|Ik weet niet wat hij wil.
Can you tell me what time it is?|Kun je me zeggen hoe laat het is?
I don't know when the train arrives.|Ik weet niet wanneer de trein aankomt.
+ no idea|geen idee
I have no idea where he is.|Ik heb geen idee waar hij is.
No idea how much it costs.|Geen idee hoeveel het kost.
+ to wonder|zich afvragen
I wonder why he's always late.|Ik vraag me af waarom hij altijd te laat is.
I wonder if it's worth it.|Ik vraag me af of het de moeite waard is.
+ to find out|uitzoeken
I'm going to find out how it works.|Ik ga uitzoeken hoe het werkt.
Can you find out when the meeting starts?|Kun je uitzoeken wanneer de vergadering begint?
+ to explain|uitleggen
Can you explain how that works?|Kun je uitleggen hoe dat werkt?
He explained why he couldn't come.|Hij legde uit waarom hij niet kon komen.
Do you remember where we parked?|Weet je nog waar we geparkeerd hebben?
Ask him what he wants to drink.|Vraag hem wat hij wil drinken.
I wonder how much he earns.|Ik vraag me af hoeveel hij verdient.
Do you know which neighbourhood is the cheapest?|Weet je welke buurt het goedkoopst is?
I don't understand why the rent keeps getting more expensive.|Ik begrijp niet waarom de huur steeds duurder wordt.
I'll find out whether we have to cancel the appointment.|Ik zoek uit of we de afspraak moeten annuleren.
Nobody could explain what had happened.|Niemand kon uitleggen wat er gebeurd was.
I wonder whether he remembers that we agreed to meet tomorrow.|Ik vraag me af of hij zich herinnert dat we morgen hebben afgesproken.

## relative|The man who… (relative clauses)|Die, dat, wat, waar and met wie, with the verb at the end|B1
> Track sixteen. The man who. Who, which and that become {die} for de-words and {dat} for het-words. The verb goes to the end of that part. {De man die hier woont.}
= {Die} for de-words and plurals, {dat} for het-words: {de man die}, {het kind dat}.
= {Wat} after {alles, iets, niets}: {alles wat je zei}. {Waar} for places: {de stad waar ik geboren ben}.
= With a preposition and a person: {met wie, aan wie}: {de man met wie ik gesproken heb}.
The man who lives here.|De man die hier woont.
The man who lives here is a doctor.|De man die hier woont, is dokter.
The book that I'm reading is good.|Het boek dat ik lees, is goed.
Is that the train that goes to Utrecht?|Is dat de trein die naar Utrecht gaat?
The bike that I bought is already broken.|De fiets die ik gekocht heb, is al kapot.
The child who is crying is tired.|Het kind dat huilt, is moe.
+ the landlord|de huisbaas
The landlord who called me.|De huisbaas die me belde.
That's the landlord who wants more rent.|Dat is de huisbaas die meer huur wil.
+ the parcel|het pakketje
Where is the parcel that I ordered?|Waar is het pakketje dat ik besteld heb?
+ to deliver|bezorgen
The parcel that they delivered yesterday wasn't mine.|Het pakketje dat ze gisteren bezorgd hebben, was niet van mij.
Everything that you said is true.|Alles wat je zei, is waar.
That's something that I don't understand.|Dat is iets wat ik niet begrijp.
The city where I was born.|De stad waar ik geboren ben.
The neighbourhood where we live is getting busier and busier.|De buurt waar we wonen, wordt steeds drukker.
+ with whom|met wie
The colleague I work with.|De collega met wie ik samenwerk.
The man I spoke to yesterday.|De man met wie ik gisteren gesproken heb.
The appointment that I had to cancel.|De afspraak die ik moest annuleren.
The colleagues who complain the most work the least.|De collega's die het meest klagen, werken het minst.
The landlord who promised to arrange it never called back.|De huisbaas die beloofde het te regelen, heeft nooit teruggebeld.
The apartment that we saw yesterday is bigger than the house where we live now.|Het appartement dat we gisteren gezien hebben, is groter dan het huis waar we nu wonen.

## er|Er|Er is, ik heb er twee, ik denk erover na|B1
> Track seventeen. Er. This little word does many jobs. {Er is} means there is. {Ik heb er twee} means I have two of them. And with a little word like {over}: {ik denk erover na}, I'm thinking about it.
= {Er is / er zijn} = there is / there are.
= With a number or amount: {Ik heb er twee.} {Ik heb er geen.}
= {Er} + preposition replaces it/that after a preposition: {over het} becomes {erover}. In a sentence the two parts split: {Ik denk erover na}, {Ik heb er geen zin in}.
= {Er} also means there (a place): {Ik woon er al jaren.}
There's a problem.|Er is een probleem.
There are a lot of people here.|Er zijn hier veel mensen.
Is there a supermarket nearby?|Is er een supermarkt in de buurt?
There's no time.|Er is geen tijd.
I have two of them.|Ik heb er twee.
I don't have any.|Ik heb er geen.
I've lived there for years.|Ik woon er al jaren.
+ the solution|de oplossing
There's a solution.|Er is een oplossing.
Is there a solution for it?|Is er een oplossing voor?
+ to think about|nadenken over
I'm thinking about it.|Ik denk erover na.
Have you thought about it?|Heb je erover nagedacht?
I don't feel like it.|Ik heb er geen zin in.
I'm annoyed by it.|Ik erger me eraan.
What do you think of it?|Wat vind je ervan?
I don't know anything about it.|Ik weet er niets van.
+ the chance|de kans
There's a chance that it'll rain tomorrow.|Er is een kans dat het morgen regent.
+ to take into account|rekening houden met
I didn't take it into account.|Ik heb er geen rekening mee gehouden.
Did you take the rent into account?|Heb je rekening gehouden met de huur?
Something happened.|Er is iets gebeurd.
There were too many people, so we left.|Er waren te veel mensen, dus we zijn weggegaan.
I've thought about it for a long time, but there's no easy solution.|Ik heb er lang over nagedacht, maar er is geen makkelijke oplossing.
We didn't take into account that there was a meeting.|We hebben er geen rekening mee gehouden dat er een vergadering was.

## als|If… then|Als, tenzij, voor het geval: real conditions|B1
> Track eighteen. If, then. {Als} means if, and it sends the verb to the end. If the sentence starts with the {als} part, the next verb comes right after the comma. {Als het regent, blijf ik thuis.}
= {Als} = if, verb to the end: {Als het regent, blijf ik thuis.}
= {Tenzij} = unless. {Voor het geval} = in case.
= After an {als} clause, Dutch often adds {dan}: {Als hij belt, zeg dan ...}
If it rains, I'll stay home.|Als het regent, blijf ik thuis.
I'll stay home if it rains.|Ik blijf thuis als het regent.
If you want, we can go together.|Als je wilt, kunnen we samen gaan.
If I'm tired, I don't cook.|Als ik moe ben, kook ik niet.
If the train is late, I'll take a taxi.|Als de trein te laat is, neem ik een taxi.
What do you do if you're ill?|Wat doe je als je ziek bent?
+ to hurry up|opschieten
Hurry up!|Schiet op!
If you don't hurry up, you'll miss the bus.|Als je niet opschiet, mis je de bus.
+ to work out, to manage|lukken
Are you managing?|Lukt het?
If it doesn't work, call me.|Als het niet lukt, bel me dan.
If it works out, we'll move in the summer.|Als het lukt, verhuizen we in de zomer.
+ unless|tenzij
I'll come, unless it rains.|Ik kom, tenzij het regent.
We'll go by bike, unless it's too cold.|We gaan met de fiets, tenzij het te koud is.
+ in case|voor het geval
Take an umbrella, in case it rains.|Neem een paraplu mee, voor het geval het regent.
I'm leaving early, in case the train is late.|Ik vertrek vroeg, voor het geval de trein te laat is.
If you have time, can you do the groceries?|Als je tijd hebt, kun je dan de boodschappen doen?
If you don't understand it, just ask.|Als je het niet begrijpt, vraag het gewoon.
If he calls, tell him that I'm not home.|Als hij belt, zeg dan dat ik niet thuis ben.
If the landlord doesn't arrange it, we'll have to find a solution ourselves.|Als de huisbaas het niet regelt, moeten we zelf een oplossing vinden.
If it's nice weather tomorrow, we're going to the beach, unless you have to work.|Als het morgen mooi weer is, gaan we naar het strand, tenzij je moet werken.
If you practise every day, it'll work out, even if it's hard.|Als je elke dag oefent, lukt het wel, zelfs als het moeilijk is.

## zou|Would|Zou plus a verb at the end; als ik… had, zou ik…|B1
> Track nineteen. Would. {Zou} with a verb at the end means would. {Ik zou dat niet doen.} For situations that aren't real, use {als} with the past, and {zou} in the other half. {Als ik tijd had, zou ik komen.}
= {Zou / zouden} + infinitive at the end = would: {Ik zou dat niet doen.}
= Unreal now: {als} + simple past, {zou} + infinitive: {Als ik tijd had, zou ik komen.}
= Unreal past: {als} + {had/was} + participle, {zou} + participle + {hebben/zijn}: {Als ik dat had geweten, zou ik gekomen zijn.}
= Polite: {Zou je me kunnen helpen?} {Ik zou graag ... willen.}
I'd like a coffee.|Ik zou graag een koffie willen.
I'd like to go to Italy.|Ik zou graag naar Italië gaan.
Could you help me?|Zou je me kunnen helpen?
I wouldn't do that.|Ik zou dat niet doen.
What would you do?|Wat zou jij doen?
You should go to the doctor.|Je zou naar de dokter moeten gaan.
If I had time, I would come.|Als ik tijd had, zou ik komen.
If I had money, I would buy a house.|Als ik geld had, zou ik een huis kopen.
If I were you, I would stay home.|Als ik jou was, zou ik thuisblijven.
+ to win|winnen
If I won the lottery, I would stop working.|Als ik de loterij won, zou ik stoppen met werken.
+ suppose|stel dat
Suppose it rains.|Stel dat het regent.
Suppose he doesn't come, what would you do then?|Stel dat hij niet komt, wat zou je dan doen?
+ it could be|het zou kunnen
It could be that he forgot it.|Het zou kunnen dat hij het vergeten is.
Would you like to come along?|Zou je mee willen komen?
It would be nice if you came.|Het zou leuk zijn als je kwam.
If it weren't so expensive, we would move.|Als het niet zo duur was, zouden we verhuizen.
I would have called you.|Ik zou je gebeld hebben.
If I had known that, I would have come.|Als ik dat had geweten, zou ik gekomen zijn.
If the rent were lower, we could save more.|Als de huur lager was, zouden we meer kunnen sparen.
Suppose you won the lottery, would you still work?|Stel dat je de loterij won, zou je dan nog werken?
If I had prepared better, the conversation would have gone better.|Als ik me beter had voorbereid, zou het gesprek beter zijn gegaan.

## passive|It is done (passive)|Worden and zijn with the past form: het huis wordt verkocht|B1
> Track twenty. It is done. The passive uses {worden} with the past form: {het huis wordt verkocht}. In the past it's {werd}, and when it's finished, {is}: {het huis is verkocht}. By someone is {door}.
= Present: {wordt/worden} + participle: {Het huis wordt verkocht.} Simple past: {werd/werden}.
= Finished result: {is/zijn} + participle: {Het huis is verkocht.}
= By someone: {door}: {door mijn baas}. With no subject, use {er}: {Er wordt hier veel gebouwd.}
= With a modal: {moet geannuleerd worden}.
The house is being sold.|Het huis wordt verkocht.
The house has been sold.|Het huis is verkocht.
Dutch is spoken here.|Hier wordt Nederlands gesproken.
The bill is paid by my boss.|De rekening wordt door mijn baas betaald.
The meeting was cancelled.|De vergadering werd geannuleerd.
The meeting has been cancelled.|De vergadering is geannuleerd.
Everything has been arranged.|Alles is geregeld.
+ to build|bouwen
A lot is being built here.|Er wordt hier veel gebouwd.
When was this house built?|Wanneer is dit huis gebouwd?
+ to repair|repareren
My bike is being repaired.|Mijn fiets wordt gerepareerd.
Has the heating been repaired yet?|Is de verwarming al gerepareerd?
+ to send|versturen
The letter was sent yesterday.|De brief is gisteren verstuurd.
The parcel hasn't been delivered yet.|Het pakketje is nog niet bezorgd.
Nothing has been decided yet.|Er is nog niets beslist.
The appointment has to be cancelled.|De afspraak moet geannuleerd worden.
Smoking is not allowed here.|Hier mag niet gerookt worden.
The rent is raised every year.|De huur wordt elk jaar verhoogd.
The house where I grew up has been sold.|Het huis waar ik ben opgegroeid, is verkocht.
The landlord says that the heating will be repaired next week.|De huisbaas zegt dat de verwarming volgende week gerepareerd wordt.
Because a lot is being built here, the neighbourhood is getting busier and busier.|Omdat er hier veel gebouwd wordt, wordt de buurt steeds drukker.
The heating should have been repaired long ago.|De verwarming had allang gerepareerd moeten worden.

## mix|Everything together (B1 mix)|Long sentences mixing all the structures|B1
> Track twenty-one. Everything together. Long sentences that mix all the structures. Take your time, and use the rewind button whenever you need it.
= {Daarom, bovendien, uiteindelijk} at the start are followed by the verb: {Daarom leer ik Nederlands.}
= {Hoewel} = although, verb to the end: {Hoewel het regent, ga ik wandelen.}
= Three verbs at the end are normal in Dutch: {omdat ik wil kunnen verstaan ...}
+ that's why|daarom
That's why I'm learning Dutch.|Daarom leer ik Nederlands.
I live here, that's why I'm learning Dutch.|Ik woon hier, daarom leer ik Nederlands.
+ although|hoewel
Although it's raining, I'm going for a walk.|Hoewel het regent, ga ik wandelen.
I'm going for a walk, although it's raining.|Ik ga wandelen, hoewel het regent.
+ besides, moreover|bovendien
It's too expensive, and besides, I don't have time.|Het is te duur, en bovendien heb ik geen tijd.
+ in the end|uiteindelijk
In the end we didn't move.|Uiteindelijk zijn we niet verhuisd.
In the end it worked out.|Uiteindelijk is het gelukt.
As soon as the heating has been repaired, I'll call you.|Zodra de verwarming gerepareerd is, bel ik je.
Although he earns more than me, he's always complaining about money.|Hoewel hij meer verdient dan ik, klaagt hij steeds over geld.
I didn't know that the meeting had been cancelled, that's why I came.|Ik wist niet dat de vergadering geannuleerd was, daarom ben ik gekomen.
If you had told me that earlier, I wouldn't have hurried.|Als je me dat eerder had verteld, zou ik me niet gehaast hebben.
The colleague I work with says that he's going to look for a new job.|De collega met wie ik samenwerk, zegt dat hij een nieuwe baan gaat zoeken.
I wonder whether we should cancel the appointment, because I don't feel well.|Ik vraag me af of we de afspraak moeten annuleren, want ik voel me niet lekker.
We had agreed to meet at eight, but when I arrived, nobody was there.|We hadden om acht uur afgesproken, maar toen ik aankwam, was er niemand.
I thought about it for a long time, and in the end I decided to stay.|Ik heb er lang over nagedacht, en uiteindelijk heb ik besloten om te blijven.
Although the rent keeps going up, we're staying here, because we like the neighbourhood.|Hoewel de huur steeds hoger wordt, blijven we hier, omdat we de buurt leuk vinden.
Before I moved here, I didn't know that it would be so hard to find a house.|Voordat ik hier kwam wonen, wist ik niet dat het zo moeilijk zou zijn om een huis te vinden.
It could be that the parcel was delivered to the neighbours, because nobody was home.|Het zou kunnen dat het pakketje bij de buren is bezorgd, omdat er niemand thuis was.
If I had saved more, I could have bought the house that we saw last year.|Als ik meer had gespaard, had ik het huis kunnen kopen dat we vorig jaar gezien hebben.
I try to practise every day, because I want to be able to understand what my colleagues say.|Ik probeer elke dag te oefenen, omdat ik wil kunnen verstaan wat mijn collega's zeggen.

## objpron|Him, her, it (object pronouns)|Me, je, hem, haar, het, ons, ze, and two pronouns together|B1
> Track twenty-two. Him, her, it. Object pronouns are {me, je, hem, haar, het, ons} and {ze}. They come right after the verb: {Ik zie hem morgen.} When there are two, {het} comes first: {Ik geef het hem.}
= Object pronouns: {me/mij, je/jou, hem, haar, het, ons, jullie, ze/hen}. Use {mij} and {jou} for emphasis.
= For things: a de-word becomes {hem}, a het-word becomes {het}: {De sleutel? Ik heb hem.} {Het boek? Ik heb het niet.}
= Two pronouns: {het} first: {Ik stuur het je.} {Kun je het me laten zien?}
I'll see him tomorrow.|Ik zie hem morgen.
Do you know her?|Ken je haar?
Can you help us?|Kun je ons helpen?
I'll call you tonight.|Ik bel je vanavond.
I don't understand them.|Ik begrijp ze niet.
+ the key|de sleutel
The key? I have it.|De sleutel? Ik heb hem.
I can't find the key anywhere.|Ik kan de sleutel nergens vinden.
Have you seen the book? I don't have it.|Heb je het boek gezien? Ik heb het niet.
+ to borrow|lenen
Can I borrow your bike?|Mag ik je fiets lenen?
I borrowed it from my neighbour.|Ik heb hem van mijn buurman geleend.
+ to give back|teruggeven
I'll give the bike back tomorrow.|Ik geef de fiets morgen terug.
Give it to me.|Geef het me.
I'll send it to you.|Ik stuur het je.
+ to show|laten zien
Can you show it to me?|Kun je het me laten zien?
I showed them the house.|Ik heb ze het huis laten zien.
Did you give it back to him?|Heb je het hem teruggegeven?
I asked her, but she didn't answer me.|Ik heb het haar gevraagd, maar ze heeft me geen antwoord gegeven.
Can you send it to us as soon as you have it?|Kun je het ons sturen zodra je het hebt?
My neighbour lent me his bike, but I haven't given it back yet.|Mijn buurman heeft me zijn fiets geleend, maar ik heb hem nog niet teruggegeven.
The key? I gave it to him yesterday, but he says he doesn't have it.|De sleutel? Die heb ik hem gisteren gegeven, maar hij zegt dat hij hem niet heeft.

## tmp|When, how, where (word order)|Time, then manner, then place|B1
> Track twenty-three. When, how, where. After the verb, the usual order is time, then manner, then place. {Ik ga morgen met de trein naar Utrecht.}
= Order after the verb: {time}, then {manner}, then {place}. When, how, where.
= {Niet} goes before the manner and the place: {Ik ga morgen niet met de auto naar mijn werk.}
= Put the time first for emphasis, and the verb still comes second: {Morgen ga ik met de trein naar Utrecht.}
= With a modal, Dutch often drops {gaan}: {Ik moet morgen naar de dokter.}
I'm going to Utrecht tomorrow.|Ik ga morgen naar Utrecht.
I'm going by train.|Ik ga met de trein.
I'm going to Utrecht by train tomorrow.|Ik ga morgen met de trein naar Utrecht.
We work at home on Fridays.|We werken op vrijdag thuis.
She cycles to work every day.|Ze fietst elke dag naar haar werk.
+ together|samen
We often eat together at home.|We eten vaak samen thuis.
We're having dinner together in town tonight.|We eten vanavond samen in de stad.
+ on foot|lopend
I go to the station on foot.|Ik ga lopend naar het station.
Tomorrow I'm walking to the market.|Morgen ga ik lopend naar de markt.
+ just quickly|even snel
I'm just quickly going to the supermarket.|Ik ga even snel naar de supermarkt.
+ alone|alleen
He always travels alone.|Hij reist altijd alleen.
Last year he travelled alone to Spain by bus.|Vorig jaar is hij alleen met de bus naar Spanje gereisd.
I'm not going to work by car tomorrow.|Ik ga morgen niet met de auto naar mijn werk.
Did you go to the meeting by bike yesterday?|Ben je gisteren met de fiets naar de vergadering gegaan?
Tomorrow morning I have to go to the doctor alone, because my partner is working.|Ik moet morgenochtend alleen naar de dokter, want mijn partner werkt.
Usually I walk to work, but when it rains I take the bus.|Meestal loop ik naar mijn werk, maar als het regent, neem ik de bus.
On Saturday I'll quickly cycle to the market, and then we'll eat together at home.|Op zaterdag ga ik even snel met de fiets naar de markt, en dan eten we samen thuis.

## requests|Do this, please (requests)|Imperatives with even and maar, polite questions|B1
> Track twenty-four. Requests. For a command, use just the stem of the verb: {Kom binnen.} To sound friendly, add {even} or {maar}: {Wacht even.} Or ask a question: {Kun je me even helpen?} With {u}, it's very polite.
= Imperative = the stem, for everyone: {kom, ga, doe, wacht}.
= Soften it with {even, maar, eens}: {Kijk maar.} {Wacht even.}
= Polite questions: {Kun je...? Wil je...? Zou je... kunnen?} With {u}: {Kunt u...?}
= Negative: {Vergeet het niet.} {Maak je geen zorgen.}
Come in.|Kom binnen.
Wait a moment.|Wacht even.
Don't forget it.|Vergeet het niet.
Sit down.|Ga zitten.
Go ahead and have a look.|Kijk maar.
Can you help me for a moment?|Kun je me even helpen?
Could you close the door?|Zou je de deur kunnen dichtdoen?
+ to pass, to hand|aangeven
Can you pass me the salt?|Kun je me het zout even aangeven?
+ louder|harder
Could you speak a bit louder?|Zou u iets harder kunnen praten?
Could you speak a bit more slowly?|Kunt u wat langzamer praten?
+ to fill in|invullen
Just fill in this form.|Vul dit formulier maar in.
Where do I have to fill that in?|Waar moet ik dat invullen?
+ to sign|tekenen
Sign here, please.|Teken hier maar.
Don't worry.|Maak je geen zorgen.
Take your time.|Neem de tijd.
Let me know.|Laat het me weten.
Let me know as soon as you know more.|Laat het me weten zodra je meer weet.
Would you mind filling this in and signing it?|Zou u dit willen invullen en tekenen?
Wait a moment, I'll just check whether the doctor has time.|Wacht even, ik kijk even of de dokter tijd heeft.
Don't forget to take the key, and call me if you can't find it.|Vergeet niet de sleutel mee te nemen, en bel me als je hem niet kunt vinden.

## possess|Mine, yours (possessives)|Mijn, jouw, ons, onze, hun, van mij, die van haar|B1
> Track twenty-five. Mine and yours. {Mijn, jouw, zijn, haar, ons} or {onze, jullie, hun}. {Ons} is for het-words, {onze} for de-words. Mine is {van mij}.
= {mijn, je/jouw, zijn, haar, ons/onze, jullie, hun}: {ons huis} (het), {onze buurt} (de).
= Mine, yours: {van mij, van jou, van hem, van ons}: {Die fiets is van mij.} Also {de mijne, de onze}.
= Someone else's: {die van haar} (de-word) or {dat van hen} (het-word): {Ons appartement is kleiner dan dat van hen.}
This is my bike.|Dit is mijn fiets.
Is that your bike?|Is dat jouw fiets?
That's not mine.|Dat is niet van mij.
Our house is small.|Ons huis is klein.
Our neighbourhood is quiet.|Onze buurt is rustig.
Their children are already grown up.|Hun kinderen zijn al groot.
+ the bag|de tas
Whose bag is this?|Van wie is deze tas?
Is this bag yours?|Is deze tas van jou?
+ the coat|de jas
I can't find my coat.|Ik kan mijn jas niet vinden.
Isn't that your coat?|Is dat niet jouw jas?
+ the friend, female|de vriendin
My friend's brother lives here.|De broer van mijn vriendin woont hier.
Is this your coat or your friend's?|Is dit jouw jas of die van je vriendin?
+ the opinion|de mening
That's my opinion, not hers.|Dat is mijn mening, niet die van haar.
Everyone has their own opinion.|Iedereen heeft zijn eigen mening.
Their landlord is nicer than ours.|Hun huisbaas is aardiger dan de onze.
Our apartment is smaller than theirs, but our rent is higher.|Ons appartement is kleiner dan dat van hen, maar onze huur is hoger.
My colleague borrowed my bike, and now he can't find his key.|Mijn collega heeft mijn fiets geleend, en nu kan hij zijn sleutel niet vinden.

## never|Not yet, never, nobody|Nog niet, niet meer, nooit, niemand, nergens|B1
> Track twenty-six. Not, never, nobody. Besides {niet} and {geen}, Dutch has {nooit, niemand, niets} and {nergens}. And two useful pairs: {nog niet} means not yet, and {niet meer} means not anymore.
= {nog niet} not yet, {niet meer} not anymore, {nog nooit} never (ever), {geen ... meer} no more.
= {niemand} nobody, {niets} or {niks} nothing, {nergens} nowhere, {nooit} never.
= {ook niet} not either: {Ik ook niet.} {helemaal niet} not at all. {niet eens} not even. {nauwelijks} hardly.
I don't know yet.|Ik weet het nog niet.
He doesn't live here anymore.|Hij woont hier niet meer.
I've never been there.|Ik ben er nog nooit geweest.
Nobody knows.|Niemand weet het.
I don't see anything.|Ik zie niets.
Me neither.|Ik ook niet.
+ nowhere|nergens
I can't find it anywhere.|Ik kan het nergens vinden.
You can't park anywhere here.|Je kunt hier nergens parkeren.
+ not at all|helemaal niet
I don't understand it at all.|Ik begrijp het helemaal niet.
That's not true at all.|Dat is helemaal niet waar.
+ hardly|nauwelijks
I hardly slept.|Ik heb nauwelijks geslapen.
We hardly have time.|We hebben nauwelijks tijd.
+ not even|niet eens
He didn't even call.|Hij heeft niet eens gebeld.
She hasn't even paid the bill yet.|Ze heeft de rekening nog niet eens betaald.
Nobody told me anything.|Niemand heeft me iets verteld.
I don't have a car anymore, and I've never had a bike.|Ik heb geen auto meer, en ik heb nog nooit een fiets gehad.
He hardly earns anything, but he never complains.|Hij verdient bijna niets, maar hij klaagt nooit.
I've looked everywhere, but I can't find my key anywhere.|Ik heb overal gezocht, maar ik kan mijn sleutel nergens vinden.
We haven't decided anything yet, because nobody has time.|We hebben nog niets besloten, omdat niemand tijd heeft.

## prepverbs|Waiting for, thinking of|Verbs with a fixed little word: wachten op, denken aan|B1
> Track twenty-seven. Verbs with a fixed little word. Dutch says {wachten op}, {denken aan}, {houden van}, {zorgen voor}. Learn them as one piece.
= Common pairs: {wachten op, denken aan, houden van, zorgen voor, kijken naar, luisteren naar, afhangen van, trots zijn op, bezig zijn met, wennen aan}.
= For a thing, use {er} + the little word: {Ik wacht erop.} {Ik denk eraan.} In a sentence they split: {Ik wacht er al weken op.}
= Questions: {Waar denk je aan?} For a person: {Op wie wacht je?}
I'm waiting for the bus.|Ik wacht op de bus.
I'm thinking of you.|Ik denk aan jou.
I love music.|Ik hou van muziek.
I'm listening to the radio.|Ik luister naar de radio.
What are you looking at?|Waar kijk je naar?
+ to take care of|zorgen voor
Who takes care of the dog?|Wie zorgt voor de hond?
She takes care of her mother.|Ze zorgt voor haar moeder.
+ to depend on|afhangen van
It depends on the weather.|Het hangt af van het weer.
That depends on the rent.|Dat hangt af van de huur.
+ proud of|trots op
I'm proud of you.|Ik ben trots op je.
+ to be busy with|bezig zijn met
What are you busy with?|Waar ben je mee bezig?
I'm busy with the move.|Ik ben bezig met de verhuizing.
+ used to|gewend aan
Are you used to the neighbourhood yet?|Ben je al gewend aan de buurt?
Remember!|Denk eraan!
I've been waiting for it for weeks.|Ik wacht er al weken op.
Whether we move depends on whether we find a house.|Of we verhuizen, hangt ervan af of we een huis vinden.
I'm proud of my son, because he takes good care of his little sister.|Ik ben trots op mijn zoon, omdat hij goed voor zijn zusje zorgt.
I'm still not used to the noise, but I don't think about it anymore.|Ik ben nog steeds niet aan het lawaai gewend, maar ik denk er niet meer aan.
We've been busy with it for months, and now we're waiting for an answer from the landlord.|We zijn er al maanden mee bezig, en nu wachten we op een antwoord van de huisbaas.

## pastperf|Had done (past perfect)|Had or was with the past form: ik had al gegeten|B1
> Track twenty-eight. Had done. For something that happened before another moment in the past, use {had} or {was} with the past form. {Ik had al gegeten.} {Hij was al vertrokken.}
= {had/hadden} + past form, or {was/waren} for the zijn-verbs: {De trein was al vertrokken.}
= Often with {al} (already), {nog nooit} (never before), {toen} and {nadat}.
= In unreal conditions: {Als je me had gewaarschuwd, was ik niet gekomen.}
I had already eaten.|Ik had al gegeten.
He had already left.|Hij was al vertrokken.
We had never seen that before.|We hadden dat nog nooit gezien.
She had forgotten it.|Ze was het vergeten.
Had you already paid?|Had je al betaald?
When I arrived, the meeting had already started.|Toen ik aankwam, was de vergadering al begonnen.
+ to change|veranderen
+ to recognise|herkennen
I didn't recognise him, because he had changed a lot.|Ik herkende hem niet, want hij was erg veranderd.
+ before, earlier|eerder
I had been there before.|Ik was er al eerder geweest.
+ to tell|vertellen
Nobody had told me.|Niemand had het me verteld.
He told me that he had found a new job.|Hij vertelde me dat hij een nieuwe baan had gevonden.
+ to warn|waarschuwen
I had warned you!|Ik had je gewaarschuwd!
After we had tidied up, we went to bed.|Nadat we hadden opgeruimd, gingen we naar bed.
I saw that I had forgotten my key.|Ik zag dat ik mijn sleutel vergeten was.
She had promised to come, but she had forgotten.|Ze had beloofd te komen, maar ze was het vergeten.
If you had warned me, I wouldn't have come.|Als je me had gewaarschuwd, was ik niet gekomen.
When we got home, we saw that someone had been in the house.|Toen we thuiskwamen, zagen we dat er iemand in huis was geweest.

## shouldhave|Should have, could have|Had + two verbs at the end: ik had het moeten doen|B1
> Track twenty-nine. Should have, could have. Dutch says it with {had} and two verbs at the end. {Ik had het moeten doen.} I should have done it. {Je had het kunnen vragen.} You could have asked.
= {had ... moeten} = should have: {Ik had eerder moeten vertrekken.}
= {had ... kunnen} = could have. {had ... willen} = would have liked to: {Ik had graag willen komen.}
= The perfect of a modal also uses two infinitives: {Ik heb niet kunnen slapen.} {We hebben lang moeten wachten.}
I should have done it.|Ik had het moeten doen.
You could have asked.|Je had het kunnen vragen.
I couldn't sleep.|Ik heb niet kunnen slapen.
We had to wait a long time.|We hebben lang moeten wachten.
I should have left earlier.|Ik had eerder moeten vertrekken.
You shouldn't have said that.|Dat had je niet moeten zeggen.
+ to prevent|voorkomen
We could have prevented that.|Dat hadden we kunnen voorkomen.
+ to check|controleren
I should have checked it.|Ik had het moeten controleren.
+ the mistake|de fout
Everyone makes mistakes.|Iedereen maakt fouten.
You could have told me about the mistake.|Je had me over de fout kunnen vertellen.
+ a pity|jammer
It's a pity you couldn't come.|Jammer dat je niet kon komen.
I would have liked to come, but I had to work.|Ik had graag willen komen, maar ik moest werken.
We should have booked earlier.|We hadden eerder moeten reserveren.
You should have checked the bill before you paid.|Je had de rekening moeten controleren voordat je betaalde.
If I had known, I could have prevented it.|Als ik het had geweten, had ik het kunnen voorkomen.
We couldn't find a house, so we had to stay longer.|We hebben geen huis kunnen vinden, dus we hebben langer moeten blijven.

## busy|I'm doing it right now|Aan het + verb, and zitten te, staan te, liggen te|B1
> Track thirty. Doing it right now. Dutch says {ik ben aan het koken} for I'm cooking right now. And with sitting, standing or lying: {ik zit te lezen}, {hij staat te wachten}.
= {zijn + aan het + infinitive}: {Ik ben aan het werken.} The object goes before {aan het}: {Ik ben de keuken aan het schoonmaken.}
= {zitten, staan, liggen, lopen + te + infinitive}: {Ze zit te lezen.} {De kinderen liggen te slapen.}
= Past: {Ik was aan het koken toen je belde.}
I'm cooking.|Ik ben aan het koken.
I'm working right now.|Ik ben aan het werken.
It's raining.|Het is aan het regenen.
She's sitting reading.|Ze zit te lezen.
He's waiting at the station.|Hij staat op het station te wachten.
The children are sleeping.|De kinderen liggen te slapen.
+ to clean|schoonmaken
I'm cleaning the kitchen.|Ik ben de keuken aan het schoonmaken.
+ to paint|schilderen
We're painting the house.|We zijn het huis aan het schilderen.
+ to fix|maken
He's fixing his bike.|Hij is zijn fiets aan het maken.
+ to chat|kletsen
They're standing chatting in the kitchen.|Ze staan in de keuken te kletsen.
I was cooking when you called.|Ik was aan het koken toen je belde.
He sat watching TV the whole evening.|Hij zat de hele avond tv te kijken.
What were you doing when it happened?|Wat was je aan het doen toen het gebeurde?
I've been standing here waiting for an hour.|Ik sta hier al een uur te wachten.
Don't call now, I'm cleaning the house and the children are sleeping.|Bel nu niet, ik ben het huis aan het schoonmaken en de kinderen liggen te slapen.
While we were painting the kitchen, the neighbours stood chatting outside.|Terwijl we de keuken aan het schilderen waren, stonden de buren buiten te kletsen.

## laten|Have it done (laten)|Laten: let me, let's, have something repaired|B1
> Track thirty-one. Laten. {Laten} means to let, or to have something done. {Ik laat mijn fiets repareren.} I'm having my bike repaired. {Laat me even denken.} Let me think.
= {laten + infinitive} at the end: {Ik laat morgen mijn haar knippen.}
= {Laat me ...} = let me. {Laten we ...} = let's: {Laten we gaan.}
= Perfect: {Ik heb mijn fiets laten repareren.} (two infinitives). Also {laten vallen} (drop), {laten zien} (show), {laten weten} (let know).
Let me think.|Laat me even denken.
Let's go.|Laten we gaan.
Let's eat something.|Laten we iets eten.
I'm having my bike repaired.|Ik laat mijn fiets repareren.
+ to cut hair|knippen
I'm getting my hair cut tomorrow.|Ik laat morgen mijn haar knippen.
+ to drop|laten vallen
I dropped my phone.|Ik heb mijn telefoon laten vallen.
Careful, don't drop it.|Pas op, laat het niet vallen.
+ to keep someone waiting|laten wachten
Sorry for keeping you waiting.|Sorry dat ik je heb laten wachten.
+ to have a look at, to check|nakijken
I'm having the heating checked.|Ik laat de verwarming nakijken.
Did you have the bike repaired?|Heb je de fiets laten repareren?
Let me pay.|Laat mij maar betalen.
Show me.|Laat eens zien.
Let me know if you need help.|Laat het me weten als je hulp nodig hebt.
He let me use his car.|Hij liet me zijn auto gebruiken.
We had the kitchen painted, because we didn't have time.|We hebben de keuken laten schilderen, want we hadden geen tijd.
Let's not wait until the landlord arranges it.|Laten we niet wachten tot de huisbaas het regelt.
I'll have the heating checked before it gets cold.|Ik laat de verwarming nakijken voordat het koud wordt.
She dropped the key, and now we can't find it anywhere.|Ze heeft de sleutel laten vallen, en nu kunnen we hem nergens vinden.

## adjend|A big house, the big house|Adjective endings: een groot huis, het grote huis|B1
> Track thirty-two. Adjective endings. Before a noun, an adjective usually gets an {e}: {de grote stad}. Only with {een}, or nothing, before a het-word, there's no {e}: {een groot huis}.
= Add {-e}: {de oude fiets, het oude huis, oude huizen, een oude fiets}.
= No {-e}: {een} + het-word: {een groot huis}; a het-word with no article: {vers brood}. And after the noun: {het huis is groot}.
= Spelling changes: {groot, grote}; {wit, witte}; {lief, lieve}; {duur, dure}.
a big city|een grote stad
a big house|een groot huis
the big house|het grote huis
I have a new bike.|Ik heb een nieuwe fiets.
We have a small garden.|We hebben een kleine tuin.
That's a nice restaurant.|Dat is een leuk restaurant.
+ the view|het uitzicht
The apartment has a beautiful view.|Het appartement heeft een mooi uitzicht.
+ the city centre|het centrum
We live in the old centre.|We wonen in het oude centrum.
+ light, bright|licht
We're looking for a light apartment.|We zoeken een licht appartement.
The light apartment is more expensive than the dark one.|Het lichte appartement is duurder dan het donkere.
+ second-hand|tweedehands
I bought a second-hand bike.|Ik heb een tweedehands fiets gekocht.
Do you have fresh bread?|Heeft u vers brood?
Those are expensive shoes.|Dat zijn dure schoenen.
The new neighbours have a big black dog.|De nieuwe buren hebben een grote zwarte hond.
We have a small kitchen, but a big living room.|We hebben een kleine keuken, maar een grote woonkamer.
I'm looking for a cheap, quiet apartment with a beautiful view.|Ik zoek een goedkoop, rustig appartement met een mooi uitzicht.
The old house in the centre was too dark, so we bought a light apartment outside the city.|Het oude huis in het centrum was te donker, dus we hebben een licht appartement buiten de stad gekocht.

## elkaar|Each other, myself (elkaar, zelf)|Elkaar for each other, zelf for doing it yourself|B1
> Track thirty-three. Each other and self. {Elkaar} means each other: {We zien elkaar morgen.} {Zelf} means myself or yourself, for emphasis: {Ik doe het zelf.}
= {elkaar} = each other: {We kennen elkaar al lang.} With a little word: {met elkaar, naast elkaar}.
= {zelf} = in person, without help: {Ik heb het zelf gemaakt.} That's different from the reflexive {zich}.
= {zelfs}, with an s, means even: {zelfs als het regent}.
We'll see each other tomorrow.|We zien elkaar morgen.
They know each other.|Ze kennen elkaar.
I'll do it myself.|Ik doe het zelf.
Did you make it yourself?|Heb je het zelf gemaakt?
+ to help each other|elkaar helpen
Neighbours help each other here.|Buren helpen elkaar hier.
+ next to each other|naast elkaar
We live next to each other.|We wonen naast elkaar.
We sat next to each other.|We zaten naast elkaar.
+ to run into|tegenkomen
We ran into each other at the market.|We kwamen elkaar tegen op de markt.
+ separately|apart
We'll pay separately.|We betalen apart.
The landlord came himself.|De huisbaas kwam zelf.
I repaired my bike myself.|Ik heb mijn fiets zelf gerepareerd.
How long have you known each other?|Hoe lang kennen jullie elkaar al?
We talk to each other every day.|We praten elke dag met elkaar.
We don't always understand each other.|We begrijpen elkaar niet altijd.
I ran into my old colleague, but we didn't recognise each other.|Ik kwam mijn oude collega tegen, maar we herkenden elkaar niet.
We could have helped each other, if we had talked to each other earlier.|We hadden elkaar kunnen helpen, als we eerder met elkaar hadden gepraat.
He always says he does everything himself, but his neighbours help him every week.|Hij zegt altijd dat hij alles zelf doet, maar zijn buren helpen hem elke week.

## pairs|Both, either, not only|Zowel… als, niet alleen… maar ook, of… of, hoe… hoe|B1
> Track thirty-four. Word pairs. {Zowel ... als} means both and. {Niet alleen ... maar ook} means not only, but also. {Of ... of} means either or. And {hoe ... hoe} means the more, the better.
= {zowel ... als} = both ... and: {zowel mijn broer als mijn zus}.
= {niet alleen ... maar ook}: {Het is niet alleen duur, maar ook klein.}
= {of ... of} = either ... or. {noch ... noch} = neither ... nor (formal).
= {hoe ... hoe} = the ... the: {Hoe eerder, hoe beter.} The verb goes to the end of the first part and right after the second {hoe}-part.
Both my brother and my sister live here.|Zowel mijn broer als mijn zus wonen hier.
It's not only expensive, but also small.|Het is niet alleen duur, maar ook klein.
Either we go now, or we stay at home.|Of we gaan nu, of we blijven thuis.
The sooner, the better.|Hoe eerder, hoe beter.
+ both, the two of us|allebei
We both work.|We werken allebei.
I like them both.|Ik vind ze allebei leuk.
+ neither ... nor|noch ... noch
He speaks neither French nor German.|Hij spreekt noch Frans noch Duits.
+ instead of|in plaats van
Let's walk instead of taking the bus.|Laten we lopen in plaats van de bus te nemen.
+ except|behalve
Everyone came, except my brother.|Iedereen kwam, behalve mijn broer.
He's not only my colleague, but also my neighbour.|Hij is niet alleen mijn collega, maar ook mijn buurman.
Both the kitchen and the bathroom have to be painted.|Zowel de keuken als de badkamer moeten geschilderd worden.
The longer I live here, the better I speak Dutch.|Hoe langer ik hier woon, hoe beter ik Nederlands spreek.
Either you call the landlord, or I'll do it myself.|Of jij belt de huisbaas, of ik doe het zelf.
We both work at home, except on Fridays.|We werken allebei thuis, behalve op vrijdag.
Instead of complaining, we should look for a solution.|In plaats van te klagen, zouden we een oplossing moeten zoeken.
The apartment is not only cheaper, it also has a nicer view.|Het appartement is niet alleen goedkoper, maar het heeft ook een mooier uitzicht.

## zodat|So that, which is why|Zodat, waardoor and dus|B1
> Track thirty-five. So that. {Zodat} means so that, and sends the verb to the end. {Waardoor} means which caused, or because of which. And {dus} means so, with normal order.
= {zodat} = so that, verb at the end: {Ik vertrek vroeg, zodat ik op tijd ben.}
= {waardoor} = because of which: {De trein had vertraging, waardoor ik te laat was.}
= {dus} = so, normal order: {Ik was moe, dus ik ging slapen.}
= Use {om te} when it's the same person, {zodat} when it's someone else: {Ik bel hem, zodat hij het weet.}
I'm leaving early so that I'm on time.|Ik vertrek vroeg, zodat ik op tijd ben.
I'll call him so that he knows.|Ik bel hem, zodat hij het weet.
Speak slowly so that everyone understands you.|Praat langzaam, zodat iedereen je begrijpt.
I was tired, so I went to sleep.|Ik was moe, dus ik ging slapen.
+ the delay|de vertraging
The train was delayed, which made me late.|De trein had vertraging, waardoor ik te laat was.
+ the traffic jam|de file
There was a traffic jam, which is why we missed the start.|Er was een file, waardoor we het begin hebben gemist.
+ to save time|tijd besparen
I work at home so that I save time.|Ik werk thuis, zodat ik tijd bespaar.
+ to remember, to keep in mind|onthouden
Write it down so that you remember it.|Schrijf het op, zodat je het onthoudt.
Remind me, so that I don't forget.|Herinner me eraan, zodat ik het niet vergeet.
We saved for years so that we could buy a house.|We hebben jarenlang gespaard, zodat we een huis konden kopen.
I had forgotten my key, which meant I had to wait outside.|Ik was mijn sleutel vergeten, waardoor ik buiten moest wachten.
The landlord repaired the heating, so that we're not cold anymore.|De huisbaas heeft de verwarming gerepareerd, zodat we het niet meer koud hebben.
There was a long traffic jam, so we arrived late, which meant the meeting had already started.|Er was een lange file, dus we kwamen te laat aan, waardoor de vergadering al begonnen was.

## toch|Still, anyway, despite|Toch, ondanks and hoewel|B1
> Track thirty-six. Still and despite. {Toch} means still, or anyway: {Het regent, maar ik ga toch.} {Ondanks} means despite: {ondanks de regen}. And {hoewel}, although, sends the verb to the end.
= {toch} = still, anyway: {Het is duur, maar we doen het toch.} At the start, the verb follows: {Toch denk ik ...}
= {ondanks} + a noun: {ondanks de regen}. With a whole clause, use {hoewel}.
= In a question, {toch} asks for agreement: {Je komt toch?} = You're coming, aren't you?
It's raining, but I'm going anyway.|Het regent, maar ik ga toch.
It's expensive, but we're doing it anyway.|Het is duur, maar we doen het toch.
You're coming, aren't you?|Je komt toch?
You know him, don't you?|Je kent hem toch?
Despite the rain, we went for a walk.|Ondanks de regen zijn we gaan wandelen.
Although I was tired, I couldn't sleep.|Hoewel ik moe was, kon ik niet slapen.
+ the warning|de waarschuwing
Despite the warning, he went anyway.|Ondanks de waarschuwing ging hij toch.
+ the price|de prijs
Despite the price, we bought it.|Ondanks de prijs hebben we het gekocht.
+ annoying|vervelend
It's annoying, but it's not a problem.|Het is vervelend, maar het is geen probleem.
+ in spite of everything|ondanks alles
In spite of everything, it was a nice day.|Ondanks alles was het een leuke dag.
I had warned him, but he did it anyway.|Ik had hem gewaarschuwd, maar hij deed het toch.
Still, I think we should try it.|Toch denk ik dat we het moeten proberen.
Despite the high price, the apartment was sold within a week.|Ondanks de hoge prijs was het appartement binnen een week verkocht.
It's annoying that the train is delayed again, but I'll still be on time.|Het is vervelend dat de trein weer vertraging heeft, maar ik ben toch op tijd.
Although nobody had warned us, we still arrived on time, despite the traffic jam.|Hoewel niemand ons had gewaarschuwd, kwamen we ondanks de file toch op tijd aan.

## reported|He said that… (reported speech)|Zeggen dat, vragen of, vragen om te|B1
> Track thirty-seven. Reported speech. To pass on what someone said, use {zeggen dat} or {vragen of}, and the verb goes to the end. Like in English, the tense moves back: {Ik ben moe} becomes {hij zei dat hij moe was}.
= {zeggen dat, vertellen dat, schrijven dat, antwoorden dat} + verb at the end.
= Questions: {vragen of} for yes or no, {vragen waar, wanneer, hoe} for the rest: {Ze vroeg of ik kwam.}
= Requests: {vragen om te}: {Mijn baas vroeg me om morgen te werken.}
He says he's tired.|Hij zegt dat hij moe is.
He said he was tired.|Hij zei dat hij moe was.
She asked if I was coming.|Ze vroeg of ik kwam.
They asked where we lived.|Ze vroegen waar we woonden.
+ to answer|antwoorden
I answered that I didn't know.|Ik antwoordde dat ik het niet wist.
+ to claim|beweren
He claims he paid the bill.|Hij beweert dat hij de rekening heeft betaald.
+ to ask to|vragen om
My boss asked me to work tomorrow.|Mijn baas vroeg me om morgen te werken.
+ the message|het bericht
She sent a message that she's coming later.|Ze stuurde een bericht dat ze later komt.
+ apparently|blijkbaar
Apparently he's going to move.|Blijkbaar gaat hij verhuizen.
The landlord wrote that the rent will be raised.|De huisbaas schreef dat de huur verhoogd wordt.
She asked me whether I could help her.|Ze vroeg me of ik haar kon helpen.
The doctor asked how long I had been ill.|De dokter vroeg hoe lang ik al ziek was.
He claims that nobody had told him.|Hij beweert dat niemand het hem had verteld.
I asked him why he hadn't answered my message.|Ik vroeg hem waarom hij mijn bericht niet had beantwoord.
My neighbour asked whether we wanted to come to dinner on Saturday.|Mijn buurvrouw vroeg of we zaterdag wilden komen eten.
Apparently the landlord had said that the heating would be repaired, but nobody came.|Blijkbaar had de huisbaas gezegd dat de verwarming gerepareerd zou worden, maar er kwam niemand.

## wishes|If only, I wish|Had ik maar, was het maar, ik wou dat|B1
> Track thirty-eight. Wishes and regrets. {Had ik maar meer tijd} means if only I had more time. {Was het maar zomer}, if only it were summer. And {ik wou dat} means I wish that.
= Verb first + {maar}: {Had ik maar meer tijd.} {Was het maar zomer.}
= {Ik wou dat} + past tense: {Ik wou dat ik het wist.} ({wou} is spoken Dutch for {wilde}.)
= Regrets about the past: {Had ik dat maar eerder geweten.} {Ik had beter thuis kunnen blijven.} {Ik heb er spijt van.}
If only I had more time.|Had ik maar meer tijd.
If only it were summer.|Was het maar zomer.
I wish I knew.|Ik wou dat ik het wist.
I wish you were here.|Ik wou dat je hier was.
If only I had known that earlier.|Had ik dat maar eerder geweten.
I'd have been better off staying at home.|Ik had beter thuis kunnen blijven.
+ the holiday|de vakantie
If only it were the holidays.|Was het maar vakantie.
+ to regret|spijt hebben van
I regret it.|Ik heb er spijt van.
Do you regret that you moved?|Heb je er spijt van dat je verhuisd bent?
+ luckily|gelukkig
Luckily it worked out.|Gelukkig is het gelukt.
+ hopefully|hopelijk
Hopefully it'll be nice weather tomorrow.|Hopelijk is het morgen mooi weer.
If only I had listened to you.|Had ik maar naar je geluisterd.
I wish I could speak better Dutch.|Ik wou dat ik beter Nederlands kon spreken.
I wish the neighbours weren't so loud.|Ik wou dat de buren niet zo luidruchtig waren.
If only I had checked the bill, then I wouldn't have paid too much.|Had ik de rekening maar gecontroleerd, dan had ik niet te veel betaald.
I don't regret that we moved, but I wish the rent were lower.|Ik heb er geen spijt van dat we verhuisd zijn, maar ik wou dat de huur lager was.
Hopefully you'll find a house soon, because I wish you lived closer.|Hopelijk vind je snel een huis, want ik wou dat je dichterbij woonde.

## guess|Probably, must be (guessing)|Zal wel, moet, kan, zou, waarschijnlijk, vast|B1
> Track thirty-nine. Guessing. {Zal wel} means probably: {Hij zal wel moe zijn.} {Moet} can mean must be: {Dat moet duur zijn.} And {zou} can mean reportedly: {Het huis zou verkocht zijn.}
= {zal wel} + infinitive = probably: {Het zal wel meevallen.}
= {moet} = must be, a sure guess: {Dat moet je broer zijn.} In the past: {Hij moet het vergeten zijn.}
= {zou} = reportedly: {Het huis zou verkocht zijn.} {kan} = might: {Dat kan kloppen.}
= {misschien} maybe, {waarschijnlijk} probably, {vast} surely.
He'll probably be tired.|Hij zal wel moe zijn.
That must be expensive.|Dat moet duur zijn.
That must be your brother.|Dat moet je broer zijn.
Maybe he's ill.|Misschien is hij ziek.
+ probably|waarschijnlijk
He's probably at work.|Hij is waarschijnlijk op zijn werk.
+ surely, definitely|vast
She'll definitely come.|Ze komt vast wel.
+ to be not as bad as expected|meevallen
It probably won't be that bad.|Het zal wel meevallen.
The exam wasn't as bad as I thought.|Het examen viel mee.
+ to be right, to add up|kloppen
That might be right.|Dat kan kloppen.
That's not right.|Dat klopt niet.
He must have forgotten it.|Hij moet het vergeten zijn.
They must have left already.|Ze moeten al vertrokken zijn.
The house has reportedly been sold.|Het huis zou verkocht zijn.
He's not answering, he's probably asleep.|Hij neemt niet op, hij zal wel slapen.
The bill can't be right, it's twice as high as last month.|De rekening kan niet kloppen, hij is twee keer zo hoog als vorige maand.
It's probably a mistake, but it might be that the rent has been raised.|Het is waarschijnlijk een fout, maar het kan zijn dat de huur verhoogd is.
She's not here yet, she must have missed the train, or she's stuck in a traffic jam.|Ze is er nog niet, ze moet de trein gemist hebben, of ze staat in de file.

## opinion|In my opinion|Ik vind dat, volgens mij, het lijkt me, het eens zijn|B1
> Track forty. Giving your opinion. {Ik vind dat}, with the verb at the end. {Volgens mij} means I think, or in my view. And {het lijkt me} means it seems to me.
= {Ik vind dat ...} for opinions; {Ik denk dat ...} for guesses. Both send the verb to the end.
= {Volgens mij} is followed by the verb: {Volgens mij klopt dat niet.}
= {Dat lijkt me leuk.} {Ik ben het met je eens.} {Daar ben ik het niet mee eens.} {Het maakt me niet uit.}
I think it's too expensive.|Ik vind het te duur.
I think he's right.|Ik vind dat hij gelijk heeft.
In my view that's not right.|Volgens mij klopt dat niet.
What do you think of the new apartment?|Wat vind je van het nieuwe appartement?
+ to agree|het eens zijn
I agree with you.|Ik ben het met je eens.
I don't agree with that.|Daar ben ik het niet mee eens.
Do you agree?|Ben je het ermee eens?
+ it seems to me|het lijkt me
That sounds fun to me.|Dat lijkt me leuk.
That seems difficult to me.|Dat lijkt me moeilijk.
+ to be right|gelijk hebben
You're right.|Je hebt gelijk.
+ honestly|eerlijk gezegd
Honestly, I don't like it.|Eerlijk gezegd vind ik het niet leuk.
+ it doesn't matter to me|het maakt me niet uit
It doesn't matter to me.|Het maakt me niet uit.
I think we should wait.|Ik vind dat we moeten wachten.
Honestly, I think the landlord is right.|Eerlijk gezegd vind ik dat de huisbaas gelijk heeft.
In my view it's better to look for a house outside the city.|Volgens mij is het beter om buiten de stad een huis te zoeken.
It doesn't matter to me where we live, as long as it's quiet.|Het maakt me niet uit waar we wonen, zolang het maar rustig is.
I don't agree that everything is getting more expensive, but you're right about the rent.|Ik ben het er niet mee eens dat alles duurder wordt, maar wat de huur betreft heb je gelijk.

## story|Telling a story|Perfect to start, simple past for the details, eerst, toen, daarna|B1
> Track forty-one. Telling a story. Dutch stories often start with the perfect: {Ik heb gisteren mijn sleutel verloren.} Then the details come in the simple past: {Ik stond bij de bus, en opeens ...}
= Open with the perfect for the main fact, then continue in the simple past for the details.
= Linking words: {eerst, toen, daarna, opeens, uiteindelijk}. The verb comes right after them: {Toen belde ik mijn buurman.}
= {kwijt zijn} = to have lost: {Ik ben mijn telefoon kwijt.}
+ to lose|verliezen
I lost my key yesterday.|Ik heb gisteren mijn sleutel verloren.
+ first|eerst
First I went to the supermarket.|Eerst ging ik naar de supermarkt.
+ after that|daarna
After that I went home.|Daarna ging ik naar huis.
+ gone, lost|kwijt
Then I saw that my key was gone.|Toen zag ik dat mijn sleutel kwijt was.
I've lost my phone.|Ik ben mijn telefoon kwijt.
+ suddenly|opeens
Suddenly it started to rain.|Opeens begon het te regenen.
I called my neighbour, but he wasn't home.|Ik belde mijn buurman, maar hij was niet thuis.
So I had to wait outside for an hour.|Dus ik moest een uur buiten wachten.
In the end my partner came home with the other key.|Uiteindelijk kwam mijn partner thuis met de andere sleutel.
Guess what happened yesterday!|Raad eens wat er gisteren gebeurd is!
We were sitting outside, and suddenly a big dog came up to us.|We zaten buiten, en opeens kwam er een grote hond naar ons toe.
First nobody knew whose dog it was, but then a woman came who was looking for it.|Eerst wist niemand van wie de hond was, maar daarna kwam er een vrouw die hem zocht.
She said the dog had run away while she was doing the groceries.|Ze zei dat de hond was weggelopen terwijl ze boodschappen aan het doen was.
In the end everything turned out fine, but I'd had quite a fright.|Uiteindelijk is alles goed gekomen, maar ik was best geschrokken.

## formal|Polite and formal (u)|U, uw, and formal phrases for calls and offices|B1
> Track forty-two. Formal Dutch. With strangers, officials and older people, use {u}. The verb is the same as for {jij}, usually with a {t}: {u bent, u heeft, u kunt}.
= {u} + verb with {t}: {u woont, u bent, u heeft, u kunt, u wilt}. Your is {uw}.
= Polite starters: {Mag ik u iets vragen? Kunt u mij helpen? Wilt u even plaatsnemen?}
= On the phone: {Met wie spreek ik? Kan ik meneer Jansen spreken? Ik bel over ...}
Can you help me?|Kunt u mij helpen?
May I ask you something?|Mag ik u iets vragen?
Where do you live?|Waar woont u?
Do you have a moment?|Heeft u even tijd?
What's your name?|Wat is uw naam?
+ to speak to|spreken
Who am I speaking to?|Met wie spreek ik?
Could I speak to Mr Jansen?|Kan ik meneer Jansen spreken?
I'm calling about the rent.|Ik bel over de huur.
+ the municipality|de gemeente
I have an appointment at the municipality.|Ik heb een afspraak bij de gemeente.
+ the desk, the counter|het loket
Which desk do I need?|Naar welk loket moet ik?
+ the passport|het paspoort
Did you bring your passport?|Heeft u uw paspoort meegenomen?
Would you take a seat for a moment?|Wilt u even plaatsnemen?
Could you spell that?|Kunt u dat spellen?
I'm calling about the bill that I received last week.|Ik bel over de rekening die ik vorige week heb ontvangen.
Could you tell me what I need to bring to the appointment?|Kunt u me vertellen wat ik moet meenemen naar de afspraak?
I'd like to make an appointment, because I've moved and I have to register my new address.|Ik wil graag een afspraak maken, want ik ben verhuisd en ik moet mijn nieuwe adres doorgeven.
Excuse me, could you tell me whether this is the right desk, or do I have to go upstairs?|Pardon, kunt u me zeggen of dit het juiste loket is, of moet ik naar boven?

## clusters|Verb clusters|Several verbs at the end: heb ... horen komen, blijven wachten|B1
> Track forty-three. Verb clusters. Dutch can stack several verbs at the end: {omdat ik het wil kunnen lezen}. Listen for the order: the conjugated verb usually comes first in the stack, the main verb last.
= In a sub-clause, all verbs gather at the end: {..., omdat ik het wil kunnen lezen.}
= With {zien, horen, laten, blijven, gaan, leren} the perfect uses an infinitive: {Ik heb hem horen komen.} {We zijn lang blijven wachten.}
= {blijven} + infinitive = keep doing or stay: {Hij blijft maar praten.} {We bleven zitten.}
I have to go to work tomorrow.|Ik moet morgen gaan werken.
I heard him come.|Ik hoorde hem komen.
I saw her leave.|Ik zag haar vertrekken.
+ to keep doing, to stay|blijven
He keeps on talking.|Hij blijft maar praten.
We stayed sitting.|We bleven zitten.
I want to be able to read it.|Ik wil het kunnen lezen.
because I want to be able to read it|omdat ik het wil kunnen lezen
I heard him come in.|Ik heb hem binnen horen komen.
I didn't hear the neighbours come home.|Ik heb de buren niet thuis horen komen.
+ to learn to|leren
I want to learn to cook.|Ik wil leren koken.
We waited for a long time.|We zijn lang blijven wachten.
She says she couldn't come.|Ze zegt dat ze niet heeft kunnen komen.
I think I'll go to sleep early.|Ik denk dat ik vroeg ga slapen.
I hope I'll be able to start next month.|Ik hoop dat ik volgende maand kan beginnen.
He doesn't know whether he'll have to work tomorrow.|Hij weet niet of hij morgen zal moeten werken.
I'm sorry I couldn't call you yesterday, because I had to stay late at work.|Het spijt me dat ik je gisteren niet heb kunnen bellen, want ik moest lang op mijn werk blijven.

## waarin|With which, about which|Waar + preposition in relative clauses: waarin, waarover, met wie|B1
> Track forty-four. With which, about which. With a preposition, Dutch uses {waar} plus the preposition: {het huis waarin ik woon}, the house I live in. For people, it's the preposition plus {wie}: {de vrouw met wie ik werk}.
= Things: {waar} + preposition: {waarin, waarover, waarmee, waarvoor}: {het onderwerp waarover we praten}.
= In speech it's often split: {de bus waar ik op wacht}.
= People: preposition + {wie}: {de man aan wie ik het gaf}. Also {de reden waarom}, {het moment waarop}, {de manier waarop}.
the house I live in|het huis waarin ik woon
the pen I write with|de pen waarmee ik schrijf
the bus I'm waiting for|de bus waar ik op wacht
the woman I work with|de vrouw met wie ik werk
the man I gave it to|de man aan wie ik het gaf
+ the topic|het onderwerp
That's the topic I want to talk about.|Dat is het onderwerp waarover ik wil praten.
+ the reason why|de reden waarom
That's the reason why I'm calling.|Dat is de reden waarom ik bel.
+ the moment when|het moment waarop
That was the moment when I understood it.|Dat was het moment waarop ik het begreep.
+ the way in which|de manier waarop
I don't like the way he talks.|Ik vind de manier waarop hij praat niet leuk.
The company I work for is moving.|Het bedrijf waarvoor ik werk, gaat verhuizen.
The friends I went on holiday with live in Utrecht.|De vrienden met wie ik op vakantie ben geweest, wonen in Utrecht.
The problem I told you about has been solved.|Het probleem waarover ik je vertelde, is opgelost.
I don't understand the reason why the rent was raised.|Ik begrijp de reden niet waarom de huur verhoogd is.
The neighbourhood I grew up in has changed a lot since then.|De buurt waarin ik ben opgegroeid, is sindsdien erg veranderd.
The way the landlord solved the problem was better than I had expected.|De manier waarop de huisbaas het probleem heeft opgelost, was beter dan ik had verwacht.

## erwordt|It is said that (er wordt)|Er wordt, er worden: impersonal passive|B1
> Track forty-five. Impersonal sentences. {Er wordt gezegd dat} means people say that. {Er wordt aangebeld} means someone's ringing the bell. Dutch uses {er} with the passive when it doesn't matter who does it.
= {Er wordt / er werd} + past form: {Er wordt hier hard gewerkt.} {Er werd veel gelachen.}
= Plural: {Er worden veel huizen gebouwd.}
= {Er wordt gezegd dat ...} = people say that. {Men zegt dat ...} is more formal.
Someone's ringing the doorbell.|Er wordt aangebeld.
People say it's going to rain.|Er wordt gezegd dat het gaat regenen.
A lot of houses are being built.|Er worden veel huizen gebouwd.
There was a lot of laughter.|Er werd veel gelachen.
+ to discuss|bespreken
That will be discussed tomorrow.|Dat wordt morgen besproken.
What was discussed at the meeting?|Wat is er op de vergadering besproken?
+ to expect|verwachten
Rain is expected tomorrow.|Er wordt morgen regen verwacht.
+ to steal|stelen
My bike has been stolen.|Mijn fiets is gestolen.
A lot of bikes are stolen here.|Er worden hier veel fietsen gestolen.
People work hard here.|Er wordt hier hard gewerkt.
+ to report|melden
Has it been reported to the police?|Is het bij de politie gemeld?
+ to go ahead|doorgaan
It's been decided that the meeting won't go ahead.|Er is besloten dat de vergadering niet doorgaat.
At the meeting there were a lot of complaints about the noise.|Op de vergadering werd veel over het lawaai geklaagd.
People say the landlord wants to sell the building.|Er wordt gezegd dat de huisbaas het gebouw wil verkopen.
Because a lot of bikes are stolen here, I always lock mine twice.|Omdat er hier veel fietsen gestolen worden, zet ik de mijne altijd twee keer op slot.
More houses are expected to be built next year, but nobody knows where.|Er wordt verwacht dat er volgend jaar meer huizen gebouwd worden, maar niemand weet waar.

## linking|Otherwise, by the way (linking words)|Anders, daardoor, trouwens, echter, ondertussen, verder|B1
> Track forty-six. Linking words. {Anders} means otherwise. {Daardoor} means because of that. {Trouwens} means by the way. At the start of a sentence they count as the first piece, so the verb comes right after them.
= {Anders kom ik te laat.} {Daardoor was ik te laat.} The verb comes next.
= {anders} otherwise, {daardoor} because of that, {daarom} that's why, {trouwens} by the way, {echter} however (formal), {ondertussen} meanwhile, {verder} apart from that.
= Compare: {omdat} (verb at the end), {want} (normal order), {daarom} (verb next).
Hurry up, otherwise we'll be late.|Schiet op, anders komen we te laat.
Take a coat, otherwise you'll be cold.|Neem een jas mee, anders heb je het koud.
+ because of that|daardoor
The train was delayed. Because of that, I was late.|De trein had vertraging. Daardoor was ik te laat.
+ by the way|trouwens
By the way, did you call the landlord?|Heb je trouwens de huisbaas gebeld?
I'm not coming tomorrow, by the way.|Ik kom morgen trouwens niet.
+ however|echter
The apartment is nice. However, it's too expensive.|Het appartement is mooi. Het is echter te duur.
+ meanwhile|ondertussen
Meanwhile I'll make coffee.|Ondertussen zet ik koffie.
+ apart from that|verder
Apart from that, everything's fine.|Verder gaat alles goed.
I was ill, that's why I didn't come.|Ik was ziek, daarom kwam ik niet.
I didn't come because I was ill.|Ik kwam niet, omdat ik ziek was.
Same sentence, now with want.|Ik kwam niet, want ik was ziek.
Call me before you leave, otherwise I won't know when you're coming.|Bel me voordat je vertrekt, anders weet ik niet wanneer je komt.
It rained all day. Because of that, the market was quiet, but apart from that it was a nice day.|Het regende de hele dag. Daardoor was het rustig op de markt, maar verder was het een leuke dag.
By the way, while you were tidying up, the landlord called. Meanwhile I've already answered him.|Trouwens, terwijl je aan het opruimen was, belde de huisbaas. Ondertussen heb ik hem al geantwoord.

## work|At work|Office Dutch: navragen, uitstellen, het lukt me niet om|B1
> Track forty-seven. At work. Practical sentences for the office, using the structures you already know.
= {Ik zal het even navragen} = I'll check. {Ik kom erop terug} = I'll get back to you on it.
= {Zou je ... kunnen?} is the polite way to ask a colleague.
= {Het lukt me niet om ... te ...} = I can't manage to ...: {Het lukt me niet om het vandaag af te maken.}
+ the deadline|de deadline
When is the deadline?|Wanneer is de deadline?
I won't make the deadline.|Ik haal de deadline niet.
+ to check, to ask around|navragen
I'll check.|Ik zal het even navragen.
+ to get back to|terugkomen op
I'll get back to you on it.|Ik kom erop terug.
+ the overview|het overzicht
Could you send me an overview?|Zou je me een overzicht kunnen sturen?
+ to postpone|uitstellen
Can we postpone the meeting?|Kunnen we de vergadering uitstellen?
The meeting has been postponed until next week.|De vergadering is uitgesteld tot volgende week.
+ to finish|afmaken
I can't manage to finish it today.|Het lukt me niet om het vandaag af te maken.
Who's responsible for this?|Wie is hiervoor verantwoordelijk?
Could you check whether the client has already paid?|Zou je kunnen navragen of de klant al heeft betaald?
I'll get back to you on it as soon as I've spoken to my manager.|Ik kom erop terug zodra ik mijn manager heb gesproken.
If we postpone the deadline, we'll have more time to check everything.|Als we de deadline uitstellen, hebben we meer tijd om alles te controleren.
I've been working on the overview all morning, but I can't manage to finish it before the meeting.|Ik ben de hele ochtend met het overzicht bezig geweest, maar het lukt me niet om het voor de vergadering af te maken.

## feelings|How you feel|Blij dat, boos op, zich zorgen maken, zich verheugen op|B1
> Track forty-eight. Feelings. Dutch often uses {vinden} or {zijn} for feelings: {Ik vind het jammer.} {Ik ben blij dat je er bent.} Some feelings are reflexive: {Ik maak me zorgen.}
= {Ik vind het leuk, jammer, spannend, eng.}
= {blij, boos, verdrietig, zenuwachtig}: {Ik ben boos op hem.} {Ik ben zenuwachtig voor het gesprek.}
= Reflexive: {zich zorgen maken om} worry about, {zich verheugen op} look forward to.
I'm happy that you're here.|Ik ben blij dat je er bent.
What a pity.|Wat jammer.
+ exciting, tense|spannend
I find it exciting.|Ik vind het spannend.
+ nervous|zenuwachtig
I'm nervous about the conversation.|Ik ben zenuwachtig voor het gesprek.
+ angry|boos
Are you angry with me?|Ben je boos op me?
+ to worry|zich zorgen maken
I'm worried about my mother.|Ik maak me zorgen om mijn moeder.
+ to look forward to|zich verheugen op
I'm looking forward to the holiday.|Ik verheug me op de vakantie.
+ sad|verdrietig
She was sad because her dog had died.|Ze was verdrietig omdat haar hond dood was gegaan.
I'm not angry, but I'm disappointed.|Ik ben niet boos, maar ik ben teleurgesteld.
We're looking forward to seeing you again.|We verheugen ons erop om je weer te zien.
I'm worried that we won't find a house in time.|Ik maak me zorgen dat we niet op tijd een huis vinden.
I was so nervous that I couldn't sleep the night before the conversation.|Ik was zo zenuwachtig dat ik de nacht voor het gesprek niet kon slapen.
It's a pity that you're moving, but I'm happy that you've finally found something.|Ik vind het jammer dat je verhuist, maar ik ben blij dat je eindelijk iets hebt gevonden.

## since|Since, ago, for|Al + present, geleden, sinds, over, de laatste tijd|B1
> Track forty-nine. Since, ago and for. {Geleden} means ago: {twee jaar geleden}. For something that's still going on, Dutch uses the present with {al}: {Ik woon hier al drie jaar.} And {sinds} means since.
= {al} + present for something still going on: {Ik woon hier al drie jaar.} = I have lived here for three years.
= {geleden} = ago, after the time: {drie dagen geleden}. {sinds} = since: {sinds januari}, {sinds ik hier woon}.
= {over} = in, from now: {over een week}. {de laatste tijd} = lately. {vanaf nu} = from now on.
I've lived here for three years.|Ik woon hier al drie jaar.
I moved two years ago.|Ik ben twee jaar geleden verhuisd.
+ since|sinds
I've been working here since January.|Ik werk hier sinds januari.
Since I've lived here, I cycle everywhere.|Sinds ik hier woon, fiets ik overal naartoe.
+ in, from now|over
I'll be back in a week.|Over een week ben ik terug.
The train leaves in ten minutes.|De trein vertrekt over tien minuten.
How long have you been learning Dutch?|Hoe lang leer je al Nederlands?
I've been waiting for twenty minutes.|Ik wacht al twintig minuten.
+ recently|onlangs
I ran into him recently.|Ik ben hem onlangs tegengekomen.
+ lately|de laatste tijd
Lately it's been very busy at work.|Het is de laatste tijd erg druk op mijn werk.
+ from now on|vanaf nu
From now on I'll practise every day.|Vanaf nu oefen ik elke dag.
A month ago I understood nothing, but now I can follow almost everything.|Een maand geleden begreep ik niets, maar nu kan ik bijna alles volgen.
We've known each other since we were children.|We kennen elkaar al sinds we kinderen waren.
The heating has been broken for two weeks, and the landlord still hasn't called back.|De verwarming is al twee weken kapot, en de huisbaas heeft nog steeds niet teruggebeld.
Lately I've been worried, because we have to move in three months and we still haven't found anything.|De laatste tijd maak ik me zorgen, want over drie maanden moeten we verhuizen en we hebben nog steeds niets gevonden.

## final|The final mix|Long, natural B1 sentences with everything together|B1
> Track fifty. The final mix. Long, natural sentences with everything you've practised. Take your time, and use the rewind button whenever you need it.
= This track mixes: relative clauses, past conditionals, {laten}, {zodat}, {had ... moeten}, indirect questions, impersonal passive and {al} + present.
+ as far as I know|voor zover ik weet
As far as I know, the meeting has been postponed.|Voor zover ik weet, is de vergadering uitgesteld.
+ in any case|in ieder geval
I'll call you tomorrow in any case.|Ik bel je in ieder geval morgen.
+ relieved|opgelucht
I was relieved that it had worked out.|Ik was opgelucht dat het gelukt was.
As far as I know, he's lived there since last year, but I've never visited him.|Voor zover ik weet, woont hij daar sinds vorig jaar, maar ik heb hem nog nooit bezocht.
If I had known the shop was closed, I would have gone tomorrow instead of today.|Als ik had geweten dat de winkel dicht was, was ik morgen gegaan in plaats van vandaag.
The neighbour I told you about has offered to help us with the move.|De buurman over wie ik je vertelde, heeft aangeboden om ons met de verhuizing te helpen.
Although we had warned him several times, he kept parking his car in front of our door.|Hoewel we hem meerdere keren hadden gewaarschuwd, bleef hij zijn auto voor onze deur parkeren.
I'm having the heating checked tomorrow, so that we won't be cold when the guests come.|Ik laat morgen de verwarming nakijken, zodat we het niet koud hebben als de gasten komen.
We should have looked for a house earlier, because now there's hardly anything left.|We hadden eerder een huis moeten zoeken, want nu is er bijna niets meer over.
I wonder whether it would be better to rent first, instead of buying something straight away.|Ik vraag me af of het beter zou zijn om eerst te huren, in plaats van meteen iets te kopen.
People say a lot of new houses are being built here, but as far as I know nothing has been decided yet.|Er wordt gezegd dat hier veel nieuwe huizen gebouwd worden, maar voor zover ik weet is er nog niets besloten.
In any case, I'm relieved that the landlord finally agreed, even though it took months.|Ik ben in ieder geval opgelucht dat de huisbaas eindelijk akkoord is gegaan, ook al heeft het maanden geduurd.
When I came to the Netherlands, I couldn't say anything, but now I can explain to my colleagues what I think.|Toen ik naar Nederland kwam, kon ik niets zeggen, maar nu kan ik mijn collega's uitleggen wat ik vind.
Thank you for listening. Keep practising, and you'll see that it gets easier and easier.|Bedankt voor het luisteren. Blijf oefenen, en je zult zien dat het steeds makkelijker wordt.

## lookslike|Looks like, sounds like|Eruitzien, klinken, ruiken naar, smaken, lijken op, het lijkt alsof|B1
> Track fifty-one. Looks like, sounds like. Dutch uses {eruitzien} for looks, {klinken} for sounds, {ruiken} for smells, {smaken} for tastes, and {lijken} for seems. Of a thing is {naar}: {Het ruikt naar koffie.}
= {er ... uitzien} = to look: {Je ziet er moe uit.} Looks like = {eruitzien als}: {Het ziet eruit als een oude school.}
= {klinken} = to sound: {Dat klinkt goed.} {Het klinkt als een goed plan.} {Het klinkt alsof ...}
= {ruiken naar, smaken naar} = smell of, taste of: {Het ruikt naar koffie.} {Het smaakt heerlijk.}
= {lijken} = to seem: {Het lijkt me een goed idee.} {lijken op} = to look like a person: {Hij lijkt op zijn vader.} {Het lijkt alsof ...} sends the verb to the end.
= Careful: {heerlijk} (lovely, delicious) and {eerlijk} (honest).
You look tired.|Je ziet er moe uit.
That sounds good.|Dat klinkt goed.
It smells good in here.|Het ruikt hier lekker.
That tastes delicious.|Dat smaakt heerlijk.
+ to look, appearance|eruitzien
What does the new apartment look like?|Hoe ziet het nieuwe appartement eruit?
It looks like an old school.|Het ziet eruit als een oude school.
You look great!|Je ziet er goed uit!
+ to sound|klinken
That sounds like a good plan.|Dat klinkt als een goed plan.
His Dutch sounds almost perfect.|Zijn Nederlands klinkt bijna perfect.
+ to smell of|ruiken naar
It smells of coffee.|Het ruikt naar koffie.
The kitchen smells of fresh bread.|De keuken ruikt naar vers brood.
+ to taste of|smaken naar
The soup doesn't taste of anything.|De soep smaakt nergens naar.
+ to look like a person|lijken op
He looks like his father.|Hij lijkt op zijn vader.
Who do you look like?|Op wie lijk jij?
+ it seems as if|het lijkt alsof
It seems as if nobody is home.|Het lijkt alsof er niemand thuis is.
That seems like a good idea to me.|Het lijkt me een goed idee.
It feels like a dream.|Het voelt als een droom.
It looks like it's going to rain.|Het ziet ernaar uit dat het gaat regenen.
It sounds as if the neighbours are having a party again.|Het klinkt alsof de buren weer een feestje hebben.
Honestly, it looks nicer than it sounds.|Eerlijk gezegd ziet het er mooier uit dan het klinkt.
It smells delicious, but honestly, I'm not hungry.|Het ruikt heerlijk, maar eerlijk gezegd heb ik geen honger.
The apartment looked great in the photos, but it smelled of cigarettes.|Het appartement zag er op de foto's goed uit, maar het rook naar sigaretten.
She looks so much like her sister that I always mix them up.|Ze lijkt zo op haar zus dat ik ze altijd door elkaar haal.

## zinin|Feel like, have trouble with|Hebben phrases: zin hebben in, last hebben van, moeite hebben met|B1
> Track fifty-two. Phrases with {hebben}. Dutch uses {hebben} where English uses other verbs: {Ik heb zin in koffie}, I feel like coffee. {Ik heb het koud}, I'm cold. Many come with a fixed little word.
= {zin hebben in} + thing: {Ik heb zin in pizza.} {zin hebben om te} + verb: {Ik heb zin om te wandelen.} With {er}: {Ik heb er geen zin in.}
= {het koud hebben, het warm hebben, het druk hebben}: {Ik heb het druk.} = I'm busy. {honger, dorst, gelijk, geluk, haast hebben}.
= With a little word: {last hebben van} (be bothered by), {moeite hebben met} (find hard), {behoefte hebben aan} (need), {nodig hebben} (need), {spijt hebben van} (regret).
I feel like coffee.|Ik heb zin in koffie.
Do you feel like pizza?|Heb je zin in pizza?
I don't feel like it.|Ik heb er geen zin in.
I'm cold.|Ik heb het koud.
Are you hungry?|Heb je honger?
I'm in a hurry.|Ik heb haast.
+ to feel like doing|zin hebben om te
I feel like going for a walk.|Ik heb zin om te wandelen.
I don't feel like cooking tonight.|Ik heb geen zin om vanavond te koken.
+ to be busy|het druk hebben
I'm very busy this week.|Ik heb het deze week erg druk.
+ to be bothered by|last hebben van
I'm bothered by the noise.|Ik heb last van het lawaai.
Do you have back problems?|Heb je last van je rug?
+ to find something hard|moeite hebben met
I find the word order hard.|Ik heb moeite met de woordvolgorde.
I find it hard to get up early.|Ik heb moeite om vroeg op te staan.
+ to need|nodig hebben
What do you need?|Wat heb je nodig?
I need help with the move.|Ik heb hulp nodig met de verhuizing.
+ to be lucky|geluk hebben
We were lucky with the weather.|We hadden geluk met het weer.
+ to need, a need for|behoefte hebben aan
I need some peace and quiet.|Ik heb behoefte aan rust.
I really feel like a holiday, but I'm too busy.|Ik heb echt zin in vakantie, maar ik heb het te druk.
I don't feel like going out tonight, because I'm cold and tired.|Ik heb geen zin om vanavond uit te gaan, want ik heb het koud en ik ben moe.
We're bothered by the neighbours, who play loud music every evening.|We hebben last van de buren, die elke avond harde muziek draaien.
I don't need much, but I do need a quiet place to work.|Ik heb niet veel nodig, maar ik heb wel behoefte aan een rustige plek om te werken.
He still finds it hard to speak Dutch, but he feels like practising every day.|Hij heeft nog steeds moeite met Nederlands spreken, maar hij heeft zin om elke dag te oefenen.
## softeners|Softeners: even, maar, eens, hoor|Little words that make Dutch friendly instead of bossy|B1
> Track fifty-three. Softeners. Little words like {even}, {maar}, {eens} and {hoor} make Dutch sound friendly instead of bossy. They have no exact translation, so listen for the tone.
= {even} = just, for a moment. It makes a request small: {Wacht even.} {Kun je me even helpen?}
= {maar} (not "but" here) = go ahead, feel free: {Kom maar binnen.} {Ga maar zitten.}
= {eens} = try it, have a go, some time: {Kijk eens.} {Probeer het eens.} They stack: {Kijk maar eens.}
= {hoor} at the end reassures: {Het is goed, hoor.} {toch} asks for agreement: {Je komt toch?} {nou} adds impatience: {Zeg het nou.}
= Soften an opinion with {een beetje}, {eigenlijk}, {misschien} or {zou ... kunnen}.
Wait.|Wacht.
Wait a moment.|Wacht even.
Can you help me?|Kun je me helpen?
Can you just help me for a sec?|Kun je me even helpen?
I'll just give you a quick call.|Ik bel je even.
! {Even} makes a request small. Just for a moment. You'll hear it all day in the Netherlands.
Come in.|Kom binnen.
Come on in, go ahead.|Kom maar binnen.
Go ahead and sit down.|Ga maar zitten.
Just take one, go ahead.|Neem er maar een.
! Careful. Here {maar} does not mean but. It means go ahead, feel free.
Have a look.|Kijk eens.
Try it some time.|Probeer het eens.
Why don't you ask your sister?|Vraag het eens aan je zus.
Go ahead and have a look.|Kijk maar eens.
It's fine.|Het is goed.
It's fine, really.|Het is goed, hoor.
No problem, honestly.|Geen probleem, hoor.
I'm coming, I'm coming!|Ik kom eraan, hoor!
! {Hoor} at the end makes a short answer warm. Without it, {het is goed} can sound cold.
You're coming, aren't you?|Je komt toch?
That's nice, isn't it?|Dat is toch leuk?
Come on, just say it.|Zeg het nou maar.
Come on, what's wrong?|Wat is er nou?
+ actually|eigenlijk
It's expensive.|Het is duur.
It's a bit expensive.|Het is een beetje duur.
It's actually a bit expensive.|Het is eigenlijk een beetje duur.
Maybe we could leave a bit later.|Misschien kunnen we iets later gaan.
Could you perhaps close the window?|Zou je misschien het raam dicht kunnen doen?
! Now the other way round. You hear Dutch, you say the English.
< Ga maar zitten, hoor.|Go ahead and sit down, really.
< Kun je even kijken?|Can you just have a look?
< Het is eigenlijk een beetje laat.|It's actually a bit late.
! Mixed review. Everything from this track.
Just wait a moment, I'm coming!|Wacht even, ik kom eraan!
Go ahead and try it some time.|Probeer het maar eens.
It doesn't matter, really.|Het maakt niet uit, hoor.
You're coming tonight, aren't you?|Je komt vanavond toch?
Could you just help me with my bike?|Kun je me even helpen met mijn fiets?
I actually don't have much time, but go ahead and ask.|Ik heb eigenlijk niet veel tijd, maar vraag het maar.
## senses|Looks and sounds: sense + adjective|er ... uitzien, klinken, ruiken, smaken, voelen with just an adjective|A2
> Track fifty-four. Looks and sounds. To say how something looks, sounds, smells, tastes or feels, Dutch uses the verb plus an adjective, with no extra word. Looks is {er uitzien}, and the two parts wrap around the adjective: {je ziet er moe uit}. For how you feel, add a small word: {ik voel me goed}.
= looks + adjective: {er ... uitzien}. {Er} and {uit} wrap around the adjective: {Je ziet er moe uit.} {Het ziet er lekker uit.}
= sounds: {klinken}. smells: {ruiken}. tastes: {smaken}. feels (a thing): {voelen}. {Dat klinkt goed.} {Het ruikt lekker.}
= For how you feel, add {me / je / zich}: {Ik voel me ziek.} {Hoe voel je je?} Never "ik voel ziek".
= Questions: {Hoe ziet het eruit?} {Hoe smaakt het?} {Hoe voel je je?}
You look tired.|Je ziet er moe uit.
You look good.|Je ziet er goed uit.
It looks tasty.|Het ziet er lekker uit.
That looks expensive.|Dat ziet er duur uit.
You look happy today.|Je ziet er vandaag blij uit.
! The two parts wrap around the adjective. {Je ziet er goed uit.}
That sounds good.|Dat klinkt goed.
That sounds fun.|Dat klinkt leuk.
That sounds strange.|Dat klinkt raar.
You sound tired.|Je klinkt moe.
It smells nice.|Het ruikt lekker.
It smells good here.|Het ruikt hier lekker.
+ salty|zout
The soup tastes salty.|De soep smaakt zout.
It tastes good.|Het smaakt goed.
+ soft|zacht
That jumper feels soft.|Die trui voelt zacht.
! For how you feel yourself, add a small word. {Ik voel me goed.} Without it, it sounds wrong.
I feel ill.|Ik voel me ziek.
I don't feel well.|Ik voel me niet lekker.
She feels a lot better.|Ze voelt zich een stuk beter.
How are you feeling?|Hoe voel je je?
How does it look?|Hoe ziet het eruit?
How does it taste?|Hoe smaakt het?
! Now the other way round. You hear Dutch, you say the English.
< Je ziet er moe uit.|You look tired.
< Dat klinkt raar.|That sounds strange.
< Ik voel me niet lekker.|I don't feel well.
! Mixed review. Everything from this track.
You look great today!|Je ziet er vandaag geweldig uit!
The coffee smells nice and tastes good.|De koffie ruikt lekker en smaakt goed.
That sounds good, but it looks difficult.|Dat klinkt goed, maar het ziet er moeilijk uit.
I feel tired, but I don't look tired.|Ik voel me moe, maar ik zie er niet moe uit.
## senseslike|Looks like, smells of: als and naar|Sense verb + noun: eruitzien als, klinken als, voelen als, ruiken naar, smaken naar|A2
> Track fifty-five. Looks like, smells of. With a noun you need a small word after the verb. Smell and taste take {naar}. Everything else takes {als}. And before {als}, the two parts stay together: {het ziet eruit als een kasteel}.
= Smell and taste take {naar}: {Het ruikt naar koffie.} {Het smaakt naar kip.}
= Look, sound and feel take {als}: {Dat klinkt als een plan.} {Het voelt als thuis.}
= Before {als}, {er} and {uit} stay together: {Het ziet eruit als een kasteel.}
= Adjective = nothing extra (track fifty-four). Noun = {als} or {naar}.
It smells of coffee.|Het ruikt naar koffie.
It smells of fresh bread here.|Het ruikt hier naar vers brood.
+ garlic|knoflook
Your jacket smells of garlic.|Je jas ruikt naar knoflook.
It tastes like chicken.|Het smaakt naar kip.
This tea tastes of lemon.|Deze thee smaakt naar citroen.
! Smell and taste take {naar}. {Het ruikt naar regen.}
That sounds like a plan.|Dat klinkt als een plan.
That sounds like a good idea.|Dat klinkt als een goed idee.
That sounds like an excuse.|Dat klinkt als een smoesje.
It feels like home.|Het voelt als thuis.
It feels like a holiday.|Het voelt als vakantie.
! Look, sound and feel take {als}. And before als, the two parts become one word: {eruit}.
+ castle|kasteel
It looks like a castle.|Het ziet eruit als een kasteel.
It looks like a restaurant.|Het ziet eruit als een restaurant.
He looks like a film star.|Hij ziet eruit als een filmster.
What does it look like?|Hoe ziet het eruit?
What does your house look like?|Hoe ziet jouw huis eruit?
! Compare. With an adjective, nothing extra. With a noun, you add {als of naar}.
It smells nice.|Het ruikt lekker.
It smells of flowers.|Het ruikt naar bloemen.
That sounds good.|Dat klinkt goed.
That sounds like music.|Dat klinkt als muziek.
! Now the other way round. You hear Dutch, you say the English.
< Het smaakt naar kip.|It tastes like chicken.
< Dat klinkt als een plan.|That sounds like a plan.
< Het ziet eruit als een kasteel.|It looks like a castle.
! Mixed review. Everything from this track.
The kitchen smells of fresh coffee.|De keuken ruikt naar verse koffie.
Your new flat looks like a hotel!|Je nieuwe appartement ziet eruit als een hotel!
A weekend at the sea? That sounds like a good plan.|Een weekend aan zee? Dat klinkt als een goed plan.
It tastes like chicken, but it's fish.|Het smaakt naar kip, maar het is vis.
## lijken|Resembles and seems: lijken op, lijken|lijken op, het lijkt me, het lijkt erop dat, het lijkt wel|B1
> Track fifty-six. Resembles and seems. For a person who looks like someone, Dutch says {lijken op}: {ze lijkt op haar moeder}. On its own, {lijken} is the word for seem, as in {het lijkt me een goed idee.} For it looks like, meaning probably, say {het lijkt erop dat}.
= Resembles (looks or character): {lijken op}. {Hij lijkt op zijn vader.} {Op wie lijk jij?}
= Seems: {lijken}. {Het lijkt me een goed idee.} {Dat lijkt me lastig.} {Hij lijkt aardig.}
= It looks like (that)...: {Het lijkt erop dat het gaat regenen.} The verb goes to the end after {dat}.
= {Het lijkt wel ...} = it's just like ...: {Het lijkt wel zomer!}
She looks like her mother.|Ze lijkt op haar moeder.
He looks like his father.|Hij lijkt op zijn vader.
You look like your brother.|Je lijkt op je broer.
Who do you look like?|Op wie lijk jij?
I don't look like my sister at all.|Ik lijk helemaal niet op mijn zus.
! For people, say {lijken op}. {Hij ziet eruit als zijn vader} sounds odd.
He seems nice.|Hij lijkt aardig.
That seems like a good idea to me.|Dat lijkt me een goed idee.
+ tricky|lastig
That seems tricky to me.|Dat lijkt me lastig.
It seems easy, but it isn't.|Het lijkt makkelijk, maar dat is het niet.
! {Het lijkt erop dat} means it looks like, as in probably. The verb goes to the end.
It looks like it's going to rain.|Het lijkt erop dat het gaat regenen.
It looks like he isn't coming.|Het lijkt erop dat hij niet komt.
It looks like the train is late.|Het lijkt erop dat de trein vertraging heeft.
It looks like we're too late.|Het lijkt erop dat we te laat zijn.
It's just like summer!|Het lijkt wel zomer!
It's like a fairy tale!|Het lijkt wel een sprookje!
! Now the other way round. You hear Dutch, you say the English.
< Ze lijkt op haar oma.|She looks like her grandma.
< Dat lijkt me lastig.|That seems tricky to me.
< Het lijkt erop dat hij niet komt.|It looks like he isn't coming.
! Mixed review. Everything from this track.
Everyone says I look like my father.|Iedereen zegt dat ik op mijn vader lijk.
It seems like a nice idea to me, but it looks like it's going to rain.|Het lijkt me een leuk idee, maar het lijkt erop dat het gaat regenen.
Your garden is just like a park!|Je tuin lijkt wel een park!
`;
const DRILLS = DRILLS_SRC.split(/^## /m).slice(1).map(b => {
  const [head, ...lines] = b.trim().split('\n'), [id, name, what, lv] = head.split('|');
  const introRaw = lines.filter(l => l.startsWith('>')).map(l => l.slice(1).trim()).join(' '), intro = introRaw.replace(/[{}]/g, '');
  const notes = lines.filter(l => l.startsWith('=')).map(l => l.slice(1).trim());
  const items = lines.filter(l => l.includes('|') || l.startsWith('!')).map(l => {
    if (l.startsWith('!')) return { en: l.slice(1).trim(), nl: '', tip: true };
    if (l.startsWith('<')) { const [nl, en] = l.slice(1).split('|'); return { en: en.trim(), nl: nl.trim(), f: true }; }
    const w = l.startsWith('+'), [en, nl] = l.replace(/^\+/, '').split('|'); return { en: en.trim(), nl: nl.trim(), w };
  });
  return { id, name, what, lv, intro, introRaw, notes, items };
});
