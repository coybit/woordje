#!/usr/bin/env python3
"""Pre-generate every spoken line of the audio drills (Dutch and English) with Chatterbox Multilingual, one narrator
voice, into NL_CACHE/<sha1(lang|text)>.wav, slowed with ffmpeg atempo. render_drills.py uses these instead of Piper.
Each clip is checked with faster-whisper (tools/clean_tail.py): junk after the last word is cut, and a clip that
doesn't say the text is generated again with another seed.

Run with a venv that has chatterbox-tts (pip install chatterbox-tts), e.g.:
  HF_HUB_DISABLE_XET=1 NL_REF=/tmp/ref_mls6.wav /tmp/cb/bin/python tools/chatterbox_nl.py
NL_REF: a short Dutch reference clip whose voice is copied (empty = model's default voice).
NL_TEMPO: playback speed factor (default 0.77, i.e. about 30% slower)."""
import hashlib, os, re, subprocess, sys, warnings
warnings.filterwarnings('ignore')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render_drills import parse, lines_of  # same parser as the renderer
CACHE = os.environ.get('NL_CACHE', '/tmp/nlcache'); REF = os.environ.get('NL_REF') or None
TEMPO = dict(nl=os.environ.get('NL_TEMPO', '0.77'), en=os.environ.get('EN_TEMPO', '0.92'))

def key(lang, text): return hashlib.sha1(f'{lang}|{text}'.encode()).hexdigest()

def lines():
    out = [x for t in parse() for x in lines_of(t)]
    seen = set(); return [x for x in out if not (x in seen or seen.add(x))]

def main():
    import torch, torchaudio as ta, perth
    if perth.PerthImplicitWatermarker is None: perth.PerthImplicitWatermarker = perth.DummyWatermarker
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    os.makedirs(CACHE, exist_ok=True)
    if os.environ.get('THREADS'): torch.set_num_threads(int(os.environ['THREADS']))
    fl = os.path.join(CACHE, 'failed.txt'); failed = set(open(fl).read().split('\n')) if os.path.exists(fl) else set()
    todo = [x for x in lines() if f'{x[0]}|{x[1]}' not in failed and x[0] in os.environ.get('LANGS', 'nl,en').split(',') and not os.path.exists(os.path.join(CACHE, key(*x) + '.wav'))]
    # Several workers can share the cache: worker k of n takes every n-th line.
    k, n = map(int, os.environ.get('WORKER', '0/1').split('/')); todo = todo[k::n]
    print(len(todo), 'lines to generate', flush=True)
    import soundfile as sf
    from clean_tail import clean
    m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for i, (lang, text) in enumerate(todo):
        best = None
        for attempt in range(3 if len(text.split()) <= 2 else 4):  # the model sometimes trips on very short lines or adds junk: try other seeds
            torch.manual_seed(int(key(lang, text)[:8], 16) + attempt)
            try: w = m.generate(text, language_id=lang, **({'audio_prompt_path': REF} if REF else {}))
            except Exception as e: print('retry', attempt, text, e, flush=True); continue
            a, ok = clean(w.squeeze(0).numpy(), m.sr, text, lang)
            if best is None or ok: best = a
            if ok: break
        if best is None:
            print('FAILED', lang, text, flush=True); open(os.path.join(CACHE, 'failed.txt'), 'a').write(f'{lang}|{text}\n'); continue  # renderer falls back to Piper
        if not ok: print('UNCHECKED', lang, text, flush=True)
        raw = os.path.join(CACHE, f'raw{k}.wav'); sf.write(raw, best, m.sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-filter:a', f'atempo={TEMPO[lang]}', os.path.join(CACHE, key(lang, text) + '.wav')], check=True)
        print(f'{i + 1}/{len(todo)} {lang} {text}', flush=True)

if __name__ == '__main__': main()
