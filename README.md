# Woordje

Scan a Dutch text with your phone camera, OCR it in the browser, and tap any word on the image to see its meaning and track it as New, Learning or Learned.

Static site, no build step. Netlify publishes the repo root (see `netlify.toml`).

Slang & sayings (street*.js): slang, swearing, idioms and sayings with literal and real meanings. Data lives in `street1.js` to `street4.js` as `Dutch|literal|meaning|note` lines under `## Category` headings; a note containing "rude", "vulgar" or "offensive" tags the entry for the Hide rude filter.

Playlist words (playlist*.js): new words and idioms from the Daily Dutch playlist, one block per day. Data lives in `playlist1.js` as `Dutch|English|word or idiom|source` lines under `## YYYY-MM-DD|Title` headings; the daily playlist job appends a new day block at the end. The screen shows the newest day first.
