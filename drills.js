/* Audio drills player: one pre-rendered MP3 per track (see drills-data.js), so it keeps playing with the screen locked.
   Remembers where you stopped in each track. */
const ad = { t: null, i: -1 };
const adA = $('#adAudio');
const adDone = () => lsGet('woordje.drills', {});
const adPos = () => lsGet('woordje.drillPos', {});
const adSent = (it) => !it.w && !it.tip;  // counts as a sentence (not a new word or a spoken tip)
const adPlain = (s) => s.replace(/[{}]/g, '');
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
  adSave(); adStop(); ad.t = null;
  $('#adTitle').textContent = 'Audio drills';
  const box = $('#adBody'); box.textContent = '';
  box.append(adEl('p', 'grule', 'Put your earphones in and go for a walk. You hear a sentence in English, then a pause: say it in Dutch in your head (or out loud). Then you hear the Dutch twice. It keeps playing with your screen locked, and remembers where you stopped.'));
  const done = adDone(), pos = adPos(); let lv = '';
  DRILLS.forEach((t, n) => {
    const a = DRILL_AUDIO[t.id]; if (!a) return;
    if (t.lv !== lv) { lv = t.lv; const h = adEl('div', 'eyebrow', 'Level ' + lv); h.style.margin = '16px 2px 8px'; box.append(h); }
    const p = pos[t.id] || 0, fin = !!done[t.id];
    const b = adEl('button', 'adrow'), num = adEl('span', 'adnum' + (fin ? ' ok' : ''), fin ? '✓' : String(n + 1)), tw = adEl('span', 'tw');
    const sub = t.what + ' · ' + adFmt(a.dur) + (p > 5 ? ' · ' + adFmt(a.dur - p) + ' left' : fin ? ' · finished' : '');
    tw.append(adEl('b', null, (fin ? (n + 1) + '. ' : '') + t.name), adEl('small', null, sub));
    if (p > 5) { const bar = adEl('span', 'adrbar'), f = adEl('i'); f.style.width = Math.round(100 * p / a.dur) + '%'; bar.append(f); tw.append(bar); }
    b.append(num, tw); b.onclick = () => adOpen(t.id); box.append(b);
  });
}
function adPanel(title, open) { const d = adEl('details', 'adlist'); d.open = !!open; d.append(adEl('summary', null, title)); return d; }
function adOpen(id) {
  const t = DRILLS.find(x => x.id === id), a = DRILL_AUDIO[id]; if (!t || !a) return;
  ad.t = t; ad.a = a; ad.i = -1;
  $('#adTitle').textContent = t.name;
  const box = $('#adBody'); box.textContent = '';
  const card = adEl('div', 'adcard');
  ad.prog = adEl('div', 'eyebrow', 'Track ' + (DRILLS.indexOf(t) + 1) + ' · ' + t.lv + ' · ' + t.items.filter(adSent).length + ' sentences');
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
  // Panels: new words, grammar, all sentences.
  const words = t.items.filter(x => x.w);
  const pw = adPanel('New words (' + words.length + ')');
  for (const w of words) { const r = adEl('div', 'adword'); r.append(adEl('b', null, w.nl), adEl('span', null, w.en)); pw.append(r); }
  const pg = adPanel('Grammar'), gb = adEl('div', 'adgram');
  for (const para of [t.introRaw.replace(/^Track [^.]+\.\s*[^.]+\.\s*/, '')].concat(t.notes)) {
    const p = adEl('p'); para.split(/[{}]/).forEach((seg, k) => p.append(k % 2 ? adEl('b', null, seg) : document.createTextNode(seg))); gb.append(p);
  }
  pg.append(gb);
  const ps = adPanel('All sentences (' + t.items.filter(adSent).length + ')');
  ad.lis = t.items.map((it, k) => { const b = adEl('button', 'adli'); if (it.tip) { b.append(adEl('i', null, 'Tip: ' + adPlain(it.en))); b.style.fontStyle = 'italic'; }
    else if (it.f) b.append(document.createTextNode(it.nl + ' (say it in English)'), adEl('i', null, it.en));
    else b.append(document.createTextNode(it.w ? 'New word: ' + it.en : it.en), adEl('i', null, it.nl));
    if (it.w) b.style.fontWeight = '600'; b.onclick = () => adSeek(k); ps.append(b); return b; });
  box.append(card, ad.bar, tm, ctl, pw, pg, ps);
  if (!adA.src.endsWith(a.file)) adA.src = a.file;
  const p = adPos()[id] || 0, k = adAt(p), start = p > 5 && p < a.dur - 5 ? (k >= 0 ? a.cues[k][0] : 0) : 0;  // resume at the start of that sentence
  adSetTime(start); adIcon(); adTick();
  if (start) ad.st.textContent = 'Tap play to carry on where you stopped.';
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: 'Woordje audio drills', album: 'Dutch sentence structures', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    const h = { play: () => adA.play(), pause: () => adA.pause(), previoustrack: () => adSkip(-1), nexttrack: () => adSkip(1),
      seekbackward: () => adJump(-10), seekforward: () => adJump(10) };
    for (const k in h) try { navigator.mediaSession.setActionHandler(k, h[k]); } catch {}
  }
}
// Some browsers ignore a seek before the file's metadata has loaded.
function adSetTime(s) {
  if (adA.readyState >= 1) { adA.currentTime = s; return; }
  adA.addEventListener('loadedmetadata', () => { adA.currentTime = s; adTick(); }, { once: true });
  try { adA.currentTime = s; } catch {}
}
// Which sentence is playing, and whether its Dutch answer has started.
function adAt(time) { const c = ad.a.cues; let i = -1; for (let k = 0; k < c.length; k++) if (time >= c[k][0] - 0.05) i = k; return i; }
function adTick() {
  if (!ad.t) return;
  const time = adA.currentTime || 0, i = adAt(time);
  ad.bar.value = time; ad.cur.textContent = adFmt(time);
  if (i < 0) { ad.en.textContent = ad.t.what; ad.nl.textContent = ''; if (!adA.paused || time > 0.3) ad.st.textContent = 'Introduction'; }
  else {
    const it = ad.t.items[i], ans = time >= ad.a.cues[i][1] - 0.05;
    ad.prog.textContent = it.tip ? 'Tip' : it.w ? 'New word' : 'Sentence ' + (ad.t.items.slice(0, i + 1).filter(adSent).length) + ' of ' + ad.t.items.filter(adSent).length;
    const q = it.f ? it.nl : adPlain(it.en), a = it.f ? it.en : it.nl;
    ad.en.textContent = q; ad.nl.textContent = ans || it.w ? a : '';
    ad.st.textContent = ans || it.w || it.tip ? '' : it.f ? 'Your turn: say it in English…' : 'Your turn: say it in Dutch…';
  }
  if (i !== ad.i) { ad.lis.forEach((b, k) => b.classList.toggle('on', k === i)); ad.i = i; }
  if (!adA.paused && Date.now() - (ad.saved || 0) > 4000) adSave();
}
// Remember the position in this track (cleared once it's finished).
function adSave() {
  if (!ad.t || !ad.a) return; ad.saved = Date.now();
  const p = adPos(), time = adA.currentTime || 0;
  if (time > 5 && time < ad.a.dur - 8) p[ad.t.id] = Math.round(time); else if (time >= ad.a.dur - 8) delete p[ad.t.id];
  lsSet('woordje.drillPos', p);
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
adA.onplay = adIcon;
adA.onpause = () => { adIcon(); adSave(); };
adA.onended = () => {
  if (!ad.t) return; const d = adDone(); d[ad.t.id] = Date.now(); lsSet('woordje.drills', d); adSave(); dayMark();
  ad.st.textContent = 'Track finished. Nice walk!'; adIcon();
  const n = DRILLS.indexOf(ad.t) + 1;
  if (DRILLS[n] && DRILL_AUDIO[DRILLS[n].id]) { const nx = adEl('button', 'btn primary', 'Next: ' + DRILLS[n].name); nx.style.marginTop = '12px'; nx.onclick = () => { adOpen(DRILLS[n].id); adToggle(); }; $('#adBody .adctl').after(nx); }
};
document.addEventListener('visibilitychange', () => { if (document.hidden) adSave(); });
$('#libDrills').onclick = () => navOpen(openDrills);
$('#adBack').onclick = () => { if (ad.t) adHome(); else { adStop(); show('home'); } };
