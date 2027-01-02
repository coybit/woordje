# Woordje

Scan a Dutch text with your phone camera, OCR it in the browser, and tap any word on the image to see its meaning and track it as New, Learning or Learned.

Static site, no build step. Netlify publishes the repo root (see `netlify.toml`).

Slang & sayings (street*.js): slang, swearing, idioms and sayings with literal and real meanings. Data lives in `street1.js` to `street4.js` as `Dutch|literal|meaning|note` lines under `## Category` headings; a note containing "rude", "vulgar" or "offensive" tags the entry for the Hide rude filter.

Picking a category (pick.js): Everyday phrases, Sound natural (with Slang), Easily confused, Playlist words and De sprong all open on the same menu of tags under headings. New categories go in `PH_SIT` (phrases.js), `NV_MENU` (native.js) or `ST_MENU` (street.js); one that is missing there shows up under More. No sideways-scrolling rows or dropdowns.

Fillers (fillers.js): the Fillers topics of Sound natural. Groups are `## Title|level|intro|tip`; lines are `filler|English|Dutch example with the [filler] marked|English example|optional note`.

Easily confused (confused.js, confused1.js): very common words that are close in meaning, in groups such as even, net, pas, maar, gewoon. The format is explained at the top of `confused1.js`.

Playlist words (playlist*.js): new words and idioms from the Daily Dutch playlist, one block per day. Data lives in `playlist1.js` as `Dutch|English|word or idiom|source` lines under `## YYYY-MM-DD|Title` headings; the daily playlist job appends a new day block at the end. The screen shows the newest day first.

Memory hooks (hooks*.js): one sound-alike clue per word (keyword method), shown under Playlist words, Phrasebook entries and revealed Words practice cards. Data lives in `hooks1.js` (Playlist words) and `hooks2.js` (Phrasebook) as `word,other form|clue` lines, without de/het; a clue of `=` means the word is almost the same in English. When you add Playlist words, add their clues to `hooks1.js` too. A phrase without its own entry uses the clue of its rarest word.

Dictionary (dict.js, dict/): offline Dutch-English dictionary used by the Explore search and by word taps in Scan. `tools/build_dict.py` builds the data file from the Dutch entries of a Wiktionary dump and explains the format. When the file changes, give it a new number in `dict.js` and `sw.js`. The meanings come from [Wiktionary](https://en.wiktionary.org) via [wiktextract](https://kaikki.org) and are licensed CC BY-SA 4.0; word frequencies come from [wordfreq](https://github.com/rspeer/wordfreq).
Word frequency (freq.js, data/freq1.js): the Words course in Practice mixes 80% common, 15% less common and 5% rare. `tools/build_freq.py` builds the word lists from wordfreq by Robyn Speer (data CC BY-SA 4.0); levels set by hand are in freq.js.

Stats (stats.js): the Stats screen under Explore > You. It works everything out from what the other screens already save in localStorage; any new kind of practice should call `dayMark()` so it counts as a practice day.
