// Text Formatter Bookmarklet
// Format, clean, and transform the selected text (or text typed/pasted into the dialog),
// and convert Java .properties into the Spring Boot formats (application.yml, environment
// variables, command-line arguments, JVM -D system properties).
//
// This is the readable source. The bookmarklet to install is textFormatter-min.js (one line);
// regenerate it after editing this file.

javascript:(function () {
  const HOST_ID = 'tf-bookmarklet-host';
  const existing = document.getElementById(HOST_ID);
  if (existing) {
    if (typeof existing.tfClose === 'function') existing.tfClose(); else existing.remove();
  }

  // Text selected inside an <input>/<textarea> is not part of window.getSelection() in every
  // browser (Firefox returns ''), so fall back to the focused field's own selection.
  function getSelectedText() {
    const sel = String(window.getSelection() || '');
    if (sel.trim()) return sel;
    const el = document.activeElement;
    if (el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT')) {
      try {
        if (el.selectionStart !== el.selectionEnd) return el.value.slice(el.selectionStart, el.selectionEnd);
      } catch (e) { /* input types like email/number do not expose a selection */ }
    }
    return '';
  }
  const selectedText = getSelectedText().trim();

  /* ---------- DOM helper: no innerHTML, so it works on Trusted Types / strict-CSP pages ---------- */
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
    '.tf{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:90%;max-width:600px;max-height:80vh;overflow-y:auto;background:#fff;color:#222;border:2px solid #333;border-radius:10px;padding:25px;z-index:2147483647;font:14px/1.4 Arial,sans-serif;text-align:left;box-shadow:0 4px 20px rgba(0,0,0,.3)}',
    '.tf *{box-sizing:border-box;font-family:inherit}',
    '.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;border-bottom:1px solid #eee;padding-bottom:15px}',
    'h3{margin:0;font-size:18px;font-weight:bold}',
    '.lbl{display:block;margin:0 0 8px;font-weight:bold}',
    '.sec{margin-bottom:15px}',
    'textarea{display:block;width:100%;padding:8px;border:1px solid #ddd;border-radius:3px;resize:vertical;font:13px/1.4 Menlo,Consolas,monospace;color:#222;background:#fff}',
    'textarea[readonly]{background:#f8f9fa}',
    '.grid{display:grid;gap:8px}',
    'button{border:none;border-radius:3px;padding:8px;color:#fff;cursor:pointer;font-size:12px;line-height:1.2}',
    'button:hover{filter:brightness(.9)}',
    'button:focus-visible{outline:2px solid #333;outline-offset:2px}',
    '.close{background:#dc3545;padding:5px 10px}',
    '.acts{display:flex;gap:10px;justify-content:center}',
    '.acts button{padding:10px 20px;border-radius:5px;font-size:14px}',
    '.stats{background:#f8f9fa;padding:10px;border-radius:5px;margin-top:15px;font-size:12px;color:#666;text-align:center}'
  ].join('');

  /* ---------- case helpers ---------- */
  const lines = t => t.split(/\r\n|\r|\n/);
  const perLine = f => t => lines(t).map(f).join('\n');
  const words = s => s
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  const cap = w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();

  /* ---------- Base64 (UTF-8 safe, no deprecated escape/unescape) ---------- */
  const b64Encode = t => {
    let bin = '';
    for (const b of new TextEncoder().encode(t)) bin += String.fromCharCode(b);
    return btoa(bin);
  };
  const b64Decode = t => {
    const bin = atob(t.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/'));
    return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
  };

  /* ---------- HTML entities (single pass, so &amp;lt; decodes to &lt; not <) ---------- */
  const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: String.fromCharCode(160) };
  const htmlDecode = t => t.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return n <= 0x10ffff ? String.fromCodePoint(n) : m;
    }
    const v = ENTITIES[e.toLowerCase()];
    return v === undefined ? m : v;
  });

  /* ---------- Java .properties parser ---------- */
  const unescapeProp = s => s.replace(/\\(u[0-9a-fA-F]{4}|.)/g, (m, c) =>
    c.length > 1 ? String.fromCharCode(parseInt(c.slice(1), 16)) : { t: '\t', n: '\n', r: '\r', f: '\f' }[c] || c);
  const oddTrailingBackslash = s => /(?:^|[^\\])(?:\\\\)*\\$/.test(s);

  function parseProperties(text) {
    const props = new Map();
    const src = lines(text);
    for (let i = 0; i < src.length; i++) {
      let line = src[i].replace(/^[ \t\f]+/, '');
      if (!line || line[0] === '#' || line[0] === '!') continue;
      while (oddTrailingBackslash(line)) {
        line = line.slice(0, -1);
        if (i + 1 >= src.length) break;
        line += src[++i].replace(/^[ \t\f]+/, '');
      }
      let k = 0;
      while (k < line.length && !/[=: \t\f]/.test(line[k])) k += line[k] === '\\' ? 2 : 1;
      let rest = line.slice(k).replace(/^[ \t\f]+/, '');
      if (rest[0] === '=' || rest[0] === ':') rest = rest.slice(1).replace(/^[ \t\f]+/, '');
      props.set(unescapeProp(line.slice(0, k)), unescapeProp(rest));
    }
    return props;
  }

  /* ---------- Spring Boot formats ---------- */
  // "a.b[0].c" -> ['a', 'b', 0, 'c'];  "map[x.y]" -> ['map', '[x.y]'] (Spring's bracket notation)
  const splitKey = key => {
    const parts = [];
    for (const m of key.matchAll(/\[([^\]]*)\]|[^.[\]]+/g)) {
      parts.push(m[1] === undefined ? m[0] : /^\d+$/.test(m[1]) ? Number(m[1]) : '[' + m[1] + ']');
    }
    return parts;
  };

  function toTree(props, skipped) {
    const root = new Map();
    for (const [key, value] of props) {
      const path = splitKey(key);
      let node = root;
      let ok = path.length > 0;
      for (let i = 0; ok && i < path.length - 1; i++) {
        let next = node.get(path[i]);
        if (next === undefined) node.set(path[i], next = new Map());
        if (next instanceof Map) node = next; else ok = false;
      }
      const last = path[path.length - 1];
      if (!ok || node.get(last) instanceof Map) skipped.push(key + '=' + value);
      else node.set(last, value);
    }
    return root;
  }

  const yamlKey = k => typeof k === 'number' || /^[A-Za-z0-9_][\w-]*$/.test(k) ? String(k) : JSON.stringify(k);
  // Quote anything YAML (SnakeYAML is YAML 1.1) would not read back as the same string:
  // indicators, booleans like yes/on, and numbers/dates other than plain integers (1.10 -> 1.1, 010 -> 8).
  const yamlValue = v => {
    const plain = v !== '' &&
      !/^[\s\-?:,[\]{}#&*!|>'"%@`]|\s$|:(\s|$)|\s#|[\x00-\x1f\x7f]/.test(v) &&
      !/^(true|false|yes|no|on|off|y|n|null|~)$/i.test(v) &&
      (!/^[-+]?\.?\d/.test(v) || /^[-+]?(0|[1-9]\d*)$/.test(v)) &&
      !/^\.(inf|nan)$/i.test(v);
    return plain ? v : JSON.stringify(v);
  };
  const isList = node => [...node.keys()].every(k => typeof k === 'number');

  function dumpYaml(node, indent, out) {
    const list = isList(node);
    const entries = [...node];
    if (list) entries.sort((a, b) => a[0] - b[0]);
    for (const [k, v] of entries) {
      if (!(v instanceof Map)) {
        out.push(indent + (list ? '- ' : yamlKey(k) + ': ') + yamlValue(v));
      } else if (list) {
        const sub = [];
        dumpYaml(v, indent + '  ', sub);
        out.push(indent + '- ' + sub[0].slice(indent.length + 2), ...sub.slice(1));
      } else {
        out.push(indent + yamlKey(k) + ':');
        dumpYaml(v, indent + '  ', out);
      }
    }
    return out;
  }

  // Spring's rule: dots -> underscores, remove dashes, uppercase; list index [0] -> _0_
  const envName = key => splitKey(key)
    .map(p => String(p).replace(/-/g, '').replace(/[^A-Za-z0-9]+/g, '_'))
    .join('_').toUpperCase().replace(/_+/g, '_').replace(/^_|_$/g, '');
  const shellQuote = s => /^[\w@+=:,./-]+$/.test(s) ? s : "'" + s.replace(/'/g, "'\\''") + "'";
  const continued = rows => rows.map((r, i) => i < rows.length - 1 ? r + ' \\' : r).join('\n');

  const SPRING = {
    yaml(props) {
      const skipped = [];
      const body = dumpYaml(toTree(props, skipped), '', []);
      const notes = skipped.map(s => '# Not converted (clashes with another key): ' + s);
      return notes.concat(body).join('\n');
    },
    env: props => [...props].map(([k, v]) => envName(k) + '=' + shellQuote(v)).join('\n'),
    cli: props => continued(['java -jar app.jar'].concat([...props].map(([k, v]) => '  ' + shellQuote('--' + k + '=' + v)))),
    jvm: props => continued(['java'].concat([...props].map(([k, v]) => '  ' + shellQuote('-D' + k + '=' + v)), '  -jar app.jar'))
  };

  function spring(type, text) {
    const props = parseProperties(text);
    if (!props.size) throw new Error('no key=value lines found (expected Java .properties format)');
    if (type !== 'all') return SPRING[type](props);
    return [
      ['application.yml', 'yaml'],
      ['Environment variables', 'env'],
      ['Command-line arguments', 'cli'],
      ['JVM system properties', 'jvm']
    ].map(([title, t]) => '# ----- ' + title + ' -----\n' + SPRING[t](props)).join('\n\n');
  }

  /* ---------- transformations ---------- */
  const TRANSFORMS = {
    uppercase: t => t.toUpperCase(),
    lowercase: t => t.toLowerCase(),
    capitalize: t => t.replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()),
    sentence: t => t.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)(\p{L})/gu, (m, a, b) => a + b.toUpperCase()),
    camelcase: perLine(l => words(l).map((w, i) => i ? cap(w) : w.toLowerCase()).join('')),
    pascalcase: perLine(l => words(l).map(cap).join('')),
    snakecase: perLine(l => words(l).join('_').toLowerCase()),
    kebabcase: perLine(l => words(l).join('-').toLowerCase()),
    reverse: t => Array.from(t).reverse().join(''),
    removeSpaces: t => t.replace(/\s+/g, ''),
    removeLines: t => t.replace(/\s*[\r\n]\s*/g, ' ').trim(),
    trim: t => lines(t).map(l => l.trim().replace(/[ \t]+/g, ' ')).join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    urlEncode: t => encodeURIComponent(t),
    urlDecode: t => decodeURIComponent(t),
    base64Encode: b64Encode,
    base64Decode: b64Decode,
    htmlEncode: t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'),
    htmlDecode: htmlDecode,
    springYaml: t => spring('yaml', t),
    springEnv: t => spring('env', t),
    springCli: t => spring('cli', t),
    springJvm: t => spring('jvm', t),
    springAll: t => spring('all', t)
  };

  const GROUPS = [
    ['Text Transformations:', 200, [
      ['uppercase', 'UPPERCASE', '#007bff'],
      ['lowercase', 'lowercase', '#007bff'],
      ['capitalize', 'Capitalize Words', '#007bff'],
      ['sentence', 'Sentence case', '#007bff'],
      ['camelcase', 'camelCase', '#28a745'],
      ['pascalcase', 'PascalCase', '#28a745'],
      ['snakecase', 'snake_case', '#28a745'],
      ['kebabcase', 'kebab-case', '#28a745'],
      ['reverse', 'esreveR', '#6c757d'],
      ['removeSpaces', 'Remove Spaces', '#fd7e14'],
      ['removeLines', 'Remove Line Breaks', '#fd7e14'],
      ['trim', 'Trim Whitespace', '#fd7e14']
    ]],
    ['Special Formats:', 150, [
      ['urlEncode', 'URL Encode', '#e83e8c'],
      ['urlDecode', 'URL Decode', '#e83e8c'],
      ['base64Encode', 'Base64 Encode', '#20c997'],
      ['base64Decode', 'Base64 Decode', '#20c997'],
      ['htmlEncode', 'HTML Encode', '#6f42c1'],
      ['htmlDecode', 'HTML Decode', '#6f42c1']
    ]],
    ['Java .properties → Spring Boot:', 150, [
      ['springYaml', '→ application.yml', '#3d7a1f'],
      ['springEnv', '→ Env Variables', '#3d7a1f'],
      ['springCli', '→ Command Line', '#3d7a1f'],
      ['springJvm', '→ JVM -D Props', '#3d7a1f'],
      ['springAll', 'All Spring Formats', '#2b5716']
    ]]
  ];

  /* ---------- build the dialog ---------- */
  const host = h('div', { id: HOST_ID });
  const root = host.attachShadow({ mode: 'open' });
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    root.adoptedStyleSheets = [sheet];
  } catch (e) {
    root.append(h('style', { textContent: CSS }));
  }

  // Keys typed in the dialog must not reach the page's keyboard shortcuts. Events leaving a shadow
  // root are retargeted to the host div, so the page cannot tell they came from a textarea. A
  // capture listener on window runs before the page's document/body listeners (capture or bubble);
  // stopping propagation does not cancel the default action, so typing still works.
  const KEY_EVENTS = ['keydown', 'keypress', 'keyup'];
  const onKey = e => {
    if (!e.composedPath().includes(host)) return;
    if (e.type === 'keydown' && e.key === 'Escape') close();
    e.stopImmediatePropagation();
  };
  // Single exit path, so the window listeners are removed however the dialog is closed.
  const close = () => {
    for (const t of KEY_EVENTS) window.removeEventListener(t, onKey, true);
    host.remove();
  };
  host.tfClose = close;
  const input = h('textarea', { rows: 6, placeholder: 'Paste or type text here...', spellcheck: false, value: selectedText });
  const output = h('textarea', { rows: 6, readOnly: true, spellcheck: false });
  const stats = h('div', { className: 'stats' });

  function updateStats(label, text) {
    const t = text.trim();
    const w = t ? t.split(/\s+/).length : 0;
    const n = text ? lines(text).length : 0;
    const s = t ? text.split(/[.!?]+/).filter(x => x.trim()).length : 0;
    stats.textContent = '📊 ' + label + ': ' + Array.from(text).length + ' characters, ' + w + ' words, ' + n + ' lines, ' + s + ' sentences';
  }

  function run(type) {
    let result;
    try {
      result = TRANSFORMS[type](input.value);
    } catch (e) {
      result = 'Error: invalid input for this transformation (' + e.message + ')';
    }
    output.value = result;
    updateStats('Output', result);
  }

  function flash(btn, msg) {
    const label = btn.dataset.label || (btn.dataset.label = btn.textContent);
    btn.textContent = msg;
    clearTimeout(btn.flashTimer);
    btn.flashTimer = setTimeout(() => { btn.textContent = label; }, 2000);
  }

  async function copyOutput(e) {
    const btn = e.currentTarget;
    if (!output.value) return flash(btn, 'Nothing to copy');
    try {
      await navigator.clipboard.writeText(output.value);
      flash(btn, '✅ Copied!');
    } catch (err) {
      // Clipboard API unavailable or blocked: leave the text selected for a manual copy.
      output.focus();
      output.select();
      flash(btn, 'Press ⌘C / Ctrl+C');
    }
  }

  function clearText() {
    input.value = '';
    output.value = '';
    updateStats('Input', '');
    input.focus();
  }

  const box = h('div', { className: 'tf', role: 'dialog', 'aria-label': 'Text Formatter' },
    h('div', { className: 'head' },
      h('h3', { textContent: '✏️ Text Formatter' }),
      h('button', { className: 'close', textContent: '✕', title: 'Close (Esc)', 'aria-label': 'Close', onclick: close })),
    h('div', { className: 'sec' }, h('span', { className: 'lbl', textContent: 'Input Text:' }), input),
    ...GROUPS.map(([title, min, buttons]) => h('div', { className: 'sec' },
      h('span', { className: 'lbl', textContent: title }),
      h('div', { className: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(' + min + 'px,1fr))' },
        ...buttons.map(([type, label, color]) =>
          h('button', { textContent: label, style: 'background:' + color, onclick: () => run(type) }))))),
    h('div', { className: 'sec' }, h('span', { className: 'lbl', textContent: 'Output:' }), output),
    h('div', { className: 'acts' },
      h('button', { textContent: '📋 Copy Output', style: 'background:#28a745', onclick: copyOutput }),
      h('button', { textContent: '🗑️ Clear', style: 'background:#6c757d', onclick: clearText })),
    stats);

  for (const t of KEY_EVENTS) window.addEventListener(t, onKey, true);

  input.addEventListener('input', () => updateStats('Input', input.value));
  updateStats('Input', selectedText);

  root.append(box);
  (document.body || document.documentElement).append(host);
  input.focus();
})();
