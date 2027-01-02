'use strict';
/* Fillers tab of Sound natural: the small words and phrases that keep speech going.
   "## Title|level|intro|tip" starts a group. Lines: "filler|English|Dutch example with the [filler] marked|English example|optional note". */
const FILLERS = [];
`
## Buying time|A1|Say these while you think. They keep the conversation in Dutch, and nobody switches to English on you.|Swap the English "um" for "eh". It is the smallest change that makes you sound more Dutch.
eh…|uh, um|Ik wil graag, [eh], een koffie.|I'd like, um, a coffee.|The normal Dutch hesitation sound.
uhm…|um|[Uhm], dat weet ik niet zeker.|Um, I'm not sure about that.
nou…|well…|[Nou], dat hangt ervan af.|Well, that depends.
tja…|well, what can you say|[Tja], dat is een lastige.|Well, that's a tricky one.|A spoken shrug.
even denken…|let me think|[Even denken], was dat maandag of dinsdag?|Let me think, was that Monday or Tuesday?
even kijken…|let me see|[Even kijken], waar heb ik mijn sleutels?|Let me see, where are my keys?
wacht even|hang on|[Wacht even], wat zei je nou net?|Hang on, what did you just say?
goeie vraag|good question|[Goeie vraag], dat moet ik even nakijken.|Good question, I need to check that.|Goeie is the spoken form of goede.
hoe zeg je dat|how do you say that|Het was een beetje, [hoe zeg je dat], ongemakkelijk.|It was a bit, how do you say that, awkward.
hoe heet het|what's it called|Ik zoek een, [hoe heet het], een schroevendraaier.|I'm looking for a, what's it called, a screwdriver.
hoe moet ik het zeggen|how shall I put it|Hij is, [hoe moet ik het zeggen], nogal direct.|He is, how shall I put it, rather direct.
dinges|thingy, what's-his-name|Heb je [dinges] nog gesproken?|Did you talk to what's-his-name?|For any person or thing whose name you forgot.
## Starting or changing topic|A2|Openers that get attention, move a story along or jump to something new.|Maar goed is the easiest way out of a topic: say it, pause, and carry on with something else.
kijk|look|[Kijk], dat is nou precies het probleem.|Look, that's exactly the problem.
luister|listen|[Luister], ik moet je iets vertellen.|Listen, I have to tell you something.
hé|hey|[Hé], hoe was je weekend?|Hey, how was your weekend?
zeg|say, hey|[Zeg], heb je zin om mee te gaan?|Say, do you feel like coming along?
zo|right, there we go|[Zo], dat is klaar.|Right, that's done.|Said when you finish something, sit down or get up to leave.
oké, dus|okay, so|[Oké, dus] we beginnen om negen uur?|Okay, so we start at nine?
oh ja|oh yes, before I forget|[Oh ja], ik moet je nog iets vragen.|Oh yes, I still need to ask you something.
trouwens|by the way|[Trouwens], heb je Sara nog gezien?|By the way, have you seen Sara?
weet je wat?|you know what?|[Weet je wat?] We bestellen gewoon pizza.|You know what? Let's just order pizza.
maar goed|anyway|[Maar goed], we zijn er nu.|Anyway, we're here now.
nou ja|oh well, or rather|[Nou ja], het is niet anders.|Oh well, it is what it is.
in ieder geval|anyway, in any case|[In ieder geval] bedankt voor je hulp.|Thanks for your help anyway.
even iets anders|on another note|[Even iets anders]: hoe laat eten we?|On another note: what time are we eating?
wat ik wou zeggen|what I wanted to say|[Wat ik wou zeggen]: ik ben er morgen niet.|What I wanted to say: I won't be in tomorrow.
over … gesproken|speaking of …|[Over] eten [gesproken], heb je al honger?|Speaking of food, are you hungry yet?
## Explaining yourself|A2|For when the first try didn't come out right, or you want to sum up.|Zeg maar is everywhere in spoken Dutch. Once per story is natural. Three times per sentence is a tic that Dutch people joke about.
dus|so|[Dus] ja, zo is het gegaan.|So yeah, that's how it went.
ik bedoel|I mean|[Ik bedoel], het is best ver fietsen.|I mean, it's quite a long bike ride.
zeg maar|like, sort of|Hij is [zeg maar] de baas hier.|He's, like, the boss here.
een soort van|kind of|Het voelt als [een soort van] vakantie.|It feels like a kind of holiday.
laten we zeggen|let's say|[Laten we zeggen] rond een uur of acht.|Let's say around eight or so.
het punt is|the thing is|[Het punt is], ik heb geen tijd.|The thing is, I don't have time.
het zit zo|here's the situation|[Het zit zo]: ik heb mezelf buitengesloten.|Here's the situation: I've locked myself out.
namelijk|you see, because|Ik kan niet komen, ik moet [namelijk] werken.|I can't come, I have to work, you see.|Goes after the verb, never first in the sentence.
dat wil zeggen|that is, meaning|Ik ben vrij, [dat wil zeggen], na vijf uur.|I'm free, that is, after five.
oftewel|in other words|Het is uitverkocht, [oftewel] we zijn te laat.|It's sold out, in other words we're too late.
bij wijze van spreken|so to speak, practically|Hij woont [bij wijze van spreken] op kantoor.|He practically lives at the office.
kortom|in short|[Kortom], het was een topdag.|In short, it was a great day.
## Softening|A2|Dutch is direct, but not that direct. These take the edge off an opinion or a no.|Listen for the hidden "but". Op zich and in principe usually mean there is a catch coming.
eigenlijk|actually|Ik heb [eigenlijk] geen zin.|I don't actually feel like it.
gewoon|just, simply|Ik vind het [gewoon] leuk.|I just like it.
best wel|quite, pretty|Het is [best wel] koud.|It's pretty cold.
een beetje|a bit|Ik ben [een beetje] moe.|I'm a bit tired.
niet echt|not really|Ik heb [niet echt] honger.|I'm not really hungry.
op zich|in itself|[Op zich] een goed idee, maar het is wel duur.|Not a bad idea in itself, but it is expensive.
in principe|in principle|[In principe] kan ik morgen.|In principle I can make it tomorrow.|Probably yes, but don't hold me to it.
eerlijk gezegd|to be honest|[Eerlijk gezegd] vond ik het niet zo goed.|To be honest, I didn't think it was that good.
volgens mij|I think, as far as I know|[Volgens mij] is de winkel al dicht.|I think the shop is already closed.
denk ik|I think|Hij komt wat later, [denk ik].|He's coming a bit later, I think.|Added at the end of the sentence.
min of meer|more or less|Het is [min of meer] klaar.|It's more or less done.
eventueel|possibly, if need be|We kunnen [eventueel] de trein nemen.|We could take the train if need be.|Not "eventually", which is uiteindelijk.
ik weet niet hoor, maar…|I'm not sure, but…|[Ik weet niet hoor, maar] dit klopt niet.|I'm not sure, but this isn't right.
## Adding weight|A2|The opposite job: show that you really mean it.
echt|really|Het was [echt] leuk.|It was really fun.
tuurlijk|of course|[Tuurlijk], geen probleem.|Of course, no problem.|Short for natuurlijk.
zeker|definitely|Ja [zeker], dat lijkt me leuk.|Yes, definitely, that sounds fun.
helemaal|completely, totally|Dat was ik [helemaal] vergeten.|I had totally forgotten that.
sowieso|definitely, in any case|Ik kom [sowieso].|I'm coming no matter what.
absoluut|absolutely|[Absoluut], dat moet je doen.|Absolutely, you should do that.
serieus|seriously|[Serieus], dit is de lekkerste friet van de stad.|Seriously, these are the best chips in town.
letterlijk|literally|Ik heb [letterlijk] niks gegeten.|I've literally eaten nothing.
juist|exactly, on the contrary|Dat vind ik [juist] leuk.|That's exactly what I like about it.|Often contradicts what was just said.
überhaupt|at all|Heb je [überhaupt] geslapen?|Did you sleep at all?
in feite|in fact|[In feite] verandert er niks.|In fact, nothing changes.
## Checking in|A1|Little questions at the end of a sentence. They ask the other person to nod along.|Hè? and toch? are not quite the same. Hè? shares a feeling (Koud, hè?). Toch? checks a fact (Je komt ook, toch?).
hè?|right? isn't it?|Koud vandaag, [hè]?|Cold today, isn't it?|On its own, Hè? means "Huh? What?".
toch?|right?|Jij komt ook, [toch]?|You're coming too, right?
oké?|okay?|Ik bel je straks, [oké]?|I'll call you later, okay?
weet je|you know|Het is gewoon lastig, [weet je].|It's just difficult, you know.
weet je wel|you know the one|Die man met die rode fiets, [weet je wel].|That man with the red bike, you know the one.
snap je?|you get it?|Ik had gewoon rust nodig, [snap je]?|I just needed some rest, you get it?
vind je niet?|don't you think?|Het is hier gezellig, [vind je niet]?|It's nice here, don't you think?
of niet?|or not?|Je gaat morgen weg, [of niet]?|You're leaving tomorrow, aren't you?
niet dan?|isn't that so?|Jij was er ook bij, [niet dan]?|You were there too, weren't you?|A bit challenging.
## Showing you're listening|A1|Dutch listeners make noise. A short word now and then shows that you are following.|Staying silent while someone talks can come across as bored. Drop in a ja, precies or oh ja? every so often.
oh ja?|oh really?|Ik ga verhuizen. — [Oh ja?] Waarheen?|I'm moving. — Oh really? Where to?
echt waar?|really? is that true?|[Echt waar?] Wat goed!|Really? That's great!
precies|exactly|[Precies], dat bedoel ik.|Exactly, that's what I mean.
klopt|that's right|[Klopt], dat heb ik ook gehoord.|That's right, I heard that too.
inderdaad|indeed|[Inderdaad], daar heb je gelijk in.|Indeed, you're right about that.
ah, oké|ah, I see|[Ah, oké], nu snap ik het.|Ah, I see, now I get it.
dat snap ik|I get that|[Dat snap ik], het is ook niet makkelijk.|I get that, it isn't easy.
vandaar|that explains it|Oh, [vandaar]! Ik vroeg het me al af.|Oh, that explains it! I was wondering.
goh|gosh, huh|[Goh], dat wist ik niet.|Huh, I didn't know that.
zo!|wow|[Zo], dat is duur!|Wow, that's expensive!
poeh|phew|[Poeh], wat een dag!|Phew, what a day!
o jee|oh dear|[O jee], wat is er gebeurd?|Oh dear, what happened?
ach|aw, oh|[Ach], wat lief!|Aw, how sweet!
nee joh|not at all, no way|[Nee joh], dat geeft toch niks.|Not at all, it doesn't matter.
ja ja|yeah, sure|[Ja ja], dat zal wel.|Yeah, sure, whatever you say.|Usually sceptical.
## Casual|B1|For friends, family and close colleagues. Leave them out of job interviews and formal emails.|For hoor, even and maar, which do a lot of the same work, see their own topics under Little words.
ofzo|or something|Zullen we pizza halen [ofzo]?|Shall we get pizza or something?|The official spelling is two words: of zo.
en zo|and stuff|Ze verkopen daar kleren [en zo].|They sell clothes and stuff there.
of zoiets|or something like that|Hij heet Daan [of zoiets].|He's called Daan or something like that.
of wat dan ook|or whatever|Neem een trui mee, [of wat dan ook].|Bring a jumper or whatever.
weet ik veel|how should I know, whatever|Het kost dertig euro, [weet ik veel].|It costs thirty euros, or whatever, I don't know.|Said on its own, it can sound rude.
zo van|like (quoting someone)|Hij keek me aan, [zo van]: wat doe jij hier?|He looked at me, like: what are you doing here?
joh|mate, come on|Maak je niet druk, [joh].|Don't worry about it, mate.|Works for men and women.
man|man|[Man], wat is het heet!|Man, it's hot!
jongens|guys|Kom [jongens], we gaan!|Come on guys, we're off!|For a mixed group too.
gast|dude|[Gast], waar was je nou?|Dude, where were you?|Young people. Elsewhere it simply means guest.
…, zeg!|huh! wow|Wat een weer, [zeg]!|What weather, huh!|Adds surprise after wat een …
`.split('\n').forEach(line => {
  const f = line.split('|').map(x => x.trim());
  if (line.startsWith('## ')) FILLERS.push({ t: f[0].slice(3), lv: f[1], r: f[2], tip: f[3], unit: 'filler', list: [] });
  else if (f.length > 3) FILLERS[FILLERS.length - 1].list.push([f[0], f[1], f[4] || '', f[2], f[3]]);
});
