'use strict';
/* The 50 most useful adjectives and the 50 most useful adverbs, shown like the verbs in Browse.
   Notes follow the same rules as verbs-notes.js; every example is "Dutch with the word in *stars* = English". Leave a field empty when it adds nothing.
   ADJ_DATA: word|English|form with -e|more|most|opposite|memory clue|sounds similar|close in meaning|the difference|example|example   (- = not used)
   ADV_DATA: word|English|kind|opposite|memory clue|sounds similar|close in meaning|the difference|example|example */
const ADJ_DATA = `
goed|good|goede|beter|best|slecht (bad)|good||lekker (tasty)|goed is good quality, or correct; lekker is for food, weather and how you feel.|Dat is een *goed* idee. = That's a good idea.|Mijn Nederlands wordt steeds *beter*. = My Dutch keeps getting better.
ander|other, different|andere|-|-|zelfde (same)|look under this one: there's another|anders (differently)|verschillend (different, various)|ander is another one; verschillend compares things with each other.|Heb je een *andere* maat? = Do you have another size?|Dat is een *ander* verhaal. = That's a different story.
nieuw|new|nieuwe|nieuwer|nieuwst|oud (old)|نو, new||||Ik heb een *nieuwe* fiets. = I have a new bike.|Is die jas *nieuw*? = Is that coat new?
groot|big|grote|groter|grootst|klein (small)|a great big grotto swallows the bus||lang (long, tall)|groot is big in every direction; lang is long, or tall for a person.|Ze wonen in een *groot* huis. = They live in a big house.|Amsterdam is *groter* dan Utrecht. = Amsterdam is bigger than Utrecht.
laat|late|late|later|laatst|vroeg (early)|late||||Het is al *laat*. = It's already late.|Sorry dat ik te *laat* ben. = Sorry I'm late.
mooi|beautiful, nice|mooie|mooier|mooist|lelijk (ugly)|موی, long beautiful hair blows in the wind|moe (tired)|leuk (fun, nice)|mooi is nice to look at or listen to; leuk is fun to do or to be with.|Wat een *mooie* foto! = What a beautiful photo!|Het weer is *mooi* vandaag. = The weather is lovely today.
lang|long, tall|lange|langer|langst|kort (short)|=||groot (big)|lang is long, or tall for a person; groot is big in every direction.|Het was een *lange* dag. = It was a long day.|Hij is *langer* dan ik. = He's taller than me.
eigen|own|-|-|-||"Mine again! My own!"|eigenlijk (actually)|||Ik heb mijn *eigen* kamer. = I have my own room.|Ze heeft een *eigen* bedrijf. = She has her own company.
snel|fast, quick|snelle|sneller|snelst|langzaam (slow)|🐌 a snail with a rocket: fast||vlug (quick)|they mean the same; snel is the everyday word, vlug is heard less.|De trein is *sneller* dan de bus. = The train is faster than the bus.|Ik zoek een *snelle* oplossing. = I'm looking for a quick solution.
klein|small, little|kleine|kleiner|kleinst|groot (big)|he's so small he can climb into your shoe||||We hebben een *kleine* tuin. = We have a small garden.|Deze schoenen zijn te *klein*. = These shoes are too small.
leuk|fun, nice|leuke|leuker|leukst|saai (boring)|"Look! LOOK!" says a child at the zoo||gezellig (cosy, sociable)|leuk is fun or nice; gezellig is the warm feeling of good company or a cosy place.|Het was een *leuk* feest. = It was a fun party.|Wat *leuk* dat je er bent! = How nice that you're here!
oud|old|oude|ouder|oudst|nieuw (new), jong (young)|old|koud (cold)|||Hoe *oud* ben je? = How old are you?|Ze wonen in een *oud* huis. = They live in an old house.
verschillend|different, various|verschillende|-|-|hetzelfde (the same)|a shilling next to a euro: different coins||ander (other)|verschillend compares things with each other; ander is another one.|We hebben *verschillende* kleuren. = We have various colours.|Mijn zussen zijn heel *verschillend*. = My sisters are very different.
bekend|well-known, familiar|bekende|bekender|bekendst|onbekend (unknown)|the famous face beckoned: "You know me!"||beroemd (famous)|bekend is known to many people, or to you; beroemd is known to nearly everyone.|Ze is een *bekende* zangeres. = She's a well-known singer.|Dat komt me *bekend* voor. = That seems familiar to me.
vrij|free|vrije|vrijer|vrijst|bezet (taken)|free||gratis (free of charge)|vrij is available, or free to go; gratis costs nothing.|Is deze stoel *vrij*? = Is this chair free?|Morgen heb ik een *vrije* dag. = Tomorrow I have a day off.
belangrijk|important|belangrijke|belangrijker|belangrijkst|onbelangrijk (unimportant)|a big bell rings: the rich man is important||||Dit is een *belangrijke* vraag. = This is an important question.|Slaap is *belangrijk*. = Sleep is important.
mogelijk|possible|mogelijke|-|-|onmogelijk (impossible)|a movie mogul: "Look, everything is possible!"|moeilijk (difficult)|||Is dat *mogelijk*? = Is that possible?|Dat is een *mogelijke* oplossing. = That's a possible solution.
klaar|ready, finished|-|-|-||the table is clear: you're finished||af (finished)|the person is klaar, the thing is af: ik ben klaar, mijn huiswerk is af.|Ben je *klaar*? = Are you ready?|Het eten is *klaar*. = Dinner is ready.
open|open|-|-|-|dicht (closed)|=||||De winkel is nog *open*. = The shop is still open.|Ik slaap met een *open* raam. = I sleep with an open window.
slecht|bad|slechte|slechter|slechtst|goed (good)|a slack rope over a river: bad idea|slechts (only, formal)|erg (bad, serious)|slecht is poor quality; erg is serious: "Is het erg?" "Nee, niet erg."|Ik had een *slechte* dag. = I had a bad day.|Het weer is *slecht*. = The weather is bad.
kort|short|korte|korter|kortst|lang (long)|you cut the rope short||klein (small)|kort is short in length or time; for a short person, say klein.|We maken een *korte* pauze. = We're taking a short break.|De film was *korter* dan ik dacht. = The film was shorter than I thought.
jong|young|jonge|jonger|jongst|oud (old)|young|jongen (boy)|||Mijn broer is *jonger* dan ik. = My brother is younger than me.|Ze hebben *jonge* kinderen. = They have young children.
hoog|high, tall|hoge|hoger|hoogst|laag (low)|a huge hog stands high on the roof||||Dat is een *hoge* toren. = That's a tall tower.|De prijzen zijn *hoog*. = The prices are high.
vol|full|volle|voller|volst|leeg (empty)|full||||De bus is *vol*. = The bus is full.|Ik heb een *volle* agenda. = I have a full schedule.
lekker|tasty, nice|lekkere|lekkerder|lekkerst|vies (disgusting)|so tasty you lick the plate, then the table||heerlijk (delicious)|heerlijk is stronger than lekker: not just nice, but wonderful.|De soep is *lekker*. = The soup is tasty.|*Lekker* weer vandaag, hè? = Lovely weather today, isn't it?
duidelijk|clear|duidelijke|duidelijker|duidelijkst|onduidelijk (unclear)|"Do, do look!" You wipe the window and it's clear||helder (bright, clear)|duidelijk is easy to understand or see; helder is bright or see-through, like water.|Is dat *duidelijk*? = Is that clear?|Ze gaf een *duidelijk* antwoord. = She gave a clear answer.
vroeg|early|vroege|vroeger|vroegst|laat (late)|a frog is up early|vroeg (asked)|||Ik sta altijd *vroeg* op. = I always get up early.|We nemen de *vroege* trein. = We're taking the early train.
moeilijk|difficult|moeilijke|moeilijker|moeilijkst|makkelijk (easy)|a mule sits down on the motorway: difficult|mogelijk (possible)|lastig (tricky)|moeilijk is simply not easy; lastig is difficult and a bit annoying.|Dit is een *moeilijke* vraag. = This is a difficult question.|Nederlands is niet zo *moeilijk*. = Dutch isn't that difficult.
druk|busy|drukke|drukker|drukst|rustig (quiet)|a truck, a truck, another truck: what a busy road||bezig (busy doing)|druk is a lot to do, or a lot of people; bezig is in the middle of doing something.|Het is *druk* in de stad. = It's busy in town.|Ik heb een *drukke* week. = I have a busy week.
blij|happy, glad|blije|blijer|blijst|verdrietig (sad)|you play in the rain, blithe and happy||gelukkig (happy)|blij is glad about something right now; gelukkig is happy with your life.|Ik ben *blij* met je cadeau. = I'm happy with your present.|Ik zag alleen maar *blije* gezichten. = I saw nothing but happy faces.
hard|hard, loud|harde|harder|hardst|zacht (soft)|hard|hart (heart)|||Het brood is *hard*. = The bread is hard.|De muziek staat te *hard*. = The music is too loud.
sterk|strong|sterke|sterker|sterkst|zwak (weak)|a stork so strong that it carries a cow||||Ze is *sterker* dan ze lijkt. = She's stronger than she looks.|Ik houd van *sterke* koffie. = I like strong coffee.
fijn|nice, pleasant|fijne|fijner|fijnst|vervelend (unpleasant)|fine||leuk (fun, nice)|fijn feels good and pleasant; leuk is fun.|*Fijne* dag nog! = Have a nice day!|Wat *fijn* dat het gelukt is! = How nice that it worked out!
veilig|safe|veilige|veiliger|veiligst|gevaarlijk (dangerous)|a veil made of steel: you're safe behind it||||Is het hier *veilig*? = Is it safe here?|Dit is een *veilige* buurt. = This is a safe neighbourhood.
zwaar|heavy, tough|zware|zwaarder|zwaarst|licht (light)|you swear at the heavy sofa on the stairs||moeilijk (difficult)|zwaar costs a lot of energy; moeilijk is hard to do or understand.|Deze tas is *zwaar*. = This bag is heavy.|Ik had een *zware* week. = I had a tough week.
gek|crazy|gekke|gekker|gekst|normaal (normal)|a geek marries his laptop: crazy||raar (strange)|gek is crazy, or a bit odd; raar is only odd.|Ben je *gek*? = Are you crazy?|Wat een *gek* idee! = What a crazy idea!
licht|light|lichte|lichter|lichtst|zwaar (heavy), donker (dark)|light, with a throaty g in the middle|ligt (lies)|||Mijn koffer is *lichter* dan die van jou. = My suitcase is lighter than yours.|In de zomer blijft het lang *licht*. = In summer it stays light for a long time.
bang|afraid, scared|bange|banger|bangst|dapper (brave)|💥 bang! you're under the bed, scared||||Ik ben *bang* voor spinnen. = I'm afraid of spiders.|De *bange* hond zat onder de tafel. = The scared dog sat under the table.
lief|sweet, kind|lieve|liever|liefst|gemeen (mean)|love||aardig (kind, friendly)|lief is sweet and caring; aardig is friendly.|Wat *lief* van je! = How sweet of you!|Ze hebben een *lieve* kat. = They have a sweet cat.
eerlijk|honest, fair|eerlijke|eerlijker|eerlijkst|oneerlijk (dishonest, unfair)|he hands back a wallet full of money, early: honest|heerlijk (delicious)|||Ik wil een *eerlijk* antwoord. = I want an honest answer.|Dat is niet *eerlijk*! = That's not fair!
laag|low|lage|lager|laagst|hoog (high)|you drink your lager under the table: as low as it gets|leeg (empty)|||De tafel is te *laag*. = The table is too low.|We betalen een *lage* huur. = We pay a low rent.
rustig|calm, quiet|rustige|rustiger|rustigst|druk (busy)|a rusty gate that nobody opens: a quiet place||stil (silent)|rustig is calm, without hurry; stil is without any sound or movement.|We wonen in een *rustige* straat. = We live in a quiet street.|Blijf *rustig*. = Stay calm.
warm|warm|warme|warmer|warmst|koud (cold)|=||heet (hot)|warm is pleasant; heet is so hot that you can burn yourself.|Het is *warm* vandaag. = It's warm today.|Neem een *warme* trui mee. = Bring a warm jumper.
makkelijk|easy|makkelijke|makkelijker|makkelijkst|moeilijk (difficult)|you make it in one minute, one hand in your pocket||eenvoudig (simple)|makkelijk takes little effort; eenvoudig is simple, not complicated, and more formal.|Dat is *makkelijker* dan je denkt. = That's easier than you think.|Ik heb een *makkelijk* recept. = I have an easy recipe.
boos|angry|boze|bozer|boost||the boss is red and steam comes out of his ears: angry||kwaad (angry)|they mean the same; boos is a little more common for children and small things.|Ben je *boos* op mij? = Are you angry with me?|Ik kreeg een *boze* mail. = I got an angry email.
ziek|ill, sick|zieke|zieker|ziekst|gezond (healthy)|sick||misselijk (nauseous)|ziek is ill in general; misselijk is feeling that you might throw up.|Ik ben al drie dagen *ziek*. = I've been ill for three days.|Hij zorgt voor zijn *zieke* moeder. = He looks after his sick mother.
koud|cold|koude|kouder|koudst|warm (warm)|cold|oud (old)|||Heb je het *koud*? = Are you cold?|Ik wil een *koud* biertje. = I want a cold beer.
duur|expensive|dure|duurder|duurst|goedkoop (cheap)|دور, the price is out of reach|deur (door)|||Dat is te *duur*. = That's too expensive.|Ze kocht een *dure* telefoon. = She bought an expensive phone.
leeg|empty|lege|leger|leegst|vol (full)|the bucket leaked: empty|laag (low)|||Mijn telefoon is *leeg*. = My phone is dead.|Er staat een *lege* fles op tafel. = There's an empty bottle on the table.
moe|tired|-|-|-|uitgerust (rested)|the cow is so tired, it can only say "moo"|mooi (beautiful)|vermoeid (tired)|moe only comes after a verb; before a noun, use vermoeid with -e: een vermoeide reiziger.|Ik ben zo *moe*. = I'm so tired.|Van dit weer word ik *moe*. = This weather makes me tired.
`;
const ADV_DATA = `
niet|not|yes or no|wel|you say "nee" and stamp it with a "t"|niets (nothing)|geen (no, not a)|geen replaces een, or goes where there's no article: geen tijd; niet is for the rest.|Ik weet het *niet*. = I don't know.|Dat is *niet* waar. = That's not true.
ook|also, too|adding||an oak, and also another oak||||Ik kom *ook*. = I'm coming too.|Wil jij *ook* koffie? = Would you like coffee too?
dan|then|time||then||toen (then)|dan is then in the future, or "in that case"; toen is then in the past.|Eerst werken, *dan* eten. = First work, then eat.|*Dan* gaan we morgen. = Then we'll go tomorrow.
nog|still, yet|time|al (already)|knock, knock: you're still at the door|noch (nor)|nog steeds (still)|nog is still; nog steeds is stronger: it's still going on, longer than you'd expect.|Ben je er *nog*? = Are you still there?|Ik ben *nog* niet klaar. = I'm not ready yet.
al|already|time|nog niet (not yet)|"All done already!"|als (if, when)|||Ben je er *al*? = Are you there already?|Ik woon hier *al* vijf jaar. = I've lived here for five years.
te|too (more than you want)|how much||tea that is too hot, too sweet, too strong||heel (very)|te is more than you want; heel is just a lot.|Het is *te* duur. = It's too expensive.|Je praat *te* snel. = You talk too fast.
zo|so; in a minute|how much, time||so||straks (later)|zo is in a few minutes; straks is later today.|Het is *zo* mooi! = It's so beautiful!|Ik kom *zo*. = I'll be there in a minute.
wel|the opposite of "not"|yes or no|niet (not)|"You're not well!" "I AM well!"||||Ik vind het *wel* leuk. = I do like it.|Jij niet? Ik *wel*. = You don't? I do.
nu|now|time|straks (later)|everything new is happening now||nou (now, well)|for time, write nu; nou is spoken, and mostly adds tone: nou, tot morgen!|Ik moet *nu* weg. = I have to go now.|Wat doe je *nu*? = What are you doing now?
hier|here|place|daar (there)|here||||*Hier* is het. = Here it is.|Kom eens *hier*. = Come here a moment.
alleen|only, alone|how|samen (together)|you lean on a lamp post, all alone||maar (only)|alleen is nothing or nobody else; maar is for a small amount: maar twee euro.|Ik drink *alleen* water. = I only drink water.|Ze woont *alleen*. = She lives alone.
weer|again|how often||rain? "The weather, again!"|het weer (the weather)|opnieuw (again)|weer is once more; opnieuw is often starting over from the beginning.|Het regent *weer*. = It's raining again.|Daar ben ik *weer*! = I'm back again!
toch|anyway; right?|tone||they said no, but you're tough and go anyway||||Het regende, maar we gingen *toch*. = It was raining, but we went anyway.|Je komt morgen *toch*? = You're coming tomorrow, right?
daar|there|place|hier (here)|don't you dare go over there!|waar (where)|er (there)|daar points at the place; er is the weak form, never stressed.|Wat ligt *daar*? = What's that lying there?|We wonen *daar* al lang. = We've lived there for a long time.
heel|very|how much||one high heel, one very, very high heel||erg (very)|the same before an adjective; with a verb, only erg works: ik mis je erg.|Het was *heel* lekker. = It was very tasty.|Ik ben *heel* blij met je hulp. = I'm very happy with your help.
echt|really|how much||an echo in the cave: "Really? Really? Really?"||||Dat is *echt* leuk! = That's really nice!|Meen je dat *echt*? = Do you really mean that?
toen|then, back then|time|nu (now)|they play an old tune: we were young then|doen (to do)|dan (then)|toen is then in the past; dan is then in the future, or "in that case".|*Toen* woonde ik in Utrecht. = I lived in Utrecht then.|We waren *toen* nog jong. = We were still young then.
altijd|always|how often|nooit (never)|the tide comes in all the time, always||steeds (all the time)|altijd is every time; steeds is again and again, or more and more: steeds beter.|Hij is *altijd* te laat. = He's always late.|Ik neem *altijd* de trein. = I always take the train.
net|just (a moment ago)|time||the ball hit the net just a second ago|niet (not)|pas (only, not until)|net is a moment ago; pas is recently, or later than you'd think.|Hij is *net* weg. = He's just left.|Ik heb *net* gegeten. = I've just eaten.
even|for a moment|tone||"Just a moment," he said. Now it's evening||eens (once, just)|both make a request friendlier; even adds that it won't take long.|Wacht *even*. = Wait a moment.|Mag ik je *even* iets vragen? = Can I ask you something quickly?
terug|back|place||a tug on the rope: come back!||||Ik ben om zes uur *terug*. = I'll be back at six.|Ik wil mijn geld *terug*. = I want my money back.
gewoon|just, simply|tone||"I won!" "How?" "Simple. I just ran."|gewend (used to)|||Vraag het *gewoon*. = Just ask.|Ik blijf *gewoon* thuis. = I'm just staying at home.
weg|away, gone|place||the wagon rolls away and it's gone|de weg (the road)|||Mijn sleutels zijn *weg*. = My keys are gone.|Ze is al *weg*. = She's already gone.
nooit|never|how often|altijd (always)|"No! It'll never happen!"|ooit (ever)|||Ik eet *nooit* vlees. = I never eat meat.|Ik ben *nooit* in Rome geweest. = I've never been to Rome.
samen|together|how|alleen (alone)|two people in the same jumper: together||||We koken *samen*. = We cook together.|Zullen we *samen* gaan? = Shall we go together?
erg|very; very much|how much||"Argh!" It hurts very much||heel (very)|the same before an adjective; with a verb, only erg works: ik mis je erg.|Het is *erg* koud. = It's very cold.|Ik mis je *erg*. = I miss you very much.
misschien|maybe|how sure|zeker (definitely)|"Miss Sheen? Maybe she comes, maybe not"||||*Misschien* kom ik morgen. = Maybe I'll come tomorrow.|Het gaat *misschien* regenen. = It might rain.
graag|gladly, please|how||you grab it gladly: yes, please!||||Ik kook *graag*. = I like cooking.|Een koffie, *graag*. = A coffee, please.
vandaag|today|time||"daag" is day: this day||||Wat ga je *vandaag* doen? = What are you going to do today?|*Vandaag* ben ik vrij. = Today I'm off.
zelfs|even|adding||even the elves came to the party|zelf (myself, yourself)|||*Zelfs* mijn oma danste mee. = Even my grandma joined the dancing.|Hij werkt *zelfs* op zondag. = He even works on Sundays.
eerst|first|time|daarna (after that)|"first" with the f missing|eerste (the first)|||*Eerst* koffie! = Coffee first!|Ik moet *eerst* naar huis. = I have to go home first.
helemaal|completely|how much||he eats the whole meal, completely|allemaal (all of them)|||Ik ben het *helemaal* met je eens. = I completely agree with you.|Dat is *helemaal* niet waar. = That's not true at all.
vooral|especially, mostly|how much||a cake for all, but especially for you|overal (everywhere)|||Ze houdt *vooral* van kaas. = She especially likes cheese.|Ik lees *vooral* 's avonds. = I mostly read in the evening.
vaak|often|how often|zelden (rarely)|the vacuum starts at 7 a.m. again: so often||meestal (usually)|vaak is many times; meestal is most of the time.|Ik ga *vaak* naar de markt. = I often go to the market.|Hoe *vaak* sport je? = How often do you work out?
natuurlijk|of course|how sure||naturally||||Ja, *natuurlijk*! = Yes, of course!|*Natuurlijk* help ik je. = Of course I'll help you.
bijna|almost|how much||"By now I nearly had it!" The bus drives off||||Ik ben *bijna* klaar. = I'm almost done.|Het is *bijna* weekend. = It's almost the weekend.
genoeg|enough|how much|te weinig (too little)|enough||||We hebben *genoeg* tijd. = We have enough time.|Is dit *genoeg*? = Is this enough?
thuis|at home|place||t'house: shoes off, you're home|huis (house)|naar huis (home)|thuis is being at home; naar huis is going there.|Ben je *thuis*? = Are you at home?|Ik blijf vanavond *thuis*. = I'm staying in tonight.
soms|sometimes|how often||some days the sun comes, sometimes||af en toe (now and then)|they mean almost the same; you can nearly always swap them.|*Soms* werk ik thuis. = Sometimes I work from home.|Ik mis mijn familie *soms*. = I sometimes miss my family.
pas|only, not until|time|al (already)|your pass only works after ten, not before||net (just)|pas is recently, or later than you'd think; net is a moment ago.|Hij is *pas* drie. = He's only three.|De winkel gaat *pas* om tien uur open. = The shop doesn't open until ten.
eigenlijk|actually|tone||"eigen" is own: open the clock, see how it really works|eigen (own)|||Wat doe je *eigenlijk* voor werk? = What do you actually do for work?|*Eigenlijk* heb ik geen zin. = Actually, I don't feel like it.
ongeveer|about, roughly|how much|precies (exactly)|"How many?" "One, give or take": roughly one||||Het duurt *ongeveer* een uur. = It takes about an hour.|Er waren *ongeveer* twintig mensen. = There were about twenty people.
daarna|after that|time|daarvoor (before that)|first the soup, there-after the cake||dan (then)|the same in a list of steps; dan can also mean "in that case".|Eerst eten we, *daarna* gaan we wandelen. = First we eat, after that we go for a walk.|Wat deed je *daarna*? = What did you do after that?
morgen|tomorrow|time|gisteren (yesterday)|morrow: tomorrow or morning|de morgen (the morning)|||Tot *morgen*! = See you tomorrow!|*Morgen* werk ik niet. = I'm not working tomorrow.
meteen|right away|time||meet me at one. No, now! At once||direct (immediately)|they mean the same; direct can sound a bit more businesslike.|Ik kom *meteen*. = I'm coming right away.|Ze begreep het *meteen*. = She understood it immediately.
overal|everywhere|place|nergens (nowhere)|the paint went over all: it's everywhere|vooral (especially)|||Er ligt *overal* sneeuw. = There's snow everywhere.|Ik heb *overal* gezocht. = I've looked everywhere.
meestal|usually|how often||what you do most of all: usually||vaak (often)|meestal is most of the time; vaak is many times.|*Meestal* ga ik met de fiets. = I usually go by bike.|We eten *meestal* om zes uur. = We usually eat at six.
ergens|somewhere|place|nergens (nowhere)|an urgent phone call, ringing somewhere, but where?||||Ik heb het *ergens* gelezen. = I read it somewhere.|Zullen we *ergens* iets drinken? = Shall we have a drink somewhere?
gisteren|yesterday|time|morgen (tomorrow)|yester-day||||*Gisteren* was ik ziek. = I was ill yesterday.|Wat heb je *gisteren* gedaan? = What did you do yesterday?
straks|later today, in a bit|time||"Straight away!" shouts the teenager: later||later (later)|straks is still today; later can be any time.|Tot *straks*! = See you in a bit!|Ik bel je *straks*. = I'll call you later.
`;
const aaParse = (data, adj) => data.trim().split('\n').map((l) => {
  const f = l.split('|'), w = { nl: f[0], en: f[1] };
  if (adj) Object.assign(w, { e: f[2], more: f[3], most: f[4] }); else w.kind = f[2];
  const n = f.slice(adj ? 5 : 3);
  w.note = { opp: n[0], clue: n[1], sound: n[2], mean: n[3], diff: n[4], ex: n.slice(5).map(x => x.split(' = ')) };
  return w;
});
const AA = {
  adj: { title: 'Adjectives', words: aaParse(ADJ_DATA, true),
    rule: ['Before a noun, add -e: ', 'de mooie tuin', '. No -e with een + a het-word: ', 'een mooi huis', '. After the verb, no -e: ', 'het huis is mooi', '.'] },
  adv: { title: 'Adverbs', words: aaParse(ADV_DATA, false),
    rule: ['An adverb never changes its form. If you start a sentence with one, the verb still comes second: ', 'Morgen ga ik naar huis', '.'] }
};
const aaState = { set: 'adj', test: false };

