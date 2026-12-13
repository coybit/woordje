'use strict';
/* The passive chapter. One idea: put the thing that undergoes the action first, use worden, and send the participle to the end.
   Six steps, each with build steps, grouped examples, a "Watch out" list and its own quiz.
   Markup in sentences: [wordt] = highlighted in the step's colour, {door mijn opa} = highlighted as the doer.
   Reuses erLine, erEx and erWrong from er.js. */

const PV_STEPS = [
  { id: 'now', n: 1, name: 'Being done now', gist: 'wordt + participle', key: 'Het [wordt] [gemaakt].', lv: 'A2',
    t: 'Something is being done: wordt + participle',
    idea: 'An active sentence says who does something. A passive sentence is about what happens to something. Make the thing the subject, use worden, and send the participle to the very end. Who does it? Often nobody knows or cares, so you leave it out.',
    build: [['De bakker bakt het brood elke ochtend.', 'Het brood [wordt] elke ochtend [gebakken].', 'Het brood becomes the subject. Worden takes the verb slot, the participle goes to the end.'],
      ['Ze repareren mijn fiets.', 'Mijn fiets [wordt] [gerepareerd].', 'Who repairs it does not matter, so nobody is named.']],
    forms: [['ik word', 'I am being …'], ['jij wordt', 'you are being … (word je?)'], ['u wordt', 'you are being … (polite)'], ['hij / zij / het wordt', 'he / she / it is being …'], ['wij / jullie / zij worden', 'we / you / they are being …']],
    formsNote: 'Same spelling rule as every verb: ik word, jij wordt, but word je? when je comes after the verb. U always takes wordt.',
    groups: [
      { h: 'Everyday life', lv: 'A2', ex: [
        ['Het afval [wordt] op dinsdag [opgehaald].', 'The rubbish is collected on Tuesday.'],
        ['Mijn fiets [wordt] vandaag [gerepareerd].', 'My bike is being repaired today.'],
        ['[Wordt] u al [geholpen]?', 'Are you being helped? (in a shop)'],
        ['Ik [word] om zes uur [opgehaald].', "I'm being picked up at six."],
        ['De ramen [worden] elke maand [gelapt].', 'The windows are cleaned every month.'],
        ['In België [wordt] ook Nederlands [gesproken].', 'Dutch is spoken in Belgium too.']] },
      { h: 'Questions and the verb at the end', lv: 'A2', note: 'Questions: worden comes first or after the question word. After dat, of, als, wanneer…: both verbs go to the end, usually participle + worden.', ex: [
        ['Wanneer [wordt] het pakket [bezorgd]?', 'When will the package be delivered?'],
        ['[Word] je morgen [opgehaald]?', 'Are you being picked up tomorrow?'],
        ['Ik weet niet wanneer het pakket [bezorgd] [wordt].', "I don't know when the package is being delivered."],
        ['Weet je of de vergadering [verplaatst] [wordt]?', 'Do you know if the meeting is being moved?']] },
      { h: 'Useful questions', lv: 'A2', ex: [
        ['Hoe [wordt] dit woord [uitgesproken]?', 'How is this word pronounced?'],
        ['Hoe [wordt] dat [geschreven]?', 'How is that spelled?'],
        ['Hoe [wordt] dit [gebruikt]?', 'How is this used?'],
        ['[Wordt] het ontbijt ook [geserveerd]?', 'Is breakfast served too?'],
        ['Wanneer [word] ik [teruggebeld]?', 'When will I be called back?']] },
      { h: 'Work, home and the news', lv: 'A2', ex: [
        ['Je [wordt] om negen uur [verwacht].', "You're expected at nine."],
        ['Het salaris [wordt] aan het eind van de maand [betaald].', 'The salary is paid at the end of the month.'],
        ['De vergadering [wordt] naar donderdag [verplaatst].', 'The meeting is being moved to Thursday.'],
        ['Ons huis [wordt] [verbouwd].', 'Our house is being renovated.'],
        ['De baby [wordt] elke drie uur [gevoed].', 'The baby is fed every three hours.'],
        ['De weg [wordt] morgen [afgesloten].', 'The road will be closed tomorrow.'],
        ['In oktober [worden] de klokken een uur [teruggezet].', 'In October the clocks go back an hour.']] }],
    wrong: [['Mijn fiets wordt repareren.', 'Mijn fiets wordt gerepareerd.', 'The passive always needs the participle (ge-…-d/t), not the infinitive.'],
      ['Het huis wordt gebouwt.', 'Het huis wordt gebouwd.', 'Participle spelling: bouwen → gebouwd (d, because bouw is not in \'t kofschip).'],
      ['Word u al geholpen?', 'Wordt u al geholpen?', 'U always takes the -t: u wordt, wordt u.'],
      ['Het wordt gemaakt elke dag.', 'Het wordt elke dag gemaakt.', 'The participle goes to the end, after time and place.']],
    tip: 'Worden on its own means "to become": Ik word moe. Worden + participle is the passive: Ik word gebeld. More on that below.' },

  { id: 'past', n: 2, name: 'Was done', gist: 'werd + participle', key: 'Het [werd] [gemaakt].', lv: 'A2',
    t: 'It was done: werd / werden + participle',
    idea: 'For the past, simply put worden in the past: werd (one thing), werden (more things). The participle stays at the end. You hear this most in stories, news and history.',
    build: [['Iemand stal gisteren mijn fiets.', 'Mijn fiets [werd] gisteren [gestolen].', 'One bike → werd.'],
      ['Ze bouwden deze huizen in 1920.', 'Deze huizen [werden] in 1920 [gebouwd].', 'More houses → werden.']],
    forms: [['ik / jij / hij / zij / het werd', 'I / you / he / she / it was …'], ['wij / jullie / zij werden', 'we / you / they were …']],
    formsNote: 'Only two forms: werd and werden.',
    groups: [
      { h: 'Stories and news', lv: 'A2', ex: [
        ['Mijn fiets [werd] gisteren [gestolen].', 'My bike was stolen yesterday.'],
        ['We [werden] heel hartelijk [ontvangen].', 'We were given a very warm welcome.'],
        ['Hij [werd] door zijn baas [ontslagen].', 'He was fired by his boss.'],
        ['De kinderen [werden] om drie uur [opgehaald].', 'The children were picked up at three.'],
        ['De wedstrijd [werd] [afgelast] door de regen.', 'The match was cancelled because of the rain.']] },
      { h: 'History', lv: 'B1', ex: [
        ['De Nachtwacht [werd] in 1642 [geschilderd].', 'The Night Watch was painted in 1642.'],
        ['De Afsluitdijk [werd] in 1932 [voltooid].', 'The Afsluitdijk was completed in 1932.'],
        ['Deze kerk [werd] in de middeleeuwen [gebouwd].', 'This church was built in the Middle Ages.']] },
      { h: 'Daily life', lv: 'A2', ex: [
        ['Ik [werd] om zeven uur [gewekt].', 'I was woken at seven.'],
        ['Ik [werd] gisteren door mijn baas [gebeld].', 'My boss called me yesterday.'],
        ['Het pakket [werd] bij de buren [afgeleverd].', 'The package was delivered to the neighbours.'],
        ['Ze [werd] met de ambulance naar het ziekenhuis [gebracht].', 'She was taken to hospital by ambulance.'],
        ['Het concert [werd] op het laatste moment [afgezegd].', 'The concert was cancelled at the last minute.'],
        ['Het huis [werd] binnen een week [verkocht].', 'The house was sold within a week.']] },
      { h: 'More history', lv: 'B1', ex: [
        ['Anne Frank [werd] in 1929 in Frankfurt [geboren].', 'Anne Frank was born in Frankfurt in 1929.'],
        ['Amsterdam [werd] in 1275 voor het eerst [genoemd].', 'Amsterdam was first mentioned in 1275.'],
        ['De euro [werd] in 2002 [ingevoerd].', 'The euro was introduced in 2002.']] }],
    wrong: [['Mijn fiets wordt gisteren gestolen.', 'Mijn fiets werd gisteren gestolen.', 'Gisteren is the past: wordt → werd.'],
      ['De huizen werd in 1920 gebouwd.', 'De huizen werden in 1920 gebouwd.', 'More than one: werden.'],
      ['Ik werd wakker gemaakt geworden.', 'Ik werd wakker gemaakt.', 'One form of worden is enough.']],
    tip: 'In everyday talk, Dutch often uses "is + participle" for one finished event: Mijn fiets is gestolen! Werd sounds more like a story. That is step 3.' },

  { id: 'done', n: 3, name: 'Has been done', gist: 'is + participle', key: 'Het [is] [gemaakt].', lv: 'B1',
    t: 'It has been done: is / zijn + participle',
    idea: 'For a finished action, Dutch uses zijn, not worden: het is gemaakt. The extra "geworden" is almost always dropped. This form also describes a result you can see now: de winkel is gesloten (it is shut).',
    build: [['*Het huis is gebouwd geworden.', 'Het huis [is] in 1920 [gebouwd].', 'Drop geworden. Is + participle is all you need.'],
      ['Iemand heeft het al betaald.', 'Het [is] al [betaald].', 'Heeft (active) becomes is (passive).']],
    groups: [
      { h: 'Everyday: is + participle', lv: 'A2', ex: [
        ['Help, mijn fiets [is] [gestolen]!', 'Help, my bike has been stolen!'],
        ['Ik [ben] in 1990 [geboren].', 'I was born in 1990.'],
        ['Waar [ben] je [geboren]?', 'Where were you born?'],
        ['Het [is] al [betaald].', 'It has already been paid.'],
        ['Je [bent] [uitgenodigd]!', "You're invited!"],
        ['Het pakket [is] [bezorgd].', 'The package has been delivered.'],
        ['Het concert [is] [uitverkocht].', 'The concert is sold out.']] },
      { h: 'Being done or done? wordt vs is', lv: 'B1', note: 'Wordt = the action is happening. Is = it is finished, you see the result.', ex: [
        ['De winkel [wordt] om zes uur [gesloten].', 'The shop closes at six. (someone closes it then)'],
        ['De winkel [is] [gesloten].', 'The shop is closed. (it is shut now)'],
        ['Het eten [wordt] [klaargemaakt].', 'The food is being prepared.'],
        ['Het eten [is] [klaargemaakt].', 'The food has been prepared. (it is ready)']] },
      { h: 'Had been: was + participle', lv: 'B1', ex: [
        ['Toen we aankwamen, [was] alles al [opgeruimd].', 'When we arrived, everything had already been tidied up.'],
        ['De kaartjes [waren] al [verkocht].', 'The tickets had already been sold.']] },
      { h: 'Problems and bad news', lv: 'A2', ex: [
        ['Mijn portemonnee [is] [gestolen].', 'My wallet has been stolen.'],
        ['Mijn vlucht [is] [geannuleerd].', 'My flight has been cancelled.'],
        ['De trein [is] [vertraagd].', 'The train has been delayed.'],
        ['Hij [is] [ontslagen].', "He's been fired."],
        ['Ik [ben] [beroofd]!', "I've been robbed!"]] },
      { h: 'Is it done yet?', lv: 'A2', ex: [
        ['[Is] de rekening al [betaald]?', 'Has the bill been paid yet?'],
        ['[Is] alles [geregeld]?', 'Is everything sorted?'],
        ['[Ben] je al [geholpen]?', 'Have you been helped yet?'],
        ['De kamer [is] al [schoongemaakt].', 'The room has already been cleaned.'],
        ['Mijn fiets [is] eindelijk [gerepareerd].', 'My bike has finally been repaired.'],
        ['Het huis [is] [verkocht]!', 'The house has been sold!']] }],
    wrong: [['Het is gestolen geworden.', 'Het is gestolen.', 'Geworden is dropped in everyday Dutch.'],
      ['Ik heb geboren in 1990.', 'Ik ben in 1990 geboren.', 'Geboren is passive: always with zijn.'],
      ['Ik heb gebeld. (meaning: someone called me)', 'Ik ben gebeld.', 'Ik heb gebeld = I made the call. Ik ben gebeld = I received a call.'],
      ['Ik word geboren in 1990.', 'Ik ben in 1990 geboren.', 'For your own birth, use ben geboren. Werd geboren is for history and stories.']],
    tip: 'Heb or ben? Heb + participle: you did it. Ben + participle (of a verb that takes an object): it was done to you. Ik heb gebeld / ik ben gebeld.' },

  { id: 'door', n: 4, name: 'Who did it', gist: 'door = by', key: 'Het is {door haar} [gemaakt].', lv: 'A2',
    t: 'Who did it? Add door',
    idea: 'Usually the doer is left out. If you do want to say who did it, use door (by). It sits in the middle, before the participle. In speech you can also put it after the participle.',
    build: [['Mijn opa heeft dit huis gebouwd.', 'Dit huis [is] {door mijn opa} [gebouwd].', 'The doer moves into a door-phrase.'],
      ['De politie arresteerde de dief.', 'De dief [werd] {door de politie} [gearresteerd].', 'Same tense, same meaning, different focus.']],
    groups: [
      { h: 'Naming the doer', lv: 'A2', ex: [
        ['De taart [is] {door mijn zoon} [gebakken].', 'The cake was baked by my son.'],
        ['Ik [werd] {door een hond} [gebeten].', 'I was bitten by a dog.'],
        ['Dit liedje [wordt] {door iedereen} [gezongen].', 'Everyone sings this song.'],
        ['Ik [ben] {door een aardige mevrouw} [geholpen].', 'A kind lady helped me.'],
        ['De brief [is] [geschreven] {door de burgemeester}.', 'The letter was written by the mayor. (door after the participle, also fine)']] },
      { h: 'Asking who', lv: 'A2', ex: [
        ['{Door wie} [is] dit [gemaakt]?', 'Who made this?'],
        ['{Door wie} [word] je [opgehaald]?', 'Who is picking you up?']] },
      { h: 'Door, van or met?', lv: 'B1', note: 'Door = by a person or cause. Van = made of a material. Met = with a tool.', ex: [
        ['De tafel is {door} mijn vader gemaakt.', 'The table was made by my father.'],
        ['De tafel is {van} hout gemaakt.', 'The table is made of wood.'],
        ['De tafel is {met} de hand gemaakt.', 'The table was made by hand (with the hand).']] },
      { h: 'News, sport and history', lv: 'B1', ex: [
        ['Het schilderij [werd] {door Rembrandt} [geschilderd].', 'The painting was painted by Rembrandt.'],
        ['Het ongeluk [werd] {door een dronken bestuurder} [veroorzaakt].', 'The accident was caused by a drunk driver.'],
        ['De wet [is] {door de Tweede Kamer} [aangenomen].', 'The law has been passed by parliament.'],
        ['De wedstrijd [werd] {door Ajax} [gewonnen].', 'The match was won by Ajax.']] },
      { h: 'Door = because of', lv: 'B1', note: 'Door can also name a cause, not a person: through, because of.', ex: [
        ['Het huis [werd] {door brand} [verwoest].', 'The house was destroyed by fire.'],
        ['De weg [is] {door de storm} [geblokkeerd].', 'The road has been blocked by the storm.'],
        ['Ik [werd] wakker [gemaakt] {door het lawaai}.', 'I was woken up by the noise.']] }],
    wrong: [['Het is gemaakt van mijn zus.', 'Het is door mijn zus gemaakt.', 'By a person = door. Van is for materials.'],
      ['Ik werd gebeten bij een hond.', 'Ik werd door een hond gebeten.', 'Bij never means "by" in a passive.'],
      ['Van wie is dit geschreven?', 'Door wie is dit geschreven?', 'Van wie is dit? = Whose is this?']],
    tip: 'Ask yourself whether the doer is new or important. If not, leave door out: that is the whole point of the passive.' },

  { id: 'er', n: 5, name: 'Nobody at all', gist: 'er wordt …', key: '[Er] [wordt] [gedanst].', lv: 'B1',
    t: 'Nobody at all: er wordt + participle',
    idea: 'Dutch can make a passive from an activity, even without a thing it is done to: er wordt gedanst = people are dancing. Er holds the first seat (Er job 1). If another word comes first, er usually drops out: hier wordt niet gerookt.',
    build: [['Mensen dansen de hele nacht.', '[Er] [wordt] de hele nacht [gedanst].', 'No object, no person: just the activity. Er takes the first seat.'],
      ['Mensen roken hier niet.', 'Hier [wordt] niet [gerookt].', 'Hier comes first, so er is not needed.'],
      ['Ze bouwen veel nieuwe huizen.', '[Er] [worden] veel nieuwe huizen [gebouwd].', 'A new subject after er: worden agrees with it (huizen → worden).']],
    groups: [
      { h: 'Signs, announcements, the doorbell', lv: 'B1', ex: [
        ['[Er] [wordt] [gebeld]!', "Someone's at the door!"],
        ['Hier [wordt] niet [gerookt].', 'No smoking here.'],
        ['[Er] [wordt] aan de weg [gewerkt].', 'Road works. (people are working on the road)'],
        ['[Er] [wordt] [gezegd] dat het gaat sneeuwen.', "They say it's going to snow."],
        ['[Er] [wordt] veel over [gepraat].', 'People talk about it a lot.']] },
      { h: 'In stories', lv: 'B1', ex: [
        ['Op het feest [werd] [er] veel [gelachen].', 'There was a lot of laughter at the party.'],
        ['[Er] [werd] hard [gewerkt].', 'People worked hard.'],
        ['[Er] [is] een fout [gemaakt].', 'A mistake has been made.'],
        ['[Er] [zijn] drie mensen [gearresteerd].', 'Three people have been arrested.']] },
      { h: 'Everyday er wordt', lv: 'B1', ex: [
        ['[Er] [wordt] op de deur [geklopt].', "Someone's knocking at the door."],
        ['[Er] [wordt] hier veel Engels [gesproken].', 'A lot of English is spoken here.'],
        ['[Er] [wordt] een nieuwe supermarkt [gebouwd].', 'A new supermarket is being built.'],
        ['[Er] [worden] vandaag geen pakketten [bezorgd].', 'No parcels are delivered today.'],
        ['[Er] [is] bij de buren [ingebroken].', "There's been a break-in at the neighbours'."],
        ['[Er] [wordt] nog naar een oplossing [gezocht].', "They're still looking for a solution."],
        ['Hier [wordt] alleen [gepind].', 'Card payments only here.']] }],
    wrong: [['Het wordt gedanst.', 'Er wordt gedanst.', 'The empty seat is er, not het.'],
      ['Er wordt veel huizen gebouwd.', 'Er worden veel huizen gebouwd.', 'Huizen is plural: worden.'],
      ['Hier er wordt niet gerookt.', 'Hier wordt niet gerookt.', 'Er never comes before the verb when another word is first.']],
    tip: 'Er wordt … is the Dutch way to say "people …", "there is …-ing" or "they say…" without naming anyone.' },

  { id: 'modal', n: 6, name: 'Must be done', gist: 'moet … worden', key: 'Het moet [gedaan] [worden].', lv: 'B1',
    t: 'Must be done, can be done: modal + participle + worden',
    idea: 'With moeten, kunnen, mogen or zullen, the modal takes the verb slot and worden goes to the end as an infinitive. Participle + worden and worden + participle are both correct; the first is more common.',
    build: [['Iemand moet de afwas doen.', 'De afwas moet [gedaan] [worden].', 'Moet in the verb slot; gedaan worden at the end.'],
      ['Ze kunnen je fiets niet repareren.', 'Je fiets kan niet [gerepareerd] [worden].', 'Niet comes before the two verbs at the end.']],
    groups: [
      { h: 'Must, can, may', lv: 'B1', ex: [
        ['Dit moet vandaag nog [gedaan] [worden].', 'This has to be done today.'],
        ['Kan dit [gerepareerd] [worden]?', 'Can this be repaired?'],
        ['Het formulier moet [ondertekend] [worden].', 'The form has to be signed.'],
        ['Dat mag niet [vergeten] [worden].', 'That must not be forgotten.'],
        ['[Er] moet nog veel [gedaan] [worden].', 'A lot still needs to be done.']] },
      { h: 'Will be done', lv: 'B1', note: 'For the future, Dutch usually just uses the present: het wordt morgen bezorgd. Zal … worden sounds formal.', ex: [
        ['Het pakket [wordt] morgen [bezorgd].', 'The package will be delivered tomorrow.'],
        ['De nieuwe brug zal in 2030 [geopend] [worden].', 'The new bridge will be opened in 2030. (formal)']] },
      { h: 'After dat, of, omdat…', lv: 'B2', note: 'In a subclause all verbs go to the end.', ex: [
        ['Ik hoop dat het pakket morgen [bezorgd] [wordt].', 'I hope the package is delivered tomorrow.'],
        ['Hij zegt dat zijn fiets [gestolen] [is].', 'He says his bike has been stolen.'],
        ['Ik weet niet of het nog [gerepareerd] kan [worden].', "I don't know if it can still be repaired."],
        ['Je moet buiten roken, omdat hier niet [gerookt] mag [worden].', "You have to smoke outside, because smoking isn't allowed here."]] },
      { h: 'Home, rules and work', lv: 'B1', ex: [
        ['Het gras moet [gemaaid] [worden].', 'The lawn needs mowing.'],
        ['Dit kan niet in de machine [gewassen] [worden].', "This can't go in the washing machine."],
        ['Hier mag niet [geparkeerd] [worden].', 'No parking here.'],
        ['Mag hier [gefotografeerd] [worden]?', 'Is photography allowed here?'],
        ['Kan er met pin [betaald] [worden]?', 'Can you pay by card?'],
        ['Dat moet nog [besproken] [worden].', 'That still needs to be discussed.'],
        ['De afspraak kan helaas niet [verzet] [worden].', "Unfortunately the appointment can't be moved."]] }],
    wrong: [['Het moet wordt gedaan.', 'Het moet gedaan worden.', 'After a modal, worden stays an infinitive at the end.'],
      ['Het kan worden niet gerepareerd.', 'Het kan niet gerepareerd worden.', 'Niet comes before the verbs at the end.'],
      ['Ik hoop dat het pakket wordt morgen bezorgd.', 'Ik hoop dat het pakket morgen bezorgd wordt.', 'After dat, the verbs go to the end.']],
    tip: 'Moet gedaan worden or moet worden gedaan? Both are right. Pick one and use it: gedaan worden is what you will hear most.' }
];

