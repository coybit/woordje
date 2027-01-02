'use strict';
/* One way to pick a category, shared by Everyday phrases, Sound natural (with Slang), Easily confused, Playlist words and De sprong.
   Menu: headings with tags, search on top. Inside a category: its name is the page title, Back returns to the menu, and a card at the end leads to the next one.
   o: { items: [{ id, t, lv }] in menu order, cur: '' = the menu, term: the search text, extra: { id: title } for lists without a place in the order, go(id) } */
function pickTags(rows, go) {
  const box = document.createElement('div'); box.className = 'phtags';
  for (const [id, icon, label] of rows) {
    const b = document.createElement('button'), i = document.createElement('span'); i.textContent = icon; i.setAttribute('aria-hidden', 'true');
    b.append(i, label); b.onclick = () => go(id); box.append(b);
  }
  return box;
}
/* groups: [heading, [[id, icon, label], …]]. A long group shows its first tags and a button for the rest. */
function pickMenu(list, groups, go) {
  const MAX = 12;
  for (const [title, rows] of groups) {
    if (!rows.length) continue;
    const h = document.createElement('h3'); h.className = 'hsect'; h.textContent = title;
    const cut = rows.length > MAX + 2 ? MAX : rows.length, box = pickTags(rows.slice(0, cut), go); list.append(h, box);
    if (cut < rows.length) { const m = document.createElement('button'); m.textContent = 'Show ' + (rows.length - cut) + ' more'; m.onclick = () => m.replaceWith(...pickTags(rows.slice(cut), go).children); box.append(m); }
  }
}
function pickHead(h2, base, o) {
  const it = o.cur && !o.term ? o.items.find(x => x.id === o.cur) || { t: o.extra[o.cur] || base } : { t: base };
  h2.textContent = it.t; h2.style.fontSize = it.t.length > 26 ? '19px' : it.t.length > 17 ? '23px' : '30px';
  if (it.lv) h2.append(' ', lvlTag(it.lv));
}
function pickNext(list, o) {
  const i = o.term ? -1 : o.items.findIndex(x => x.id === o.cur), nx = i < 0 ? null : o.items[i + 1]; if (!nx) return;
  const c = document.createElement('button'), tx = document.createElement('span'), sm = document.createElement('small'), b = document.createElement('b'), ar = document.createElement('i');
  c.className = 'chnext'; sm.textContent = 'Next'; b.textContent = nx.t; ar.textContent = '›'; ar.setAttribute('aria-hidden', 'true'); tx.append(sm, b); c.append(tx, ar); c.onclick = () => o.go(nx.id); list.append(c);
}
