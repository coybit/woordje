'use strict';
/* Notes for every verb in verbs.js, shown in Browse and after an answer in Practice.
   Line format: infinitive|memory clue|sounds similar|close in meaning|the difference|example|example
   - clue: a bare English word means "sounds like", "=" means the same as in English (see hkText in hooks.js)
   - sounds similar / close in meaning: at most two, empty when nothing is truly confusing
   - the difference: one short line, required whenever close in meaning is filled
   - example: P present, I imperfect, F perfect, Q past perfect, then the sentence with the verb in *stars* */
const VERB_NOTES = `
zijn|a sign tells you what something is|zien (to see)|bestaan (to exist)|zijn says what or where something is; bestaan only says that it exists.|P Ik *ben* thuis.|I Gisteren *was* ik ziek.
hebben|have||bezitten (to own)|hebben is for anything, even hunger or time; bezitten is formal, for property.|P Ik *heb* honger.|I We *hadden* geen tijd.
worden|say the magic word and it becomes real|woorden (words)|zijn (to be)|worden is the change, zijn is the result: het wordt koud, now het is koud.|P Het *wordt* koud.|F Hij *is* dokter *geworden*.
kunnen|can|kennen (to know)|mogen (may)|kunnen: you are able to. mogen: someone allows you to.|P Zij *kan* goed zwemmen.|I Ik *kon* niet slapen.
zullen|shall||gaan (to be going to)|zullen is a promise, a proposal or a prediction; gaan is a plan or something about to start.|P *Zullen* we gaan?|I Hij *zou* om acht uur bellen.
willen|where there's a will, you want it||wensen (to wish)|willen is plain wanting; wensen is formal, or for wishing someone luck.|P Ik *wil* koffie.|I Ze *wilde* niet mee.
mogen|may|moeten (must)|kunnen (can)|mogen: it's allowed. kunnen: you're able to, or it's possible.|P Je *mag* hier niet roken.|I Vroeger *mocht* dat wel.
moeten|must|ontmoeten (to meet), mogen (may)|hoeven (to need to)|moeten: it's necessary. niet hoeven: it isn't necessary. niet moeten: you shouldn't.|P Ik *moet* nu weg.|I We *moesten* lang wachten.
gaan|go|staan (to stand)|vertrekken (to leave)|gaan is about where you go; vertrekken is about the moment you leave.|P Ik *ga* naar huis.|F Ze *is* naar de markt *gegaan*.
komen|come||aankomen (to arrive)|komen is moving towards here; aankomen is the moment you arrive.|P Hij *komt* uit Iran.|I Ze *kwamen* te laat.
zien|seen|zijn (to be)|kijken (to look)|zien happens by itself; kijken you do on purpose.|P Ik *zie* je morgen.|F *Heb* je mijn sleutels *gezien*?
doen|do||maken (to make)|doen is an activity (do homework); maken produces something (make soup).|P Wat *doe* je vandaag?|F Dat *heb* ik niet *gedaan*.
maken|make|raken (to touch)|doen (to do)|maken produces something new; doen is an activity. But: huiswerk maken.|P Zij *maakt* soep.|F Ik *heb* een fout *gemaakt*.
weten|"Wait, I know this!"|meten (to measure), heten (to be called)|kennen (to know a person or place)|weten is for facts; kennen is for people, places and things you're familiar with.|P Ik *weet* het niet.|I Ik *wist* niet dat je ziek was.
zeggen|say|leggen (to lay)|vertellen (to tell)|zeggen is for the words themselves; vertellen is for a story or information.|P Wat *zeg* je?|I Ze *zei* niets.
geven|give||schenken (to give, to pour)|geven is the general word; schenken is giving as a gift, or pouring a drink.|P Ik *geef* je mijn nummer.|F Hij *heeft* me een boek *gegeven*.
nemen|a nimble thief takes it|noemen (to name)|pakken (to grab)|nemen is choosing or using (the train, a coffee); pakken is grabbing with your hand.|P Ik *neem* de trein.|I We *namen* een taxi.
staan|ایستادن, stand|gaan (to go), slaan (to hit)|||P De auto *staat* buiten.|I We *stonden* in de rij.
zitten|sit|zetten (to put)|||P Ze *zit* op de bank.|I Ik *zat* naast hem.
liggen|🪵 a log lies on the ground|leggen (to lay), liegen (to tell a lie)|||P Je boek *ligt* op tafel.|I Hij *lag* nog in bed.
houden|hold|onthouden (to remember)|bewaren (to keep, to store)|houden is holding or not giving back; bewaren is storing it safely for later.|P Ik *houd* de deur open.|I Ze *hield* mijn hand vast.
denken|think|danken (to thank)|vinden (to have an opinion)|denken dat: you suppose it's true. vinden dat: it's your opinion.|P Ik *denk* aan jou.|I Ik *dacht* dat je thuis was.
vinden|find||ontdekken (to discover)|vinden is finding anything; ontdekken is finding something nobody knew, or you didn't.|P Ik *vind* het mooi.|F Ik *heb* mijn telefoon *gevonden*.
krijgen|you cry "gimme!" and get it||ontvangen (to receive)|same meaning, but ontvangen is formal, for letters and emails.|P Je *krijgt* een cadeau.|F Ik *heb* een brief *gekregen*.
laten|let|laden (to load)|toestaan (to allow)|laten is letting it happen; toestaan is giving official permission.|P Ik *laat* de hond uit.|F Ik *heb* mijn tas thuis *gelaten*.
lopen|lope: walk|kopen (to buy)|wandelen (to stroll), rennen (to run)|lopen is any walking; wandelen is for pleasure; rennen is fast.|P Ik *loop* naar school.|I We *liepen* door het park.
praten|prattle: talk|braden (to roast)|spreken (to speak)|praten is chatting; spreken is more formal, and used for languages.|P Ze *praat* heel snel.|F We *hebben* lang *gepraat*.
spreken|speak|preken (to preach)|praten (to talk)|spreken is for languages and formal talks; praten is everyday chatting.|P Hij *spreekt* drie talen.|F Ik *heb* de dokter *gesproken*.
werken|work|merken (to notice)|||P Ik *werk* thuis.|I Zij *werkte* in een winkel.
leven|live|leveren (to deliver)|wonen (to live somewhere)|leven is being alive; wonen is having your home somewhere.|P Mijn oma *leeft* nog.|I Hij *leefde* in de 17e eeuw.
wonen|you won a house, so you live there|winnen (to win)|leven (to be alive)|wonen is where your home is; leven is being alive, or how you live.|P Ik *woon* in Utrecht.|F We *hebben* in Den Haag *gewoond*.
beginnen|begin||starten (to start)|mostly the same; starten is also for engines, computers and projects.|P De les *begint* om negen uur.|F De film *is* al *begonnen*.
blijven|b + life: you stay for life|blijken (to turn out)|verblijven (to stay, formal)|blijven is not leaving; verblijven is formal, for staying in a hotel or a country.|P Ik *blijf* thuis.|F Ze *is* tot laat *gebleven*.
brengen|bring||bezorgen (to deliver)|brengen is taking it there yourself; bezorgen is delivering as a service, like the post.|P Ik *breng* je naar huis.|F Hij *heeft* bloemen *gebracht*.
halen|haul it home|herhalen (to repeat)|ophalen (to pick up)|halen is going to get something; ophalen is collecting someone or something that is waiting.|P Ik *haal* even brood.|F Ze *heeft* de kinderen van school *gehaald*.
kijken|peek, with a k|lijken (to seem)|zien (to see)|kijken you do on purpose; zien happens by itself. Ik kijk, maar ik zie niets.|P We *kijken* naar een film.|I Hij *keek* uit het raam.
horen|hear|huren (to rent)|luisteren (to listen)|horen happens by itself; luisteren you do on purpose.|P *Hoor* je dat?|F Ik *heb* niets *gehoord*.
luisteren|listen||horen (to hear)|luisteren is paying attention; horen is just noticing the sound.|P Ik *luister* naar de radio.|I Niemand *luisterde* naar hem.
vragen|🐸 a frog asks "whaaat?"|dragen (to carry, to wear)|verzoeken (to request)|vragen is everyday; verzoeken is a formal request, as on signs and in letters.|P Mag ik je iets *vragen*?|I Ze *vroeg* de weg.
antwoorden|answer + word: the word you give back||reageren (to respond)|antwoorden is giving an answer; reageren is any reaction, also without words.|P Hij *antwoordt* niet.|I "Ja," *antwoordde* ze.
leren|learn|lenen (to borrow)|studeren (to study)|leren is learning anything, also for a test; studeren is at university, or serious study.|P Ik *leer* Nederlands.|F Dat *heb* ik van jou *geleerd*.
begrijpen|be + grip: you get a grip on it|grijpen (to grab)|snappen (to get it)|same meaning; begrijpen is neutral, snappen is informal.|P Ik *begrijp* je niet.|I Ze *begreep* de vraag meteen.
snappen|it snaps into place: you get it|stappen (to step)|begrijpen (to understand)|same meaning; snappen is informal, begrijpen fits everywhere.|P *Snap* je het?|I Ik *snapte* er niets van.
lezen|a lesson in school: you read||||P Zij *leest* de krant.|F Ik *heb* dat boek *gelezen*.
schrijven|a scribe writes|schuiven (to slide)|noteren (to note down)|schrijven is any writing; noteren is quickly noting a fact, like a phone number.|P Ik *schrijf* een mail.|I Hij *schreef* haar een brief.
spelen|🎮 you cast a spell when you play the game|spellen (to spell)|||P De kinderen *spelen* buiten.|F We *hebben* gisteren voetbal *gespeeld*.
eten|eat|heten (to be called)|||P We *eten* om zes uur.|F *Heb* je al *gegeten*?
drinken|drink|verdrinken (to drown)|||P Ik *drink* geen alcohol.|I We *dronken* samen thee.
slapen|sleep|slepen (to drag)|rusten (to rest)|slapen is with your eyes closed; rusten can be just sitting down.|P De baby *slaapt*.|F Ik *heb* slecht *geslapen*.
rijden|ride|redden (to save), raden (to guess)|besturen (to drive, to steer)|rijden is moving by car, bike or horse; besturen is controlling the vehicle.|P Zij *rijdt* naar haar werk.|I We *reden* door de bergen.
fietsen|🚲 your feet turn it: you cycle||rijden (to ride, to drive)|fietsen is always by bike; rijden is usually by car.|P Ik *fiets* elke dag.|F We *zijn* naar het strand *gefietst*.
reizen|you rise early to travel|rijzen (to rise, same sound)|||P Hij *reist* veel voor zijn werk.|F We *hebben* door Azië *gereisd*.
vliegen|🐦 birds flee by flying|liegen (to tell a lie)|||P We *vliegen* naar Spanje.|F De vogel *is* naar buiten *gevlogen*.
zwemmen|swim||||P Ze *zwemt* elke week.|I We *zwommen* in zee.
kopen|a coupon helps you buy|koken (to cook), lopen (to walk)|aanschaffen (to purchase)|kopen is everyday; aanschaffen is formal, for bigger things.|P Ik *koop* nieuwe schoenen.|F Ze *hebben* een huis *gekocht*.
verkopen|ver + kopen: the other side of buying|kopen (to buy)|||P Hij *verkoopt* zijn auto.|F We *hebben* ons huis *verkocht*.
betalen|tally the bill and pay|vertalen (to translate)|afrekenen (to settle the bill)|betalen is paying anything; afrekenen is settling the bill at the end.|P Ik *betaal* met mijn pas.|F Wie *heeft* er *betaald*?
kosten|cost|kotsen (to throw up)|||P Wat *kost* dit?|I Het *kostte* tien euro.
winnen|win|wennen (to get used to)|||P Ons team *wint* altijd.|F Wie *heeft* er *gewonnen*?
verliezen|lose|verlaten (to leave)|kwijtraken (to lose, to misplace)|verliezen is losing a game, a person or a thing; kwijtraken is only that you can't find or keep it.|P Ik *verlies* altijd met schaken.|F Ze *heeft* haar baan *verloren*.
vallen|fall|voelen (to feel)|struikelen (to trip)|vallen is going down; struikelen is catching your foot, and maybe not falling.|P Pas op, je *valt*!|F Hij *is* van de trap *gevallen*.
stoppen|stop|stappen (to step)|ophouden (to quit)|mostly the same; stoppen is also for cars and buses, ophouden isn't.|P De bus *stopt* hier.|F Hij *is* met roken *gestopt*.
wachten|وقت, waiting takes time|verwachten (to expect)|||P Ik *wacht* op de bus.|F We *hebben* een uur *gewacht*.
proberen|probe: you try it out|proeven (to taste)|testen (to test)|proberen is trying to do it; testen is checking whether it works.|P Ik *probeer* te slapen.|F *Heb* je het al *geprobeerd*?
helpen|help||steunen (to support)|helpen is doing something for someone; steunen is standing behind them, or giving money.|P Kun je me *helpen*?|I Hij *hielp* zijn buurvrouw.
gebruiken|🧱 use a brick to build|ruiken (to smell)|toepassen (to apply)|gebruiken is for anything; toepassen is for a rule, a method or knowledge.|P Ik *gebruik* een woordenboek.|I We *gebruikten* te veel water.
vertellen|tell|vertalen (to translate), tellen (to count)|zeggen (to say)|vertellen is giving a story or information; zeggen is just saying the words.|P Hij *vertelt* een verhaal.|F Dat *heb* je me niet *verteld*.
bellen|🔔 ring the bell|bestellen (to order)|opbellen (to ring up)|same meaning for phoning; bellen is also ringing a doorbell, opbellen isn't.|P Ik *bel* je morgen.|F Je moeder *heeft* *gebeld*.
openen|open||opendoen (to open a door)|openen is more formal, also for shops and files; opendoen is everyday, for doors and windows.|P De winkel *opent* om tien uur.|I Ze *opende* de brief.
sluiten|a sluice gate closes|sluipen (to sneak)|dichtdoen (to shut)|sluiten is more formal, also for shops; dichtdoen is everyday, for doors and windows.|P De winkel *sluit* om zes uur.|I Hij *sloot* zijn ogen.
leggen|🥚 l-egg-en: a hen lays an egg|liggen (to be lying), zeggen (to say)|zetten (to put upright)|leggen: it ends up lying flat. zetten: it ends up standing.|P Ik *leg* de sleutels op tafel.|F Ik *heb* de sleutels op tafel *gelegd*.
zetten|set the cup down|zitten (to sit)|leggen (to lay flat)|zetten: it ends up standing (a cup). leggen: it ends up lying (a book).|P Ik *zet* koffie.|F Ze *heeft* de vaas op tafel *gezet*.
stellen|⭐ pose a stellar question|stelen (to steal)|vragen (to ask)|you stellen a question, een vraag stellen; vragen already means "to ask" by itself.|P Mag ik een vraag *stellen*?|I Hij *stelde* veel vragen.
hangen|hang||ophangen (to hang up)|hangen is mostly being in that position; ophangen is putting it there, or ending a call.|P De jas *hangt* in de kast.|I Er *hing* een schilderij aan de muur.
ontmoeten|meet|moeten (must)|tegenkomen (to run into)|ontmoeten is meeting, often for the first time; tegenkomen is by chance.|P Ik *ontmoet* graag nieuwe mensen.|F Waar *hebben* jullie elkaar *ontmoet*?
kennen|🧑 Ken is a person I know|kunnen (can)|weten (to know a fact)|kennen is for people and places; weten is for facts.|P Ik *ken* haar goed.|I We *kenden* de weg niet.
herkennen|"Hey, it's Ken!" You recognise him|erkennen (to admit)|kennen (to know)|herkennen is the moment you see who it is; kennen is already knowing them.|P *Herken* je mij nog?|I Ik *herkende* zijn stem.
vergeten|forget|vergeven (to forgive)|||P Ik *vergeet* altijd namen.|F Ik *ben* je naam *vergeten*.
onthouden|hold on to it in your head|houden (to hold)|herinneren (to remember the past)|onthouden is keeping it in your head for later; zich herinneren is bringing back the past.|P Ik *onthoud* alles.|I Ze *onthield* mijn verjaardag.
herinneren|her inner voice reminds her||onthouden (to keep in mind)|zich herinneren looks back at the past; onthouden keeps something for later.|P Ik *herinner* me die dag nog.|I Ze *herinnerde* me aan de afspraak.
geloven|g + love: when in love, you believe|beloven (to promise)|vertrouwen (to trust)|geloven: you think it's true. vertrouwen: you feel safe relying on someone.|P Ik *geloof* je niet.|I Niemand *geloofde* zijn verhaal.
hopen|hope|lopen (to walk)|wensen (to wish)|hopen: it could really happen. wensen: you wish for it, or wish it to someone.|P Ik *hoop* dat je komt.|I We *hoopten* op mooi weer.
voelen|feel|vallen (to fall)|aanraken (to touch)|voelen is what you sense; aanraken is putting your hand on it.|P Ik *voel* me goed.|I Ze *voelde* de kou niet.
lijken|it looks like it|kijken (to look), blijken (to turn out)|schijnen (to seem, so people say)|lijken is your own impression; schijnen is often what you heard from others.|P Hij *lijkt* moe.|I Het *leek* makkelijk, maar het was moeilijk.
schijnen|shine|verschijnen (to appear)|lijken (to seem)|schijnen: that's what people say. lijken: that's how it looks to you.|P De zon *schijnt*.|I Ze *scheen* rijk te zijn.
blijken|the weather turned out bleak|blijven (to stay), lijken (to seem)|||P Uit de test *blijkt* dat het werkt.|I Het *bleek* een fout te zijn.
gebeuren|a burp just happens|geboren (born)|plaatsvinden (to take place)|gebeuren is anything that happens, often unplanned; plaatsvinden is for planned events.|P Wat *gebeurt* er?|F Er *is* iets ergs *gebeurd*.
veranderen|ander is other: make it other||wijzigen (to modify)|veranderen is any change, also by itself; wijzigen is formal, for a date or a text.|P Het weer *verandert* snel.|F Hij *is* erg *veranderd*.
groeien|grow|gloeien (to glow), gooien (to throw)|toenemen (to increase)|groeien is getting bigger, for living things too; toenemen is only for amounts.|P De plant *groeit* snel.|F Wat *ben* jij *gegroeid*!
sterven|starve, and you die|streven (to strive)|overlijden (to pass away)|sterven is direct, also for animals and plants; overlijden is polite, only for people.|P De plant *sterft* zonder water.|I Hij *stierf* in 1890.
overlijden|over + lijden (to suffer): the suffering is over|lijden (to suffer)|sterven (to die)|overlijden is polite, only for people; sterven is more direct, also for animals.|I Hij *overleed* in het ziekenhuis.|F Mijn opa *is* vorig jaar *overleden*.
trouwen|💍 be true to each other|vertrouwen (to trust)|||P Ze *trouwen* in mei.|F Wij *zijn* in 2015 *getrouwd*.
bedoelen|doel is goal: what you were aiming to say|bedelen (to beg)|betekenen (to mean, of a word)|a person bedoelt something; a word or sign betekent something.|P Wat *bedoel* je?|I Dat *bedoelde* ik niet.
betekenen|a token stands for something|tekenen (to draw)|bedoelen (to mean, of a person)|a word or sign betekent something; a person bedoelt something.|P Wat *betekent* dit woord?|I Zijn hulp *betekende* veel voor mij.
bestaan|be + stand: it stands there, so it exists|ontstaan (to arise)|zijn (to be)|bestaan: it's real. zijn needs more: what, where or how it is.|P Spoken *bestaan* niet.|I Het internet *bestond* toen nog niet.
bestellen|tell the waiter your best choice|betalen (to pay)|reserveren (to book)|bestellen is ordering something to get; reserveren is keeping a table or room for you.|P Ik *bestel* een pizza.|F *Heb* je al *besteld*?
verwachten|watch the door for someone you expect|wachten (to wait)|rekenen op (to count on)|verwachten: you think it will happen. rekenen op: you depend on it.|P Ik *verwacht* bezoek.|Q Dat *had* ik niet *verwacht*.
beslissen|slice through the doubt||besluiten (to decide)|almost the same; beslissen is making the choice, besluiten is ending up with a decision.|P Jij *beslist*.|F We *hebben* nog niets *beslist*.
besluiten|sluiten is close: close the discussion and decide|sluiten (to close)|beslissen (to decide)|almost the same; besluiten is often "besluiten te": you make up your mind to do it.|I Ze *besloot* te blijven.|F We *hebben* *besloten* te verhuizen.
kiezen|🔑 choose one of the keys|kussen (to kiss)|beslissen (to decide)|kiezen is picking from options; beslissen is settling what will happen.|P Ik *kies* de blauwe.|F Wat *heb* jij *gekozen*?
zoeken|seek|bezoeken (to visit)|opzoeken (to look up)|zoeken is looking for something lost or needed; opzoeken is looking up information, or visiting.|P Ik *zoek* mijn bril.|I Ze *zocht* een baan.
ontdekken|un-deck: take the cover off and discover|bedekken (to cover)|uitvinden (to invent)|ontdekken: it already existed. uitvinden: you make something new.|P Je *ontdekt* elke dag iets nieuws.|I Hij *ontdekte* een fout.
lachen|laugh||glimlachen (to smile)|lachen is with sound; glimlachen is a silent smile.|P Ze *lacht* om de grap.|F We *hebben* veel *gelachen*.
huilen|howl: cry|halen (to fetch)|janken (to whine)|huilen is neutral; janken is informal and often rude about people, or used for dogs.|P Waarom *huil* je?|I De baby *huilde* de hele nacht.
glimlachen|a glimmer of a laugh||lachen (to laugh)|glimlachen is a silent smile; lachen is out loud.|P Ze *glimlacht* naar me.|I Hij *glimlachte* vriendelijk.
schreeuwen|scream|schrijven (to write)|roepen (to call out)|schreeuwen is as loud as you can; roepen is just loud enough to be heard.|P *Schreeuw* niet zo!|I Iemand *schreeuwde* om hulp.
roepen|"Throw me a rope!" you call out|roeien (to row)|schreeuwen (to shout)|roepen is calling to get attention; schreeuwen is louder, from anger, pain or fear.|P Je moeder *roept* je.|I Hij *riep* mijn naam.
zingen|sing|zinken (to sink)|||P Ze *zingt* in een koor.|I We *zongen* samen een lied.
dansen|dance||||P Hij *danst* graag.|F We *hebben* de hele nacht *gedanst*.
koken|cook|kopen (to buy)|||P Vanavond *kook* ik.|F Wie *heeft* er *gekookt*?
bakken|bake|pakken (to grab)|braden (to roast)|bakken is in an oven or a frying pan; braden is meat, slowly in butter or fat.|P Ik *bak* een taart.|F Oma *heeft* koekjes *gebakken*.
snijden|a snide remark cuts|strijden (to battle)|knippen (to cut with scissors)|snijden is with a knife; knippen is with scissors.|P Ik *snijd* het brood.|F Ik *heb* in mijn vinger *gesneden*.
wassen|wash|wissen (to wipe, to delete)|schoonmaken (to clean)|wassen is with water, for clothes and bodies; schoonmaken is for rooms and things.|P Ik *was* mijn handen.|F *Heb* je de auto *gewassen*?
breken|break|braken (to vomit)|kapotmaken (to wreck)|breken is into pieces; kapotmaken is any way of making it stop working.|P Pas op, glas *breekt* snel.|F Ze *heeft* haar been *gebroken*.
bouwen|build|duwen (to push)|maken (to make)|bouwen is for houses and big constructions; maken is for anything.|P Ze *bouwen* een nieuwe school.|F Hij *heeft* zijn eigen huis *gebouwd*.
repareren|repair||maken (to make, to fix)|same meaning; repareren is the exact word, maken is the everyday one.|P Hij *repareert* fietsen.|F De monteur *heeft* de lift *gerepareerd*.
gooien|throw goo at the wall|groeien (to grow)|werpen (to throw, formal)|same meaning; gooien is everyday, werpen is formal or for sports.|P Ze *gooit* de bal.|F Ik *heb* het in de prullenbak *gegooid*.
vangen|🐍 a fang catches its prey|hangen (to hang)|pakken (to grab)|vangen is catching something that moves; pakken is grabbing something that's there.|P De kat *vangt* een muis.|F We *hebben* drie vissen *gevangen*.
trekken|on a trek you pull your suitcase|vertrekken (to leave)|slepen (to drag)|trekken is pulling towards you; slepen is dragging something heavy along the ground.|P Je moet aan de deur *trekken*.|I Hij *trok* aan het touw.
duwen|👶 the baby is due: push!|duren (to last)|drukken (to press)|duwen moves something away; drukken is pressing, like a button.|P Niet *duwen*!|I We *duwden* de auto.
dragen|a heavy bag drags when you carry it|vragen (to ask)|aanhebben (to have on)|dragen is wearing or carrying; aanhebben is only for clothes, and more informal.|P Zij *draagt* een rode jas.|I Hij *droeg* de tas naar boven.
pakken|grab it and pack it|bakken (to bake)|nemen (to take)|pakken is with your hand; nemen is also choosing: de bus nemen.|P Ik *pak* mijn jas.|F *Heb* je je koffer al *gepakt*?
delen|deal the cards: share|dalen (to go down)|verdelen (to divide up)|delen is sharing it together; verdelen is splitting it so everyone gets a part.|P We *delen* een kamer.|F Ze *heeft* de foto met mij *gedeeld*.
sturen|steer your letter to someone|storen (to disturb)|verzenden (to ship)|same meaning; sturen is everyday, verzenden is formal, as on a parcel. sturen is also steering.|P Ik *stuur* je een bericht.|F Ze *heeft* een kaart *gestuurd*.
ontvangen|vang is catch: you catch what is sent|vangen (to catch)|krijgen (to get)|same meaning; ontvangen is formal, krijgen is everyday.|P U *ontvangt* morgen een brief.|F Ik *heb* uw mail *ontvangen*.
bieden|bid|bidden (to pray)|aanbieden (to offer)|bieden is for a price, a chance or help; aanbieden is offering something someone can accept.|P Deze baan *biedt* veel kansen.|I Hij *bood* honderd euro.
accepteren|accept||aannemen (to accept, to assume)|accepteren is also putting up with something; aannemen is taking a job or parcel, or assuming.|P Ik *accepteer* je excuses.|F Ze *heeft* de baan *geaccepteerd*.
weigeren|I refuse your wager|wegen (to weigh)|afwijzen (to reject)|weigeren is saying you won't; afwijzen is turning down a person, a plan or a request.|P Hij *weigert* te betalen.|I Ze *weigerde* het aanbod.
genieten|"Neat!" You enjoy it|genezen (to heal)|leuk vinden (to like)|genieten van is a strong feeling of pleasure; leuk vinden is simply liking it.|P Ik *geniet* van de zon.|F We *hebben* van de vakantie *genoten*.
missen|miss||||P Ik *mis* je.|F Ik *heb* de trein *gemist*.
haten|hate|heten (to be called)|||P Ik *haat* maandagen.|I Als kind *haatte* ik spruitjes.
lukken|with luck, it works out|likken (to lick)|slagen (to succeed)|a thing lukt: het lukt me. A person slaagt: ik slaag, often for an exam.|P Het *lukt* me niet.|F Het *is* *gelukt*!
slagen|slay the exam: you pass|slaan (to hit)|lukken (to work out)|a person slaagt, often for an exam; a thing lukt: het lukt me.|I Hij *slaagde* voor zijn examen.|F Ze *is* voor haar rijexamen *geslaagd*.
oefenen|"oof!", that's hard: practise||trainen (to train)|oefenen is repeating a skill; trainen is mostly sport, with a programme.|P Ik *oefen* elke dag.|F We *hebben* de dialoog *geoefend*.
studeren|study||leren (to learn)|studeren is at university, or serious study; leren is learning anything.|P Zij *studeert* in Leiden.|F Hij *heeft* rechten *gestudeerd*.
verklaren|you make it clear||uitleggen (to explain)|verklaren gives the cause, or is an official statement; uitleggen makes it clear to someone.|P Dat *verklaart* alles.|I Ze *verklaarde* dat ze niets wist.
beschrijven|a scribe describes what happens|schrijven (to write)|||P Het boek *beschrijft* zijn leven.|I Ze *beschreef* de man goed.
vergelijken|gelijk is equal: are the two equal?|lijken (to seem)|||P Ik *vergelijk* de prijzen.|F *Heb* je de twee telefoons *vergeleken*?
tellen|🏦 a bank teller counts money|vertellen (to tell)|rekenen (to calculate)|tellen is 1, 2, 3; rekenen is plus, minus and so on.|P Hij *telt* tot tien.|F Ik *heb* het geld *geteld*.
rekenen|reckon: work out the total|rekken (to stretch)|tellen (to count)|rekenen is doing sums; tellen is just counting how many.|P Ze *rekent* uit haar hoofd.|I We *rekenden* op mooi weer.
meten|📏 a meter measures|weten (to know)|||P Ik *meet* de kamer.|F *Heb* je de tafel *gemeten*?
wegen|weigh|bewegen (to move)|||P Hoeveel *weeg* je?|I De koffer *woog* dertig kilo.
branden|🔥 a hot iron burns a brand|braden (to roast)|verbranden (to burn up)|branden is being on fire; verbranden is being destroyed by fire, or getting sunburnt.|P De kaars *brandt*.|I Het licht *brandde* nog.
smelten|melt||ontdooien (to thaw)|smelten is turning liquid; ontdooien is no longer being frozen, like bread.|P De sneeuw *smelt*.|F Het ijs *is* *gesmolten*.
regenen|rain|regelen (to arrange)|gieten (to pour)|regenen is any rain; gieten is pouring down.|P Het *regent*.|F Het *heeft* de hele nacht *geregend*.
sneeuwen|snow||||P Het *sneeuwt*!|I Gisteren *sneeuwde* het.
waaien|"Why is my hat flying?" The wind blows|zwaaien (to wave)|blazen (to blow)|the wind waait; a person blaast (blazen), and so can a strong wind.|P Het *waait* hard.|I Gisteren *waaide* het nog harder.
bloeien|bloom|bloeden (to bleed)|||P De tulpen *bloeien* in april.|I De rozen *bloeiden* vroeg.
rennen|run|remmen (to brake)|hardlopen (to run for sport)|rennen is running fast, to the bus for example; hardlopen is running as a sport.|P Hij *rent* naar de bus.|I We *renden* door de regen.
springen|🐸 on a spring you jump|zingen (to sing)|||P De kat *springt* op tafel.|I Ze *sprong* in het water.
klimmen|climb|klemmen (to clamp)|stijgen (to rise)|klimmen is with your hands and feet; stijgen is going up, like prices or a plane.|P Hij *klimt* in de boom.|I We *klommen* naar de top.
stappen|step|stoppen (to stop)|lopen (to walk)|stappen is one step, in or out of something; lopen is walking on.|P Ze *stapt* in de auto.|F Hij *is* op de trein *gestapt*.
vertrekken|off on a trek: you leave|trekken (to pull)|weggaan (to go away)|vertrekken is for journeys and trains; weggaan is everyday, for leaving any place.|P De trein *vertrekt* om negen uur.|F Ze *zijn* al *vertrokken*.
bereiken|reach|bereiden (to prepare)|aankomen (to arrive)|bereiken takes an object: de top bereiken. aankomen doesn't: we komen aan.|P Ik kan hem niet *bereiken*.|F We *hebben* de top *bereikt*.
volgen|follow||achtervolgen (to chase)|volgen is going after, or following a course; achtervolgen is chasing someone who wants to escape.|P Ik *volg* een cursus.|I De hond *volgde* ons naar huis.
leiden|🔦 the one with the light leads the way|lijden (to suffer, same sound)|begeleiden (to accompany)|leiden is being in charge; begeleiden is going along to help.|P Zij *leidt* het team.|F Dat *heeft* tot problemen *geleid*.
begeleiden|glide along beside someone|leiden (to lead)|meegaan (to go along)|begeleiden is guiding or supporting; meegaan is just going along.|P Zij *begeleidt* nieuwe studenten.|I Hij *begeleidde* haar naar huis.
bezoeken|be + seek: you seek someone out at home|zoeken (to look for)|langsgaan (to drop by)|bezoeken is a planned visit, also to a museum; langsgaan is a quick, informal one.|P We *bezoeken* mijn ouders.|F *Heb* je het museum *bezocht*?
danken|thank|denken (to think)|bedanken (to thank someone)|danken is formal: ik dank u. bedanken is the usual word, and names who you thank.|P Ik *dank* u voor uw hulp.|I Hij *dankte* het publiek.
groeten|greet|groeien (to grow)|zwaaien (to wave)|groeten is saying hello, with words or a nod; zwaaien is moving your hand.|P Ze *groet* altijd vriendelijk.|I De buurman *groette* ons.
feliciteren|🎄 feliz, as in Feliz Navidad: wish someone happy||||P Ik *feliciteer* je!|F *Heb* je haar al *gefeliciteerd*?
beloven|be + love: a promise made with love|geloven (to believe)|zweren (to swear)|beloven is a normal promise; zweren is much stronger, like an oath.|P Ik *beloof* het.|F Je *hebt* het *beloofd*!
zweren|swear|zweten (to sweat)|beloven (to promise)|zweren is the strongest promise; beloven is an everyday one.|P Ik *zweer* het!|I Hij *zwoer* dat het waar was.
liegen|every lie leaks out|liggen (to be lying down)|bedriegen (to deceive)|liegen is saying something untrue; bedriegen is cheating someone, also by what you do.|P Je *liegt*!|F Hij *heeft* tegen mij *gelogen*.
bedriegen|be + trick: you trick someone|bedreigen (to threaten)|liegen (to tell a lie)|bedriegen is cheating someone; liegen is only telling a lie.|P Hij *bedriegt* zijn klanten.|F Ze *heeft* ons *bedrogen*.
stelen|steal|spelen (to play), stellen (to pose a question)|pikken (to nick)|stelen is the normal word; pikken is informal, often for small things.|P Wie *steelt* er nou een fiets?|F Iemand *heeft* mijn fiets *gestolen*.
doden|🦤 the dodo: people killed them all||vermoorden (to murder)|doden is any killing; vermoorden is murdering a person on purpose.|P Dit gif *doodt* ratten.|F De wolf *heeft* een schaap *gedood*.
slaan|slam: you hit hard|staan (to stand)|stompen (to punch)|slaan is hitting, often with a flat hand or an object; stompen is with your fist.|P Hij *slaat* op de trommel.|I De klok *sloeg* twaalf.
vechten|two dogs fight over the stick they fetched|wachten (to wait)|strijden (to battle)|vechten is physical, or fighting for something; strijden is more formal, for a cause.|P De honden *vechten*.|I Ze *vocht* voor haar rechten.
beschermen|scherm is screen: a screen protects you|schermen (to fence)|verdedigen (to defend)|beschermen is keeping safe; verdedigen is acting against an attack.|P Een helm *beschermt* je hoofd.|I De muur *beschermde* de stad.
redden|🛟 the lifeguard in red saves you|raden (to guess), reden (drove, also "reason")|helpen (to help), beschermen (to protect)|redden is out of danger; helpen is any help; beschermen is before anything happens.|P De brandweer *redt* de kat.|F Zij *heeft* mijn leven *gered*.
ruiken|it reeks, you smell it|roken (to smoke)|stinken (to stink)|ruiken is good or bad; stinken is only bad.|P Dat *ruikt* lekker!|I Ik *rook* gas.
proeven|the proof of the pudding is in the tasting|proberen (to try)|smaken (to taste, of food)|you proeven the soup; the soup smaakt (smaken) good.|P *Proef* je de knoflook?|F *Heb* je de soep al *geproefd*?
raken|🎾 the racket hits the ball|maken (to make)|treffen (to hit)|raken is touching or hitting, also emotionally; treffen is more formal, hitting a target.|P De bal *raakt* de paal.|I Zijn woorden *raakten* me.
passen|it passes the test: it fits|passeren (to pass)|aanpassen (to adapt)|passen is fitting already; aanpassen is changing it until it fits.|P Deze broek *past* niet.|I De sleutel *paste* niet.
douchen|the shower douses you||wassen (to wash)|douchen is under the shower; wassen is with water in any way.|P Hij *doucht* elke ochtend.|F *Heb* je al *gedoucht*?
scheren|🐑 shear a sheep, shave a face|scheuren (to tear)|knippen (to cut hair)|scheren is right down to the skin; knippen is making hair shorter with scissors.|P Hij *scheert* zich elke dag.|F Hij *heeft* zijn baard eraf *geschoren*.
knippen|nip a bit off with scissors|knijpen (to pinch)|snijden (to cut with a knife)|knippen is with scissors; snijden is with a knife.|P De kapper *knipt* mijn haar.|F Ze *heeft* het papier *geknipt*.
wekken|wake||wakker worden (to wake up)|wekken is waking someone else; wakker worden happens to you.|P *Wek* me om zeven uur.|I Het lawaai *wekte* de baby.
dromen|dream|drummen (to drum)|||P Ik *droom* van een lange reis.|F Ik *heb* over jou *gedroomd*.
rusten|rest|roesten (to rust)|ontspannen (to relax)|rusten is getting your energy back; ontspannen is letting go of stress.|P Opa *rust* na het eten.|F *Heb* je goed *gerust*?
ontspannen|un-span: the spring goes loose, relax|inspannen (to make an effort)|rusten (to rest)|ontspannen is letting go of stress, also by doing something fun; rusten is doing nothing.|P Muziek *ontspant* mij.|I Na het bad *ontspande* ze.
zorgen|your sorrows make you worry||verzorgen (to look after)|zorgen voor is taking care in general; verzorgen is daily or medical care.|P Hij *zorgt* voor zijn moeder.|I Ik *zorgde* voor het eten.
letten|let nothing slip past you|laten (to let)|opletten (to pay attention)|letten op needs something to watch; opletten can stand alone: let op!|P *Let* op de kinderen.|I Niemand *lette* op de tijd.
merken|a mark you notice|werken (to work)|beseffen (to realise)|merken is noticing something; beseffen is understanding what it means.|P Ik *merk* dat je moe bent.|I Hij *merkte* er niets van.
beseffen|be + self: you see it for yourself||merken (to notice)|beseffen is really understanding it; merken is only noticing it.|P Ik *besef* dat het laat is.|I Ze *besefte* haar fout.
overwegen|over + weigh: you weigh it in your mind|overwinnen (to conquer)|nadenken (to think it over)|overwegen is weighing up an option; nadenken is thinking about anything.|P We *overwegen* een verhuizing.|F *Heb* je dat ooit *overwogen*?
suggereren|suggest||voorstellen (to propose)|suggereren is hinting at it; voorstellen is openly proposing a plan.|P Wat *suggereer* je?|I Ze *suggereerde* een andere datum.
adviseren|advise||aanraden (to recommend)|adviseren is formal, like a doctor; aanraden is a tip: that film, that restaurant.|P Ik *adviseer* je te wachten.|I De dokter *adviseerde* rust.
raden|a riddle, you have to guess|redden (to save), rijden (to drive)|schatten (to estimate)|raden is just guessing; schatten is guessing a number from what you see.|P *Raad* eens wie er komt!|F Je *hebt* het goed *geraden*.
durven|🏄 surf a giant wave, if you dare|duren (to last)|wagen (to risk)|durven is having the courage; wagen is taking the risk.|P Ik *durf* niet te springen.|I Ze *durfde* niets te zeggen.
bevatten|🛢️ a vat contains wine|bevallen (to give birth, to please)|inhouden (to involve)|bevatten is what's physically in it; inhouden is what it means for you.|P Dit *bevat* noten.|I De doos *bevatte* oude foto's.
gelden|gold is valid everywhere|melden (to report)|||P De regel *geldt* voor iedereen.|I Dat *gold* ook voor mij.
verdienen|🎓 the dean earns a lot|verdwijnen (to disappear), dienen (to serve)|||P Zij *verdient* goed.|F Je *hebt* een pauze *verdiend*.
sparen|spare some money: save||besparen (to cut costs)|sparen is putting money aside; besparen is spending or using less.|P Ik *spaar* voor een fiets.|F We *hebben* duizend euro *gespaard*.
besteden|spend it on the best|bestellen (to order)|uitgeven (to spend money)|besteden is for money, time and attention; uitgeven is only for money.|P Ik *besteed* veel tijd aan taal.|F Ze *heeft* er veel geld aan *besteed*.
lenen|lean on a friend when you need to borrow|leren (to learn), leunen (to lean)|huren (to rent)|lenen is usually free, and you give it back; huren is paying to use it.|P Mag ik je pen *lenen*?|F Ik *heb* hem geld *geleend*.
huren|hire|horen (to hear), duren (to last)|lenen (to borrow)|huren is paying to use it; lenen is usually free.|P We *huren* een appartement.|F Ze *hebben* een auto *gehuurd*.
verhuizen|huis is house: off to another house|verhuren (to rent out)|||P We *verhuizen* in juni.|F Zij *zijn* naar Breda *verhuisd*.
ontstaan|on + stand: something new gets on its feet|bestaan (to exist)|beginnen (to begin)|ontstaan is coming into being, by itself; beginnen is any start.|P Zo *ontstaan* problemen.|I De brand *ontstond* in de keuken.
verschijnen|the sun shines: it has appeared|schijnen (to shine), verdwijnen (to disappear)|opduiken (to turn up)|verschijnen is neutral, also for books; opduiken is suddenly and unexpectedly.|P Het boek *verschijnt* in maart.|I Er *verscheen* een man in de deur.
verdwijnen|it dwindles until it is gone|verdienen (to earn), verschijnen (to appear)|weggaan (to go away)|verdwijnen: nobody can see or find it. weggaan: it, or someone, just leaves.|P De zon *verdwijnt* achter de wolken.|F Mijn sleutels *zijn* *verdwenen*.
ontbijten|on + bite: the first bite of the day|bijten (to bite)|||P Ik *ontbijt* om acht uur.|F *Heb* je al *ontbeten*?
lunchen|=||||P We *lunchen* om half een.|I Ze *lunchte* met een collega.
eindigen|end||aflopen (to come to an end)|eindigen is more formal, or tells how or where it ends; aflopen is everyday: de film loopt af.|P De les *eindigt* om vijf uur.|I Het feest *eindigde* laat.
duren|during: how long it goes on|durven (to dare), huren (to rent)|||P De film *duurt* twee uur.|I Het *duurde* te lang.
kloppen|clop, clop: a knock at the door|klappen (to clap)|aanbellen (to ring the doorbell)|kloppen is with your hand on the door; aanbellen is with the bell.|P Dat *klopt*!|I Iemand *klopte* op de deur.
bewegen|be + wagon: a wagon moves|wegen (to weigh)|verhuizen (to move house)|bewegen is moving your body or a thing; verhuizen is going to live in another house.|P Je moet meer *bewegen*.|I De gordijnen *bewogen* in de wind.
draaien|the dryer turns and turns|dragen (to carry)|keren (to turn round)|draaien is turning in circles; keren is turning to go the other way.|P De aarde *draait* om de zon.|I Hij *draaide* de sleutel om.
buigen|🕺 bend your knees when you boogie|zuigen (to suck)|bukken (to bend down)|buigen is bending anything, or bowing; bukken is bending down to the floor.|P De tak *buigt* in de wind.|I De acteurs *bogen* voor het publiek.
schieten|shoot||||P Hij *schiet* de bal in het doel.|F De jager *heeft* een hert *geschoten*.
vermijden|avoid what might hurt you|vermelden (to mention)|ontwijken (to dodge)|vermijden is staying away from it; ontwijken is dodging it at the last moment.|P Ik *vermijd* de spits.|I Ze *vermeed* zijn blik.
verbieden|forbid|verbinden (to connect)|||P De wet *verbiedt* dat.|F Mijn vader *heeft* het *verboden*.
klagen|the sink is clogged, so you complain|plagen (to tease)|zeuren (to whine)|klagen is saying you're not happy; zeuren is going on and on about it.|P Hij *klaagt* altijd over het weer.|F De buren *hebben* over het lawaai *geklaagd*.
wensen|wish|wennen (to get used to)|hopen (to hope)|wensen is a wish, often for someone else; hopen is expecting it might happen.|P Ik *wens* je veel geluk.|I Ze *wenste* ons een goede reis.
lijden|🤒 lie in bed and suffer|leiden (to lead, same sound)|pijn hebben (to be in pain)|lijden is long and serious, also mental; pijn hebben is any pain, even a headache.|P Hij *lijdt* aan een ziekte.|I Ze *leed* veel pijn.
reageren|react||antwoorden (to answer)|reageren is any response, also an action; antwoorden is with words, to a question.|P Ze *reageert* niet op mijn mail.|I Hij *reageerde* boos.
kussen|kiss|kosten (to cost), kiezen (to choose)|zoenen (to kiss)|same meaning; zoenen is more informal, and often a longer kiss.|P Hij *kust* zijn vrouw.|I Ze *kuste* de baby.
vieren|🎆 fireworks: you celebrate|varen (to go by boat)|feesten (to party)|you vieren something, like a birthday; feesten is just partying.|P Morgen *vier* ik mijn verjaardag.|F *Heb* je kerst *gevierd*?
organiseren|organise||regelen (to arrange)|organiseren is a whole event; regelen is getting one thing sorted.|P Wij *organiseren* een feest.|F Wie *heeft* dit *georganiseerd*?
plannen|plan|planten (to plant)|afspreken (to arrange to meet)|plannen is putting it in your schedule; afspreken is agreeing it with someone.|P We *plannen* een reis.|F Ik *heb* de vergadering *gepland*.
verbeteren|make better||corrigeren (to correct)|verbeteren is making or getting better; corrigeren is only fixing mistakes.|P Je Nederlands *verbetert* snel.|F Ik *heb* de fouten *verbeterd*.
controleren|🛂 passport control checks you||nakijken (to check, to mark)|controleren is checking if it's in order; nakijken is going through it, like homework.|P De conducteur *controleert* de kaartjes.|F *Heb* je de deur *gecontroleerd*?
testen|test||proberen (to try)|testen is checking whether it works; proberen is having a go.|P We *testen* de app.|F Ze *hebben* het water *getest*.
tekenen|take a pen and draw|betekenen (to mean)|schilderen (to paint)|tekenen is with a pen or pencil; schilderen is with paint.|P Zij *tekent* een paard.|F Wie *heeft* dit *getekend*?
schilderen|he paints a shield|schillen (to peel)|verven (to paint a wall), tekenen (to draw)|schilderen is art, or a professional paint job; verven is colouring a wall or hair; tekenen is with a pen.|P Zij *schildert* bloemen.|I Rembrandt *schilderde* De Nachtwacht.
bewaren|beware of losing it: keep it|beweren (to claim)|houden (to keep)|bewaren is storing it safely; houden is simply not giving it away.|P Ik *bewaar* alle foto's.|F *Heb* je de bon *bewaard*?
verzamelen|Samuel collects stamps||sparen (to save up)|verzamelen is bringing things together; sparen is saving up, for money or stamps.|P Hij *verzamelt* postzegels.|F We *hebben* geld voor haar *verzameld*.
ontkennen|"I don't know Ken!" You deny it|herkennen (to recognise)|tegenspreken (to contradict)|ontkennen is saying "that's not true"; tegenspreken is saying a person is wrong.|P Hij *ontkent* alles.|I Ze *ontkende* de diefstal.
erkennen|"Er... Ken, it was me." You admit it|herkennen (to recognise)|toegeven (to admit)|erkennen is more formal; toegeven is admitting something you'd rather hide.|P Ik *erken* mijn fout.|I Hij *erkende* dat hij fout zat.
vertrouwen|you trust what is true|trouwen (to marry)|geloven (to believe)|vertrouwen is relying on a person; geloven is thinking the words are true.|P Ik *vertrouw* jou.|F Ik *heb* hem nooit *vertrouwd*.
twijfelen|two: you are in two minds||aarzelen (to hesitate)|twijfelen is in your head: you're not sure. aarzelen is in your actions: you wait.|P Ik *twijfel* nog.|I Ze *twijfelde* tussen twee jurken.
verrassen|a rascal jumps out: surprise!|verassen (to cremate)|schrikken (to be startled)|verrassen is something you do to someone, often nice; schrikken is your own sudden fright.|P Je *verrast* me.|F Ze *hebben* mij met een feest *verrast*.
schrikken|you shriek with fright|schrokken (to wolf down)|bang zijn (to be scared)|schrikken is one sudden moment; bang zijn lasts longer.|P Ik *schrik* van dat geluid.|I Ze *schrok* van de hond.
zwaaien|your arm sways: you wave|waaien (to blow)|groeten (to greet)|zwaaien is with your hand; groeten is any way of saying hello.|P Het kind *zwaait* naar de trein.|I Oma *zwaaide* uit het raam.
wandelen|wander: walk|handelen (to act, to trade)|lopen (to walk)|wandelen is for pleasure; lopen is any walking.|P We *wandelen* in het bos.|F Ze *heeft* met de hond *gewandeld*.
parkeren|park||||P Waar *parkeer* jij?|F Ik *heb* de auto om de hoek *geparkeerd*.
tanken|fill the tank|danken (to thank)|||P Ik *tank* één keer per week.|F *Heb* je *getankt*?
starten|start|storten (to deposit)|beginnen (to begin)|starten is also for engines and computers; beginnen is the everyday word.|P De auto *start* niet.|I De cursus *startte* in september.
landen|=|belanden (to end up)|||P We *landen* over tien minuten.|F Het vliegtuig *is* *geland*.
stijgen|climb up onto the stage|zwijgen (to be silent)|toenemen (to increase)|stijgen is going up, like prices and water; toenemen is becoming more: de drukte neemt toe.|P De prijzen *stijgen*.|I Het water *steeg* snel.
dalen|down into the dale you go|delen (to share)|zakken (to sink, to fail an exam)|dalen is for prices, temperature and planes; zakken is sinking slowly, or failing an exam.|P De temperatuur *daalt*.|F De prijs *is* *gedaald*.
verhogen|hoog is high: make it higher|verhoren (to question)|stijgen (to rise by itself)|someone verhoogt the price; the price stijgt (stijgen) by itself.|P Ze *verhogen* de huur.|F De winkel *heeft* de prijzen *verhoogd*.
verlagen|laag is low: make it lower|verlaten (to leave)|verminderen (to reduce)|verlagen is making a price or level lower; verminderen is making the amount less.|P De bank *verlaagt* de rente.|F Ze *hebben* de prijs *verlaagd*.
beperken|be + park: you may park for one hour only|bewerken (to edit)|verminderen (to reduce)|beperken is setting a limit; verminderen is making it less.|P Ik *beperk* mijn schermtijd.|I De regels *beperkten* onze keuze.
zwijgen|take a swig: a full mouth is silent|stijgen (to rise)|stil zijn (to be quiet)|zwijgen is choosing not to speak; stil zijn is making no noise.|P Hij *zwijgt* over zijn werk.|I Iedereen *zweeg*.
treffen|🚗 in traffic, cars meet and hit each other|trekken (to pull)|ontmoeten (to meet), raken (to hit)|ontmoeten and raken are everyday; treffen is more formal, and covers both.|P We *treffen* elkaar op het station.|I De bal *trof* de lat.
knijpen|pinch the nape of the neck|knippen (to cut with scissors)|drukken (to press)|knijpen is between your fingers; drukken is pushing on one side.|P Au, je *knijpt* me!|I Ze *kneep* in mijn hand.
ontwerpen|werpen is throw: throw an idea on paper|werpen (to throw)|bedenken (to think up)|ontwerpen is making the drawing or plan; bedenken is having the idea.|P Zij *ontwerpt* kleding.|F Wie *heeft* dit gebouw *ontworpen*?
bedenken|🛏️ in bed, denken (thinking): up comes an idea|bedanken (to thank)|verzinnen (to make up)|bedenken is coming up with an idea; verzinnen is often making up something untrue.|P Ik *bedenk* een plan.|F Wie *heeft* dat *bedacht*?
noemen|name|nemen (to take)|vermelden (to mention)|noemen is giving a name, or naming; vermelden is formal, stating it in a text.|P Ze *noemen* hem Bas.|F Hij *heeft* jouw naam *genoemd*.
hoeven|🐴 a horse has hoofs, it doesn't need shoes|hopen (to hope)|moeten (must)|niet hoeven: it isn't necessary. niet moeten: you shouldn't.|P Je *hoeft* niet te komen.|I Ik *hoefde* niet te betalen.
melden|📧 mail it in: you report it|gelden (to be valid)|doorgeven (to pass on)|melden is reporting it officially; doorgeven is passing the message on.|P Ik *meld* het probleem.|F *Heb* je de schade *gemeld*?
tonen|take off your socks and show your toes||laten zien (to show)|same meaning; tonen is formal, laten zien is what people say.|P Het scherm *toont* de tijd.|I Hij *toonde* zijn paspoort.
bepalen|choose which pal comes: you decide|betalen (to pay)|beslissen (to decide)|bepalen is also for things: het weer bepaalt het. beslissen is only for people.|P Jij *bepaalt* de regels.|I Het weer *bepaalde* onze plannen.
regelen|👑 regal: a king has everything arranged|regenen (to rain)|organiseren (to organise)|regelen is getting it sorted; organiseren is planning a whole event.|P Ik *regel* het wel.|F *Heb* je de tickets *geregeld*?
leveren|it hides in de-liver|leven (to live), leren (to learn)|bezorgen (to deliver)|leveren is supplying the goods; bezorgen is bringing them to your door.|P De winkel *levert* gratis.|F Ze *hebben* de bank gisteren *geleverd*.
ontwikkelen|wikkel is a wrapper: unwrap it and it develops||groeien (to grow)|ontwikkelen is making something, or becoming more advanced; groeien is getting bigger.|P Zij *ontwikkelt* apps.|F Ze *hebben* een nieuw medicijn *ontwikkeld*.
roken|🚬 a rookie smoker coughs|ruiken (to smell)|||P Zij *rookt* niet.|I Mijn opa *rookte* vroeger.
vullen|fill it until it's full|voelen (to feel), vallen (to fall)|||P Ik *vul* de fles met water.|F Hij *heeft* de glazen *gevuld*.
herhalen|haul it here again: repeat|halen (to fetch)|||P Kunt u dat *herhalen*?|I Ze *herhaalde* de vraag.
vertalen|tell the tale in another language|betalen (to pay), vertellen (to tell)|tolken (to interpret)|vertalen is in writing; tolken is live, while people speak.|P Zij *vertaalt* boeken.|F Wie *heeft* dit *vertaald*?
verwijderen|push it wider and wider away until it's gone|veranderen (to change)|weghalen (to take away)|verwijderen is formal, for files and stains; weghalen is everyday, for things you pick up.|P Ik *verwijder* de app.|F *Heb* je het bestand *verwijderd*?
bedanken|be + thank|bedenken (to think up)|danken (to thank)|bedanken is the usual word, with a person; danken is formal.|P Ik *bedank* je voor alles.|F *Heb* je oma al *bedankt*?
opstaan|op + staan: up you stand, out of bed|ontstaan (to arise)|wakker worden (to wake up)|opstaan is getting out of bed; wakker worden is only opening your eyes.|P Ik *sta* om zeven uur *op*.|F Ze *is* vroeg *opgestaan*.
aankomen|come on in, you've arrived|aannemen (to accept)|bereiken (to reach)|aankomen stands alone: we komen aan. bereiken needs the place: we bereiken de top.|P De trein *komt* om tien uur *aan*.|F We *zijn* veilig *aangekomen*.
aannemen|aan + nemen: take on a job|opnemen (to pick up)|accepteren (to accept)|aannemen is saying yes, or assuming; accepteren is also living with something you can't change.|P Ik *neem* *aan* dat je komt.|F Ze *heeft* de baan *aangenomen*.
aanbieden|aan + bieden: you make a bid|aanbidden (to worship)|bieden (to offer)|aanbieden is offering something to someone; bieden is naming a price, or giving a chance.|P Ik *bied* je mijn hulp *aan*.|I Hij *bood* ons koffie *aan*.
aangeven|aan + geven: give a sign|opgeven (to give up)|aanwijzen (to point out)|aangeven is making something clear, or handing it over; aanwijzen is pointing with your finger.|P De kaart *geeft* de route *aan*.|F Hij *heeft* zijn grenzen *aangegeven*.
aanpassen|passen is to fit: make it fit|oppassen (to watch out, to babysit)|veranderen (to change)|aanpassen is small changes to make it fit; veranderen is any change, big or small.|P Ik *pas* het plan *aan*.|F We *hebben* de tekst *aangepast*.
aanzetten|set it on: the light goes on|uitzetten (to turn off)|aandoen (to turn on, to put on)|both work for lights and the tv; aandoen is also putting on clothes.|P Ik *zet* de tv *aan*.|F *Heb* je de verwarming *aangezet*?
opnemen|take it up: the phone, or a video|aannemen (to accept, to assume)|||P Hij *neemt* niet *op*.|F Ik *heb* het gesprek *opgenomen*.
uitvoeren|uit is out, voeren is carry: carry it out|invoeren (to introduce)|doen (to do)|uitvoeren is doing what was planned or ordered; doen is for anything.|P Zij *voert* het plan *uit*.|I De arts *voerde* de operatie *uit*.
afsluiten|af + sluiten: close it off|aansluiten (to connect)|sluiten (to close)|afsluiten is with a key, or ending something; sluiten is just closing.|P Ik *sluit* de deur *af*.|F *Heb* je je fiets *afgesloten*?
toevoegen|🦶 six toes: someone added one|toegeven (to admit)|aanvullen (to top up)|toevoegen is adding something new; aanvullen is adding what is missing.|P Ik *voeg* wat zout *toe*.|F Ze *heeft* mij aan de groep *toegevoegd*.
toestaan|you may stand on my toes: I allow it|opstaan (to get up)|laten (to let)|toestaan is giving permission; laten is simply not stopping it.|P De school *staat* telefoons niet *toe*.|I Mijn ouders *stonden* dat nooit *toe*.
vaststellen|vast is firm: now it's a firm fact|voorstellen (to propose)|bepalen (to determine)|vaststellen is finding out or fixing a fact; bepalen is deciding how it will be.|P We *stellen* een datum *vast*.|I De arts *stelde* griep *vast*.
voorstellen|stand before someone: introduce yourself|vaststellen (to establish)|suggereren (to suggest)|voorstellen is openly proposing; suggereren is hinting.|P Ik *stel* *voor* dat we gaan.|F Ze *heeft* haar vriend aan ons *voorgesteld*.
oplossen|loosen the knot: solved|aflossen (to pay off)|uitzoeken (to figure out)|oplossen is making the problem go away; uitzoeken is finding out how it works.|P Dat *lost* niets *op*.|F Wij *hebben* het probleem *opgelost*.
uitgeven|uit + geven: you give your money out|opgeven (to give up)|besteden (to spend)|uitgeven is only for money, or publishing; besteden is also for time and attention.|P Hij *geeft* veel geld *uit*.|F Ik *heb* vijftig euro *uitgegeven*.
opgeven|give up|uitgeven (to spend)|stoppen (to stop)|opgeven is because it's too hard; stoppen can be for any reason.|P Ik *geef* het *op*.|I Ze *gaven* nooit *op*.
meemaken|mee is along: you were along when it happened|meenemen (to take along)|beleven (to experience)|meemaken is good or bad things that happen to you; beleven is feeling it, often something special.|P Zij *maakt* altijd iets geks *mee*.|F Zoiets *heb* ik nog nooit *meegemaakt*.
meenemen|mee is with me: take it with me|meemaken (to experience)|meebrengen (to bring along)|meenemen is taking it with you when you go; meebrengen is having it with you when you come.|P Ik *neem* een salade *mee*.|F *Heb* je een paraplu *meegenomen*?
meedoen|"Me too!" You join in|meenemen (to take along)|deelnemen (to take part)|same meaning; meedoen is everyday, deelnemen is formal.|P *Doe* je *mee*?|I Iedereen *deed* *mee*.
uitnodigen|nodig is needed: you're needed, come out!||vragen (to ask)|uitnodigen is for a party or a visit; vragen is the simple everyday word: ik vraag haar op mijn feest.|P Ik *nodig* al mijn vrienden *uit*.|F Ze *heeft* ons voor het feest *uitgenodigd*.
uitspreken|speak it out loud|afspreken (to arrange to meet)|zeggen (to say)|uitspreken is how a word sounds; zeggen is what you say.|P Hoe *spreek* je dit *uit*?|I Hij *sprak* mijn naam verkeerd *uit*.
afspreken|spoken for: that time is taken|uitspreken (to pronounce)|plannen (to plan)|afspreken is agreeing it with someone; plannen you can do alone.|P We *spreken* om acht uur *af*.|F Ik *heb* met Sara *afgesproken*.
uitleggen|lay it out so everyone understands|leggen (to lay)|verklaren (to explain)|uitleggen is helping someone understand; verklaren is giving the cause, or formal.|P Zij *legt* de regels *uit*.|F De docent *heeft* het goed *uitgelegd*.
nadenken|na is after: think again afterwards|bedenken (to think up)|overwegen (to consider)|nadenken is about anything; overwegen is about one option you might choose.|P Ik *denk* er nog over *na*.|F *Heb* je er goed over *nagedacht*?
ophalen|haul it up: collect|inhalen (to overtake)|halen (to fetch)|ophalen is for people or things that are waiting for you; halen is just going to get it.|P Ik *haal* je om zes uur *op*.|F *Heb* je het pakket *opgehaald*?
toenemen|take two instead of one: it increases|opnemen (to pick up)|stijgen (to rise)|toenemen is becoming more; stijgen is going up, like a price or a number.|P De drukte *neemt* *toe*.|F Het verkeer *is* sterk *toegenomen*.
invullen|fill in|aanvullen (to top up)|noteren (to note down)|invullen is on a form, in the empty spaces; noteren is writing it down anywhere.|P Ik *vul* het formulier *in*.|F *Heb* je je naam *ingevuld*?
terugkomen|someone tugs you back|tegenkomen (to run into)|terugkeren (to return)|terugkomen is coming back here; terugkeren is more formal, and can be to any place.|P Ik *kom* zo *terug*.|F Ze *is* gisteren van vakantie *teruggekomen*.
weggaan|weg is away: go away||vertrekken (to leave)|weggaan is everyday; vertrekken is for trains, planes and journeys.|P Ik *ga* nu *weg*.|F Hij *is* zonder jas *weggegaan*.
doorgaan|🚪 go on through the door|voorgaan (to go first)|verdergaan (to go on)|doorgaan is not stopping, or an event that happens as planned; verdergaan is often after a break.|P We *gaan* gewoon *door*.|F Het feest *is* niet *doorgegaan*.
ophouden|"Hold up! Stop!"|onthouden (to remember)|stoppen (to stop)|mostly the same; stoppen is also for vehicles. Annoyed? Houd op!|P *Houd* daarmee *op*!|F Het *is* met regenen *opgehouden*.
uitmaken|"We're out!" It's over: break up|meemaken (to experience)|schelen (to matter, to differ)|same in "het maakt niet uit" and "het kan me niet schelen", but schelen sounds less polite there.|P Dat *maakt* niet *uit*.|F Ze *heeft* het met hem *uitgemaakt*.
schoonmaken|it shone after cleaning||opruimen (to tidy up)|schoonmaken removes dirt; opruimen puts things back in place.|P Ik *maak* de keuken *schoon*.|F *Heb* je de badkamer *schoongemaakt*?
opruimen|room: tidy up your room||schoonmaken (to clean)|opruimen puts things back in place; schoonmaken removes dirt.|P Ik *ruim* mijn kamer *op*.|F Wie *heeft* hier *opgeruimd*?
opvallen|it falls upon your eye|meevallen (to be better than expected)|merken (to notice)|the thing valt op (opvallen); the person merkt it (merken).|P Die jas *valt* *op*.|I Het *viel* me *op* dat hij stil was.
`;
const VNOTE = new Map(VERB_NOTES.trim().split('\n').map((l) => { const f = l.split('|'); return [f[0], { clue: f[1], sound: f[2], mean: f[3], diff: f[4], ex: f.slice(5) }]; }));
const VN_TENSE = { P: 'present', I: 'imperfect', F: 'perfect', Q: 'past perfect' };