const PV_FORMS = [
  ['Het huis [wordt] [gebouwd].', 'is being built · present'],
  ['Het huis [werd] [gebouwd].', 'was built · past'],
  ['Het huis [is] [gebouwd].', 'has been built · perfect'],
  ['Het huis [was] [gebouwd].', 'had been built · past perfect'],
  ['Het huis moet [gebouwd] [worden].', 'must be built · with a modal'],
  ['Het huis zal [gebouwd] [worden].', 'will be built · future (formal)']
];
const PV_BECOME = [
  ['Ik [word] moe.', "I'm getting tired. (become + adjective)"],
  ['Ik [word] [gebeld].', "I'm being called. (passive)"],
  ['Hij [werd] boos.', 'He got angry. (become)'],
  ['Hij [werd] [ontslagen].', 'He was fired. (passive)'],
  ['Ze [wordt] dokter.', "She's going to be a doctor. (become + noun)"],
  ['Het [wordt] koud.', "It's getting cold. (become)"],
  ['Wat wil je later [worden]?', 'What do you want to be when you grow up? (become)'],
  ['Het [wordt] beter.', "It's getting better. (become)"],
  ['Het [wordt] [verbeterd].', "It's being improved. (passive)"]
];
const PV_ALT = [
  ['Hier [wordt] een nieuwe brug [gebouwd].', '{Ze} bouwen hier een nieuwe brug.', 'They are building a new bridge here.'],
  ['Hier mag niet [gerookt] [worden].', '{Je} mag hier niet roken.', "You can't smoke here."],
  ['[Er] [wordt] [gezegd] dat hij vertrekt.', '{Ze} zeggen dat hij vertrekt.', "They say he's leaving."],
  ['In Nederland [wordt] veel [gefietst].', 'In Nederland fietsen {mensen} veel.', 'People cycle a lot in the Netherlands.'],
  ['De winkel [wordt] om zes uur [gesloten].', '{Ze} sluiten de winkel om zes uur.', 'The shop closes at six.'],
  ['Hoe [wordt] dit [uitgesproken]?', 'Hoe spreek {je} dit uit?', 'How do you pronounce this?'],
  ['[Er] [wordt] [aangenomen] dat …', '{Men} neemt aan dat …', 'It is assumed that … (men: formal, written)']
];
const PV_FIXED = [
  ['[Wordt] u al [geholpen]?', 'Are you being helped? (shops, cafés)'],
  ['[Er] [wordt] [gebeld].', "Someone's at the door."],
  ['Ik [ben] in … [geboren].', 'I was born in …'],
  ['Je [wordt] [bedankt]!', 'Thanks a lot! (also ironic)'],
  ['Het [is] [uitverkocht].', "It's sold out."],
  ['Het [is] al [geregeld].', "It's already sorted."],
  ['U [wordt] [verzocht] …', 'You are kindly requested to … (formal signs and announcements)'],
  ['Hier [wordt] alleen [gepind].', 'Card payments only.'],
  ['Dat [wordt] [gewaardeerd].', "That's appreciated."],
  ['Ik [word] [geleefd].', "I'm being run ragged. (life is too busy; colloquial)"],
  ['[Gesloten] · [Geopend] · [Verboden] te roken', 'Closed · Open · No smoking (signs: just the participle)']
];

