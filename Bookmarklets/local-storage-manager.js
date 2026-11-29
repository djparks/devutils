// Local Storage Manager Bookmarklet
// View, search, edit, export, and clear localStorage and sessionStorage.
// Running it again while it is open closes it.
//
// Keys and values are only ever written with textContent (no innerHTML), so stored data cannot
// inject markup or event handlers, and each row's buttons act on the exact key they were built for.

javascript:(function () {
  const HOST_ID = 'storage-manager-host';
  const existing = document.getElementById(HOST_ID);
  if (existing) {
    if (typeof existing.smClose === 'function') existing.smClose(); else existing.remove();
    return;
  }

  /* ---------- DOM helper (no innerHTML: safe for stored data, works with Trusted Types) ---------- */
  const h = (tag, props, ...kids) => {
    const el = document.createElement(tag);
    for (const k in props || {}) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), props[k]);
      else if (k in el) el[k] = props[k];
      else el.setAttribute(k, props[k]);
    }
    for (const kid of kids) if (kid != null) el.append(kid);
    return el;
  };

  const CSS = [
    ':host{all:initial}',
    '.overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483647;display:flex;align-items:center;justify-content:center;font:14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#0f172a;text-align:left}',
    '.panel{background:#fff;width:min(980px,92vw);max-height:88vh;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.28);overflow:hidden;display:flex;flex-direction:column}',
    '.panel *{box-sizing:border-box;font-family:inherit}',
    '.toolbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:16px 18px;border-bottom:1px solid #e5e7eb;background:linear-gradient(135deg,#f8fafc,#eef2ff)}',
    'h2{margin:0;font-size:22px;color:#0f172a}',
    '.spacer{flex:1}',
    'button{border:none;cursor:pointer;border-radius:10px;padding:9px 12px;font-size:13px;font-weight:600;background:#111827;color:#fff}',
    'button:focus-visible,input:focus-visible{outline:2px solid #2563eb;outline-offset:2px}',
    '.tab{background:#e2e8f0;color:#334155}',
    '.tab.active{background:#2563eb;color:#fff}',
    '.secondary{background:#e5e7eb;color:#111827}',
    '.danger{background:#dc2626;color:#fff}',
    '.search{padding:0 18px 16px;border-bottom:1px solid #e5e7eb;background:#fff}',
    '.search input{width:100%;border:1px solid #cbd5e1;border-radius:10px;padding:11px 12px;font-size:14px;color:#0f172a;background:#fff}',
    '.summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;padding:18px;background:#f8fafc;border-bottom:1px solid #e5e7eb}',
    '.stat{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px}',
    '.stat-label{font-size:12px;color:#64748b;margin-bottom:6px}',
    '.stat-value{font-size:20px;font-weight:700;color:#0f172a}',
    '.list{overflow:auto;padding:14px 18px 18px;display:grid;gap:10px}',
    '.item{border:1px solid #e2e8f0;border-radius:12px;background:#fff;padding:14px}',
    '.key{font:700 13px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#1d4ed8;word-break:break-word}',
    '.meta{font-size:12px;color:#64748b;margin-bottom:8px}',
    '.value{white-space:pre-wrap;word-break:break-word;font:12px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;background:#f8fafc;border-radius:10px;padding:10px;color:#111827;margin-bottom:10px;max-height:140px;overflow:auto}',
    '.actions{display:flex;gap:8px;flex-wrap:wrap}',
    '.empty{padding:30px;text-align:center;color:#64748b;border:1px dashed #cbd5e1;border-radius:12px;background:#fff}',
    '.copybox{display:block;width:calc(100% - 36px);height:90px;margin:0 18px;font:12px ui-monospace,Menlo,monospace;border:1px solid #cbd5e1;border-radius:8px;padding:8px}',
    '.copybox[hidden]{display:none}',
    '.status{padding:12px 18px 16px;font-size:13px;color:#475569}',
    '.status.error{color:#b91c1c}'
  ].join('');

  const STORE_NAMES = { local: 'localStorage', session: 'sessionStorage' };
  let currentStore = 'local';
  let filterText = '';

  // Accessing storage throws (SecurityError) in sandboxed frames or when the browser blocks site data.
  function getStore(type) {
    return type === 'session' ? window.sessionStorage : window.localStorage;
  }

  // Browsers count roughly 2 bytes per UTF-16 code unit against the ~5 MB per-origin quota.
  function formatBytes(chars) {
    const bytes = chars * 2;
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  }

  function readEntries(type) {
    const store = getStore(type);
    const entries = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (key === null) continue;
      const value = store.getItem(key) ?? '';
      entries.push({ key, value, size: key.length + value.length });
    }
    return entries.sort((a, b) => a.key.localeCompare(b.key));
  }

  /* ---------- build the panel ---------- */
  const host = h('div', { id: HOST_ID });
  const root = host.attachShadow({ mode: 'open' });
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    root.adoptedStyleSheets = [sheet];
  } catch (e) {
    root.append(h('style', { textContent: CSS }));
  }

  const status = h('div', { className: 'status', textContent: 'Ready.' });
  const summary = h('div', { className: 'summary' });
  const list = h('div', { className: 'list' });
  const copyBox = h('textarea', { className: 'copybox', readOnly: true, hidden: true, spellcheck: false });
  const filterInput = h('input', { type: 'search', placeholder: 'Search by key or value', spellcheck: false,
    oninput: () => { filterText = filterInput.value; render(); } });
  const tabs = Object.keys(STORE_NAMES).map(type => h('button', {
    className: 'tab', textContent: STORE_NAMES[type],
    onclick: () => { currentStore = type; setStatus('Switched to ' + STORE_NAMES[type] + '.'); render(); }
  }));
  tabs.forEach((tab, i) => { tab.dataset.store = Object.keys(STORE_NAMES)[i]; });

  function setStatus(message, isError) {
    status.textContent = message;
    status.classList.toggle('error', !!isError);
  }

  // Runs a storage operation, turning a thrown SecurityError/QuotaExceededError into a status message.
  function attempt(fn) {
    try {
      return fn();
    } catch (e) {
      setStatus(STORE_NAMES[currentStore] + ' is not available here: ' + (e && e.message || e), true);
      return undefined;
    }
  }

  async function copyText(text, successMessage) {
    copyBox.hidden = true;
    try {
      await navigator.clipboard.writeText(text);
      setStatus(successMessage);
    } catch (e) {
      // Clipboard API missing (insecure page) or blocked: select the text for a manual copy.
      copyBox.value = text;
      copyBox.hidden = false;
      copyBox.focus();
      copyBox.select();
      setStatus('The clipboard is blocked on this page. Press ⌘C / Ctrl+C to copy the selected text.', true);
    }
  }

  function stat(label, value) {
    return h('div', { className: 'stat' },
      h('div', { className: 'stat-label', textContent: label }),
      h('div', { className: 'stat-value', textContent: String(value) }));
  }

  function itemRow(entry) {
    const key = entry.key;   // captured by the handlers below; never round-tripped through markup
    const preview = entry.value.length > 1000 ? entry.value.slice(0, 1000) + '\n\n[truncated]' : entry.value;
    return h('div', { className: 'item' },
      h('div', { className: 'key', textContent: key }),
      h('div', { className: 'meta', textContent: entry.value.length + ' chars in value · ~' + formatBytes(entry.size) }),
      h('div', { className: 'value', textContent: preview || '[empty string]' }),
      h('div', { className: 'actions' },
        h('button', { className: 'secondary', textContent: 'Edit', onclick: () => editItem(key) }),
        h('button', { className: 'secondary', textContent: 'Copy Value', onclick: () => {
          const v = attempt(() => getStore(currentStore).getItem(key));
          if (v === null) { setStatus('"' + key + '" no longer exists.', true); render(); }
          else if (v !== undefined) copyText(v, 'Copied value for "' + key + '".');
        } }),
        h('button', { className: 'danger', textContent: 'Delete', onclick: () => {
          if (!confirm('Delete "' + key + '" from ' + STORE_NAMES[currentStore] + '?')) return;
          if (attempt(() => { getStore(currentStore).removeItem(key); return true; })) setStatus('Deleted "' + key + '".');
          render();
        } })));
  }

  function editItem(key) {
    const current = attempt(() => getStore(currentStore).getItem(key));
    if (current === undefined) return;
    const next = prompt('Edit value for "' + key + '":', current ?? '');
    if (next === null) return;
    if (attempt(() => { getStore(currentStore).setItem(key, next); return true; })) setStatus('Updated "' + key + '".');
    render();
  }

  function render() {
    tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.store === currentStore));
    const entries = attempt(() => readEntries(currentStore));
    if (!entries) {
      summary.replaceChildren(stat('Active Store', STORE_NAMES[currentStore]), stat('Items', '–'));
      list.replaceChildren(h('div', { className: 'empty', textContent: STORE_NAMES[currentStore] + ' cannot be read on this page.' }));
      return;
    }
    const needle = filterText.toLowerCase();
    const shown = entries.filter(e => (e.key + ' ' + e.value).toLowerCase().includes(needle));
    const totalChars = entries.reduce((sum, e) => sum + e.size, 0);
    summary.replaceChildren(
      stat('Active Store', STORE_NAMES[currentStore]),
      stat('Items', entries.length),
      stat('Filtered', shown.length),
      stat('Approx Size (UTF-16)', formatBytes(totalChars)));
    list.replaceChildren(...(shown.length
      ? shown.map(itemRow)
      : [h('div', { className: 'empty', textContent: 'No ' + STORE_NAMES[currentStore] + ' entries match the current filter.' })]));
  }

  function addItem() {
    const key = prompt('Enter a storage key:');
    if (!key) return;
    const value = prompt('Enter a value for "' + key + '":', '');
    if (value === null) return;
    if (attempt(() => { getStore(currentStore).setItem(key, value); return true; })) setStatus('Saved "' + key + '" to ' + STORE_NAMES[currentStore] + '.');
    render();
  }

  function exportJson() {
    const entries = attempt(() => readEntries(currentStore));
    if (!entries) return;
    const data = {};
    for (const e of entries) data[e.key] = e.value;
    copyText(JSON.stringify(data, null, 2), 'Copied ' + STORE_NAMES[currentStore] + ' as JSON (' + entries.length + ' items).');
  }

  function clearStore() {
    if (!confirm('Clear all keys from ' + STORE_NAMES[currentStore] + '?')) return;
    if (attempt(() => { getStore(currentStore).clear(); return true; })) setStatus('Cleared ' + STORE_NAMES[currentStore] + '.');
    render();
  }

  const overlay = h('div', { className: 'overlay', onclick: e => { if (e.target === overlay) close(); } },
    h('div', { className: 'panel', role: 'dialog', 'aria-label': 'Storage manager' },
      h('div', { className: 'toolbar' },
        h('h2', { textContent: 'Storage Manager' }),
        ...tabs,
        h('div', { className: 'spacer' }),
        h('button', { className: 'secondary', textContent: 'Add Item', onclick: addItem }),
        h('button', { className: 'secondary', textContent: 'Copy JSON', onclick: exportJson }),
        h('button', { className: 'danger', textContent: 'Clear Store', onclick: clearStore }),
        h('button', { textContent: 'Close', onclick: () => close() })),
      h('div', { className: 'search' }, filterInput),
      summary,
      list,
      copyBox,
      status));

  // Keys typed in the panel must not reach the page's keyboard shortcuts. A capture listener on
  // window runs before the page's document/body listeners; stopping propagation does not cancel
  // the keystroke's default action, so typing still works.
  const KEY_EVENTS = ['keydown', 'keypress', 'keyup'];
  const onKey = e => {
    if (!e.composedPath().includes(host)) return;
    if (e.type === 'keydown' && e.key === 'Escape') close();
    e.stopImmediatePropagation();
  };

  // Single exit path, so the window listeners are always removed however the panel is closed.
  function close() {
    for (const t of KEY_EVENTS) window.removeEventListener(t, onKey, true);
    host.remove();
  }
  host.smClose = close;
  for (const t of KEY_EVENTS) window.addEventListener(t, onKey, true);

  root.append(overlay);
  (document.body || document.documentElement).append(host);
  render();
  filterInput.focus();
})();