function verbNotes(v) {
  const n = VNOTE.get(v.inf); if (!n) return null;
  return noteBox(v.inf, { ...n, ex: n.ex.map(x => [x.slice(2), VN_TENSE[x[0]]]) });
}
/* The notes under a word (also used by adjadv.js). n.ex: [sentence with the word in *stars*, tense or translation] */
function noteBox(word, n) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const box = el('div', 'vnote');
  const row = (icon, label, text) => {
    if (!text) return;
    const d = el('div', 'vn'); d.dir = 'ltr';
    const i = el('span', '', icon); i.setAttribute('aria-hidden', 'true');
    const t = el('div'); t.append(el('span', 'lb', label), ' ' + text); d.append(i, t); box.appendChild(d);
  };
  row('💡', 'Clue:', hkText(n.clue)); row('👂', 'Sounds similar:', n.sound); row('↔️', 'Opposite:', n.opp); row('🔗', 'Close in meaning:', n.mean);
  if (n.diff) {   // the difference, with the verbs being compared in bold
    const names = [word, ...n.mean.split(/,(?![^(]*\))/).map(x => x.replace(/\(.*/, '').trim())].filter(Boolean).sort((a, b) => b.length - a.length);
    const d = el('div', 'vdiff'); d.dir = 'ltr';
    n.diff.split(new RegExp('(?<![a-z])(' + names.join('|') + ')(?![a-z])')).forEach((s, i) => { if (s) d.append(i % 2 ? el('b', '', s) : s); });
    box.appendChild(d);
  }
  for (const [sentence, tag] of n.ex) {
    const p = el('p', 'vx'), nl = el('span'); nl.lang = 'nl';
    sentence.split('*').forEach((s, i) => { if (s) nl.append(i % 2 ? el('b', '', s) : s); });
    p.append(nl, ' ', el('span', 'tl', tag)); box.appendChild(p);
  }
  return box;
}