function aaForms(w) {
  const rows = [['Before a noun', w.e], ['More', w.more], ['Most', w.most]].filter(r => r[1] && r[1] !== '-');
  if (!rows.length) return null;
  const g = document.createElement('div'); g.className = 'aaforms';
  for (const [label, form] of rows) {
    const d = document.createElement('div'), s = document.createElement('span'), b = document.createElement('b');
    s.textContent = label; b.lang = 'nl'; b.textContent = form; d.append(s, b); g.append(d);
  }
  return g;
}
function aaItem(w) {
  const d = document.createElement('details'); d.className = 'vitem';
  const s = document.createElement('summary'), b = document.createElement('b'), en = document.createElement('span');
  b.lang = 'nl'; b.textContent = w.nl; en.className = 'aaen'; en.textContent = w.en; s.append(b, en); d.append(s);
  d.addEventListener('toggle', () => {
    if (!d.open || d.querySelector('.vnote')) return;
    const bar = document.createElement('div'); bar.className = 'aabar';
    const kind = document.createElement('div');
    if (w.kind) { kind.className = 'aakind'; kind.textContent = 'Tells you: ' + w.kind; } else { const f = aaForms(w); if (f) kind.append(f); }
    const sp = document.createElement('button'); sp.className = 'phbtn'; sp.setAttribute('aria-label', 'Hear ' + w.nl);
    sp.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
    sp.onclick = () => speakNl(w.nl);
    bar.append(kind, sp); d.append(bar, noteBox(w.nl, w.note));
  });
  return d;
}
function aaRender() {
  const set = AA[aaState.set], term = normA($('#aaSearch').value), list = $('#aaList'); list.textContent = '';
  $('#aaTitle').textContent = set.title;
  $('#aaTest').setAttribute('aria-pressed', aaState.test); list.classList.toggle('testing', aaState.test);
  const rule = $('#aaRule'); rule.textContent = '';
  set.rule.forEach((t, i) => { if (i % 2) { const b = document.createElement('b'); b.lang = 'nl'; b.textContent = t; rule.append(b); } else rule.append(t); });
  const items = set.words.filter(w => !term || normA([w.nl, w.en, w.e, w.more, w.most].join(' ')).includes(term));
  $('#aaCount').textContent = items.length + (items.length === 1 ? ' word' : ' words');
  if (!items.length) { list.innerHTML = '<div class="empty">Nothing matches.</div>'; return; }
  for (const w of items) list.append(aaItem(w));
}
function aaOpen(set, term) { aaState.set = set; aaState.test = false; $('#aaSearch').value = term || ''; show('adjadv'); aaRender(); }

$('#btnAdj').onclick = () => aaOpen('adj');
$('#btnAdv').onclick = () => aaOpen('adv');
$('#aaBack').onclick = () => show('home');
$('#aaSearch').oninput = aaRender;
$('#aaTest').onclick = () => { aaState.test = !aaState.test; aaRender(); };
