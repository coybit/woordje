/* Audio drills: hands-free tracks for walking. Each item is an English prompt, a silent pause to say the Dutch in your
   head, then the Dutch answer twice. Tracks follow sentence structures step by step, not topics.
   Data: '## id|title|what it practises|level', then '> spoken intro (English; {words in braces} are said by the Dutch voice)', then 'English|Dutch' lines.
   A line '+ english|dutch' introduces a new word (no thinking pause); later sentences should use it.
   To add a track: add a block here, run `python3 tools/render_drills.py`, commit drills.js, drills-audio.js and audio/drills/. */
const DRILLS_SRC = `
## basics|Basic sentences|Verb in second place, questions, niet and geen|A2
> Track one. Basic sentences. In Dutch the verb comes second. To ask a question, put the verb first. {Niet} goes near the end, and {geen} goes in front of a noun. You'll hear an English sentence. Say it in Dutch in your head, then listen to the answer. The sentences get harder as we go, and you'll learn a few new words on the way.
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
`;
const DRILLS = DRILLS_SRC.split(/^## /m).slice(1).map(b => {
  const [head, ...lines] = b.trim().split('\n'), [id, name, what, lv] = head.split('|');
  const intro = lines.filter(l => l.startsWith('>')).map(l => l.slice(1).trim()).join(' ').replace(/[{}]/g, '');
  const items = lines.filter(l => l.includes('|')).map(l => { const w = l.startsWith('+'), [en, nl] = l.replace(/^\+/, '').split('|'); return { en: en.trim(), nl: nl.trim(), w }; });
  return { id, name, what, lv, intro, items };
});
// Planned tracks 2-21 in order, shown greyed out so the path is visible.
const DRILLS_NEXT = ['Time first, verb second', 'Question words', 'Going to and will (gaan, zullen)', 'What you did (perfect with hebben)', 'Where you went (perfect with zijn)', 'How it was (simple past)', 'Want, can, must, may', 'Don\'t have to, try to, in order to', 'Split verbs', 'Myself, yourself (reflexive verbs)', 'Bigger, best, as… as (comparisons)', 'Because, that, whether', 'When, before, after, while', 'I wonder where… (indirect questions)', 'The man who… (relative clauses)', 'Er', 'If… then', 'Would', 'It is done (passive)', 'Everything together (B1 mix)'].slice(DRILLS.length - 1);  // the full plan after track 1, minus what's done

/* ---- Player: one pre-rendered MP3 per track, so it keeps playing with the screen locked. ---- */
const ad = { t: null, i: -1 };
const adA = $('#adAudio');
const adDone = () => lsGet('woordje.drills', {});
const adFmt = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const adEl = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const AD_SVG = {
  play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9.5 12z"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l10.5-7z"/></svg>',
  back10: '<svg viewBox="0 0 24 24" class="ad10"><path d="M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16.2" text-anchor="middle">10</text></svg>',
  fwd10: '<svg viewBox="0 0 24 24" class="ad10"><path d="M12 5V2l5 4-5 4V7a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8z"/><text x="12" y="16.2" text-anchor="middle">10</text></svg>',
};

