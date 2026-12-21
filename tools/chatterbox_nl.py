#!/usr/bin/env python3
"""Pre-generate every Dutch line of the audio drills with Chatterbox Multilingual (more natural than Piper),
into NL_CACHE/<sha1>.wav, slowed with ffmpeg atempo. render_drills.py then uses these instead of Piper for Dutch.

Run with a venv that has chatterbox-tts (pip install chatterbox-tts), e.g.:
  HF_HUB_DISABLE_XET=1 NL_REF=/tmp/ref_mls6.wav /tmp/cb/bin/python tools/chatterbox_nl.py
NL_REF: a short Dutch reference clip whose voice is copied (empty = model's default voice).
NL_TEMPO: playback speed factor (default 0.77, i.e. about 30% slower)."""
import hashlib, os, re, subprocess, sys, warnings
warnings.filterwarnings('ignore')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render_drills import parse  # same parser as the renderer
CACHE = os.environ.get('NL_CACHE', '/tmp/nlcache'); REF = os.environ.get('NL_REF') or None
TEMPO = os.environ.get('NL_TEMPO', '0.77')

def key(text): return hashlib.sha1(text.encode()).hexdigest()

def lines():
    out = []
    for t in parse():
        out += [s.strip() for i, s in enumerate(re.split(r'[{}]', t['intro'])) if i % 2 and re.search(r'\w', s)]
        out += [d for _, d, _ in t['items']]
    seen = set(); return [x for x in out if not (x in seen or seen.add(x))]

def main():
    import torch, torchaudio as ta, perth
    if perth.PerthImplicitWatermarker is None: perth.PerthImplicitWatermarker = perth.DummyWatermarker
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    os.makedirs(CACHE, exist_ok=True)
    if os.environ.get('THREADS'): torch.set_num_threads(int(os.environ['THREADS']))
    todo = [x for x in lines() if not os.path.exists(os.path.join(CACHE, key(x) + '.wav'))]
    # Several workers can share the cache: worker k of n takes every n-th line.
    k, n = map(int, os.environ.get('WORKER', '0/1').split('/')); todo = todo[k::n]
    print(len(todo), 'lines to generate', flush=True)
    m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for n, text in enumerate(todo):
        w = None
        for attempt, say in enumerate([text, text, text.rstrip('.!?') + '.', text + ' ...']):  # the model sometimes trips on very short lines
            torch.manual_seed(int(key(text)[:8], 16) + attempt)
            try: w = m.generate(say, language_id='nl', **({'audio_prompt_path': REF} if REF else {})); break
            except Exception as e: print('retry', attempt, text, e, flush=True)
        if w is None:
            print('FAILED', text, flush=True); open(os.path.join(CACHE, 'failed.txt'), 'a').write(text + '\n'); continue  # renderer falls back to Piper for this line
        raw = os.path.join(CACHE, f'raw{k}.wav'); ta.save(raw, w, m.sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-filter:a', f'atempo={TEMPO}', os.path.join(CACHE, key(text) + '.wav')], check=True)
        print(f'{n + 1}/{len(todo)} {text}', flush=True)

if __name__ == '__main__': main()