function pvGo(id) { const el = document.getElementById('pv-' + id); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }

function renderPv(focus) {
  const box = $('#gPv'); if (!box) return; box.textContent = '';

  // 1. The big picture
  const hero = mtEl('section', 'gcard');
  hero.append(mtEl('h3', null, 'The passive in one idea'),
    mtEl('p', 'grule', 'Use the passive when what happens matters more than who does it. The thing comes first, worden takes the verb slot, and the participle goes to the end. Learn it in six small steps.'));
  hero.append(gBlocks('the thing:S|worden:V|time, place…:X|participle:E', true));
  hero.append(gExample('Het brood:S|wordt:V|elke ochtend:T|gebakken:E', 'The bread is baked every morning.'));
  const tiles = mtEl('div', 'ertiles');
  for (const s of PV_STEPS) {
    const t = mtEl('button', 'ertile j' + s.n); t.onclick = () => pvGo(s.id);
    t.append(mtEl('span', 'n', 'Step ' + s.n), mtEl('b', null, s.name), erLine(s.key, s.n), mtEl('small', null, s.gist));
    tiles.append(t);
  }
  hero.append(tiles);
  hero.append(mtEl('h4', 'ersub', 'Every tense at a glance'));
  for (const [nl, en] of PV_FORMS) hero.append(erEx(nl, en, 1));
  hero.append(mtEl('p', 'gtip', 'Wordt = it is happening. Is = it is done. That one difference solves most passive questions.'));
  const qb = mtEl('button', 'btn primary', 'Mixed quiz · all steps'); qb.onclick = () => lkStart('pv');
  hero.append(qb);
  box.append(hero);

  // 2. One card per step
  for (const s of PV_STEPS) {
    const c = mtEl('section', 'gcard erjob j' + s.n); c.id = 'pv-' + s.id;
    const h = mtEl('div', 'erjobhead'); h.append(mtEl('span', 'ernum', String(s.n)));
    const h3 = mtEl('h3', null, s.t); h3.style.margin = '0'; h3.append(lvlTag(s.lv)); h.append(h3);
    c.append(h, mtEl('p', 'grule', s.idea));
    c.append(mtEl('h4', 'ersub', 'How to build it'));
    for (const [from, to, note] of s.build) {
      const b = mtEl('div', 'erbuild'), bad = from[0] === '*';
      b.append(mtEl('div', 'from' + (bad ? ' bad' : ''), bad ? from.slice(1) : from), mtEl('div', 'to'));
      b.lastChild.append(erLine(to, s.n));
      if (note) b.append(mtEl('small', null, note));
      c.append(b);
    }
    if (s.forms) {
      c.append(mtEl('h4', 'ersub', 'The forms'));
      const grid = mtEl('div', 'lkwords');
      for (const [nl, en] of s.forms) { const w = mtEl('button', 'lkw'); w.append(mtEl('b', null, nl), mtEl('span', null, en)); w.setAttribute('aria-label', 'Hear ' + nl); w.onclick = () => speakNl(nl.replace(/ \/ /g, ', ')); grid.append(w); }
      c.append(grid, mtEl('p', 'grule ersmall', s.formsNote));
    }
    for (const g of s.groups) {
      const sh = mtEl('h4', 'ersub', g.h); sh.append(lvlTag(g.lv)); c.append(sh);
      if (g.note) c.append(mtEl('p', 'grule ersmall', g.note));
      for (const [nl, en] of g.ex) c.append(erEx(nl, en, s.n));
    }
    c.append(erWrong(s.wrong));
    if (s.tip) c.append(mtEl('p', 'gtip', s.tip));
    const pb = mtEl('button', 'btn erpractice', 'Practise step ' + s.n); pb.onclick = () => lkStart('pv', s.id);
    c.append(pb);
    box.append(c);
  }

  // 3. Worden: become or passive?
  const bc = mtEl('section', 'gcard'); bc.id = 'pv-become';
  const bh = mtEl('h3', null, 'Worden: "become" or passive?'); bh.append(lvlTag('A2')); bc.append(bh);
  bc.append(mtEl('p', 'grule', 'Worden has two jobs. With an adjective or a noun it means "become, get". With a participle it makes the passive. Look at the word at the end.'));
  for (const [nl, en] of PV_BECOME) bc.append(erEx(nl, en, 2));
  box.append(bc);

  // 4. How people really say it
  const al = mtEl('section', 'gcard'); al.id = 'pv-alt';
  const ah = mtEl('h3', null, 'Passive or not? How people really say it'); ah.append(lvlTag('B1')); al.append(ah);
  al.append(mtEl('p', 'grule', 'In conversation, Dutch speakers often avoid the passive and use ze (they), je (you), mensen (people) or, in formal writing, men (one). Both versions below mean the same thing.'));
  for (const [pv, act, en] of PV_ALT) {
    const row = mtEl('div', 'erbuild');
    row.append(erLine(pv, 3), mtEl('div', 'to')); row.lastChild.append(erLine(act, 3)); row.append(mtEl('small', null, en));
    al.append(row);
  }
  al.append(mtEl('p', 'gtip', 'Writing an email, a report or the news? Use the passive. Chatting with a friend? Ze and je sound more natural.'));
  box.append(al);

  // 5. Everyday phrases
  const fx = mtEl('section', 'gcard j5'); fx.id = 'pv-fixed';
  const fh = mtEl('h3', null, 'Everyday passive phrases'); fh.append(lvlTag('A2')); fx.append(fh);
  fx.append(mtEl('p', 'grule', 'You will hear and see these every day. Learn them as blocks.'));
  for (const [nl, en] of PV_FIXED) fx.append(erEx(nl, en, 5));
  box.append(fx);

  if (focus) requestAnimationFrame(() => { const el = document.getElementById('pv-' + focus); if (el) el.scrollIntoView({ block: 'start' }); });
}

