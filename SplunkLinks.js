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

/* ================= Filter tab ================= */
const envSel = $('envSel'), projSel = $('projSel');
for (const [sel, list] of [[envSel, ENVIRONMENTS], [projSel, PROJECTS]]) {
  sel.add(new Option('All', ''));
  for (const x of list) sel.add(new Option(x.name, x.id));
}

function renderFilter() {
  const tbody = $('filterRows');
  tbody.replaceChildren();
  let n = 0;
  for (const env of ENVIRONMENTS) {
    if (envSel.value && envSel.value !== env.id) continue;
    for (const proj of PROJECTS) {
      if (projSel.value && projSel.value !== proj.id) continue;
      if (!proj.envs.includes(env.id)) continue;
      const query = fillTemplate(FILTER_QUERY, env, proj);
      const tr = document.createElement('tr');
      tr.append(cell(env.name), cell(proj.name), cell(query, 'q'), actionCell(splunkLink(query), query));
      tbody.append(tr);
      n++;
    }
  }
  if (!n) {
    const tr = document.createElement('tr');
    const td = cell('No links match — that project is not available in the selected environment.', 'empty');
    td.colSpan = 4;
    tr.append(td);
    tbody.append(tr);
  }
  $('filterCount').textContent = n + (n === 1 ? ' link' : ' links');
}
envSel.onchange = projSel.onchange = renderFilter;

/* ================= Predefined tab ================= */
for (const p of PREDEFINED) {
  const tr = document.createElement('tr');
  tr.append(cell(p.name), cell(p.description, 'desc'), actionCell(splunkLink(p.query), p.query));
  $('predefRows').append(tr);
}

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
}
for (const t of document.querySelectorAll('.tab')) t.onclick = () => showTab(t.dataset.tab);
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

renderFilter();
showTab(location.hash.slice(1));
