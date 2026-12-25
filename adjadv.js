'use strict';
/* The 100 most useful adjectives and the 100 most useful adverbs, shown like the verbs in Browse.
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
nodig|necessary, needed|nodige|-|-|onnodig (unnecessary)|no digging today: we need a spade!||||Dat is niet *nodig*. = That's not necessary.|Ik heb je hulp *nodig*. = I need your help.
dood|dead|dode|-|-|levend (alive)|dead|doof (deaf)|||De plant is *dood*. = The plant is dead.|Er lag een *dode* vogel in de tuin. = There was a dead bird in the garden.
geweldig|great, terrific|geweldige|geweldiger|geweldigst|waardeloos (worthless)|wild! terrific||prachtig (gorgeous)|geweldig is great in any way; prachtig is very beautiful.|Dat is *geweldig* nieuws! = That's great news!|We hadden een *geweldige* vakantie. = We had a terrific holiday.
prachtig|gorgeous, wonderful|prachtige|prachtiger|prachtigst|lelijk (ugly)|a crowd praises the sunset, clapping: beautiful||mooi (beautiful)|prachtig is stronger than mooi: very, very beautiful.|Wat een *prachtig* uitzicht! = What a gorgeous view!|Je draagt een *prachtige* jurk. = You're wearing a gorgeous dress.
bezig|busy (doing something)|-|-|-||busy||druk (busy)|bezig is in the middle of doing something; druk is a lot to do, or a lot of people.|Ik ben *bezig* met het eten. = I'm busy making dinner.|Waar ben je mee *bezig*? = What are you working on?
normaal|normal|normale|normaler|normaalst|vreemd (strange)|normal||gewoon (ordinary)|normaal is how it should be; gewoon is nothing special.|Dat is heel *normaal*. = That's quite normal.|Doe eens *normaal*! = Behave yourself!
bijzonder|special|bijzondere|bijzonderder|bijzonderst|gewoon (ordinary)|a bee's on her: a special guest at the wedding||speciaal (special)|bijzonder is out of the ordinary; speciaal is often made or meant for one purpose.|Het was een *bijzondere* avond. = It was a special evening.|Dit schilderij is heel *bijzonder*. = This painting is very special.
verkeerd|wrong|verkeerde|-|-|goed (right)|you turn ("keer") into a lake: the wrong way||fout (wrong)|verkeerd is often the wrong choice: de verkeerde trein; fout is not correct: een fout antwoord.|Ik nam de *verkeerde* trein. = I took the wrong train.|Er ging iets *verkeerd*. = Something went wrong.
trots|proud|trotse|trotser|trotst||a horse trots past with its nose in the air: proud||||Ik ben *trots* op je. = I'm proud of you.|De *trotse* ouders maakten foto's. = The proud parents took photos.
interessant|interesting|interessante|interessanter|interessantst|saai (boring)|interesting||spannend (exciting)|interessant makes you want to know more; spannend makes your heart beat faster.|Dat is een *interessant* boek. = That's an interesting book.|De les was *interessanter* dan ik dacht. = The lesson was more interesting than I thought.
rijk|rich|rijke|rijker|rijkst|arm (poor)|the rich man counts his money with a rake||||Ze komt uit een *rijke* familie. = She comes from a rich family.|Van dit werk word je niet *rijk*. = This job won't make you rich.
dik|thick, fat|dikke|dikker|dikst|dun (thin)|a thick duck, too fat for the pond||||Dat is een *dik* boek. = That's a thick book.|Trek een *dikke* trui aan. = Put on a thick jumper.
stil|quiet, silent|stille|stiller|stilst|luid (loud)|still||rustig (calm, quiet)|stil is without sound or movement; rustig is calm, without hurry.|Het is *stil* op straat. = It's quiet in the street.|Wees eens *stil*! = Be quiet!
vreemd|strange|vreemde|vreemder|vreemdst|normaal (normal)|a man framed his own sock: strange||raar (odd)|they mean almost the same; vreemd can also mean unknown or foreign: een vreemde taal.|Ik hoorde een *vreemd* geluid. = I heard a strange noise.|Dat is *vreemd*. = That's strange.
arm|poor|arme|armer|armst|rijk (rich)|a poor man holds out his empty arm|de arm (the arm)|||Ze waren vroeger heel *arm*. = They used to be very poor.|Die *arme* jongen is alles kwijt. = That poor boy has lost everything.
grappig|funny|grappige|grappiger|grappigst|serieus (serious)|🍇 grapes up his nose: funny||leuk (fun, nice)|grappig makes you laugh; leuk is fun or nice.|Dat is niet *grappig*! = That's not funny!|Hij vertelde een *grappig* verhaal. = He told a funny story.
gezond|healthy|gezonde|gezonder|gezondst|ongezond (unhealthy), ziek (ill)|an apple a day, every tooth sound: healthy||||Fietsen is *gezond*. = Cycling is healthy.|Ik probeer *gezonder* te eten. = I'm trying to eat more healthily.
diep|deep|diepe|dieper|diepst|ondiep (shallow)|deep||||Het water is hier *diep*. = The water is deep here.|Haal *diep* adem. = Take a deep breath.
schoon|clean|schone|schoner|schoonst|vies (dirty)|the floor shone so bright you saw your own chin||||De keuken is weer *schoon*. = The kitchen is clean again.|Heb je een *schone* handdoek? = Do you have a clean towel?
aardig|kind, nice|aardige|aardiger|aardigst|onaardig (unkind)|a hearty man gives you his own umbrella: nice|eerlijk (honest)|lief (sweet)|aardig is friendly; lief is sweet and caring.|Onze buren zijn heel *aardig*. = Our neighbours are very kind.|Wat een *aardige* man! = What a nice man!
slim|smart, clever|slimme|slimmer|slimst|dom (stupid)|the slim book turns out to be the smartest||||Dat is een *slim* plan. = That's a clever plan.|Ze is *slimmer* dan haar baas. = She's smarter than her boss.
gevaarlijk|dangerous|gevaarlijke|gevaarlijker|gevaarlijkst|veilig (safe)|you go far, like, too far out on the ice: dangerous||||Pas op, dat is *gevaarlijk*! = Watch out, that's dangerous!|Het is een *gevaarlijke* weg. = It's a dangerous road.
raar|odd, strange|rare|raarder|raarst|normaal (normal)|a rare bird in a tie: that's odd||vreemd (strange)|they mean almost the same; vreemd can also mean unknown or foreign: een vreemde taal.|Ik had een *rare* droom. = I had an odd dream.|Dat klinkt *raar*. = That sounds strange.
gezellig|cosy, sociable|gezellige|gezelliger|gezelligst|ongezellig (not cosy)|خ! even clearing your throat sounds cosy in this candle-lit cellar||leuk (fun, nice)|gezellig is the warm feeling of good company or a cosy place; leuk is fun or nice.|Het was *gezellig* gisteren. = It was a lovely evening together yesterday.|Dit is een *gezellig* café. = This is a cosy café.
dom|stupid|domme|dommer|domst|slim (smart)|dumb||||Dat was een *domme* fout. = That was a stupid mistake.|Ik ben niet *dom*. = I'm not stupid.
simpel|simple|simpele|simpeler|simpelst|ingewikkeld (complicated)|simple||makkelijk (easy)|simpel is not complicated; makkelijk takes little effort.|Het antwoord is *simpel*. = The answer is simple.|Ik zoek een *simpel* recept. = I'm looking for a simple recipe.
breed|wide, broad|brede|breder|breedst|smal (narrow)|broad||||De rivier is hier *breed*. = The river is wide here.|We lopen door een *brede* straat. = We're walking down a wide street.
verliefd|in love|verliefde|-|-||you float: love makes you leave the ground||||Ik ben *verliefd* op haar. = I'm in love with her.|Een *verliefd* stel zat op de bank. = A couple in love sat on the bench.
droog|dry|droge|droger|droogst|nat (wet)|a dragon breathes on the washing: dry||||Is de was al *droog*? = Is the laundry dry yet?|Het was een *droge* zomer. = It was a dry summer.
goedkoop|cheap|goedkope|goedkoper|goedkoopst|duur (expensive)|a good coupon: ten eggs for one cent||||Op de markt is het *goedkoper*. = It's cheaper at the market.|Ik zoek een *goedkope* fiets. = I'm looking for a cheap bike.
tevreden|satisfied, content|-|tevredener|tevredenst|ontevreden (dissatisfied)|after the fray, then peace: everyone content||blij (happy, glad)|tevreden is satisfied, it's good like this; blij is really happy about something.|Ben je *tevreden* met je werk? = Are you satisfied with your job?|Ze hebben veel *tevreden* klanten. = They have many satisfied customers.
nat|wet|natte|natter|natst|droog (dry)|a gnat falls in your soup: wet wings||||Mijn schoenen zijn *nat*. = My shoes are wet.|Hang je *natte* jas maar op. = Go ahead and hang up your wet coat.
zacht|soft, gentle|zachte|zachter|zachtst|hard (hard)|a sack full of feathers: soft||||Dit bed is lekker *zacht*. = This bed is nice and soft.|Ze heeft een *zachte* stem. = She has a soft voice.
saai|boring|saaie|saaier|saaist|spannend (exciting)|you sigh so deep that the candle goes out: boring||||De film was *saai*. = The film was boring.|Wat een *saaie* vergadering! = What a boring meeting!
vies|dirty, disgusting|vieze|viezer|viest|schoon (clean), lekker (tasty)|feasting with dirty hands: yuck|vis (fish)|||Je handen zijn *vies*. = Your hands are dirty.|Er hangt een *vieze* lucht in de keuken. = There's a disgusting smell in the kitchen.
lelijk|ugly|lelijke|lelijker|lelijkst|mooi (beautiful)|a lady licks an ugly frog||||Ik vind die lamp *lelijk*. = I think that lamp is ugly.|Dat is een *lelijk* gebouw. = That's an ugly building.
dun|thin|dunne|dunner|dunst|dik (thick)|sliced so thin that it's done in a second||smal (narrow)|dun is not thick, like paper; smal is not wide, like an alley.|Het ijs is nog te *dun*. = The ice is still too thin.|Ik heb maar een *dunne* jas bij me. = I only have a thin coat with me.
smal|narrow|smalle|smaller|smalst|breed (wide)|a lane too small for a car: narrow||dun (thin)|smal is not wide, like an alley; dun is not thick, like paper.|De trap is heel *smal*. = The stairs are very narrow.|Ze wonen in een *smal* huis. = They live in a narrow house.
langzaam|slow|langzame|langzamer|langzaamst|snel (fast)|a long Sam: such long legs, and still so slow||||Kunt u wat *langzamer* praten? = Could you speak a bit more slowly?|Het internet is *langzaam* vandaag. = The internet is slow today.
donker|dark|donkere|donkerder|donkerst|licht (light)|a donkey in a cellar: you only see its teeth||||Het wordt al *donker*. = It's getting dark already.|Ze draagt een *donkere* jas. = She's wearing a dark coat.
gelukkig|happy|gelukkige|gelukkiger|gelukkigst|ongelukkig (unhappy)|good luck: a coin falls from the sky into your cup||blij (happy, glad)|gelukkig is happy with your life; blij is glad about something right now.|Ze zijn heel *gelukkig* samen. = They're very happy together.|*Gelukkig* nieuwjaar! = Happy New Year!
verdrietig|sad|verdrietige|verdrietiger|verdrietigst|blij (happy)|tears drip, drip, on an old letter: "ver-drip-t"||||Waarom ben je *verdrietig*? = Why are you sad?|Het is een *verdrietig* verhaal. = It's a sad story.
dicht|closed; dense|dichte|dichter|dichtst|open (open)|the jar is shut so tight that Grandpa can't open it||gesloten (closed)|they mean the same; dicht is everyday speech, gesloten is what you read on a sign.|De deur is *dicht*. = The door is closed.|Er hing een *dichte* mist. = There was a dense fog.
lastig|tricky, annoying|lastige|lastiger|lastigst|makkelijk (easy)|the last bit of tape won't come off: tricky||moeilijk (difficult)|lastig is difficult and a bit annoying; moeilijk is simply not easy.|Dat is een *lastige* vraag. = That's a tricky question.|Het is *lastig* uit te leggen. = It's tricky to explain.
zwak|weak|zwakke|zwakker|zwakst|sterk (strong)|too weak to swat a fly: swack, missed!||||Hij is nog *zwak* na zijn ziekte. = He's still weak after his illness.|Iedereen heeft een *zwakke* plek. = Everyone has a weak spot.
heerlijk|delicious, wonderful|heerlijke|heerlijker|heerlijkst|vies (disgusting)|one bite, and you hear angels: delicious|eerlijk (honest)|lekker (tasty)|heerlijk is stronger than lekker: not just nice, but wonderful.|Het eten was *heerlijk*. = The food was delicious.|We hadden een *heerlijke* dag. = We had a wonderful day.
spannend|exciting, tense|spannende|spannender|spannendst|saai (boring)|the rope spans the canyon, and you're halfway: exciting||leuk (fun)|spannend has some tension in it, like a thriller or an exam; leuk is simply fun.|Het is een *spannende* film. = It's an exciting film.|Morgen heb ik examen. *Spannend*! = I have an exam tomorrow. So nerve-racking!
vervelend|annoying, unpleasant|vervelende|vervelender|vervelendst|fijn (nice)|a fly on your nose, very, very long: annoying||saai (boring)|vervelend is annoying or unpleasant; saai is only boring.|Wat *vervelend* voor je! = How unpleasant for you!|Ik kreeg een *vervelend* bericht. = I got some unpleasant news.
handig|handy, useful|handige|handiger|handigst|onhandig (awkward, clumsy)|handy||||Dat is een *handige* app. = That's a handy app.|Het is *handig* om contant geld mee te nemen. = It's handy to bring cash.
beroemd|famous|beroemde|beroemder|beroemdst|onbekend (unknown)|he can't roam the street: fans everywhere||bekend (well-known)|beroemd is known to nearly everyone; bekend is known to many people, or to you.|Rembrandt is over de hele wereld *beroemd*. = Rembrandt is famous all over the world.|Ze wil een *beroemde* actrice worden. = She wants to become a famous actress.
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
maar|only|how much||only one Mars left to share: that's all|maar (but)|alleen (only)|maar is for a small amount: maar twee euro; alleen is nothing or nobody else.|Ik heb *maar* vijf euro. = I only have five euros.|Het duurt *maar* tien minuten. = It only takes ten minutes.
eens|once, some time|tone||"Aynce" said the Scot: just once, some time|eens (agreed)|even (for a moment)|both make a request friendlier; even adds that it won't take long.|Kom *eens* langs! = Come by some time!|Kijk *eens*! = Look at this!
steeds|again and again; more and more|how often||a steed that keeps on running, on and on||altijd (always)|steeds is again and again, or more and more; altijd is every time.|Het wordt *steeds* kouder. = It's getting colder and colder.|Hij belt me *steeds*. = He keeps calling me.
veel|a lot, much|how much|weinig (little)|a wheel of cheese on every chair: many||||Ze werkt *veel*. = She works a lot.|Dit is *veel* beter. = This is much better.
meer|more|how much|minder (less)|more|het meer (the lake)|||Je moet *meer* slapen. = You should sleep more.|Ik rook niet *meer*. = I don't smoke any more.
binnen|inside|place|buiten (outside)|it pours, and you've been in all day: inside||||Kom *binnen*! = Come in!|De kinderen spelen *binnen*. = The children are playing inside.
buiten|outside|place|binnen (inside)|"Bye, ten!" You wave at the house and go outside||||Het is koud *buiten*. = It's cold outside.|We eten vanavond *buiten*. = We're eating outside tonight.
zeker|definitely, certainly|how sure|misschien (maybe)|locked in, belt on: secure, so you're sure||||Ik kom *zeker*. = I'm definitely coming.|Weet je het *zeker*? = Are you sure?
anders|differently; otherwise|how||"And there's another!" says the magician, pulling out hat after hat|ander (other)|||Ik zou het *anders* doen. = I would do it differently.|Schiet op, *anders* missen we de trein. = Hurry up, otherwise we'll miss the train.
verder|further|place; adding|terug (back)|further|vader (father)|||We lopen nog wat *verder*. = We're walking a bit further.|Wil je *verder* nog iets? = Would you like anything else?
daarom|that's why|why||"Darn, Rome!" We flew to the wrong city, that's why we're late|waarom (why)|dus (so)|daarom is that's why; dus is so. After daarom the verb comes next: daarom blijf ik thuis.|Ik ben ziek. *Daarom* blijf ik thuis. = I'm ill. That's why I'm staying home.|Waarom? *Daarom*! = Why? Because!
later|later|time|eerder (earlier)|=||straks (in a bit)|later can be any time; straks is still today.|Ik doe het *later*. = I'll do it later.|*Later* wil ik in Spanje wonen. = Later on, I want to live in Spain.
nou|well; now|tone||"Now, now... well!" says Grandma||nu (now)|nou is spoken, and mostly adds tone; for time, write nu.|*Nou*, tot morgen! = Well, see you tomorrow!|Kom *nou*! = Oh, come on!
ooit|ever; one day|time|nooit (never)|nooit drops its n, just like never: ever|nooit (never)|||Ben je *ooit* in Parijs geweest? = Have you ever been to Paris?|*Ooit* koop ik een boot. = One day I'll buy a boat.
een beetje|a bit|how much|heel (very)|a baby beetle takes a tiny bite: a bit||||Ik spreek *een beetje* Nederlands. = I speak a bit of Dutch.|Ik ben *een beetje* moe. = I'm a bit tired.
minder|less|how much|meer (more)|a mini dinner: you eat less||||Ik wil *minder* werken. = I want to work less.|Dit is *minder* duur. = This is less expensive.
weinig|little, not much|how much|veel (a lot)|a tiny glass of wine: that's not much||een beetje (a bit)|weinig is less than you'd like; een beetje is a small amount, and that's fine.|Hij praat *weinig*. = He doesn't talk much.|Ik heb *weinig* geslapen. = I didn't sleep much.
zeer|very (formal)|how much||zero degrees: that's very cold|zeer (sore, pain)|heel (very)|they mean the same; zeer is formal, heel is everyday speech.|We zijn *zeer* tevreden. = We are very satisfied.|Dat is *zeer* belangrijk. = That is very important.
best|quite, pretty|how much||not the best, but quite good|best (best)|heel (very)|best is quite, often more than you expected; heel is very.|Dat is *best* moeilijk. = That's quite difficult.|De film was *best* goed. = The film was pretty good.
precies|exactly|how much|ongeveer (roughly)|precisely||||Het is *precies* drie uur. = It's exactly three o'clock.|Dat bedoel ik *precies*! = That's exactly what I mean!
boven|upstairs, above|place|beneden (downstairs)|above||||De slaapkamer is *boven*. = The bedroom is upstairs.|Ze woont *boven*. = She lives upstairs.
bijvoorbeeld|for example|adding||you buy four bells, for example a red one||||Neem *bijvoorbeeld* de fiets. = Take the bike, for example.|We kunnen *bijvoorbeeld* naar het strand gaan. = We could go to the beach, for example.
waarschijnlijk|probably|how sure||"Where's the shine? Like, behind that cloud, probably"||misschien (maybe)|waarschijnlijk is more likely than not; misschien is maybe yes, maybe no.|Het gaat *waarschijnlijk* regenen. = It's probably going to rain.|*Waarschijnlijk* komt ze later. = She'll probably come later.
gelukkig|luckily|opinion|helaas (unfortunately)|good luck: a coin falls from the sky into your cup||||*Gelukkig* was het droog. = Luckily it was dry.|Er is *gelukkig* niets gebeurd. = Luckily nothing happened.
direct|immediately, directly|time||directly||meteen (right away)|they mean the same; direct can sound a bit more businesslike.|Bel me *direct*! = Call me immediately!|Ik ga *direct* na het werk. = I'm going straight after work.
vanavond|tonight, this evening|time||this evening||vannacht (last night, tonight)|vanavond is until bedtime; vannacht is while you sleep, the night before or after today.|Wat eten we *vanavond*? = What are we having for dinner tonight?|*Vanavond* blijf ik thuis. = I'm staying in tonight.
inderdaad|indeed|yes or no||in the deed: indeed||||Dat klopt *inderdaad*. = That's right indeed.|*Inderdaad*, dat vind ik ook. = Indeed, I think so too.
helaas|unfortunately|opinion|gelukkig (luckily)|"Alas!" The last cake slides off the plate||||*Helaas* kan ik niet komen. = Unfortunately I can't come.|We zijn *helaas* gesloten. = Unfortunately we're closed.
eindelijk|finally, at last|time||the end, like, at last!|eigenlijk (actually)|||Daar ben je *eindelijk*! = There you are at last!|*Eindelijk* is het zomer. = It's finally summer.
tegenwoordig|nowadays|time|vroeger (in the past)|"They can afford it, nowadays!" says Grandpa about phones||nu (now)|tegenwoordig is these days, in general; nu is at this moment.|*Tegenwoordig* werk ik thuis. = Nowadays I work from home.|Alles is *tegenwoordig* zo duur. = Everything is so expensive nowadays.
liever|rather, preferably|how||you'd rather leave her at home with the cat|lieve (sweet)|graag (gladly)|liever is the "more" form of graag: ik drink graag koffie, maar liever thee.|Ik drink *liever* thee. = I'd rather drink tea.|Ik ga *liever* met de trein. = I prefer to go by train.
vroeger|in the past|time|tegenwoordig (nowadays)|a frog was a prince in the past|vroeg (early)|||*Vroeger* woonden we in een dorp. = We used to live in a village.|Alles was *vroeger* beter! = Everything was better in the old days!
nergens|nowhere|place|overal (everywhere)|"ergens" is somewhere: shake out the n, no keys, nowhere|ergens (somewhere)|||Ik kan mijn sleutels *nergens* vinden. = I can't find my keys anywhere.|We gaan *nergens* heen. = We're not going anywhere.
onderweg|on the way|place||under way||||Ik ben *onderweg*! = I'm on my way!|We stoppen *onderweg* voor koffie. = We'll stop for coffee on the way.
trouwens|by the way|adding||"True, once I was a pirate, by the way"|trouwen (to marry)|||*Trouwens*, heb je Lisa nog gezien? = By the way, have you seen Lisa?|Dat is *trouwens* mijn broer. = That's my brother, by the way.
beneden|downstairs, below|place|boven (upstairs)|beneath||||Ik wacht *beneden* op je. = I'll wait for you downstairs.|De keuken is *beneden*. = The kitchen is downstairs.
nogal|rather, quite|how much||"No gull!" But it's rather close, and it wants your chips|nog (still)|best (quite)|nogal often sounds a bit negative: nogal duur; best is often positive: best leuk.|Het is *nogal* druk. = It's rather busy.|Hij is *nogal* koppig. = He's rather stubborn.
alweer|again, already|how often||"All we're having is soup? Again?"||weer (again)|alweer adds surprise, or that you've had enough of it; weer is just once more.|Regent het nu *alweer*? = Is it raining again already?|Ben je *alweer* ziek? = Are you ill again?
opeens|suddenly|time||"Oops!" Suddenly you're on the floor||ineens (suddenly)|they mean the same; use whichever you like.|*Opeens* ging het licht uit. = Suddenly the lights went out.|Hij stond *opeens* voor de deur. = Suddenly he was at the door.
opnieuw|again, from the start|how often||you open a new page and start again||weer (again)|opnieuw is often starting over from the beginning; weer is once more.|Probeer het *opnieuw*. = Try it again.|We moeten *opnieuw* beginnen. = We have to start again.
sowieso|in any case, anyway|how sure||"So we sow in the snow?" "Anyway!"||||Ik ga *sowieso*. = I'm going in any case.|Morgen ben ik *sowieso* thuis. = I'll be at home tomorrow anyway.
hopelijk|hopefully|opinion|helaas (unfortunately)|hopefully||||*Hopelijk* is het morgen droog. = Hopefully it'll be dry tomorrow.|We zien je *hopelijk* snel. = Hopefully we'll see you soon.
blijkbaar|apparently|how sure||a black bar, apparently closed: nobody told you||waarschijnlijk (probably)|blijkbaar is what the facts seem to show; waarschijnlijk is a good guess.|Hij is *blijkbaar* ziek. = Apparently he's ill.|*Blijkbaar* is de winkel dicht. = Apparently the shop is closed.
toevallig|by chance|how||two of you fall in the same hole, by chance||||Ik zag haar *toevallig* in de stad. = I happened to see her in town.|Weet jij *toevallig* hoe laat het is? = Do you happen to know what time it is?
links|left, on the left|place|rechts (right)|a chain links your left hand to the wall||||De bakker zit *links*. = The bakery is on the left.|Ga hier naar *links*. = Turn left here.
rechts|right, on the right|place|links (left)|your right hand wrecks the vase|recht (straight)|||Het station is *rechts*. = The station is on the right.|In Nederland rijd je *rechts*. = In the Netherlands you drive on the right.
rechtdoor|straight on|place||right through: straight on|rechts (right)|||Ga hier *rechtdoor*. = Go straight on here.|Je moet *rechtdoor* tot de brug. = You have to go straight on until the bridge.
bovendien|besides, moreover|adding||above ten reasons, one more: besides...||trouwens (by the way)|bovendien adds another reason; trouwens changes the subject, or adds something small.|Het is ver, en *bovendien* regent het. = It's far, and besides, it's raining.|Hij is slim en *bovendien* grappig. = He's smart, and funny too.
zelden|rarely|how often|vaak (often)|seldom||||Ik kijk *zelden* tv. = I rarely watch TV.|Hij is *zelden* ziek. = He's rarely ill.
overmorgen|the day after tomorrow|time|eergisteren (the day before yesterday)|over tomorrow: the day after||||*Overmorgen* ga ik op vakantie. = I'm going on holiday the day after tomorrow.|Zullen we *overmorgen* afspreken? = Shall we meet the day after tomorrow?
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
