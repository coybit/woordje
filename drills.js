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
`;
const DRILLS = DRILLS_SRC.split(/^## /m).slice(1).map(b => {
  const [head, ...lines] = b.trim().split('\n'), [id, name, what, lv] = head.split('|');
  const intro = lines.filter(l => l.startsWith('>')).map(l => l.slice(1).trim()).join(' ').replace(/[{}]/g, '');
  const items = lines.filter(l => l.includes('|')).map(l => { const w = l.startsWith('+'), [en, nl] = l.replace(/^\+/, '').split('|'); return { en: en.trim(), nl: nl.trim(), w }; });
  return { id, name, what, lv, intro, items };
});
// Structures still to come, shown greyed out so the path is visible.
const DRILLS_NEXT = ['Time first, verb second', 'Question words', 'Going to and will (gaan, zullen)', 'What you did (perfect with hebben)', 'Where you went (perfect with zijn)', 'How it was (simple past)', 'Want, can, must, may', 'Don\'t have to, try to, in order to', 'Split verbs', 'Myself, yourself (reflexive verbs)', 'Bigger, best, as… as (comparisons)', 'Because, that, whether', 'When, before, after, while', 'I wonder where… (indirect questions)', 'The man who… (relative clauses)', 'Er', 'If… then', 'Would', 'It is done (passive)', 'Everything together (B1 mix)'].filter(n => !DRILLS.some(t => t.name === n));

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
  ctl.append(pv, ad.play, nx);
  const det = adEl('details', 'adlist'); det.append(adEl('summary', null, 'All sentences'));
  ad.lis = t.items.map((it, k) => { const b = adEl('button', 'adli'); b.append(document.createTextNode(it.w ? 'New word: ' + it.en : it.en), adEl('i', null, it.nl)); if (it.w) b.style.fontWeight = '600'; b.onclick = () => adSeek(k); det.append(b); return b; });
  box.append(card, ad.bar, tm, ctl, det);
  if (!adA.src.endsWith(a.file)) adA.src = a.file;
  adA.currentTime = 0; adIcon(); adTick();
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: 'Woordje audio drills', album: 'Dutch sentence structures', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    const h = { play: () => adA.play(), pause: () => adA.pause(), previoustrack: () => adSkip(-1), nexttrack: () => adSkip(1),
      seekbackward: () => { adA.currentTime = Math.max(0, adA.currentTime - 10); }, seekforward: () => { adA.currentTime = Math.min(a.dur, adA.currentTime + 10); } };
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
function adStop() { try { adA.pause(); } catch {} }
adA.ontimeupdate = adTick;
adA.onplay = adA.onpause = adIcon;
adA.onended = () => { if (!ad.t) return; const d = adDone(); d[ad.t.id] = Date.now(); lsSet('woordje.drills', d); ad.st.textContent = 'Track finished. Nice walk!'; adIcon(); };
$('#libDrills').onclick = () => navOpen(openDrills);
$('#adBack').onclick = () => { if (ad.t) adHome(); else { adStop(); show('home'); } };