function openDrills() { show('drills'); adHome(); }
function adHome() {
  adStop(); ad.t = null;
  $('#adTitle').textContent = 'Audio drills';
  const box = $('#adBody'); box.textContent = '';
  box.append(adEl('p', 'grule', 'Put your earphones in and go for a walk. You hear a sentence in English, then a pause: say it in Dutch in your head (or out loud). Then you hear the Dutch twice. It keeps playing with your screen locked.'));
  const done = adDone();
  DRILLS.forEach((t, n) => {
    const a = DRILL_AUDIO[t.id]; if (!a) return;
    const b = adEl('button', 'adrow'), num = adEl('span', 'adnum' + (done[t.id] ? ' ok' : ''), done[t.id] ? '✓' : String(n + 1)), tw = adEl('span', 'tw');
    tw.append(adEl('b', null, t.name), adEl('small', null, t.what + ' · ' + t.lv + ' · ' + adFmt(a.dur)));
    b.append(num, tw); b.onclick = () => adOpen(t.id); box.append(b);
  });
  if (DRILLS_NEXT.length) {
    box.append(adEl('div', 'eyebrow', 'Coming next'));
    box.lastChild.style.margin = '16px 2px 8px';
    DRILLS_NEXT.forEach((name, k) => {
      const b = adEl('div', 'adrow soon'), tw = adEl('span', 'tw');
      tw.append(adEl('b', null, name)); b.append(adEl('span', 'adnum', String(DRILLS.length + k + 1)), tw); box.append(b);
    });
  }
}
function adOpen(id) {
  const t = DRILLS.find(x => x.id === id), a = DRILL_AUDIO[id]; if (!t || !a) return;
  ad.t = t; ad.a = a; ad.i = -1;
  $('#adTitle').textContent = t.name;
  const box = $('#adBody'); box.textContent = '';
  const card = adEl('div', 'adcard');
  ad.prog = adEl('div', 'eyebrow', t.lv + ' · ' + t.items.filter(x => !x.w).length + ' sentences · ' + adFmt(a.dur));
  ad.en = adEl('div', 'aden', t.what); ad.st = adEl('div', 'adst', 'Tap play to start.'); ad.nl = adEl('div', 'adnl');
  card.append(ad.prog, ad.en, ad.st, ad.nl);
  ad.bar = adEl('input', 'adbar'); Object.assign(ad.bar, { type: 'range', min: 0, max: a.dur, step: 0.1, value: 0 }); ad.bar.setAttribute('aria-label', 'Position');
  ad.bar.oninput = () => { adA.currentTime = +ad.bar.value; adTick(); };
  const tm = adEl('div', 'adtime'); ad.cur = adEl('span', null, '0:00'); tm.append(ad.cur, adEl('span', null, adFmt(a.dur)));
  const ctl = adEl('div', 'adctl');
  const pv = adEl('button'); pv.innerHTML = AD_SVG.prev; pv.setAttribute('aria-label', 'Previous sentence'); pv.onclick = () => adSkip(-1);
  ad.play = adEl('button', 'adplay'); ad.play.onclick = adToggle;
  const nx = adEl('button'); nx.innerHTML = AD_SVG.next; nx.setAttribute('aria-label', 'Next sentence'); nx.onclick = () => adSkip(1);
  const b10 = adEl('button'); b10.innerHTML = AD_SVG.back10; b10.setAttribute('aria-label', 'Back 10 seconds'); b10.onclick = () => adJump(-10);
  const f10 = adEl('button'); f10.innerHTML = AD_SVG.fwd10; f10.setAttribute('aria-label', 'Forward 10 seconds'); f10.onclick = () => adJump(10);
  ctl.append(pv, b10, ad.play, f10, nx);
  const det = adEl('details', 'adlist'); det.append(adEl('summary', null, 'All sentences'));
  ad.lis = t.items.map((it, k) => { const b = adEl('button', 'adli'); b.append(document.createTextNode(it.w ? 'New word: ' + it.en : it.en), adEl('i', null, it.nl)); if (it.w) b.style.fontWeight = '600'; b.onclick = () => adSeek(k); det.append(b); return b; });
  box.append(card, ad.bar, tm, ctl, det);
  if (!adA.src.endsWith(a.file)) adA.src = a.file;
  adA.currentTime = 0; adIcon(); adTick();
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: 'Woordje audio drills', album: 'Dutch sentence structures', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    const h = { play: () => adA.play(), pause: () => adA.pause(), previoustrack: () => adSkip(-1), nexttrack: () => adSkip(1),
      seekbackward: () => adJump(-10), seekforward: () => adJump(10) };
    for (const k in h) try { navigator.mediaSession.setActionHandler(k, h[k]); } catch {}
  }
}
// Which sentence is playing, and whether its Dutch answer has started.
function adAt(time) { const c = ad.a.cues; let i = -1; for (let k = 0; k < c.length; k++) if (time >= c[k][0] - 0.05) i = k; return i; }
function adTick() {
  if (!ad.t) return;
  const time = adA.currentTime || 0, i = adAt(time);
  ad.bar.value = time; ad.cur.textContent = adFmt(time);
  if (i < 0) { ad.en.textContent = ad.t.what; ad.nl.textContent = ''; ad.st.textContent = time > 0.3 ? 'Introduction' : 'Tap play to start.'; }
  else {
    const it = ad.t.items[i], ans = time >= ad.a.cues[i][1] - 0.05;
    ad.prog.textContent = it.w ? 'New word' : 'Sentence ' + (ad.t.items.slice(0, i + 1).filter(x => !x.w).length) + ' of ' + ad.t.items.filter(x => !x.w).length;
    ad.en.textContent = it.en; ad.nl.textContent = ans || it.w ? it.nl : '';
    ad.st.textContent = ans || it.w ? '' : 'Your turn: say it in Dutch…';
  }
  if (i !== ad.i) { ad.lis.forEach((b, k) => b.classList.toggle('on', k === i)); ad.i = i; }
}
function adIcon() { if (ad.play) { ad.play.innerHTML = adA.paused ? AD_SVG.play : AD_SVG.pause; ad.play.setAttribute('aria-label', adA.paused ? 'Play' : 'Pause'); } }
function adToggle() { if (adA.paused) adA.play().catch(() => toast('Could not play the audio. Check your connection.')); else adA.pause(); }
function adSeek(k) { const c = ad.a.cues; adA.currentTime = k < 0 ? 0 : k >= c.length ? Math.max(0, ad.a.dur - 4) : c[k][0]; adTick(); if (adA.paused) adToggle(); }
// Back: restart this sentence, or go to the previous one if it only just started.
function adSkip(d) {
  const i = adAt(adA.currentTime);
  if (d < 0 && i >= 0 && adA.currentTime - ad.a.cues[i][0] > 2) return adSeek(i);
  adSeek(i + d);
}
function adJump(d) { adA.currentTime = Math.max(0, Math.min(ad.a.dur - 0.5, adA.currentTime + d)); adTick(); }
function adStop() { try { adA.pause(); } catch {} }
adA.ontimeupdate = adTick;
adA.onplay = adA.onpause = adIcon;
adA.onended = () => { if (!ad.t) return; const d = adDone(); d[ad.t.id] = Date.now(); lsSet('woordje.drills', d); ad.st.textContent = 'Track finished. Nice walk!'; adIcon(); };
$('#libDrills').onclick = () => navOpen(openDrills);
$('#adBack').onclick = () => { if (ad.t) adHome(); else { adStop(); show('home'); } };
