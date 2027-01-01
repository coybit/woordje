#!/usr/bin/env python3
"""Writes dict/freq1.js (kept out of the top folder, because tools/klokhuis.py reads every .js file there as words already in the app): the Dutch words the app calls common (Zipf 4.1 and up) and less common (3.3 to 4.1). Anything not listed is rare.
Needs `pip install wordfreq`. Usage: python3 tools/build_freq.py  (from the repo root; then bump sw.js VERSION)
Word frequencies: wordfreq by Robyn Speer, data under CC BY-SA 4.0."""
import re
from wordfreq import top_n_list, zipf_frequency

words = [w for w in top_n_list('nl', 60000) if len(w) > 1 and re.fullmatch(r"[a-zà-ÿ]+(?:['-][a-zà-ÿ]+)*", w)]
z = {w: zipf_frequency(w, 'nl') for w in words}
common = [w for w in words if z[w] >= 4.1]
less = [w for w in words if 3.3 <= z[w] < 4.1]
with open('dict/freq1.js', 'w', encoding='utf-8') as f:
    f.write("/* How common Dutch words are, built by tools/build_freq.py. A word in neither list is rare.\n"
            "   Word frequencies from wordfreq by Robyn Speer, CC BY-SA 4.0. */\n")
    f.write("window.FREQ_COMMON = '" + ' '.join(common).replace("'", "\\'") + "';\n")
    f.write("window.FREQ_LESS = '" + ' '.join(less).replace("'", "\\'") + "';\n")
print(len(common), 'common,', len(less), 'less common')
