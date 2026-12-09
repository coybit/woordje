/* Natural voice: Piper neural text-to-speech, running entirely in the browser.
   One-time download (runtime + one voice), kept in Cache Storage so it works offline.
   Text never leaves the device. Falls back to the device voice whenever Piper isn't ready. */
const PIPER = {
  voices: { pim: 'nl_NL-pim-medium', ronnie: 'nl_NL-ronnie-medium', alex: 'nl_NL-alex-medium' },
  names: { pim: 'Pim', ronnie: 'Ronnie', alex: 'Alex' },
  ORT: 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/',
  PW: 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/',
  HF: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/nl/nl_NL/',
  CACHE: 'woordje-piper-v1',
  MB: { runtime: 29, voice: 63 },
};
PIPER.runtime = [PIPER.ORT + 'ort.wasm.min.js', PIPER.ORT + 'ort-wasm-simd.wasm', PIPER.PW + 'piper_phonemize.js', PIPER.PW + 'piper_phonemize.wasm', PIPER.PW + 'piper_phonemize.data'];
PIPER.files = (k) => { const id = PIPER.voices[k], n = id.split('-')[1]; return [PIPER.HF + n + '/medium/' + id + '.onnx.json', PIPER.HF + n + '/medium/' + id + '.onnx']; };

const pv = { sessions: {}, cfg: {}, blobs: {}, boot: null, audio: null, unlocked: false, token: 0 };
const piperVoice = () => { const k = lsGet('woordje.piper', ''); return PIPER.voices[k] ? k : ''; };
const piperSupported = () => 'caches' in window && typeof WebAssembly === 'object';

async function piperHas(urls) {
  try { const c = await caches.open(PIPER.CACHE); for (const u of urls) if (!(await c.match(u))) return false; return true; } catch { return false; }
}
// Download everything a voice needs, reporting progress (0..1). Already-cached files are skipped.
async function piperDownload(k, onProgress) {
  const urls = PIPER.runtime.concat(PIPER.files(k)), c = await caches.open(PIPER.CACHE);
  const todo = []; for (const u of urls) if (!(await c.match(u))) todo.push(u);
  const guess = (u) => (/\.onnx$/.test(u) ? 63e6 : /\.data$/.test(u) ? 18e6 : /simd\.wasm$/.test(u) ? 10.6e6 : 1e6);
  const total = todo.reduce((s, u) => s + guess(u), 0) || 1; let done = 0;
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch {}
  for (const u of todo) {
    const r = await fetch(u, { mode: 'cors' }); if (!r.ok) throw new Error('Download failed (' + r.status + ')');
    const rd = r.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done: end, value } = await rd.read(); if (end) break; parts.push(value); got += value.length; onProgress && onProgress(Math.min(0.99, (done + Math.min(got, guess(u))) / total)); }
    const type = /\.wasm$/.test(u) ? 'application/wasm' : /\.js$/.test(u) ? 'text/javascript' : /\.json$/.test(u) ? 'application/json' : 'application/octet-stream';
    await c.put(u, new Response(new Blob(parts, { type }), { headers: { 'content-type': type } }));
    done += guess(u);
  }
  onProgress && onProgress(1);
}
async function piperRemoveAll() { pv.sessions = {}; pv.boot = null; try { await caches.delete(PIPER.CACHE); } catch {} }

