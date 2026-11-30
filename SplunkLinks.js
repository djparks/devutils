// Logic for SplunkLinks.html. Configuration (SPLUNK_URL, ENVIRONMENTS, PROJECTS,
// FILTER_QUERY, PREDEFINED, EARLIEST/LATEST) is defined inline in the HTML before this file loads.

/* ================= helpers ================= */
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function splunkLink(query) {
  const q = query.trim().startsWith('|') ? query.trim() : 'search ' + query.trim();
  return SPLUNK_URL + '?q=' + encodeURIComponent(q) +
    '&earliest=' + encodeURIComponent(EARLIEST) + '&latest=' + encodeURIComponent(LATEST);
}

const fillTemplate = (tpl, env, proj) =>
  tpl.replace(/\{(index|env|project)\}/g, (_, k) => k === 'index' ? env.index : k === 'env' ? env.id : proj.id);

async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); } catch { return; }
  btn.textContent = '✓'; btn.classList.add('done');
  setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1000);
}

function cell(text, cls) {
  const td = document.createElement('td');
  if (cls) td.className = cls;
  td.textContent = text;
  return td;
}

function actionCell(url, query) {
  const td = document.createElement('td');
  td.className = 'act';
  const a = document.createElement('a');
  a.className = 'open'; a.href = url; a.target = '_blank'; a.rel = 'noopener';
  a.textContent = 'Open ↗'; a.title = query;
  const b = document.createElement('button');
  b.className = 'btn copy'; b.textContent = 'Copy'; b.title = 'Copy link';
  b.onclick = () => copyText(url, b);
  td.append(a, b);
  return td;
}

/* ================= hot keys ================= */
// Mac shows ⌘/⌥; elsewhere Ctrl/Alt. ⌘1-9 belong to the browser, so tabs use ⌥1-9.
const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const HK_FOCUS = IS_MAC ? '⌘/' : 'Ctrl+/';
const hkTab = n => (IS_MAC ? '⌥' : 'Alt+') + n;

/* ================= Filter tab ================= */
const envSel = $('envSel'), projSel = $('projSel');
for (const [sel, list] of [[envSel, ENVIRONMENTS], [projSel, PROJECTS]]) {
  sel.add(new Option('All', ''));
  for (const x of list) sel.add(new Option(x.id, x.id));
}

function renderFilter() {
  const tbody = $('filterRows');
  tbody.replaceChildren();
  const extra = $('extraQuery').value.trim();   // appended to every generated query
  const app = $('appFilter').value.trim().toLowerCase();   // case-insensitive substring of application
  let n = 0;
  for (const env of ENVIRONMENTS) {
    if (envSel.value && envSel.value !== env.id) continue;
    for (const proj of PROJECTS) {
      if (projSel.value && projSel.value !== proj.id) continue;
      if (!proj.envs.includes(env.id)) continue;
      if (app && !proj.application.toLowerCase().includes(app)) continue;
      const query = [fillTemplate(FILTER_QUERY, env, proj), extra].filter(Boolean).join(' ');
      const tr = document.createElement('tr');
      tr.append(cell(proj.application), cell(env.id), cell(proj.id), cell(query, 'q'), actionCell(splunkLink(query), query));
      tbody.append(tr);
      n++;
    }
  }
  if (!n) {
    const tr = document.createElement('tr');
    const td = cell('No links match the selected application, environment and project.', 'empty');
    td.colSpan = 5;
    tr.append(td);
    tbody.append(tr);
  }
  $('filterCount').textContent = n + (n === 1 ? ' link' : ' links');
}
envSel.onchange = projSel.onchange = renderFilter;
$('extraQuery').addEventListener('input', renderFilter);
$('appFilter').addEventListener('input', renderFilter);

/* ----- "…" saved-queries menu ----- */
const savedBtn = $('savedBtn'), savedMenu = $('savedMenu');

function toggleSaved(open = savedMenu.hidden) {
  savedMenu.hidden = !open;
  savedBtn.setAttribute('aria-expanded', open);
  if (open) savedMenu.querySelector('button')?.focus();
}

for (const s of SAVED_QUERIES) {
  const b = document.createElement('button');
  b.className = 'saved-item';
  b.setAttribute('role', 'menuitem');
  const nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = s.name;
  const q = document.createElement('span'); q.className = 'q'; q.textContent = s.query;
  b.append(nm, q);
  b.onclick = () => {
    $('extraQuery').value = s.query;
    toggleSaved(false);
    renderFilter();
    $('extraQuery').focus();
  };
  savedMenu.append(b);
}
if (!SAVED_QUERIES.length) {
  const d = document.createElement('div');
  d.className = 'saved-empty'; d.textContent = 'No saved queries';
  savedMenu.append(d);
}

savedBtn.onclick = () => toggleSaved();
document.addEventListener('click', e => {
  if (!savedMenu.hidden && !e.target.closest('.saved-wrap')) toggleSaved(false);
});
savedMenu.addEventListener('keydown', e => {
  const items = [...savedMenu.querySelectorAll('.saved-item')];
  const i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? i + 1 : i - 1;
    items[(next + items.length) % items.length]?.focus();
  } else if (e.key === 'Escape' || e.key === 'Tab') {
    toggleSaved(false);
    if (e.key === 'Escape') savedBtn.focus();
  }
});

/* ================= Predefined tab ================= */
const predefFilter = $('predefFilter');

