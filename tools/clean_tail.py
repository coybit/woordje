"""Cut junk that Chatterbox sometimes adds after a sentence (extra words, a repeat, breaths).
faster-whisper finds where the last expected word ends; the clip is cut at the next silence."""
import re, difflib, numpy as np
from faster_whisper import WhisperModel
_wm = None
def norm(s): return re.findall(r"[\w']+", s.lower())
def clean(a, sr, text, lang):
    """Cut the clip right after the last word of `text`. Returns (audio, ok)."""
    global _wm
    _wm = _wm or WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
    idx = np.round(np.arange(0, len(a), sr / 16000)).astype(int); idx = idx[idx < len(a)]
    segs, _ = _wm.transcribe(a[idx].astype('float32'), language=lang, word_timestamps=True, initial_prompt=text)
    ws = [w for s in segs for w in s.words]; tw = norm(text)
    got = [norm(w.word) for w in ws]; flat = [x for g in got for x in g]
    k = len(tw); ok = difflib.SequenceMatcher(None, tw, flat[:k]).ratio() >= 0.75
    # word index covering the k-th token
    c, end = 0, None
    for w, g in zip(ws, got):
        c += len(g)
        if c >= k: end = w.end; break
    if end is None: return a, False
    h = int(sr * 0.02); i = int(end * sr) // h; n = len(a) // h
    r = np.sqrt((a[:n * h].reshape(n, h) ** 2).mean(1)); thr = r.max() * 0.04
    while i < n - 4 and not (r[i:i + 4] < thr).all(): i += 1
    b = a[:min(len(a), (i + 2) * h)].copy(); f = int(sr * 0.03); b[-f:] *= np.linspace(1, 0, f)
    return b, ok