async function pvBlob(u) {
  if (pv.blobs[u]) return pv.blobs[u];
  const c = await caches.open(PIPER.CACHE), r = await c.match(u); if (!r) throw new Error('not downloaded');
  return (pv.blobs[u] = URL.createObjectURL(await r.blob()));
}
const pvScript = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
function pvBoot() {
  return pv.boot || (pv.boot = (async () => {
    if (!window.ort) await pvScript(await pvBlob(PIPER.runtime[0]));
    ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
    ort.env.wasm.wasmPaths = { 'ort-wasm-simd.wasm': await pvBlob(PIPER.runtime[1]) };
    if (!window.createPiperPhonemize) await pvScript(await pvBlob(PIPER.runtime[2]));
    await pvBlob(PIPER.runtime[3]); await pvBlob(PIPER.runtime[4]);
  })().catch(e => { pv.boot = null; throw e; }));
}
async function pvSession(k) {
  if (pv.sessions[k]) return pv.sessions[k];
  await pvBoot();
  const [cu, mu] = PIPER.files(k), c = await caches.open(PIPER.CACHE);
  const cr = await c.match(cu), mr = await c.match(mu); if (!cr || !mr) throw new Error('not downloaded');
  pv.cfg[k] = await cr.json();
  return (pv.sessions[k] = ort.InferenceSession.create(new Uint8Array(await mr.arrayBuffer()), { executionProviders: ['wasm'] })
    .catch(e => { delete pv.sessions[k]; throw e; }));
}
async function pvPhonemes(text, voice) {
  let out = null;
  const m = await createPiperPhonemize({
    print: (d) => { out = d; }, printErr: () => {},
    locateFile: (f) => (/\.wasm$/.test(f) ? pv.blobs[PIPER.runtime[3]] : /\.data$/.test(f) ? pv.blobs[PIPER.runtime[4]] : f),
  });
  m.callMain(['-l', voice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']);
  return JSON.parse(out).phonemes;
}
// Phonemes -> ids with the voice's own map (newer voices merge vowel clusters like "aʊ").
function pvIds(ph, cfg) {
  const map = cfg.phoneme_id_map, cl = new Set((cfg.vowel_clusters || []).map(c => c.join('')));
  const ids = [], pad = map._ || [0];
  const open = () => ids.push(...map['^'], ...pad), close = () => ids.push(...map.$);
  open();
  for (let i = 0; i < ph.length; i++) {
    let p = ph[i];
    if (i + 1 < ph.length && cl.has(p + ph[i + 1]) && map[p + ph[i + 1]]) p += ph[++i];
    if (map[p]) ids.push(...map[p], ...pad);
    if (/[.!?]/.test(p) && i + 1 < ph.length) { close(); open(); }
  }
  close(); return ids;
}
function pvWav(pcm, sr) {
  const b = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length * 2, true);
  let mx = 0; for (let i = 0; i < pcm.length; i++) mx = Math.max(mx, Math.abs(pcm[i]));
  const g = mx > 0 ? 0.9 / mx : 1;
  for (let i = 0; i < pcm.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i] * g)) * 32767, true);
  return new Blob([b], { type: 'audio/wav' });
}
// Must run inside the tap, so iOS lets the same <audio> element play later after the async synthesis.
const PV_SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=';
function piperUnlock() {
  if (!pv.audio) pv.audio = new Audio();
  if (!pv.unlocked) { pv.unlocked = true; pv.audio.src = PV_SILENT; pv.audio.play().catch(() => { pv.unlocked = false; }); }
}
function piperStop() { pv.token++; if (pv.audio) { try { pv.audio.pause(); } catch {} } }
const pvCache = new Map();
// Speak with Piper. Resolves when playback ends; rejects if Piper can't be used (caller falls back).
async function piperSpeak(text, rate, hooks) {
  const k = piperVoice(); if (!k) throw new Error('off');
  piperUnlock(); piperStop(); const my = pv.token;
  const r = rate || nlRate(), key = k + '|' + r + '|' + text;
  let url = pvCache.get(key);
  if (!url) {
    const sess = await pvSession(k), cfg = pv.cfg[k];
    const ids = pvIds(await pvPhonemes(text, cfg.espeak.voice), cfg);
    const inf = cfg.inference || {}, len = Math.max(0.6, Math.min(2, (inf.length_scale || 1) * 0.85 / r));
    const feeds = {
      input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
      input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
      scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale ?? 0.667, len, inf.noise_w ?? 0.8]), [3]),
    };
    if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
    const out = await sess.run(feeds);
    url = URL.createObjectURL(pvWav(out.output.data, cfg.audio.sample_rate));
    pvCache.set(key, url); if (pvCache.size > 60) { const [k0, u0] = pvCache.entries().next().value; URL.revokeObjectURL(u0); pvCache.delete(k0); }
  }
  if (my !== pv.token) return;
  const a = pv.audio;
  await new Promise((res) => {
    const fin = (e) => { a.onended = a.onerror = a.onpause = null; clearTimeout(t); hooks && hooks.onend && hooks.onend(e); res(); };
    const t = setTimeout(fin, 30000);
    a.onended = fin; a.onerror = fin; a.onpause = () => { if (my !== pv.token) fin(); };
    a.src = url; a.play().catch(fin);
  });
}
// Warm up in the background so the first tap is quick.
function piperWarm() { const k = piperVoice(); if (k) pvSession(k).catch(() => {}); }
if (piperVoice()) setTimeout(() => (window.requestIdleCallback || ((f) => f()))(piperWarm), 2500);
if (window.voiceHome) voiceHome();
