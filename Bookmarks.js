// Logic for Bookmarks.html. The BOOKMARKS array is defined inline in the HTML before this file loads.

const $ = id => document.getElementById(id);
const filterInput = $('bmFilter');

async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); } catch { return; }
  btn.textContent = '✓'; btn.classList.add('done');
  setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1000);
}

// Appends `text` to `el`, wrapping every case-insensitive occurrence of any term in <mark>
function appendHighlighted(el, text, terms) {
  if (!terms.length) { el.textContent = text; return; }
  const pattern = new RegExp('(' + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
  for (const [k, part] of text.split(pattern).entries()) {
    if (!part) continue;
    if (k % 2) { const m = document.createElement('mark'); m.textContent = part; el.append(m); }
    else el.append(part);
  }
}

// Every whitespace-separated term must appear in the title or the URL
const matches = (bm, terms) => terms.every(t => bm.title.toLowerCase().includes(t) || bm.url.toLowerCase().includes(t));

function render() {
  const terms = filterInput.value.toLowerCase().split(/\s+/).filter(Boolean);
  const tbody = $('bmRows');
  tbody.replaceChildren();
  const shown = BOOKMARKS.filter(bm => matches(bm, terms));

  for (const bm of shown) {
    const tr = document.createElement('tr');

    const title = document.createElement('td');
    title.className = 'title';
    const tlink = document.createElement('a');
    tlink.href = bm.url; tlink.target = '_blank'; tlink.rel = 'noopener';
    appendHighlighted(tlink, bm.title, terms);
    // URL sits on its own line below the title
    const url = document.createElement('div');
    url.className = 'url';
    appendHighlighted(url, bm.url, terms);
    title.append(tlink, url);

    const act = document.createElement('td');
    act.className = 'act';
    const open = document.createElement('a');
    open.className = 'open'; open.href = bm.url; open.target = '_blank'; open.rel = 'noopener';
    open.textContent = 'Open ↗';
    const copy = document.createElement('button');
    copy.className = 'btn copy'; copy.textContent = 'Copy'; copy.title = 'Copy URL';
    copy.onclick = () => copyText(bm.url, copy);
    act.append(open, copy);

    tr.append(title, act);
    tbody.append(tr);
  }

  if (!shown.length) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.className = 'empty'; td.colSpan = 2;
    td.textContent = 'No bookmarks match “' + filterInput.value.trim() + '”.';
    tr.append(td);
    tbody.append(tr);
  }

  $('bmCount').textContent = terms.length
    ? `${shown.length} of ${BOOKMARKS.length}`
    : `${BOOKMARKS.length} bookmark${BOOKMARKS.length === 1 ? '' : 's'}`;
}

filterInput.addEventListener('input', render);
filterInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') { filterInput.value = ''; render(); }
  // Enter opens the first match
  if (e.key === 'Enter') $('bmRows').querySelector('a.open')?.click();
});
window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === '/') { e.preventDefault(); filterInput.focus(); filterInput.select(); }
});

render();
filterInput.focus();
