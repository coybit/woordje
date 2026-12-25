'use strict';
/* Notes for every verb in verbs.js, shown in Browse and after an answer in Practice.
   Line format: infinitive|memory clue|sounds similar|close in meaning|example|example
   - clue: a bare English word means "sounds like", "=" means the same as in English (see hkText in hooks.js)
   - sounds similar / close in meaning: at most two, empty when nothing is truly confusing
   - example: P present, I imperfect, F perfect, Q past perfect, then the sentence with the verb in *stars* */
const VERB_NOTES = `
zijn|a sign tells you what something is|zien (to see)|bestaan (to exist)|P Ik *ben* thuis.|I Gisteren *was* ik ziek.
hebben|have||bezitten (to own)|P Ik *heb* honger.|I We *hadden* geen tijd.
worden|say the magic word and it becomes real|woorden (words)|zijn (to be)|P Het *wordt* koud.|F Hij *is* dokter *geworden*.
kunnen|can|kennen (to know)|mogen (may)|P Zij *kan* goed zwemmen.|I Ik *kon* niet slapen.
zullen|shall||gaan (to be going to)|P *Zullen* we gaan?|I Hij *zou* om acht uur bellen.
willen|where there's a will, you want it||wensen (to wish)|P Ik *wil* koffie.|I Ze *wilde* niet mee.
mogen|may|moeten (must)|kunnen (can)|P Je *mag* hier niet roken.|I Vroeger *mocht* dat wel.
moeten|must|ontmoeten (to meet), mogen (may)|hoeven (to need to)|P Ik *moet* nu weg.|I We *moesten* lang wachten.
gaan|go|staan (to stand)|vertrekken (to leave)|P Ik *ga* naar huis.|F Ze *is* naar de markt *gegaan*.
komen|come||aankomen (to arrive)|P Hij *komt* uit Iran.|I Ze *kwamen* te laat.
zien|seen|zijn (to be)|kijken (to look)|P Ik *zie* je morgen.|F *Heb* je mijn sleutels *gezien*?
doen|do||maken (to make)|P Wat *doe* je vandaag?|F Dat *heb* ik niet *gedaan*.
maken|make|raken (to touch)|doen (to do)|P Zij *maakt* soep.|F Ik *heb* een fout *gemaakt*.
weten|"Wait, I know this!"|meten (to measure), heten (to be called)|kennen (to know a person or place)|P Ik *weet* het niet.|I Ik *wist* niet dat je ziek was.
zeggen|say|leggen (to lay)|vertellen (to tell)|P Wat *zeg* je?|I Ze *zei* niets.
geven|give||schenken (to give, to pour)|P Ik *geef* je mijn nummer.|F Hij *heeft* me een boek *gegeven*.
nemen|a nimble thief takes it|noemen (to name)|pakken (to grab)|P Ik *neem* de trein.|I We *namen* een taxi.
staan|ایستادن, stand|gaan (to go), slaan (to hit)||P De auto *staat* buiten.|I We *stonden* in de rij.
zitten|sit|zetten (to put)||P Ze *zit* op de bank.|I Ik *zat* naast hem.
liggen|🪵 a log lies on the ground|leggen (to lay), liegen (to tell a lie)||P Je boek *ligt* op tafel.|I Hij *lag* nog in bed.
houden|hold|onthouden (to remember)|bewaren (to keep, to store)|P Ik *houd* de deur open.|I Ze *hield* mijn hand vast.
denken|think|danken (to thank)|vinden (to have an opinion)|P Ik *denk* aan jou.|I Ik *dacht* dat je thuis was.
vinden|find||ontdekken (to discover)|P Ik *vind* het mooi.|F Ik *heb* mijn telefoon *gevonden*.
krijgen|you cry "gimme!" and get it||ontvangen (to receive)|P Je *krijgt* een cadeau.|F Ik *heb* een brief *gekregen*.
laten|let|laden (to load)|toestaan (to allow)|P Ik *laat* de hond uit.|F Ik *heb* mijn tas thuis *gelaten*.
lopen|lope: walk|kopen (to buy)|wandelen (to stroll), rennen (to run)|P Ik *loop* naar school.|I We *liepen* door het park.
praten|prattle: talk|braden (to roast)|spreken (to speak)|P Ze *praat* heel snel.|F We *hebben* lang *gepraat*.
spreken|speak|preken (to preach)|praten (to talk)|P Hij *spreekt* drie talen.|F Ik *heb* de dokter *gesproken*.
werken|work|merken (to notice)||P Ik *werk* thuis.|I Zij *werkte* in een winkel.
leven|live|leveren (to deliver)|wonen (to live somewhere)|P Mijn oma *leeft* nog.|I Hij *leefde* in de 17e eeuw.
wonen|you won a house, so you live there|winnen (to win)|leven (to be alive)|P Ik *woon* in Utrecht.|F We *hebben* in Den Haag *gewoond*.
beginnen|begin||starten (to start)|P De les *begint* om negen uur.|F De film *is* al *begonnen*.
blijven|b + life: you stay for life|blijken (to turn out)|verblijven (to stay, formal)|P Ik *blijf* thuis.|F Ze *is* tot laat *gebleven*.
brengen|bring||bezorgen (to deliver)|P Ik *breng* je naar huis.|F Hij *heeft* bloemen *gebracht*.
halen|haul it home|herhalen (to repeat)|ophalen (to pick up)|P Ik *haal* even brood.|F Ze *heeft* de kinderen van school *gehaald*.
kijken|peek, with a k|lijken (to seem)|zien (to see)|P We *kijken* naar een film.|I Hij *keek* uit het raam.
horen|hear|huren (to rent)|luisteren (to listen)|P *Hoor* je dat?|F Ik *heb* niets *gehoord*.
luisteren|listen||horen (to hear)|P Ik *luister* naar de radio.|I Niemand *luisterde* naar hem.
vragen|🐸 a frog asks "whaaat?"|dragen (to carry, to wear)|verzoeken (to request)|P Mag ik je iets *vragen*?|I Ze *vroeg* de weg.
antwoorden|answer + word: the word you give back||reageren (to respond)|P Hij *antwoordt* niet.|I "Ja," *antwoordde* ze.
leren|learn|lenen (to borrow)|studeren (to study)|P Ik *leer* Nederlands.|F Dat *heb* ik van jou *geleerd*.
begrijpen|be + grip: you get a grip on it|grijpen (to grab)|snappen (to get it)|P Ik *begrijp* je niet.|I Ze *begreep* de vraag meteen.
snappen|it snaps into place: you get it|stappen (to step)|begrijpen (to understand)|P *Snap* je het?|I Ik *snapte* er niets van.
lezen|a lesson in school: you read|||P Zij *leest* de krant.|F Ik *heb* dat boek *gelezen*.
schrijven|a scribe writes|schuiven (to slide)|noteren (to note down)|P Ik *schrijf* een mail.|I Hij *schreef* haar een brief.
spelen|🎮 you cast a spell when you play the game|spellen (to spell)||P De kinderen *spelen* buiten.|F We *hebben* gisteren voetbal *gespeeld*.
eten|eat|heten (to be called)||P We *eten* om zes uur.|F *Heb* je al *gegeten*?
drinken|drink|verdrinken (to drown)||P Ik *drink* geen alcohol.|I We *dronken* samen thee.
slapen|sleep|slepen (to drag)|rusten (to rest)|P De baby *slaapt*.|F Ik *heb* slecht *geslapen*.
rijden|ride|redden (to save), raden (to guess)|besturen (to drive, to steer)|P Zij *rijdt* naar haar werk.|I We *reden* door de bergen.
fietsen|🚲 your feet turn it: you cycle||rijden (to ride, to drive)|P Ik *fiets* elke dag.|F We *zijn* naar het strand *gefietst*.
reizen|you rise early to travel|rijzen (to rise, same sound)||P Hij *reist* veel voor zijn werk.|F We *hebben* door Azië *gereisd*.
vliegen|🐦 birds flee by flying|liegen (to tell a lie)||P We *vliegen* naar Spanje.|F De vogel *is* naar buiten *gevlogen*.
zwemmen|swim|||P Ze *zwemt* elke week.|I We *zwommen* in zee.
kopen|a coupon helps you buy|koken (to cook), lopen (to walk)|aanschaffen (to purchase)|P Ik *koop* nieuwe schoenen.|F Ze *hebben* een huis *gekocht*.
verkopen|ver + kopen: the other side of buying|kopen (to buy)||P Hij *verkoopt* zijn auto.|F We *hebben* ons huis *verkocht*.
betalen|tally the bill and pay|vertalen (to translate)|afrekenen (to settle the bill)|P Ik *betaal* met mijn pas.|F Wie *heeft* er *betaald*?
kosten|cost|kotsen (to throw up)||P Wat *kost* dit?|I Het *kostte* tien euro.
winnen|win|wennen (to get used to)||P Ons team *wint* altijd.|F Wie *heeft* er *gewonnen*?
verliezen|lose|verlaten (to leave)|kwijtraken (to lose, to misplace)|P Ik *verlies* altijd met schaken.|F Ze *heeft* haar baan *verloren*.
vallen|fall|voelen (to feel)|struikelen (to trip)|P Pas op, je *valt*!|F Hij *is* van de trap *gevallen*.
stoppen|stop|stappen (to step)|ophouden (to quit)|P De bus *stopt* hier.|F Hij *is* met roken *gestopt*.
wachten|وقت, waiting takes time|verwachten (to expect)||P Ik *wacht* op de bus.|F We *hebben* een uur *gewacht*.
proberen|probe: you try it out|proeven (to taste)|testen (to test)|P Ik *probeer* te slapen.|F *Heb* je het al *geprobeerd*?
helpen|help||steunen (to support)|P Kun je me *helpen*?|I Hij *hielp* zijn buurvrouw.
gebruiken|🧱 use a brick to build|ruiken (to smell)|toepassen (to apply)|P Ik *gebruik* een woordenboek.|I We *gebruikten* te veel water.
vertellen|tell|vertalen (to translate), tellen (to count)|zeggen (to say)|P Hij *vertelt* een verhaal.|F Dat *heb* je me niet *verteld*.
bellen|🔔 ring the bell|bestellen (to order)|opbellen (to ring up)|P Ik *bel* je morgen.|F Je moeder *heeft* *gebeld*.
openen|open||opendoen (to open a door)|P De winkel *opent* om tien uur.|I Ze *opende* de brief.
sluiten|a sluice gate closes|sluipen (to sneak)|dichtdoen (to shut)|P De winkel *sluit* om zes uur.|I Hij *sloot* zijn ogen.
leggen|🥚 l-egg-en: a hen lays an egg|liggen (to be lying), zeggen (to say)|zetten (to put upright)|P Ik *leg* de sleutels op tafel.|F Ik *heb* de sleutels op tafel *gelegd*.
zetten|set the cup down|zitten (to sit)|leggen (to lay flat)|P Ik *zet* koffie.|F Ze *heeft* de vaas op tafel *gezet*.
stellen|⭐ pose a stellar question|stelen (to steal)|vragen (to ask)|P Mag ik een vraag *stellen*?|I Hij *stelde* veel vragen.
hangen|hang||ophangen (to hang up)|P De jas *hangt* in de kast.|I Er *hing* een schilderij aan de muur.
ontmoeten|meet|moeten (must)|tegenkomen (to run into)|P Ik *ontmoet* graag nieuwe mensen.|F Waar *hebben* jullie elkaar *ontmoet*?
kennen|🧑 Ken is a person I know|kunnen (can)|weten (to know a fact)|P Ik *ken* haar goed.|I We *kenden* de weg niet.
herkennen|"Hey, it's Ken!" You recognise him|erkennen (to admit)|kennen (to know)|P *Herken* je mij nog?|I Ik *herkende* zijn stem.
vergeten|forget|vergeven (to forgive)||P Ik *vergeet* altijd namen.|F Ik *ben* je naam *vergeten*.
onthouden|hold on to it in your head|houden (to hold)|herinneren (to remember the past)|P Ik *onthoud* alles.|I Ze *onthield* mijn verjaardag.
herinneren|her inner voice reminds her||onthouden (to keep in mind)|P Ik *herinner* me die dag nog.|I Ze *herinnerde* me aan de afspraak.
geloven|g + love: when in love, you believe|beloven (to promise)|vertrouwen (to trust)|P Ik *geloof* je niet.|I Niemand *geloofde* zijn verhaal.
hopen|hope|lopen (to walk)|wensen (to wish)|P Ik *hoop* dat je komt.|I We *hoopten* op mooi weer.
voelen|feel|vallen (to fall)|aanraken (to touch)|P Ik *voel* me goed.|I Ze *voelde* de kou niet.
lijken|it looks like it|kijken (to look), blijken (to turn out)|schijnen (to seem, so people say)|P Hij *lijkt* moe.|I Het *leek* makkelijk, maar het was moeilijk.
schijnen|shine|verschijnen (to appear)|lijken (to seem)|P De zon *schijnt*.|I Ze *scheen* rijk te zijn.
blijken|the weather turned out bleak|blijven (to stay), lijken (to seem)||P Uit de test *blijkt* dat het werkt.|I Het *bleek* een fout te zijn.
gebeuren|a burp just happens|geboren (born)|plaatsvinden (to take place)|P Wat *gebeurt* er?|F Er *is* iets ergs *gebeurd*.
veranderen|ander is other: make it other||wijzigen (to modify)|P Het weer *verandert* snel.|F Hij *is* erg *veranderd*.
groeien|grow|gloeien (to glow), gooien (to throw)|toenemen (to increase)|P De plant *groeit* snel.|F Wat *ben* jij *gegroeid*!
sterven|starve, and you die|streven (to strive)|overlijden (to pass away)|P De plant *sterft* zonder water.|I Hij *stierf* in 1890.
overlijden|over + lijden (to suffer): the suffering is over|lijden (to suffer)|sterven (to die)|I Hij *overleed* in het ziekenhuis.|F Mijn opa *is* vorig jaar *overleden*.
trouwen|💍 be true to each other|vertrouwen (to trust)||P Ze *trouwen* in mei.|F Wij *zijn* in 2015 *getrouwd*.
bedoelen|doel is goal: what you were aiming to say|bedelen (to beg)|betekenen (to mean, of a word)|P Wat *bedoel* je?|I Dat *bedoelde* ik niet.
betekenen|a token stands for something|tekenen (to draw)|bedoelen (to mean, of a person)|P Wat *betekent* dit woord?|I Zijn hulp *betekende* veel voor mij.
bestaan|be + stand: it stands there, so it exists|ontstaan (to arise)|zijn (to be)|P Spoken *bestaan* niet.|I Het internet *bestond* toen nog niet.
bestellen|tell the waiter your best choice|betalen (to pay)|reserveren (to book)|P Ik *bestel* een pizza.|F *Heb* je al *besteld*?
verwachten|watch the door for someone you expect|wachten (to wait)|rekenen op (to count on)|P Ik *verwacht* bezoek.|Q Dat *had* ik niet *verwacht*.
beslissen|slice through the doubt||besluiten (to decide)|P Jij *beslist*.|F We *hebben* nog niets *beslist*.
besluiten|sluiten is close: close the discussion and decide|sluiten (to close)|beslissen (to decide)|I Ze *besloot* te blijven.|F We *hebben* *besloten* te verhuizen.
kiezen|🔑 choose one of the keys|kussen (to kiss)|beslissen (to decide)|P Ik *kies* de blauwe.|F Wat *heb* jij *gekozen*?
zoeken|seek|bezoeken (to visit)|opzoeken (to look up)|P Ik *zoek* mijn bril.|I Ze *zocht* een baan.
ontdekken|un-deck: take the cover off and discover|bedekken (to cover)|uitvinden (to invent)|P Je *ontdekt* elke dag iets nieuws.|I Hij *ontdekte* een fout.
lachen|laugh||glimlachen (to smile)|P Ze *lacht* om de grap.|F We *hebben* veel *gelachen*.
huilen|howl: cry|halen (to fetch)|janken (to whine)|P Waarom *huil* je?|I De baby *huilde* de hele nacht.
glimlachen|a glimmer of a laugh||lachen (to laugh)|P Ze *glimlacht* naar me.|I Hij *glimlachte* vriendelijk.
schreeuwen|scream|schrijven (to write)|roepen (to call out)|P *Schreeuw* niet zo!|I Iemand *schreeuwde* om hulp.
roepen|"Throw me a rope!" you call out|roeien (to row)|schreeuwen (to shout)|P Je moeder *roept* je.|I Hij *riep* mijn naam.
zingen|sing|zinken (to sink)||P Ze *zingt* in een koor.|I We *zongen* samen een lied.
dansen|dance|||P Hij *danst* graag.|F We *hebben* de hele nacht *gedanst*.
koken|cook|kopen (to buy)||P Vanavond *kook* ik.|F Wie *heeft* er *gekookt*?
bakken|bake|pakken (to grab)|braden (to roast)|P Ik *bak* een taart.|F Oma *heeft* koekjes *gebakken*.
snijden|a snide remark cuts|strijden (to battle)|knippen (to cut with scissors)|P Ik *snijd* het brood.|F Ik *heb* in mijn vinger *gesneden*.
wassen|wash|wissen (to wipe, to delete)|schoonmaken (to clean)|P Ik *was* mijn handen.|F *Heb* je de auto *gewassen*?
breken|break|braken (to vomit)|kapotmaken (to wreck)|P Pas op, glas *breekt* snel.|F Ze *heeft* haar been *gebroken*.
bouwen|build|duwen (to push)|maken (to make)|P Ze *bouwen* een nieuwe school.|F Hij *heeft* zijn eigen huis *gebouwd*.
repareren|repair||maken (to make, to fix)|P Hij *repareert* fietsen.|F De monteur *heeft* de lift *gerepareerd*.
gooien|throw goo at the wall|groeien (to grow)|werpen (to throw, formal)|P Ze *gooit* de bal.|F Ik *heb* het in de prullenbak *gegooid*.
vangen|🐍 a fang catches its prey|hangen (to hang)|pakken (to grab)|P De kat *vangt* een muis.|F We *hebben* drie vissen *gevangen*.
trekken|on a trek you pull your suitcase|vertrekken (to leave)|slepen (to drag)|P Je moet aan de deur *trekken*.|I Hij *trok* aan het touw.
duwen|👶 the baby is due: push!|duren (to last)|drukken (to press)|P Niet *duwen*!|I We *duwden* de auto.
dragen|a heavy bag drags when you carry it|vragen (to ask)|aanhebben (to have on)|P Zij *draagt* een rode jas.|I Hij *droeg* de tas naar boven.
pakken|grab it and pack it|bakken (to bake)|nemen (to take)|P Ik *pak* mijn jas.|F *Heb* je je koffer al *gepakt*?
delen|deal the cards: share|dalen (to go down)|verdelen (to divide up)|P We *delen* een kamer.|F Ze *heeft* de foto met mij *gedeeld*.
sturen|steer your letter to someone|storen (to disturb)|verzenden (to ship)|P Ik *stuur* je een bericht.|F Ze *heeft* een kaart *gestuurd*.
ontvangen|vang is catch: you catch what is sent|vangen (to catch)|krijgen (to get)|P U *ontvangt* morgen een brief.|F Ik *heb* uw mail *ontvangen*.
bieden|bid|bidden (to pray)|aanbieden (to offer)|P Deze baan *biedt* veel kansen.|I Hij *bood* honderd euro.
accepteren|accept||aannemen (to accept, to assume)|P Ik *accepteer* je excuses.|F Ze *heeft* de baan *geaccepteerd*.
weigeren|I refuse your wager|wegen (to weigh)|afwijzen (to reject)|P Hij *weigert* te betalen.|I Ze *weigerde* het aanbod.
genieten|"Neat!" You enjoy it|genezen (to heal)|leuk vinden (to like)|P Ik *geniet* van de zon.|F We *hebben* van de vakantie *genoten*.
missen|miss|||P Ik *mis* je.|F Ik *heb* de trein *gemist*.
haten|hate|heten (to be called)||P Ik *haat* maandagen.|I Als kind *haatte* ik spruitjes.
lukken|with luck, it works out|likken (to lick)|slagen (to succeed)|P Het *lukt* me niet.|F Het *is* *gelukt*!
slagen|slay the exam: you pass|slaan (to hit)|lukken (to work out)|I Hij *slaagde* voor zijn examen.|F Ze *is* voor haar rijexamen *geslaagd*.
oefenen|"oof!", that's hard: practise||trainen (to train)|P Ik *oefen* elke dag.|F We *hebben* de dialoog *geoefend*.
studeren|study||leren (to learn)|P Zij *studeert* in Leiden.|F Hij *heeft* rechten *gestudeerd*.
verklaren|you make it clear||uitleggen (to explain)|P Dat *verklaart* alles.|I Ze *verklaarde* dat ze niets wist.
beschrijven|a scribe describes what happens|schrijven (to write)||P Het boek *beschrijft* zijn leven.|I Ze *beschreef* de man goed.
vergelijken|gelijk is equal: are the two equal?|lijken (to seem)||P Ik *vergelijk* de prijzen.|F *Heb* je de twee telefoons *vergeleken*?
tellen|🏦 a bank teller counts money|vertellen (to tell)|rekenen (to calculate)|P Hij *telt* tot tien.|F Ik *heb* het geld *geteld*.
rekenen|reckon: work out the total|rekken (to stretch)|tellen (to count)|P Ze *rekent* uit haar hoofd.|I We *rekenden* op mooi weer.
meten|📏 a meter measures|weten (to know)||P Ik *meet* de kamer.|F *Heb* je de tafel *gemeten*?
wegen|weigh|bewegen (to move)||P Hoeveel *weeg* je?|I De koffer *woog* dertig kilo.
branden|🔥 a hot iron burns a brand|braden (to roast)|verbranden (to burn up)|P De kaars *brandt*.|I Het licht *brandde* nog.
smelten|melt||ontdooien (to thaw)|P De sneeuw *smelt*.|F Het ijs *is* *gesmolten*.
regenen|rain|regelen (to arrange)|gieten (to pour)|P Het *regent*.|F Het *heeft* de hele nacht *geregend*.
sneeuwen|snow|||P Het *sneeuwt*!|I Gisteren *sneeuwde* het.
waaien|"Why is my hat flying?" The wind blows|zwaaien (to wave)|blazen (to blow)|P Het *waait* hard.|I Gisteren *waaide* het nog harder.
bloeien|bloom|bloeden (to bleed)||P De tulpen *bloeien* in april.|I De rozen *bloeiden* vroeg.
rennen|run|remmen (to brake)|hardlopen (to run for sport)|P Hij *rent* naar de bus.|I We *renden* door de regen.
springen|🐸 on a spring you jump|zingen (to sing)||P De kat *springt* op tafel.|I Ze *sprong* in het water.
klimmen|climb|klemmen (to clamp)|stijgen (to rise)|P Hij *klimt* in de boom.|I We *klommen* naar de top.
stappen|step|stoppen (to stop)|lopen (to walk)|P Ze *stapt* in de auto.|F Hij *is* op de trein *gestapt*.
vertrekken|off on a trek: you leave|trekken (to pull)|weggaan (to go away)|P De trein *vertrekt* om negen uur.|F Ze *zijn* al *vertrokken*.
bereiken|reach|bereiden (to prepare)|aankomen (to arrive)|P Ik kan hem niet *bereiken*.|F We *hebben* de top *bereikt*.
volgen|follow||achtervolgen (to chase)|P Ik *volg* een cursus.|I De hond *volgde* ons naar huis.
leiden|🔦 the one with the light leads the way|lijden (to suffer, same sound)|begeleiden (to accompany)|P Zij *leidt* het team.|F Dat *heeft* tot problemen *geleid*.
begeleiden|glide along beside someone|leiden (to lead)|meegaan (to go along)|P Zij *begeleidt* nieuwe studenten.|I Hij *begeleidde* haar naar huis.
bezoeken|be + seek: you seek someone out at home|zoeken (to look for)|langsgaan (to drop by)|P We *bezoeken* mijn ouders.|F *Heb* je het museum *bezocht*?
danken|thank|denken (to think)|bedanken (to thank someone)|P Ik *dank* u voor uw hulp.|I Hij *dankte* het publiek.
groeten|greet|groeien (to grow)|zwaaien (to wave)|P Ze *groet* altijd vriendelijk.|I De buurman *groette* ons.
feliciteren|🎄 feliz, as in Feliz Navidad: wish someone happy|||P Ik *feliciteer* je!|F *Heb* je haar al *gefeliciteerd*?
beloven|be + love: a promise made with love|geloven (to believe)|zweren (to swear)|P Ik *beloof* het.|F Je *hebt* het *beloofd*!
zweren|swear|zweten (to sweat)|beloven (to promise)|P Ik *zweer* het!|I Hij *zwoer* dat het waar was.
liegen|every lie leaks out|liggen (to be lying down)|bedriegen (to deceive)|P Je *liegt*!|F Hij *heeft* tegen mij *gelogen*.
bedriegen|be + trick: you trick someone|bedreigen (to threaten)|liegen (to tell a lie)|P Hij *bedriegt* zijn klanten.|F Ze *heeft* ons *bedrogen*.
stelen|steal|spelen (to play), stellen (to pose a question)|pikken (to nick)|P Wie *steelt* er nou een fiets?|F Iemand *heeft* mijn fiets *gestolen*.
doden|🦤 the dodo: people killed them all||vermoorden (to murder)|P Dit gif *doodt* ratten.|F De wolf *heeft* een schaap *gedood*.
slaan|slam: you hit hard|staan (to stand)|stompen (to punch)|P Hij *slaat* op de trommel.|I De klok *sloeg* twaalf.
vechten|two dogs fight over the stick they fetched|wachten (to wait)|strijden (to battle)|P De honden *vechten*.|I Ze *vocht* voor haar rechten.
beschermen|scherm is screen: a screen protects you|schermen (to fence)|verdedigen (to defend)|P Een helm *beschermt* je hoofd.|I De muur *beschermde* de stad.
redden|🛟 the lifeguard in red saves you|raden (to guess), reden (drove, also "reason")|helpen (to help), beschermen (to protect)|P De brandweer *redt* de kat.|F Zij *heeft* mijn leven *gered*.
ruiken|it reeks, you smell it|roken (to smoke)|stinken (to stink)|P Dat *ruikt* lekker!|I Ik *rook* gas.
proeven|the proof of the pudding is in the tasting|proberen (to try)|smaken (to taste, of food)|P *Proef* je de knoflook?|F *Heb* je de soep al *geproefd*?
raken|🎾 the racket hits the ball|maken (to make)|treffen (to hit)|P De bal *raakt* de paal.|I Zijn woorden *raakten* me.
passen|it passes the test: it fits|passeren (to pass)|aanpassen (to adapt)|P Deze broek *past* niet.|I De sleutel *paste* niet.
douchen|the shower douses you||wassen (to wash)|P Hij *doucht* elke ochtend.|F *Heb* je al *gedoucht*?
scheren|🐑 shear a sheep, shave a face|scheuren (to tear)|knippen (to cut hair)|P Hij *scheert* zich elke dag.|F Hij *heeft* zijn baard eraf *geschoren*.
knippen|nip a bit off with scissors|knijpen (to pinch)|snijden (to cut with a knife)|P De kapper *knipt* mijn haar.|F Ze *heeft* het papier *geknipt*.
wekken|wake||wakker worden (to wake up)|P *Wek* me om zeven uur.|I Het lawaai *wekte* de baby.
dromen|dream|drummen (to drum)||P Ik *droom* van een lange reis.|F Ik *heb* over jou *gedroomd*.
rusten|rest|roesten (to rust)|ontspannen (to relax)|P Opa *rust* na het eten.|F *Heb* je goed *gerust*?
ontspannen|un-span: the spring goes loose, relax|inspannen (to make an effort)|rusten (to rest)|P Muziek *ontspant* mij.|I Na het bad *ontspande* ze.
zorgen|your sorrows make you worry||verzorgen (to look after)|P Hij *zorgt* voor zijn moeder.|I Ik *zorgde* voor het eten.
letten|let nothing slip past you|laten (to let)|opletten (to pay attention)|P *Let* op de kinderen.|I Niemand *lette* op de tijd.
merken|a mark you notice|werken (to work)|beseffen (to realise)|P Ik *merk* dat je moe bent.|I Hij *merkte* er niets van.
beseffen|be + self: you see it for yourself||merken (to notice)|P Ik *besef* dat het laat is.|I Ze *besefte* haar fout.
overwegen|over + weigh: you weigh it in your mind|overwinnen (to conquer)|nadenken (to think it over)|P We *overwegen* een verhuizing.|F *Heb* je dat ooit *overwogen*?
suggereren|suggest||voorstellen (to propose)|P Wat *suggereer* je?|I Ze *suggereerde* een andere datum.
adviseren|advise||aanraden (to recommend)|P Ik *adviseer* je te wachten.|I De dokter *adviseerde* rust.
raden|a riddle, you have to guess|redden (to save), rijden (to drive)|schatten (to estimate)|P *Raad* eens wie er komt!|F Je *hebt* het goed *geraden*.
durven|🏄 surf a giant wave, if you dare|duren (to last)|wagen (to risk)|P Ik *durf* niet te springen.|I Ze *durfde* niets te zeggen.
bevatten|🛢️ a vat contains wine|bevallen (to give birth, to please)|inhouden (to involve)|P Dit *bevat* noten.|I De doos *bevatte* oude foto's.
gelden|gold is valid everywhere|melden (to report)||P De regel *geldt* voor iedereen.|I Dat *gold* ook voor mij.
verdienen|🎓 the dean earns a lot|verdwijnen (to disappear), dienen (to serve)||P Zij *verdient* goed.|F Je *hebt* een pauze *verdiend*.
sparen|spare some money: save||besparen (to cut costs)|P Ik *spaar* voor een fiets.|F We *hebben* duizend euro *gespaard*.
besteden|spend it on the best|bestellen (to order)|uitgeven (to spend money)|P Ik *besteed* veel tijd aan taal.|F Ze *heeft* er veel geld aan *besteed*.
lenen|lean on a friend when you need to borrow|leren (to learn), leunen (to lean)|huren (to rent)|P Mag ik je pen *lenen*?|F Ik *heb* hem geld *geleend*.
huren|hire|horen (to hear), duren (to last)|lenen (to borrow)|P We *huren* een appartement.|F Ze *hebben* een auto *gehuurd*.
verhuizen|huis is house: off to another house|verhuren (to rent out)||P We *verhuizen* in juni.|F Zij *zijn* naar Breda *verhuisd*.
ontstaan|on + stand: something new gets on its feet|bestaan (to exist)|beginnen (to begin)|P Zo *ontstaan* problemen.|I De brand *ontstond* in de keuken.
verschijnen|the sun shines: it has appeared|schijnen (to shine), verdwijnen (to disappear)|opduiken (to turn up)|P Het boek *verschijnt* in maart.|I Er *verscheen* een man in de deur.
verdwijnen|it dwindles until it is gone|verdienen (to earn), verschijnen (to appear)|weggaan (to go away)|P De zon *verdwijnt* achter de wolken.|F Mijn sleutels *zijn* *verdwenen*.
ontbijten|on + bite: the first bite of the day|bijten (to bite)||P Ik *ontbijt* om acht uur.|F *Heb* je al *ontbeten*?
lunchen|=|||P We *lunchen* om half een.|I Ze *lunchte* met een collega.
eindigen|end||aflopen (to come to an end)|P De les *eindigt* om vijf uur.|I Het feest *eindigde* laat.
duren|during: how long it goes on|durven (to dare), huren (to rent)||P De film *duurt* twee uur.|I Het *duurde* te lang.
kloppen|clop, clop: a knock at the door|klappen (to clap)|aanbellen (to ring the doorbell)|P Dat *klopt*!|I Iemand *klopte* op de deur.
bewegen|be + wagon: a wagon moves|wegen (to weigh)|verhuizen (to move house)|P Je moet meer *bewegen*.|I De gordijnen *bewogen* in de wind.
draaien|the dryer turns and turns|dragen (to carry)|keren (to turn round)|P De aarde *draait* om de zon.|I Hij *draaide* de sleutel om.
buigen|🕺 bend your knees when you boogie|zuigen (to suck)|bukken (to bend down)|P De tak *buigt* in de wind.|I De acteurs *bogen* voor het publiek.
schieten|shoot|||P Hij *schiet* de bal in het doel.|F De jager *heeft* een hert *geschoten*.
vermijden|avoid what might hurt you|vermelden (to mention)|ontwijken (to dodge)|P Ik *vermijd* de spits.|I Ze *vermeed* zijn blik.
verbieden|forbid|verbinden (to connect)||P De wet *verbiedt* dat.|F Mijn vader *heeft* het *verboden*.
klagen|the sink is clogged, so you complain|plagen (to tease)|zeuren (to whine)|P Hij *klaagt* altijd over het weer.|F De buren *hebben* over het lawaai *geklaagd*.
wensen|wish|wennen (to get used to)|hopen (to hope)|P Ik *wens* je veel geluk.|I Ze *wenste* ons een goede reis.
lijden|🤒 lie in bed and suffer|leiden (to lead, same sound)|pijn hebben (to be in pain)|P Hij *lijdt* aan een ziekte.|I Ze *leed* veel pijn.
reageren|react||antwoorden (to answer)|P Ze *reageert* niet op mijn mail.|I Hij *reageerde* boos.
kussen|kiss|kosten (to cost), kiezen (to choose)|zoenen (to kiss)|P Hij *kust* zijn vrouw.|I Ze *kuste* de baby.
vieren|🎆 fireworks: you celebrate|varen (to go by boat)|feesten (to party)|P Morgen *vier* ik mijn verjaardag.|F *Heb* je kerst *gevierd*?
organiseren|organise||regelen (to arrange)|P Wij *organiseren* een feest.|F Wie *heeft* dit *georganiseerd*?
plannen|plan|planten (to plant)|afspreken (to arrange to meet)|P We *plannen* een reis.|F Ik *heb* de vergadering *gepland*.
verbeteren|make better||corrigeren (to correct)|P Je Nederlands *verbetert* snel.|F Ik *heb* de fouten *verbeterd*.
controleren|🛂 passport control checks you||nakijken (to check, to mark)|P De conducteur *controleert* de kaartjes.|F *Heb* je de deur *gecontroleerd*?
testen|test||proberen (to try)|P We *testen* de app.|F Ze *hebben* het water *getest*.
tekenen|take a pen and draw|betekenen (to mean)|schilderen (to paint)|P Zij *tekent* een paard.|F Wie *heeft* dit *getekend*?
schilderen|he paints a shield|schillen (to peel)|verven (to paint a wall), tekenen (to draw)|P Zij *schildert* bloemen.|I Rembrandt *schilderde* De Nachtwacht.
bewaren|beware of losing it: keep it|beweren (to claim)|houden (to keep)|P Ik *bewaar* alle foto's.|F *Heb* je de bon *bewaard*?
verzamelen|Samuel collects stamps||sparen (to save up)|P Hij *verzamelt* postzegels.|F We *hebben* geld voor haar *verzameld*.
ontkennen|"I don't know Ken!" You deny it|herkennen (to recognise)|tegenspreken (to contradict)|P Hij *ontkent* alles.|I Ze *ontkende* de diefstal.
erkennen|"Er... Ken, it was me." You admit it|herkennen (to recognise)|toegeven (to admit)|P Ik *erken* mijn fout.|I Hij *erkende* dat hij fout zat.
vertrouwen|you trust what is true|trouwen (to marry)|geloven (to believe)|P Ik *vertrouw* jou.|F Ik *heb* hem nooit *vertrouwd*.
twijfelen|two: you are in two minds||aarzelen (to hesitate)|P Ik *twijfel* nog.|I Ze *twijfelde* tussen twee jurken.
verrassen|a rascal jumps out: surprise!|verassen (to cremate)|schrikken (to be startled)|P Je *verrast* me.|F Ze *hebben* mij met een feest *verrast*.
schrikken|you shriek with fright|schrokken (to wolf down)|bang zijn (to be scared)|P Ik *schrik* van dat geluid.|I Ze *schrok* van de hond.
zwaaien|your arm sways: you wave|waaien (to blow)|groeten (to greet)|P Het kind *zwaait* naar de trein.|I Oma *zwaaide* uit het raam.
wandelen|wander: walk|handelen (to act, to trade)|lopen (to walk)|P We *wandelen* in het bos.|F Ze *heeft* met de hond *gewandeld*.
parkeren|park|||P Waar *parkeer* jij?|F Ik *heb* de auto om de hoek *geparkeerd*.
tanken|fill the tank|danken (to thank)||P Ik *tank* één keer per week.|F *Heb* je *getankt*?
starten|start|storten (to deposit)|beginnen (to begin)|P De auto *start* niet.|I De cursus *startte* in september.
landen|=|belanden (to end up)||P We *landen* over tien minuten.|F Het vliegtuig *is* *geland*.
stijgen|climb up onto the stage|zwijgen (to be silent)|toenemen (to increase)|P De prijzen *stijgen*.|I Het water *steeg* snel.
dalen|down into the dale you go|delen (to share)|zakken (to sink, to fail an exam)|P De temperatuur *daalt*.|F De prijs *is* *gedaald*.
verhogen|hoog is high: make it higher|verhoren (to question)|stijgen (to rise by itself)|P Ze *verhogen* de huur.|F De winkel *heeft* de prijzen *verhoogd*.
verlagen|laag is low: make it lower|verlaten (to leave)|verminderen (to reduce)|P De bank *verlaagt* de rente.|F Ze *hebben* de prijs *verlaagd*.
beperken|be + park: you may park for one hour only|bewerken (to edit)|verminderen (to reduce)|P Ik *beperk* mijn schermtijd.|I De regels *beperkten* onze keuze.
zwijgen|take a swig: a full mouth is silent|stijgen (to rise)|stil zijn (to be quiet)|P Hij *zwijgt* over zijn werk.|I Iedereen *zweeg*.
treffen|🚗 in traffic, cars meet and hit each other|trekken (to pull)|ontmoeten (to meet), raken (to hit)|P We *treffen* elkaar op het station.|I De bal *trof* de lat.
knijpen|pinch the nape of the neck|knippen (to cut with scissors)|drukken (to press)|P Au, je *knijpt* me!|I Ze *kneep* in mijn hand.
ontwerpen|werpen is throw: throw an idea on paper|werpen (to throw)|bedenken (to think up)|P Zij *ontwerpt* kleding.|F Wie *heeft* dit gebouw *ontworpen*?
bedenken|🛏️ in bed, denken (thinking): up comes an idea|bedanken (to thank)|verzinnen (to make up)|P Ik *bedenk* een plan.|F Wie *heeft* dat *bedacht*?
noemen|name|nemen (to take)|vermelden (to mention)|P Ze *noemen* hem Bas.|F Hij *heeft* jouw naam *genoemd*.
hoeven|🐴 a horse has hoofs, it doesn't need shoes|hopen (to hope)|moeten (must)|P Je *hoeft* niet te komen.|I Ik *hoefde* niet te betalen.
melden|📧 mail it in: you report it|gelden (to be valid)|doorgeven (to pass on)|P Ik *meld* het probleem.|F *Heb* je de schade *gemeld*?
tonen|take off your socks and show your toes||laten zien (to show)|P Het scherm *toont* de tijd.|I Hij *toonde* zijn paspoort.
bepalen|choose which pal comes: you decide|betalen (to pay)|beslissen (to decide)|P Jij *bepaalt* de regels.|I Het weer *bepaalde* onze plannen.
regelen|👑 regal: a king has everything arranged|regenen (to rain)|organiseren (to organise)|P Ik *regel* het wel.|F *Heb* je de tickets *geregeld*?
leveren|it hides in de-liver|leven (to live), leren (to learn)|bezorgen (to deliver)|P De winkel *levert* gratis.|F Ze *hebben* de bank gisteren *geleverd*.
ontwikkelen|wikkel is a wrapper: unwrap it and it develops||groeien (to grow)|P Zij *ontwikkelt* apps.|F Ze *hebben* een nieuw medicijn *ontwikkeld*.
roken|🚬 a rookie smoker coughs|ruiken (to smell)||P Zij *rookt* niet.|I Mijn opa *rookte* vroeger.
vullen|fill it until it's full|voelen (to feel), vallen (to fall)||P Ik *vul* de fles met water.|F Hij *heeft* de glazen *gevuld*.
herhalen|haul it here again: repeat|halen (to fetch)||P Kunt u dat *herhalen*?|I Ze *herhaalde* de vraag.
vertalen|tell the tale in another language|betalen (to pay), vertellen (to tell)|tolken (to interpret)|P Zij *vertaalt* boeken.|F Wie *heeft* dit *vertaald*?
verwijderen|push it wider and wider away until it's gone|veranderen (to change)|weghalen (to take away)|P Ik *verwijder* de app.|F *Heb* je het bestand *verwijderd*?
bedanken|be + thank|bedenken (to think up)|danken (to thank)|P Ik *bedank* je voor alles.|F *Heb* je oma al *bedankt*?
opstaan|op + staan: up you stand, out of bed|ontstaan (to arise)|wakker worden (to wake up)|P Ik *sta* om zeven uur *op*.|F Ze *is* vroeg *opgestaan*.
aankomen|come on in, you've arrived|aannemen (to accept)|bereiken (to reach)|P De trein *komt* om tien uur *aan*.|F We *zijn* veilig *aangekomen*.
aannemen|aan + nemen: take on a job|opnemen (to pick up)|accepteren (to accept)|P Ik *neem* *aan* dat je komt.|F Ze *heeft* de baan *aangenomen*.
aanbieden|aan + bieden: you make a bid|aanbidden (to worship)|bieden (to offer)|P Ik *bied* je mijn hulp *aan*.|I Hij *bood* ons koffie *aan*.
aangeven|aan + geven: give a sign|opgeven (to give up)|aanwijzen (to point out)|P De kaart *geeft* de route *aan*.|F Hij *heeft* zijn grenzen *aangegeven*.
aanpassen|passen is to fit: make it fit|oppassen (to watch out, to babysit)|veranderen (to change)|P Ik *pas* het plan *aan*.|F We *hebben* de tekst *aangepast*.
aanzetten|set it on: the light goes on|uitzetten (to turn off)|aandoen (to turn on, to put on)|P Ik *zet* de tv *aan*.|F *Heb* je de verwarming *aangezet*?
opnemen|take it up: the phone, or a video|aannemen (to accept, to assume)||P Hij *neemt* niet *op*.|F Ik *heb* het gesprek *opgenomen*.
uitvoeren|uit is out, voeren is carry: carry it out|invoeren (to introduce)|doen (to do)|P Zij *voert* het plan *uit*.|I De arts *voerde* de operatie *uit*.
afsluiten|af + sluiten: close it off|aansluiten (to connect)|sluiten (to close)|P Ik *sluit* de deur *af*.|F *Heb* je je fiets *afgesloten*?
toevoegen|🦶 six toes: someone added one|toegeven (to admit)|aanvullen (to top up)|P Ik *voeg* wat zout *toe*.|F Ze *heeft* mij aan de groep *toegevoegd*.
toestaan|you may stand on my toes: I allow it|opstaan (to get up)|laten (to let)|P De school *staat* telefoons niet *toe*.|I Mijn ouders *stonden* dat nooit *toe*.
vaststellen|vast is firm: now it's a firm fact|voorstellen (to propose)|bepalen (to determine)|P We *stellen* een datum *vast*.|I De arts *stelde* griep *vast*.
voorstellen|stand before someone: introduce yourself|vaststellen (to establish)|suggereren (to suggest)|P Ik *stel* *voor* dat we gaan.|F Ze *heeft* haar vriend aan ons *voorgesteld*.
oplossen|loosen the knot: solved|aflossen (to pay off)|uitzoeken (to figure out)|P Dat *lost* niets *op*.|F Wij *hebben* het probleem *opgelost*.
uitgeven|uit + geven: you give your money out|opgeven (to give up)|besteden (to spend)|P Hij *geeft* veel geld *uit*.|F Ik *heb* vijftig euro *uitgegeven*.
opgeven|give up|uitgeven (to spend)|stoppen (to stop)|P Ik *geef* het *op*.|I Ze *gaven* nooit *op*.
meemaken|mee is along: you were along when it happened|meenemen (to take along)|beleven (to experience)|P Zij *maakt* altijd iets geks *mee*.|F Zoiets *heb* ik nog nooit *meegemaakt*.
meenemen|mee is with me: take it with me|meemaken (to experience)|meebrengen (to bring along)|P Ik *neem* een salade *mee*.|F *Heb* je een paraplu *meegenomen*?
meedoen|"Me too!" You join in|meenemen (to take along)|deelnemen (to take part)|P *Doe* je *mee*?|I Iedereen *deed* *mee*.
uitnodigen|nodig is needed: you're needed, come out!||vragen (to ask)|P Ik *nodig* al mijn vrienden *uit*.|F Ze *heeft* ons voor het feest *uitgenodigd*.
uitspreken|speak it out loud|afspreken (to arrange to meet)|zeggen (to say)|P Hoe *spreek* je dit *uit*?|I Hij *sprak* mijn naam verkeerd *uit*.
afspreken|spoken for: that time is taken|uitspreken (to pronounce)|plannen (to plan)|P We *spreken* om acht uur *af*.|F Ik *heb* met Sara *afgesproken*.
uitleggen|lay it out so everyone understands|leggen (to lay)|verklaren (to explain)|P Zij *legt* de regels *uit*.|F De docent *heeft* het goed *uitgelegd*.
nadenken|na is after: think again afterwards|bedenken (to think up)|overwegen (to consider)|P Ik *denk* er nog over *na*.|F *Heb* je er goed over *nagedacht*?
ophalen|haul it up: collect|inhalen (to overtake)|halen (to fetch)|P Ik *haal* je om zes uur *op*.|F *Heb* je het pakket *opgehaald*?
toenemen|take two instead of one: it increases|opnemen (to pick up)|stijgen (to rise)|P De drukte *neemt* *toe*.|F Het verkeer *is* sterk *toegenomen*.
invullen|fill in|aanvullen (to top up)|noteren (to note down)|P Ik *vul* het formulier *in*.|F *Heb* je je naam *ingevuld*?
terugkomen|someone tugs you back|tegenkomen (to run into)|terugkeren (to return)|P Ik *kom* zo *terug*.|F Ze *is* gisteren van vakantie *teruggekomen*.
weggaan|weg is away: go away||vertrekken (to leave)|P Ik *ga* nu *weg*.|F Hij *is* zonder jas *weggegaan*.
doorgaan|🚪 go on through the door|voorgaan (to go first)|verdergaan (to go on)|P We *gaan* gewoon *door*.|F Het feest *is* niet *doorgegaan*.
ophouden|"Hold up! Stop!"|onthouden (to remember)|stoppen (to stop)|P *Houd* daarmee *op*!|F Het *is* met regenen *opgehouden*.
uitmaken|"We're out!" It's over: break up|meemaken (to experience)|schelen (to matter, to differ)|P Dat *maakt* niet *uit*.|F Ze *heeft* het met hem *uitgemaakt*.
schoonmaken|it shone after cleaning||opruimen (to tidy up)|P Ik *maak* de keuken *schoon*.|F *Heb* je de badkamer *schoongemaakt*?
opruimen|room: tidy up your room||schoonmaken (to clean)|P Ik *ruim* mijn kamer *op*.|F Wie *heeft* hier *opgeruimd*?
opvallen|it falls upon your eye|meevallen (to be better than expected)|merken (to notice)|P Die jas *valt* *op*.|I Het *viel* me *op* dat hij stil was.
`;
const VNOTE = new Map(VERB_NOTES.trim().split('\n').map((l) => { const f = l.split('|'); return [f[0], { clue: f[1], sound: f[2], mean: f[3], ex: f.slice(4) }]; }));
const VN_TENSE = { P: 'present', I: 'imperfect', F: 'perfect', Q: 'past perfect' };

function verbNotes(v) {
  const n = VNOTE.get(v.inf); if (!n) return null;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const box = el('div', 'vnote');
  const row = (icon, label, text) => {
    if (!text) return;
    const d = el('div', 'vn'); d.dir = 'ltr';
    const i = el('span', '', icon); i.setAttribute('aria-hidden', 'true');
    const t = el('div'); t.append(el('span', 'lb', label), ' ' + text); d.append(i, t); box.appendChild(d);
  };
  row('💡', 'Clue:', hkText(n.clue)); row('👂', 'Sounds similar:', n.sound); row('🔗', 'Close in meaning:', n.mean);
  for (const x of n.ex) {
    const p = el('p', 'vx'), nl = el('span'); nl.lang = 'nl';
    x.slice(2).split('*').forEach((s, i) => { if (s) nl.append(i % 2 ? el('b', '', s) : s); });
    p.append(nl, ' ', el('span', 'tl', VN_TENSE[x[0]])); box.appendChild(p);
  }
  return box;
}