/* ---- Passive quiz. j = step: now, past, done, door, er, modal ---- */
const PV_LV = { now: 'A2', past: 'A2', door: 'A2', done: 'B1', er: 'B1', modal: 'B1' };
const PVQ = [
  // Step 1: wordt + participle
  { j: 'now', g: 'Mijn fiets ___ vandaag gerepareerd.', ok: 'wordt', o: ['word', 'worden'], en: 'My bike is being repaired today.', why: 'One bike (hij): wordt + participle.' },
  { j: 'now', g: 'De ramen ___ elke maand gelapt.', ok: 'worden', o: ['wordt', 'hebben'], en: 'The windows are cleaned every month.', why: 'Ramen is plural: worden.' },
  { j: 'now', g: 'Het afval wordt op dinsdag ___.', ok: 'opgehaald', o: ['ophalen', 'opgehaalt'], en: 'The rubbish is collected on Tuesday.', why: 'Passive = worden + participle. Ophalen → opgehaald.' },
  { j: 'now', g: '___ u al geholpen?', ok: 'Wordt', o: ['Word', 'Heeft'], en: 'Are you being helped?', why: 'U always takes wordt, also in questions.' },
  { j: 'now', g: 'Ik ___ om zes uur opgehaald.', ok: 'word', o: ['wordt', 'worden'], en: "I'm being picked up at six.", why: 'Ik word, no -t.' },
  { j: 'now', g: 'Het huis wordt ___.', ok: 'gebouwd', o: ['gebouwt', 'bouwen'], en: 'The house is being built.', why: 'Bouwen → gebouwd: w is not in \'t kofschip, so -d.' },
  { j: 'now', en: 'The house is being painted.', ok: 'Het huis wordt geschilderd.', o: ['Het huis wordt schilderen.', 'Het huis geschilderd wordt.'], why: 'Worden in the verb slot, the participle at the end.' },
  { j: 'now', en: "I'm being picked up at six.", ok: 'Ik word om zes uur opgehaald.', o: ['Ik wordt om zes uur opgehaald.', 'Ik word om zes uur ophalen.'], why: 'Ik word + participle at the end.' },
  { j: 'now', en: "I don't know when the package is coming.", ok: 'Ik weet niet wanneer het pakket bezorgd wordt.', o: ['Ik weet niet wanneer het pakket wordt bezorgd wordt.', 'Ik weet niet wanneer wordt het pakket bezorgd.'], why: 'After wanneer, both verbs go to the end.' },
  { j: 'now', en: 'The rubbish is collected on Monday.', start: 'Het afval', w: ['wordt', 'op maandag', 'opgehaald'], ok: ['wordt op maandag opgehaald'], why: 'Worden second, time in the middle, participle last.' },
  { j: 'now', en: 'Dutch is spoken here.', start: 'Hier', w: ['wordt', 'Nederlands', 'gesproken'], ok: ['wordt Nederlands gesproken'], why: 'Hier first, then the verb, then the subject, participle last.' },
  { j: 'now', en: 'My bike is being repaired today.', start: 'Mijn fiets', w: ['wordt', 'vandaag', 'gerepareerd'], ok: ['wordt vandaag gerepareerd'], why: 'Participle at the very end.' },
  // Step 2: werd / werden
  { j: 'past', g: 'Mijn fiets ___ gisteren gestolen.', ok: 'werd', o: ['wordt', 'word'], en: 'My bike was stolen yesterday.', why: 'Gisteren → past: werd.' },
  { j: 'past', g: 'De huizen ___ in 1920 gebouwd.', ok: 'werden', o: ['werd', 'wordt'], en: 'The houses were built in 1920.', why: 'Plural past: werden.' },
  { j: 'past', g: 'Hij werd door zijn baas ___.', ok: 'ontslagen', o: ['ontslaan', 'ontslaagd'], en: 'He was fired by his boss.', why: 'Ontslaan → ontslagen (irregular participle).' },
  { j: 'past', g: 'We ___ heel hartelijk ontvangen.', ok: 'werden', o: ['werd', 'worden'], en: 'We were given a very warm welcome.', why: 'We + past: werden.' },
  { j: 'past', en: 'The letter was sent last week.', ok: 'De brief werd vorige week verstuurd.', o: ['De brief wordt vorige week verstuurd.', 'De brief werd vorige week versturen.'], why: 'Past: werd + participle.' },
  { j: 'past', en: 'The children were picked up at three.', ok: 'De kinderen werden om drie uur opgehaald.', o: ['De kinderen werd om drie uur opgehaald.', 'De kinderen werden om drie uur ophalen.'], why: 'Kinderen is plural: werden + participle.' },
  { j: 'past', en: 'The Night Watch was painted in 1642.', start: 'De Nachtwacht', w: ['werd', 'in 1642', 'geschilderd'], ok: ['werd in 1642 geschilderd'], why: 'Werd second, participle last.' },
  { j: 'past', en: 'We were invited by the neighbours.', start: 'We', w: ['werden', 'door de buren', 'uitgenodigd'], ok: ['werden door de buren uitgenodigd', 'werden uitgenodigd door de buren'], why: 'Werden + door … + participle.' },
  // Step 3: is + participle
  { j: 'done', g: 'Help! Mijn fiets ___ gestolen!', ok: 'is', o: ['heeft', 'word'], en: 'Help! My bike has been stolen!', why: 'Finished passive: is + participle.' },
  { j: 'done', g: 'Ik ___ in 1990 geboren.', ok: 'ben', o: ['heb', 'word'], en: 'I was born in 1990.', why: 'Geboren always goes with zijn: ik ben geboren.' },
  { j: 'done', g: 'Het is al ___.', ok: 'betaald', o: ['betaald geworden', 'betalen'], en: 'It has already been paid.', why: 'Is + participle. Geworden is dropped.' },
  { j: 'done', g: 'De winkel ___ gesloten. Kom morgen maar terug.', ok: 'is', o: ['heeft', 'word'], en: 'The shop is closed. Just come back tomorrow.', why: 'A result you see now: is gesloten.' },
  { j: 'done', g: 'Ik ___ gisteren door de dokter gebeld.', ok: 'ben', o: ['heb', 'word'], en: 'The doctor called me yesterday.', why: 'Someone called you: ik ben gebeld. Ik heb gebeld = you made the call.' },
  { j: 'done', g: 'Toen we aankwamen, ___ alles al opgeruimd.', ok: 'was', o: ['is', 'heeft'], en: 'When we arrived, everything had already been tidied up.', why: 'Had been = was + participle.' },
  { j: 'done', en: 'My bike has been stolen.', ok: 'Mijn fiets is gestolen.', o: ['Mijn fiets is gestolen geworden.', 'Mijn fiets heeft gestolen.'], why: 'Is + participle, without geworden.' },
  { j: 'done', en: 'Someone called me (I got a call).', ok: 'Ik ben gebeld.', o: ['Ik heb gebeld.', 'Ik ben gebeld geworden.'], why: 'Ben gebeld = I was called. Heb gebeld = I called.' },
  { j: 'done', en: 'The door is shut.', ok: 'De deur is gesloten.', o: ['De deur wordt gesloten.', 'De deur heeft gesloten.'], why: 'A state you see now: is. Wordt gesloten = someone is shutting it.' },
  { j: 'done', en: 'The package has already been delivered.', start: 'Het pakket', w: ['is', 'al', 'bezorgd'], ok: ['is al bezorgd'], why: 'Is second, participle last.' },
  { j: 'done', en: "You're invited to my party.", start: 'Je', w: ['bent', 'uitgenodigd', 'voor mijn feest'], ok: ['bent voor mijn feest uitgenodigd', 'bent uitgenodigd voor mijn feest'], why: 'Bent + participle; voor mijn feest can go before or after it.' },
  // Step 4: door
  { j: 'door', g: 'Dit huis is ___ mijn opa gebouwd.', ok: 'door', o: ['van', 'bij'], en: 'This house was built by my grandpa.', why: 'By a person = door.' },
  { j: 'door', g: 'De tafel is ___ hout gemaakt.', ok: 'van', o: ['door', 'bij'], en: 'The table is made of wood.', why: 'A material = van. A person = door.' },
  { j: 'door', g: '___ wie is dit geschreven?', ok: 'Door', o: ['Van', 'Bij'], en: 'Who wrote this?', why: 'Door wie = by whom. Van wie = whose.' },
  { j: 'door', g: 'Ik werd ___ een hond gebeten.', ok: 'door', o: ['van', 'met'], en: 'I was bitten by a dog.', why: 'The doer: door.' },
  { j: 'door', en: 'The cake was baked by my son.', ok: 'De taart is door mijn zoon gebakken.', o: ['De taart is van mijn zoon gebakken.', 'De taart is gebakken bij mijn zoon.'], why: 'Door + the doer, before the participle.' },
  { j: 'door', en: 'The thief was arrested by the police.', ok: 'De dief werd door de politie gearresteerd.', o: ['De dief werd door de politie arresteren.', 'De dief door de politie werd gearresteerd.'], why: 'Werd second, door … in the middle, participle last.' },
  { j: 'door', en: 'Everyone sings this song.', start: 'Dit liedje', w: ['wordt', 'door iedereen', 'gezongen'], ok: ['wordt door iedereen gezongen', 'wordt gezongen door iedereen'], why: 'Door iedereen usually before the participle; after it is fine in speech.' },
  { j: 'door', en: 'A kind lady helped me.', start: 'Ik', w: ['ben', 'door een aardige mevrouw', 'geholpen'], ok: ['ben door een aardige mevrouw geholpen', 'ben geholpen door een aardige mevrouw'], why: 'Ben + door … + participle.' },
  // Step 5: er wordt
  { j: 'er', g: '___ wordt gebeld!', ok: 'Er', o: ['Het', 'Men'], en: "Someone's at the door!", why: 'Nobody named: er holds the first seat.' },
  { j: 'er', g: 'Hier ___ niet gerookt.', ok: 'wordt', o: ['worden', 'heeft'], en: 'No smoking here.', why: 'No subject: always wordt (singular).' },
  { j: 'er', g: 'Er ___ veel nieuwe huizen gebouwd.', ok: 'worden', o: ['wordt', 'word'], en: 'Lots of new houses are being built.', why: 'The real subject is huizen (plural): worden.' },
  { j: 'er', g: 'Op het feest werd ___ veel gelachen.', ok: 'er', o: ['het', 'men'], en: 'There was a lot of laughter at the party.', why: 'Er stays, just behind the verb.' },
  { j: 'er', g: 'Er ___ hard gewerkt.', ok: 'werd', o: ['werden', 'werkte'], en: 'People worked hard.', why: 'Past, no plural subject: werd.' },
  { j: 'er', en: 'People are dancing.', ok: 'Er wordt gedanst.', o: ['Het wordt gedanst.', 'Er dansen.'], why: 'Er + wordt + participle.' },
  { j: 'er', en: 'No smoking here.', ok: 'Hier wordt niet gerookt.', o: ['Hier er wordt niet gerookt.', 'Hier wordt gerookt niet.'], why: 'Hier first, then the verb; niet before the participle.' },
  { j: 'er', en: "They say it's going to rain.", ok: 'Er wordt gezegd dat het gaat regenen.', o: ['Er gezegd wordt dat het gaat regenen.', 'Het wordt gezegd dat het gaat te regenen.'], why: 'Er wordt gezegd = they say, people say.' },
  { j: 'er', en: 'People are working on the road.', start: 'Er', w: ['wordt', 'aan de weg', 'gewerkt'], ok: ['wordt aan de weg gewerkt'], why: 'Er, wordt, the rest, participle last.' },
  { j: 'er', en: 'There was a lot of laughing.', start: 'Er', w: ['werd', 'veel', 'gelachen'], ok: ['werd veel gelachen'], why: 'Er, werd, participle last.' },
  // Step 6: modal + participle + worden
  { j: 'modal', g: 'Dit moet vandaag nog gedaan ___.', ok: 'worden', o: ['wordt', 'word'], en: 'This has to be done today.', why: 'After moet, worden stays an infinitive.' },
  { j: 'modal', g: 'Kan mijn fiets vandaag ___ worden?', ok: 'gerepareerd', o: ['repareren', 'gerepareert'], en: 'Can my bike be repaired today?', why: 'Participle + worden at the end.' },
  { j: 'modal', g: 'Het formulier moet ___ worden.', ok: 'ondertekend', o: ['ondertekenen', 'geondertekend'], en: 'The form has to be signed.', why: 'Ondertekenen gets no ge-: the participle is ondertekend.' },
  { j: 'modal', g: 'Ik hoop dat het pakket morgen bezorgd ___.', ok: 'wordt', o: ['word', 'worden'], en: 'I hope the package is delivered tomorrow.', why: 'After dat, worden goes to the end: bezorgd wordt.' },
  { j: 'modal', en: 'This has to be done today.', ok: 'Dit moet vandaag gedaan worden.', o: ['Dit moet vandaag wordt gedaan.', 'Dit moet worden vandaag gedaan.'], why: 'Modal second, participle + worden last.' },
  { j: 'modal', en: "It can't be repaired.", ok: 'Het kan niet gerepareerd worden.', o: ['Het kan worden niet gerepareerd.', 'Het kan niet wordt gerepareerd.'], why: 'Niet before the two verbs at the end.' },
  { j: 'modal', en: 'I hope the package is delivered tomorrow.', ok: 'Ik hoop dat het pakket morgen bezorgd wordt.', o: ['Ik hoop dat het pakket wordt morgen bezorgd.', 'Ik hoop dat wordt het pakket morgen bezorgd.'], why: 'After dat, all verbs go to the end.' },
  { j: 'modal', en: 'A lot still needs to be done.', start: 'Er moet', w: ['nog veel', 'gedaan', 'worden'], ok: ['nog veel gedaan worden', 'nog veel worden gedaan'], why: 'Participle + worden at the end (worden + participle is also right).' },
  { j: 'modal', en: 'That must not be forgotten.', start: 'Dat mag', w: ['niet', 'vergeten', 'worden'], ok: ['niet vergeten worden', 'niet worden vergeten'], why: 'Niet, then the verbs at the end.' },
  { j: 'modal', en: 'He says his bike has been stolen.', start: 'Hij zegt dat', w: ['zijn fiets', 'gestolen', 'is'], ok: ['zijn fiets gestolen is', 'zijn fiets is gestolen'], why: 'After dat, the verbs go to the end.' },

  // ---- More practice ----
  // Step 1
  { j: 'now', g: 'Hoe ___ dit woord uitgesproken?', ok: 'wordt', o: ['word', 'worden'], en: 'How is this word pronounced?', why: 'Dit woord is one thing: wordt.' },
  { j: 'now', g: 'Wanneer ___ je teruggebeld?', ok: 'word', o: ['wordt', 'worden'], en: 'When are you being called back?', why: 'Je right after the verb: word je, without -t.' },
  { j: 'now', g: 'In oktober ___ de klokken een uur teruggezet.', ok: 'worden', o: ['wordt', 'word'], en: 'In October the clocks go back an hour.', why: 'De klokken is plural: worden.' },
  { j: 'now', g: 'Het salaris wordt aan het eind van de maand ___.', ok: 'betaald', o: ['betaalt', 'betalen'], en: 'The salary is paid at the end of the month.', why: 'Participle: betaald with -d. Betaalt is the present tense (hij betaalt).' },
  { j: 'now', en: 'Breakfast is served from seven.', ok: 'Het ontbijt wordt vanaf zeven uur geserveerd.', o: ['Het ontbijt wordt vanaf zeven uur serveren.', 'Het ontbijt geserveerd wordt vanaf zeven uur.'], why: 'Wordt second, the participle at the end.' },
  { j: 'now', p: 'Make it passive', en: 'Ze repareren de weg.', ok: 'De weg wordt gerepareerd.', o: ['De weg werd gerepareerd.', 'De weg wordt repareren.'], why: 'Present active → present passive: wordt + participle.' },
  { j: 'now', en: 'How is that spelled?', start: 'Hoe', w: ['wordt', 'dat', 'geschreven'], ok: ['wordt dat geschreven'], why: 'Question word, verb, subject, participle last.' },
  { j: 'now', en: 'Our house is being renovated this year.', start: 'Ons huis', w: ['wordt', 'dit jaar', 'verbouwd'], ok: ['wordt dit jaar verbouwd'], why: 'Time in the middle, participle last.' },
  { j: 'now', p: 'Become or passive?', u: 'Het wordt koud.', en: "It's getting cold.", ok: 'Become: it gets / turns …', o: ['Passive: something is done to it'], why: 'Worden + an adjective (koud) = become.' },
  { j: 'now', p: 'Become or passive?', u: 'Ik word gebeld.', en: "I'm being called.", ok: 'Passive: something is done to it', o: ['Become: it gets / turns …'], why: 'Worden + a participle (gebeld) = passive.' },
  { j: 'now', p: 'Become or passive?', u: 'Ze wordt dokter.', en: "She's going to be a doctor.", ok: 'Become: it gets / turns …', o: ['Passive: something is done to it'], why: 'Worden + a noun (dokter) = become.' },
  { j: 'now', p: 'Become or passive?', u: 'Het wordt verbeterd.', en: "It's being improved.", ok: 'Passive: something is done to it', o: ['Become: it gets / turns …'], why: 'Verbeterd is a participle, so this is the passive. Het wordt beter = it gets better.' },
  // Step 2
  { j: 'past', g: 'Ik ___ om zeven uur gewekt.', ok: 'werd', o: ['wordt', 'werden'], en: 'I was woken at seven.', why: 'Ik in the past: werd.' },
  { j: 'past', g: 'De euro werd in 2002 ___.', ok: 'ingevoerd', o: ['ingevoert', 'invoeren'], en: 'The euro was introduced in 2002.', why: 'Invoeren → ingevoerd: ge- goes after the separable part, and -d (r is not in \'t kofschip).' },
  { j: 'past', g: 'De brieven ___ gisteren verstuurd.', ok: 'werden', o: ['werd', 'worden'], en: 'The letters were sent yesterday.', why: 'Plural + past: werden.' },
  { j: 'past', en: 'She was taken to hospital.', ok: 'Ze werd naar het ziekenhuis gebracht.', o: ['Ze werd naar het ziekenhuis brengen.', 'Ze wordt naar het ziekenhuis gebracht.'], why: 'Past: werd + participle (brengen → gebracht).' },
  { j: 'past', p: 'Make it passive', en: 'De buren verkochten het huis.', ok: 'Het huis werd door de buren verkocht.', o: ['Het huis wordt door de buren verkocht.', 'Het huis werd van de buren verkocht.'], why: 'Past active → werd + participle; the doer goes with door.' },
  { j: 'past', en: 'The concert was cancelled at the last minute.', start: 'Het concert', w: ['werd', 'op het laatste moment', 'afgezegd'], ok: ['werd op het laatste moment afgezegd'], why: 'Werd second, participle last.' },
  { j: 'past', p: 'Become or passive?', u: 'Hij werd boos.', en: 'He got angry.', ok: 'Become: it gets / turns …', o: ['Passive: something is done to it'], why: 'Werd + an adjective = became.' },
  { j: 'past', p: 'Become or passive?', u: 'Hij werd ontslagen.', en: 'He was fired.', ok: 'Passive: something is done to it', o: ['Become: it gets / turns …'], why: 'Werd + a participle = passive past.' },
  { j: 'past', p: 'What does it mean?', u: 'Het huis werd verkocht.', en: 'The house was sold.', ok: 'It was sold (in the past).', o: ['It is being sold right now.', 'It will be sold.'], why: 'Werd = past.' },
  // Step 3
  { j: 'done', g: 'Is de rekening al ___?', ok: 'betaald', o: ['betaalt', 'betaald geworden'], en: 'Has the bill been paid yet?', why: 'Is + participle (-d), without geworden.' },
  { j: 'done', g: 'Mijn vlucht ___ geannuleerd.', ok: 'is', o: ['heeft', 'word'], en: 'My flight has been cancelled.', why: 'Finished passive: is + participle.' },
  { j: 'done', g: 'Waar ___ je geboren?', ok: 'ben', o: ['heb', 'word'], en: 'Where were you born?', why: 'Geboren goes with zijn.' },
  { j: 'done', g: 'De kaartjes ___ al verkocht toen we aankwamen.', ok: 'waren', o: ['zijn', 'hebben'], en: 'The tickets had already been sold when we arrived.', why: 'Had been = waren + participle.' },
  { j: 'done', en: 'Everything is sorted.', ok: 'Alles is geregeld.', o: ['Alles is geregeld geworden.', 'Alles heeft geregeld.'], why: 'Is + participle.' },
  { j: 'done', en: "I've been robbed!", ok: 'Ik ben beroofd!', o: ['Ik heb beroofd!', 'Ik word beroofd geworden!'], why: 'It happened to you: ben + participle.' },
  { j: 'done', p: 'Make it passive', en: 'Iemand heeft mijn fiets gestolen.', ok: 'Mijn fiets is gestolen.', o: ['Mijn fiets heeft gestolen.', 'Mijn fiets is gestolen geworden.'], why: 'Heeft … gestolen → is gestolen. Geworden drops out.' },
  { j: 'done', en: 'The room has already been cleaned.', start: 'De kamer', w: ['is', 'al', 'schoongemaakt'], ok: ['is al schoongemaakt'], why: 'Is second, participle last.' },
  { j: 'done', p: 'What does it mean?', u: 'Ik ben gebeld.', en: 'Someone called me.', ok: 'Someone called me.', o: ['I called someone.', 'I am calling.'], why: 'Ben + participle = it was done to me.' },
  { j: 'done', p: 'What does it mean?', u: 'Ik heb gebeld.', en: 'I made a call.', ok: 'I called someone.', o: ['Someone called me.', 'I am being called.'], why: 'Heb + participle = I did it (active).' },
  { j: 'done', p: 'What does it mean?', u: 'De winkel wordt gesloten.', en: 'The shop is being closed.', ok: 'Someone is closing the shop.', o: ['The shop is shut (you see the result).', 'The shop was closed yesterday.'], why: 'Wordt = the action is happening.' },
  { j: 'done', p: 'What does it mean?', u: 'De winkel is gesloten.', en: 'The shop is closed.', ok: 'The shop is shut (you see the result).', o: ['Someone is closing the shop.', 'The shop will close soon.'], why: 'Is + participle = finished, a state.' },
  // Step 4
  { j: 'door', g: 'Het schilderij werd ___ Rembrandt geschilderd.', ok: 'door', o: ['van', 'bij'], en: 'The painting was painted by Rembrandt.', why: 'The doer: door.' },
  { j: 'door', g: 'Het huis werd ___ brand verwoest.', ok: 'door', o: ['van', 'met'], en: 'The house was destroyed by fire.', why: 'A cause also takes door.' },
  { j: 'door', g: 'Dit cadeau is ___ de hand gemaakt.', ok: 'met', o: ['door', 'van'], en: 'This present was made by hand.', why: 'A tool or way: met (met de hand).' },
  { j: 'door', g: 'De ring is ___ goud gemaakt.', ok: 'van', o: ['door', 'bij'], en: 'The ring is made of gold.', why: 'A material: van.' },
  { j: 'door', en: 'The match was won by Ajax.', ok: 'De wedstrijd werd door Ajax gewonnen.', o: ['De wedstrijd werd van Ajax gewonnen.', 'De wedstrijd werd door Ajax winnen.'], why: 'Door + doer, participle at the end.' },
  { j: 'door', p: 'Make it passive', en: 'Mijn moeder heeft deze trui gebreid.', ok: 'Deze trui is door mijn moeder gebreid.', o: ['Deze trui is van mijn moeder gebreid.', 'Deze trui heeft door mijn moeder gebreid.'], why: 'Heeft → is; the doer goes with door.' },
  { j: 'door', en: 'I was woken up by the noise.', start: 'Ik', w: ['werd', 'door het lawaai', 'wakker gemaakt'], ok: ['werd door het lawaai wakker gemaakt', 'werd wakker gemaakt door het lawaai'], why: 'Werd + door … + participle.' },
  { j: 'door', p: 'What does it mean?', u: 'Van wie is dit?', en: 'Whose is this?', ok: 'Whose is this?', o: ['Who made this?', 'What is this made of?'], why: 'Van wie = whose. Who made it? = Door wie is dit gemaakt?' },
  // Step 5
  { j: 'er', g: 'Er ___ op de deur geklopt.', ok: 'wordt', o: ['worden', 'word'], en: "Someone's knocking at the door.", why: 'No plural subject: wordt.' },
  { j: 'er', g: 'Er ___ vandaag geen pakketten bezorgd.', ok: 'worden', o: ['wordt', 'word'], en: 'No parcels are delivered today.', why: 'The real subject is pakketten (plural): worden.' },
  { j: 'er', g: '___ is bij de buren ingebroken.', ok: 'Er', o: ['Het', 'Hij'], en: "There's been a break-in at the neighbours'.", why: 'Nobody named, no subject: er.' },
  { j: 'er', g: 'Hier wordt alleen ___.', ok: 'gepind', o: ['gepint', 'pinnen'], en: 'Card payments only here.', why: 'Pinnen → gepind (n is not in \'t kofschip, so -d).' },
  { j: 'er', en: "There's been a break-in.", ok: 'Er is ingebroken.', o: ['Het is ingebroken.', 'Er heeft ingebroken.'], why: 'Er + is + participle.' },
  { j: 'er', en: 'A lot of English is spoken here.', ok: 'Er wordt hier veel Engels gesproken.', o: ['Er worden hier veel Engels gesproken.', 'Het wordt hier veel Engels gesproken.'], why: 'Engels is singular: wordt.' },
  { j: 'er', p: 'Make it passive', en: 'Mensen dansen op het plein.', ok: 'Er wordt op het plein gedanst.', o: ['Het wordt op het plein gedanst.', 'Er worden op het plein gedanst.'], why: 'No object: er wordt + participle.' },
  { j: 'er', en: 'Someone is knocking at the door.', start: 'Er', w: ['wordt', 'op de deur', 'geklopt'], ok: ['wordt op de deur geklopt'], why: 'Er, wordt, the rest, participle last.' },
  { j: 'er', en: 'A new supermarket is being built.', start: 'Er', w: ['wordt', 'een nieuwe supermarkt', 'gebouwd'], ok: ['wordt een nieuwe supermarkt gebouwd'], why: 'A new subject after er: er + verb + subject + participle.' },
  // Step 6
  { j: 'modal', g: 'Het gras moet ___ worden.', ok: 'gemaaid', o: ['maaien', 'gemaait'], en: 'The lawn needs mowing.', why: 'Maaien → gemaaid (-d).' },
  { j: 'modal', g: 'Mag hier gefotografeerd ___?', ok: 'worden', o: ['wordt', 'word'], en: 'Is photography allowed here?', why: 'After mag, worden stays an infinitive.' },
  { j: 'modal', g: 'Kan er met pin ___ worden?', ok: 'betaald', o: ['betaalt', 'betalen'], en: 'Can you pay by card?', why: 'Participle + worden: betaald worden.' },
  { j: 'modal', g: 'Ik weet niet of het nog gerepareerd kan ___.', ok: 'worden', o: ['wordt', 'word'], en: "I don't know if it can still be repaired.", why: 'Kan + worden (infinitive) at the end.' },
  { j: 'modal', en: 'No parking here.', ok: 'Hier mag niet geparkeerd worden.', o: ['Hier mag niet wordt geparkeerd.', 'Hier mag geparkeerd niet worden.'], why: 'Niet, then participle + worden.' },
  { j: 'modal', en: 'That still needs to be discussed.', ok: 'Dat moet nog besproken worden.', o: ['Dat moet nog bespreken worden.', 'Dat moet nog wordt besproken.'], why: 'Bespreken → besproken; worden stays an infinitive.' },
  { j: 'modal', p: 'Make it passive', en: 'Je moet dit formulier invullen.', ok: 'Dit formulier moet ingevuld worden.', o: ['Dit formulier moet invullen worden.', 'Dit formulier moet wordt ingevuld.'], why: 'Moet stays; invullen → ingevuld worden.' },
  { j: 'modal', en: "The appointment can't be moved.", start: 'De afspraak', w: ['kan', 'niet', 'verzet', 'worden'], ok: ['kan niet verzet worden', 'kan niet worden verzet'], why: 'Kan second, niet, then the verbs.' },
  { j: 'modal', en: 'This must be signed today.', start: 'Dit moet', w: ['vandaag', 'ondertekend', 'worden'], ok: ['vandaag ondertekend worden', 'vandaag worden ondertekend'], why: 'Time, then participle + worden.' },

  // Meaning questions, steps 5 and 6
  { j: 'er', p: 'What does it mean?', u: 'Er wordt gebeld.', en: 'Someone\'s at the door.', ok: 'Someone is ringing the doorbell.', o: ['It is being called.', 'There is a bell.'], why: 'Er wordt + participle: someone does it, nobody is named.' },
  { j: 'er', p: 'What does it mean?', u: 'Er wordt hier veel gefietst.', en: 'People cycle a lot here.', ok: 'People cycle a lot here.', o: ['There are a lot of bikes here.', 'A lot of bikes are made here.'], why: 'Er wordt gefietst = people cycle. It is about the activity.' },
  { j: 'er', p: 'What does it mean?', u: 'Er wordt gezegd dat hij vertrekt.', en: 'They say he\'s leaving.', ok: 'People say he\'s leaving.', o: ['He says he is leaving.', 'He has been told to leave.'], why: 'Er wordt gezegd = they say, people say. Nobody in particular.' },
  { j: 'er', p: 'What does it mean?', u: 'Er is ingebroken.', en: 'There\'s been a break-in.', ok: 'There\'s been a break-in.', o: ['Someone is breaking in right now.', 'Something has broken.'], why: 'Er is + participle = it has happened (finished).' },
  { j: 'er', p: 'What does it mean?', u: 'Hier wordt niet gerookt.', en: 'No smoking here.', ok: 'No smoking here.', o: ['Smoking is allowed here.', 'Cigarettes are not sold here.'], why: 'A rule, said without naming anyone.' },
  { j: 'er', p: 'What does it mean?', u: 'Er werd de hele avond gedanst.', en: 'People danced all evening.', ok: 'People danced all evening.', o: ['There was one dance in the evening.', 'There will be dancing all evening.'], why: 'Werd = past: people were dancing all evening.' },
  { j: 'er', p: 'What does it mean?', u: 'Er worden veel huizen gebouwd.', en: 'Lots of houses are being built.', ok: 'Lots of houses are being built.', o: ['Lots of houses have been built.', 'There are lots of houses.'], why: 'Worden + participle = happening now. Have been built = zijn gebouwd.' },
  { j: 'modal', p: 'What does it mean?', u: 'Dit moet gedaan worden.', en: 'This has to be done.', ok: 'This has to be done.', o: ['This has been done.', 'This is being done.'], why: 'Moet … worden = has to be. Has been done = is gedaan.' },
  { j: 'modal', p: 'What does it mean?', u: 'Dit kan niet gerepareerd worden.', en: 'This can\'t be repaired.', ok: 'This can\'t be repaired.', o: ['This isn\'t being repaired.', 'This must not be repaired.'], why: 'Kan niet … worden = cannot be.' },
  { j: 'modal', p: 'What does it mean?', u: 'Hier mag niet geparkeerd worden.', en: 'No parking here.', ok: 'Parking is not allowed here.', o: ['You can always park here.', 'Nobody has parked here.'], why: 'Mag niet … worden = is not allowed.' },
  { j: 'modal', p: 'What does it mean?', u: 'Het pakket wordt morgen bezorgd.', en: 'The package will be delivered tomorrow.', ok: 'The package will be delivered tomorrow.', o: ['The package was delivered yesterday.', 'The package has to be delivered tomorrow.'], why: 'Present + morgen = future. Dutch rarely needs zal here.' },
  { j: 'modal', p: 'What does it mean?', u: 'Hij zegt dat zijn fiets gestolen is.', en: 'He says his bike has been stolen.', ok: 'He says his bike has been stolen.', o: ['He says he stole a bike.', 'He says his bike is being stolen.'], why: 'Gestolen is = has been stolen, at the end after dat.' },
  { j: 'modal', p: 'What does it mean?', u: 'Het moet vandaag nog betaald worden.', en: 'It still has to be paid today.', ok: 'It still has to be paid today.', o: ['It has already been paid today.', 'It was paid today.'], why: 'Moet … worden = still has to happen.' },
  { j: 'modal', p: 'What does it mean?', u: 'Mag hier gefotografeerd worden?', en: 'Is photography allowed here?', ok: 'Is photography allowed here?', o: ['Has anyone taken photos here?', 'Can you take my photo?'], why: 'Mag … worden? = is it allowed?' },
  // Meaning questions, step 4
  { j: 'door', p: 'What does it mean?', u: 'Ik werd door een hond gebeten.', en: 'I was bitten by a dog.', ok: 'A dog bit me.', o: ['I bit a dog.', 'My dog was bitten.'], why: 'The person after door did it: the dog bit me.' },
  { j: 'door', p: 'What does it mean?', u: 'De dief werd door de politie gearresteerd.', en: 'The thief was arrested by the police.', ok: 'The police arrested the thief.', o: ['The thief arrested a police officer.', 'The police are arresting the thief right now.'], why: 'Door de politie = the police did it. Werd = past.' },
  { j: 'door', p: 'What does it mean?', u: 'Dit liedje wordt door iedereen gezongen.', en: 'Everyone sings this song.', ok: 'Everyone sings this song.', o: ['This song is sung for everyone.', 'Everyone sang this song once.'], why: 'Door iedereen = by everyone (not for everyone: voor iedereen). Wordt = present.' },
  { j: 'door', p: 'What does it mean?', u: 'Door wie is dit gemaakt?', en: 'Who made this?', ok: 'Who made this?', o: ['Whose is this?', 'What is this made of?'], why: 'Door wie = by whom. Whose = van wie, made of = waarvan.' },
  { j: 'door', p: 'What does it mean?', u: 'De tafel is van hout gemaakt.', en: 'The table is made of wood.', ok: 'The table is made of wood.', o: ['The table was made by a carpenter.', 'The table was made for the wood shop.'], why: 'Van + a material = made of. A person would take door.' },
  { j: 'door', p: 'What does it mean?', u: 'Het huis werd door brand verwoest.', en: 'The house was destroyed by fire.', ok: 'A fire destroyed the house.', o: ['The house was saved from the fire.', 'The house caused a fire.'], why: 'Door can name a cause: by fire.' },
  // Meaning questions, steps 1 to 3
  { j: 'now', p: 'What does it mean?', u: 'Wordt u al geholpen?', en: 'Are you being helped?', ok: 'Is someone already helping you?', o: ['Have you helped someone?', 'Will you help us?'], why: 'Wordt u geholpen = is someone helping you. A shop and café classic.' },
  { j: 'now', p: 'What does it mean?', u: 'Ik word morgen opgehaald.', en: 'I\'m being picked up tomorrow.', ok: 'Someone is picking me up tomorrow.', o: ['I\'m picking someone up tomorrow.', 'I was picked up yesterday.'], why: 'Word + participle = it is done to me.' },
  { j: 'now', p: 'What does it mean?', u: 'Hoe wordt dit woord uitgesproken?', en: 'How is this word pronounced?', ok: 'How do you pronounce this word?', o: ['How do you spell this word?', 'What does this word mean?'], why: 'Uitspreken = pronounce. Spell = schrijven or spellen.' },
  { j: 'now', p: 'What does it mean?', u: 'Het afval wordt op dinsdag opgehaald.', en: 'The rubbish is collected on Tuesday.', ok: 'The rubbish is collected on Tuesday.', o: ['The rubbish was collected on Tuesday.', 'Someone is dropping off rubbish on Tuesday.'], why: 'Wordt = present (a regular thing). Was collected = werd opgehaald.' },
  { j: 'past', p: 'Become or passive?', u: 'Ik werd wakker.', en: 'I woke up.', ok: 'Become: it gets / turns …', o: ['Passive: something is done to it'], why: 'Wakker is an adjective: werd wakker = became awake, woke up.' },
  { j: 'past', p: 'What does it mean?', u: 'Ik werd gewekt.', en: 'I was woken up.', ok: 'Someone woke me up.', o: ['I woke up by myself.', 'I am being woken up.'], why: 'Gewekt is a participle: someone woke me. Werd = past.' },
  { j: 'past', p: 'What does it mean?', u: 'De brieven werden verstuurd.', en: 'The letters were sent.', ok: 'The letters were sent.', o: ['The letters are being sent.', 'The letters sent something.'], why: 'Werden = past plural.' },
  { j: 'past', p: 'What does it mean?', u: 'We werden hartelijk ontvangen.', en: 'We were given a warm welcome.', ok: 'They welcomed us warmly.', o: ['We welcomed them warmly.', 'We will be welcomed warmly.'], why: 'We is the subject, but it was done to us.' },
  { j: 'past', p: 'What does it mean?', u: 'Het concert werd afgezegd.', en: 'The concert was cancelled.', ok: 'The concert was cancelled.', o: ['The concert has been moved.', 'The concert is being cancelled right now.'], why: 'Afzeggen = cancel. Werd = past.' },
  { j: 'done', p: 'What does it mean?', u: 'De kaartjes waren al verkocht.', en: 'The tickets had already been sold.', ok: 'The tickets had already been sold.', o: ['The tickets are being sold.', 'The tickets will be sold.'], why: 'Waren + participle = had been.' },
  { j: 'done', p: 'What does it mean?', u: 'Het is al betaald.', en: 'It has already been paid.', ok: 'It has already been paid.', o: ['It still has to be paid.', 'It is being paid right now.'], why: 'Is + participle = finished.' },
  { j: 'done', p: 'What does it mean?', u: 'Je bent uitgenodigd.', en: 'You\'re invited.', ok: 'You\'re invited.', o: ['You invited someone.', 'You have to invite someone.'], why: 'Bent + participle = it was done to you. You invited = je hebt uitgenodigd.' },
  { j: 'done', p: 'What does it mean?', u: 'Mijn vlucht is geannuleerd.', en: 'My flight has been cancelled.', ok: 'My flight has been cancelled.', o: ['I cancelled my flight.', 'My flight is being cancelled right now.'], why: 'Is geannuleerd = finished, done to the flight. I cancelled = ik heb geannuleerd.' }
];
PVQ.forEach(q => { if (!q.p && !q.g && !q.u && !q.start) q.p = 'Which sentence is right?'; });
