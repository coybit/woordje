'use strict';
/* How common a practice item is: c = common, m = less common, r = rare. Used by the Words course for its 80 / 15 / 5 mix.
   Worked out from the word lists in dict/freq1.js, so new playlist words get a level by themselves:
   - a word takes its own level; a group of words takes the level of its rarest word
   - an everyday phrase from the phrasebook counts one level more common (written sources underrate spoken Dutch)
   - an idiom or saying is never common because its words are; only the ones listed below are
   FREQ_FIX sets a level by hand, where the lists get it wrong. Write the item in lower case, exactly as in its data file. */
const FREQ_LABEL = { c: 'Common', m: 'Less common', r: 'Rare' };
const FREQ_FIX = new Map();
for (const [lv, t] of Object.entries({
  c: `het koekje|de handschoen (handschoenen)|uitpakken|zielig|het huisdier (huisdieren)|de poes|de feestdagen|overstappen|het vuurwerk|zich concentreren|de buitenkant|tegenhouden|de kinderopvang|rechtdoor|overmorgen|zuur|expres|misselijk|zenuwachtig|eergisteren
pech hebben|ja, leuk|echt waar?|heb je even?|hoe is het nu met…?|hoe werkt dat eigenlijk?|alle kanten op|rekening houden met|in je eentje|in eerste instantie|als het ware|nou eenmaal|in de gaten houden|ervan uitgaan dat|ergens van uitgaan|afhankelijk van|ten opzichte van|ergens last van hebben|dat lossen we wel op|ergens tegen kunnen|ergens niet tegen kunnen|ergens verstand van hebben|het uitmaken|is het het geld waard?|je aan de regels houden|zich ergens aan houden|overstappen naar|met z'n tweeën|dat valt reuze mee
beter laat dan nooit|tijd is geld|dat slaat nergens op|aan de slag|zand erover|kop op!|het is een kwestie van tijd|je kunt niet alles hebben|eind goed, al goed|het zit in de familie
goedenacht|excuseer mij|lekker weertje, hè?|ik poets mijn tanden|ik ga stofzuigen|kunt u mij terugbellen?|stuur me een appje|beterschap!|ik heb keelpijn|ik heb rugpijn|waar is de pinautomaat?|mijn pinpas werkt niet|stuur me een tikkie|mogen wij de menukaart?|waar is de paskamer?|ik heb een sollicitatiegesprek|ik ben gestrest|het vriest`,
  m: `het staatsbezoek|het kerstdiner|de nieuwslezer|de jaarwisseling|afsteken|het verzorgingshuis|samenvatten|de stroomstoring|het liefdesverdriet|de boormachine|de kerstmarkt|het kraampje|gierig|terugblikken|aansteken|vervuilen|luchtig|het prijskaartje (prijskaartjes)|de voedselbank|de prikkel (prikkels)|de capuchon|de voorouder (voorouders)|rijmen (op)|jeuken|behangen|de fooi|het litteken|levensgevaarlijk|de zwembroek|verslechteren|roeren|het roofdier (roofdieren)|meezingen|spotgoedkoop|van jongs af aan|terugblikken op|doordeweeks
ik ben verdwaald|ik heb astma|ik heb diabetes|ik heb diarree|hij is bewusteloos|een gevulde koek|ik zoek een parkeergarage|is er een rondleiding?|wat zijn de bezienswaardigheden?|waar is het vvv-kantoor?|hoeveel kost een postzegel naar engeland?|drie keer zoenen|ik ben buitengesloten|gecondoleerd|wat is de specialiteit van het huis?|ik neem de biefstuk|ik wil graag naar de molens|de kraan lekt|ik moet de loodgieter bellen|op de valreep|een tegenvaller|appeltje eitje`,
  r: `achter slot en grendel|'m peren|aan elkaar gewaagd zijn|hoge ogen gooien|waren de andere namen op?|een graag geziene gast
wie zwijgt, stemt toe|gedeelde smart is halve smart|eigen haard is goud waard|dat is koren op mijn molen|het is lood om oud ijzer|boter bij de vis|er is geen peil op te trekken|dat is chinees voor mij|zo gek als een deur|het is een hele toer|met de franse slag
ik ben allergisch voor penicilline|waar is de fietsenstalling?|heeft u een garantiebewijs?|heeft u een stadsplattegrond?|is er een audiotour?|ik wil een aangetekende brief versturen|wat is de wisselkoers?|ik wil graag een afspraak voor een bezichtiging|de kaasmarkt in alkmaar|het is een kringverjaardag|laten we een toost uitbrengen|zalig kerstfeest|poffertjes met poedersuiker|een haring met uitjes|het onweert|het is mistig|poeh`
})) for (const x of t.split(/[|\n]/)) FREQ_FIX.set(x, lv);

let freqLv = null;
function freqWord(w) {
  if (!freqLv) { freqLv = new Map(); for (const x of FREQ_LESS.split(' ')) freqLv.set(x, 1); for (const x of FREQ_COMMON.split(' ')) freqLv.set(x, 0); }
  if (w.length < 2) return 0;
  if (freqLv.has(w)) return freqLv.get(w);
  const parts = w.split(/['-]/);
  return parts.length > 1 ? Math.max(...parts.map(freqWord)) : 2;
}
// kind: 'word', 'idiom' (also sayings) or 'phrase' (phrasebook)
function freqTier(nl, kind) {
  const key = nl.toLowerCase().replace(/’/g, "'"), fix = FREQ_FIX.get(key); if (fix) return fix;
  let lv = Math.max(0, ...(key.replace(/\([^)]*\)/g, ' ').match(/[a-zà-ÿ]+(?:['-][a-zà-ÿ]+)*/g) || []).map(freqWord));
  if (kind === 'phrase') lv = Math.max(0, lv - 1);
  if (kind === 'idiom') lv = Math.max(1, lv);
  return 'cmr'[lv];
}