// Every whitespace-separated term must appear in the name or the description
function renderPredefined() {
  const terms = predefFilter.value.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = PREDEFINED.filter(p =>
    terms.every(t => p.name.toLowerCase().includes(t) || p.description.toLowerCase().includes(t)));
  const tbody = $('predefRows');
  tbody.replaceChildren();
  for (const p of shown) {
    const tr = document.createElement('tr');
    tr.append(cell(p.name), cell(p.description, 'desc'), actionCell(splunkLink(p.query), p.query));
    tbody.append(tr);
  }
  if (!shown.length) {
    const tr = document.createElement('tr');
    const td = cell('No predefined queries match “' + predefFilter.value.trim() + '”.', 'empty');
    td.colSpan = 3;
    tr.append(td);
    tbody.append(tr);
  }
  $('predefCount').textContent = terms.length
    ? `${shown.length} of ${PREDEFINED.length}`
    : `${PREDEFINED.length} quer${PREDEFINED.length === 1 ? 'y' : 'ies'}`;
}
predefFilter.addEventListener('input', renderPredefined);
predefFilter.addEventListener('keydown', e => {
  if (e.key === 'Escape') { predefFilter.value = ''; renderPredefined(); }
});

/* ================= tabs ================= */
function showTab(name) {
  if (name !== 'predefined') name = 'filter';
  for (const t of document.querySelectorAll('.tab')) {
    const on = t.dataset.tab === name;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on);
    $('tab-' + t.dataset.tab).hidden = !on;
  }
  if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
  (name === 'filter' ? $('appFilter') : predefFilter).focus();
}
const tabs = [...document.querySelectorAll('.tab')];
tabs.forEach((t, i) => {
  t.onclick = () => showTab(t.dataset.tab);
  t.title = `${t.textContent} (${hkTab(i + 1)})`;
  const k = document.createElement('kbd');
  k.className = 'hk'; k.textContent = hkTab(i + 1);
  t.append(k);
});

// Puts the cursor in the Application filter, switching to the Filter tab if needed
function focusApp() {
  showTab('filter');
  $('appFilter').focus();
  $('appFilter').select();
}

window.addEventListener('keydown', e => {
  if ($('helpDlg').open) return;
  if ((e.metaKey || e.ctrlKey) && e.key === '/') { e.preventDefault(); focusApp(); return; }
  // e.code, because ⌥digit types a symbol on a Mac
  const m = e.altKey && !e.metaKey && !e.ctrlKey && e.code.match(/^Digit([1-9])$/);
  const tab = m && tabs[m[1] - 1];
  if (tab) { e.preventDefault(); showTab(tab.dataset.tab); }
});
window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

/* ================= help (minimal markdown renderer) ================= */
function mdInline(s) {
  const codes = [];
  s = s.replace(/`([^`]*)`/g, (_, c) => '\u0000' + (codes.push(c) - 1) + '\u0000');
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + esc(codes[i]) + '</code>');
}

// Splits a table row on pipes that are outside `code` spans
function mdRow(line) {
  const cells = []; let cur = '', inCode = false;
  line = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (const ch of line) {
    if (ch === '`') inCode = !inCode;
    if (ch === '|' && !inCode) { cells.push(cur.trim()); cur = ''; } else cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

function mdRender(src) {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  const isBlockStart = l => /^(```|#{1,6}\s|\s*[-*]\s|\|)/.test(l);
  for (let i = 0; i < lines.length;) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      const buf = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) buf.push(lines[i]);
      i++;
      out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
    } else if (/^#{1,6}\s/.test(l)) {
      const lvl = l.match(/^#+/)[0].length;
      out.push(`<h${lvl}>${mdInline(l.slice(lvl).trim())}</h${lvl}>`);
      i++;
    } else if (/^\s*[-*]\s/.test(l)) {
      const items = [];
      for (; i < lines.length && /^\s*[-*]\s/.test(lines[i]); i++) items.push('<li>' + mdInline(lines[i].replace(/^\s*[-*]\s+/, '')) + '</li>');
      out.push('<ul>' + items.join('') + '</ul>');
    } else if (l.trim().startsWith('|')) {
      const rows = [];
      for (; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(mdRow(lines[i]));
      const body = rows.filter((r, k) => !(k === 1 && r.every(c => /^:?-+:?$/.test(c))));
      const [head, ...rest] = body;
      out.push('<table><thead><tr>' + head.map(c => '<th>' + mdInline(c) + '</th>').join('') + '</tr></thead><tbody>' +
        rest.map(r => '<tr>' + r.map(c => '<td>' + mdInline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>');
    } else {
      const buf = [];
      for (; i < lines.length && lines[i].trim() && !isBlockStart(lines[i]); i++) buf.push(lines[i].trim());
      out.push('<p>' + mdInline(buf.join(' ')) + '</p>');
    }
  }
  return out.join('\n');
}

$('helpBody').innerHTML = mdRender($('helpMarkdown').textContent);
$('helpBtn').onclick = () => $('helpDlg').showModal();
$('helpClose').onclick = () => $('helpDlg').close();
$('helpDlg').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// The HTML says ⌘/; show Ctrl+/ on other platforms
$('appFilter').placeholder = $('appFilter').placeholder.replace('⌘/', HK_FOCUS);
$('appFilter').title = $('appFilter').title.replace('⌘/', HK_FOCUS);

renderFilter();
renderPredefined();
showTab(location.hash.slice(1));
