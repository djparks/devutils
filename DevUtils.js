/* ---------------- sidebar ---------------- */
const TOOLS = [
  ['🕘','Unix Time Converter'],
  ['64','Base64 String Encode/Decode'],
  ['✳️','JWT Debugger'], ['%','URL Encode/Decode'],
  ['⇄','YAML / JSON / Properties'], ['JS','JavaScript Format / Minify'], ['Aa','Variable Name Formats'], ['01','Number Base Converter'],
  ['📅','Date Calculator'], ['#','Hash Generator'], ['🔐','Chmod Calculator'], ['ms','Milliseconds to Seconds'], ['⏰','Cron Expression'], ['🛡️','SAML Parser'], ['{}','JSON Path Highlighter'], ['≠','Text Comparator'], ['🎨','VS Code Workspace Colors']
];

let currentTool = 'Unix Time Converter';
const nav = document.getElementById('nav');
const tabPill = document.getElementById('tabPill');

function renderNav(filter = '') {
  const q = filter.trim().toLowerCase();
  nav.innerHTML = '';
  for (const [ico, name] of TOOLS) {
    if (q && !name.toLowerCase().includes(q)) continue;
    const el = document.createElement('div');
    el.className = 'nav-item' + (name === currentTool ? ' active' : '');
    el.innerHTML = `<span class="ico"></span><span class="nm"></span>`;
    el.querySelector('.ico').textContent = ico;
    el.querySelector('.nm').textContent = name;
    el.onclick = () => selectTool(name);
    nav.appendChild(el);
  }
}

function selectTool(name) {
  currentTool = name;
  tabPill.textContent = name;
  document.title = 'DevUtils — ' + name;
  renderNav(document.getElementById('navSearch').value);

  const unixToolEl = document.getElementById('unixTool');
  const jwtToolEl = document.getElementById('jwtTool');
  const urlToolEl = document.getElementById('urlTool');
  const b64ToolEl = document.getElementById('b64Tool');
  const cvToolEl = document.getElementById('cvTool');
  const nbToolEl = document.getElementById('nbTool');
  const dcToolEl = document.getElementById('dcTool');
  const hgToolEl = document.getElementById('hgTool');
  const cmToolEl = document.getElementById('cmTool');
  const msToolEl = document.getElementById('msTool');
  const crToolEl = document.getElementById('crTool');
  const sbToolEl = document.getElementById('sbTool');
  const jpToolEl = document.getElementById('jpTool');
  const tdToolEl = document.getElementById('tdTool');
  const vcToolEl = document.getElementById('vcTool');
  const jsToolEl = document.getElementById('jsTool');
  const vnToolEl = document.getElementById('vnTool');
  const otherToolEl = document.getElementById('otherTool');

  unixToolEl.style.display = 'none';
  jwtToolEl.style.display = 'none';
  urlToolEl.style.display = 'none';
  b64ToolEl.style.display = 'none';
  cvToolEl.style.display = 'none';
  nbToolEl.style.display = 'none';
  dcToolEl.style.display = 'none';
  hgToolEl.style.display = 'none';
  cmToolEl.style.display = 'none';
  msToolEl.style.display = 'none';
  crToolEl.style.display = 'none';
  sbToolEl.style.display = 'none';
  jpToolEl.style.display = 'none';
  tdToolEl.style.display = 'none';
  vcToolEl.style.display = 'none';
  jsToolEl.style.display = 'none';
  vnToolEl.style.display = 'none';
  otherToolEl.style.display = 'none';

  if (name === 'Unix Time Converter') {
    unixToolEl.style.display = 'flex';
    updateUnixTime();
  } else if (name === 'JWT Debugger') {
    jwtToolEl.style.display = 'flex';
    runJwt();
  } else if (name === 'URL Encode/Decode') {
    urlToolEl.style.display = 'flex';
    runUrl();
  } else if (name === 'Base64 String Encode/Decode') {
    b64ToolEl.style.display = 'flex';
    runB64();
  } else if (name === 'YAML / JSON / Properties') {
    cvToolEl.style.display = 'flex';
    runCv();
  } else if (name === 'Number Base Converter') {
    nbToolEl.style.display = 'flex';
  } else if (name === 'Date Calculator') {
    dcToolEl.style.display = 'flex';
    runDc();
  } else if (name === 'Hash Generator') {
    hgToolEl.style.display = 'flex';
    runHg();
  } else if (name === 'Chmod Calculator') {
    cmToolEl.style.display = 'flex';
    runCm();
  } else if (name === 'Milliseconds to Seconds') {
    msToolEl.style.display = 'flex';
    runMs();
  } else if (name === 'Cron Expression') {
    crToolEl.style.display = 'flex';
    runCr();
  } else if (name === 'SAML Parser') {
    sbToolEl.style.display = 'flex';
    runSb();
  } else if (name === 'JSON Path Highlighter') {
    jpToolEl.style.display = 'flex';
    runJp(false);
  } else if (name === 'Text Comparator') {
    tdToolEl.style.display = 'flex';
    runTd();
  } else if (name === 'VS Code Workspace Colors') {
    vcToolEl.style.display = 'flex';
    runVc();
  } else if (name === 'JavaScript Format / Minify') {
    jsToolEl.style.display = 'flex';
    runJs();
  } else if (name === 'Variable Name Formats') {
    vnToolEl.style.display = 'flex';
    runVn();
  } else {
    otherToolEl.style.display = 'flex';
    document.getElementById('otherToolName').textContent = name;
  }
}

renderNav();
const navSearchInput = document.getElementById('navSearch');
navSearchInput.addEventListener('input', e => renderNav(e.target.value));
document.getElementById('sidebarToggle').addEventListener('click', () => {
  const s = document.getElementById('sidebar');
  s.style.display = s.style.display === 'none' ? '' : 'none';
});

window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === '/') {
    e.preventDefault();
    navSearchInput.focus();
    navSearchInput.select();
  }
});

/* ---------------- helpers ---------------- */
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const pad = n => String(n).padStart(2, '0');

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); } catch { return; }
  const orig = btn.innerHTML;
  btn.innerHTML = '<span style="color:var(--green);font-size:12px;font-weight:600">✓</span>';
  setTimeout(() => btn.innerHTML = orig, 1000);
}

document.querySelectorAll('.btn-copy').forEach(btn => {
  btn.onclick = () => {
    const targetId = btn.dataset.copyTarget;
    const input = document.getElementById(targetId);
    if (input) copyText(input.value, btn);
  };
});

/* ---------------- Unix Time Converter ---------------- */
const unixInput = document.getElementById('unixInput');
const unixFormatSelect = document.getElementById('unixFormatSelect');
const btnNow = document.getElementById('btnNow');
const btnClearUnix = document.getElementById('btnClearUnix');

const outLocal = document.getElementById('outLocal');
const outUtc = document.getElementById('outUtc');
const outRelative = document.getElementById('outRelative');
const outUnix = document.getElementById('outUnix');
const outDayOfYear = document.getElementById('outDayOfYear');
const outWeekOfYear = document.getElementById('outWeekOfYear');
const outIsLeapYear = document.getElementById('outIsLeapYear');
const outOther1 = document.getElementById('outOther1');
const outOther2 = document.getElementById('outOther2');
const outOther3 = document.getElementById('outOther3');
const outOther4 = document.getElementById('outOther4');
const outOther5 = document.getElementById('outOther5');
const outOther6 = document.getElementById('outOther6');
const outOther7 = document.getElementById('outOther7');
const outOther8 = document.getElementById('outOther8');

function getISOWeek(date) {
  const target = new Date(date.valueOf());
  const dayNr = (date.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = target.valueOf();
  target.setMonth(0, 1);
  if (target.getDay() !== 4) {
    target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
  }
  return 1 + Math.ceil((firstThursday - target) / 604800000);
}

function formatRelativeTime(date) {
  const diffSec = Math.round((Date.now() - date.getTime()) / 1000);
  if (Math.abs(diffSec) < 5) return 'just now';
  if (diffSec > 0) {
    if (diffSec < 60) return `${diffSec}sec ago`;
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}min ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}hour ago`;
    if (diffSec < 30 * 86400) return `${Math.floor(diffSec / 86400)}days ago`;
    if (diffSec < 365 * 86400) return `${Math.floor(diffSec / (30 * 86400))}months ago`;
    const yrs = Math.floor(diffSec / (365 * 86400));
    return `${yrs}year${yrs > 1 ? 's' : ''} ago`;
  } else {
    const sec = Math.abs(diffSec);
    if (sec < 60) return `in ${sec}sec`;
    if (sec < 3600) return `in ${Math.floor(sec / 60)}min`;
    if (sec < 86400) return `in ${Math.floor(sec / 3600)}hour`;
    if (sec < 30 * 86400) return `in ${Math.floor(sec / 86400)}days`;
    if (sec < 365 * 86400) return `in ${Math.floor(sec / (30 * 86400))}months`;
    const yrs = Math.floor(sec / (365 * 86400));
    return `in ${yrs}year${yrs > 1 ? 's' : ''}`;
  }
}

function parseDateInput(raw, formatMode) {
  if (!raw || !raw.trim()) return null;
  const str = raw.trim();

  // 1. ISO format with T or Z / timezone
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/i.test(str)) {
    const t = Date.parse(str);
    if (!isNaN(t)) return new Date(t);
  }

  // 2. YYYY/MM/DD or YYYY-MM-DD or YYYY.MM.DD with optional time
  const ymdMatch = str.match(/^(\d{4})[\/\-. ](\d{1,2})[\/\-. ](\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/);
  if (ymdMatch) {
    const [_, y, m, d, h, min, s] = ymdMatch;
    const date = new Date(+y, +m - 1, +d, h ? +h : 0, min ? +min : 0, s ? +s : 0);
    if (!isNaN(date.getTime())) return date;
  }

  // 3. MM/DD/YYYY with optional time
  const mdyMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/);
  if (mdyMatch) {
    const [_, m, d, y, h, min, s] = mdyMatch;
    const date = new Date(+y, +m - 1, +d, h ? +h : 0, min ? +min : 0, s ? +s : 0);
    if (!isNaN(date.getTime())) return date;
  }

  // 4. DD-MM-YYYY or DD.MM.YYYY with optional time
  const dmyMatch = str.match(/^(\d{1,2})[\-.](\d{1,2})[\-.](\d{4})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/);
  if (dmyMatch) {
    const [_, d, m, y, h, min, s] = dmyMatch;
    const date = new Date(+y, +m - 1, +d, h ? +h : 0, min ? +min : 0, s ? +s : 0);
    if (!isNaN(date.getTime())) return date;
  }

  // 5. Text date with month names
  if (/[a-zA-Z]/.test(str) && !/\bnow\b/i.test(str)) {
    const t = Date.parse(str);
    if (!isNaN(t)) return new Date(t);
  }

  // 6. Number or Math expression (+ - * /)
  let mathStr = str.replace(/\bnow\b/gi, Math.floor(Date.now() / 1000));
  if (/^[\d\s+\-*/.()]+$/.test(mathStr)) {
    try {
      const num = Function('"use strict"; return (' + mathStr + ')')();
      if (typeof num === 'number' && !isNaN(num) && isFinite(num)) {
        if (formatMode === 'ms') {
          return new Date(num);
        } else if (formatMode === 's' && num < 1e11) {
          return new Date(num * 1000);
        } else {
          // Auto detect
          if (num > 1e16) return new Date(Math.floor(num / 1e6));
          if (num > 1e13) return new Date(Math.floor(num / 1e3));
          if (num > 3e10) return new Date(num);
          return new Date(num * 1000);
        }
      }
    } catch (e) {}
  }

  const fallback = Date.parse(str);
  if (!isNaN(fallback)) return new Date(fallback);

  return null;
}

function clearUnixOutputs() {
  outLocal.value = '';
  outUtc.value = '';
  outRelative.value = '';
  outUnix.value = '';
  outDayOfYear.value = '';
  outWeekOfYear.value = '';
  outIsLeapYear.value = '';
  outOther1.value = '';
  outOther2.value = '';
  outOther3.value = '';
  outOther4.value = '';
  outOther5.value = '';
  outOther6.value = '';
  outOther7.value = '';
  outOther8.value = '';
}

function updateUnixTime() {
  const raw = unixInput.value;
  if (!raw || !raw.trim()) {
    clearUnixOutputs();
    return;
  }

  const d = parseDateInput(raw, unixFormatSelect.value);
  if (!d || isNaN(d.getTime())) {
    clearUnixOutputs();
    outLocal.value = 'Invalid Date';
    return;
  }

  // Local
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  const tz = sign + pad(Math.floor(Math.abs(off)/60)) + pad(Math.abs(off)%60);
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  outLocal.value = `${DAYS[d.getDay()]} ${MONTHS[d.getMonth()]} ${pad(d.getDate())} ${time} ${tz} ${d.getFullYear()}`;

  // UTC
  outUtc.value = `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}Z`;

  // Relative
  outRelative.value = formatRelativeTime(d);

  // Unix time
  outUnix.value = Math.floor(d.getTime() / 1000);

  // Day of year
  const start = new Date(d.getFullYear(), 0, 1);
  const diff = d - start + (start.getTimezoneOffset() - d.getTimezoneOffset()) * 60000;
  outDayOfYear.value = Math.floor(diff / 86400000) + 1;

  // Week of year
  outWeekOfYear.value = getISOWeek(d);

  // Is leap year?
  const y = d.getFullYear();
  const isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  outIsLeapYear.value = isLeap ? 'true' : 'false';

  // Other formats (local)
  outOther1.value = `${DAYS_FULL[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  outOther2.value = `${pad(d.getMonth()+1)}/${pad(d.getDate())}/${d.getFullYear()}`;
  outOther3.value = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  outOther4.value = `${pad(d.getMonth()+1)}-${pad(d.getDate())}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

  let h12 = d.getHours() % 12;
  if (!h12) h12 = 12;
  const ampm = d.getHours() >= 12 ? 'PM' : 'AM';
  outOther5.value = `${MONTHS[d.getMonth()]} ${d.getDate()}, ${h12}:${pad(d.getMinutes())} ${ampm}`;

  outOther6.value = `${MONTHS_FULL[d.getMonth()]} ${d.getFullYear()}`;
  outOther7.value = `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  outOther8.value = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${String(d.getMilliseconds()).padStart(3,'0')}`;
}

unixInput.addEventListener('input', updateUnixTime);
unixFormatSelect.addEventListener('change', updateUnixTime);
btnNow.onclick = () => {
  unixInput.value = Math.floor(Date.now() / 1000);
  updateUnixTime();
  unixInput.focus();
};
btnClearUnix.onclick = () => {
  unixInput.value = '';
  updateUnixTime();
  unixInput.focus();
};

/* ----- Date to timestamp (human date -> selected input format) ----- */
const h2dFields = ['h2dY', 'h2dMo', 'h2dD', 'h2dH', 'h2dMi', 'h2dS'].map(id => document.getElementById(id));
const h2dText = document.getElementById('h2dText');
const h2dHint = document.getElementById('h2dHint');
const H2D_HINT = h2dHint.textContent;
const H2D_MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const h2dUtc = () => document.querySelector('input[name="h2dZone"]:checked').value === 'utc';

// Builds a Date from parts, rejecting roll-overs like 31 Feb. offsetMin = explicit zone offset (null = use local/utc choice)
function h2dBuild(y, mo, d, h, mi, s, ms, utc, offsetMin) {
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59 || s > 59) throw 'Out-of-range date or time value';
  const asUtc = offsetMin !== null || utc;
  let t = asUtc ? Date.UTC(y, mo - 1, d, h, mi, s, ms) : new Date(y, mo - 1, d, h, mi, s, ms).getTime();
  const c = new Date(t);
  const parts = asUtc ? [c.getUTCFullYear(), c.getUTCMonth() + 1, c.getUTCDate()] : [c.getFullYear(), c.getMonth() + 1, c.getDate()];
  if (parts[0] !== y || parts[1] !== mo || parts[2] !== d) throw `${MONTHS_FULL[mo - 1] || 'That month'} ${y} has no day ${d}`;
  if (offsetMin !== null) t -= offsetMin * 60000;
  return new Date(t);
}

// Parses a free-text human date. Returns a Date or throws a readable message.
function h2dParse(raw, utc) {
  let s = raw.trim().replace(/\s+/g, ' ');
  if (!s) throw 'Type a date first';
  if (/^now$/i.test(s)) return new Date();

  // explicit zone at the end: Z, UTC, GMT, +02:00, GMT+2, UTC-05:30
  let offsetMin = null;
  // (numeric offsets only after a time, so "16-11-2026" isn't read as offset -20:26)
  const z = /\s*\b(?:UTC|GMT)(?:\s*([+-])(\d{1,2})(?::?(\d{2}))?)?$/i.exec(s)
    || /(?<=\d)\s*Z$/i.exec(s)
    || /(?<=:\d{2}(?:[.,]\d+)?)\s*([+-])(\d{2}):?(\d{2})$/.exec(s);
  if (z) {
    offsetMin = z[1] ? (z[1] === '-' ? -1 : 1) * (+z[2] * 60 + +(z[3] || 0)) : 0;
    s = s.slice(0, z.index).trim();
  }
  s = s.replace(/(\d)T(\d)/i, '$1 $2').replace(/^(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*,?\s*/i, '');

  // time: 14:30, 2:30:15.250, 2:30 PM, 9am
  let h = 0, mi = 0, sec = 0, ms = 0, hasTime = false;
  const tm = /(?:^|\s)(\d{1,2}):(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?(?:\s*([ap])\.?m\.?)?(?=\s|$)/i.exec(s)
    || /(?:^|\s)(\d{1,2})()()()\s*([ap])\.?m\.?(?=\s|$)/i.exec(s);
  if (tm) {
    hasTime = true;
    h = +tm[1]; mi = +(tm[2] || 0); sec = +(tm[3] || 0); ms = +((tm[4] || '0').padEnd(3, '0').slice(0, 3));
    if (tm[5]) {
      if (h < 1 || h > 12) throw 'With AM/PM the hour must be 1–12';
      h = (h % 12) + (/p/i.test(tm[5]) ? 12 : 0);
    }
    s = (s.slice(0, tm.index) + ' ' + s.slice(tm.index + tm[0].length)).trim().replace(/[,\s]+$/, '');
  }

  // date part
  let y, mo, d, m;
  const today = new Date();
  const base = (offsetMin !== null || utc)
    ? [today.getUTCFullYear(), today.getUTCMonth() + 1, today.getUTCDate()]
    : [today.getFullYear(), today.getMonth() + 1, today.getDate()];
  const rel = { today: 0, tomorrow: 1, yesterday: -1 };
  const monthIdx = name => {
    const i = H2D_MONTHS.indexOf(name.slice(0, 3).toLowerCase());
    if (i < 0) throw `Unknown month "${name}"`;
    return i + 1;
  };
  if (!s || s.toLowerCase() in rel) {
    if (!s && !hasTime) throw 'Couldn\'t find a date or time';
    const dt = new Date(Date.UTC(base[0], base[1] - 1, base[2] + (rel[s.toLowerCase()] || 0)));
    [y, mo, d] = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
  } else if ((m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(s))) {
    [y, mo, d] = [+m[1], +m[2], +m[3]];                                   // Y-M-D
  } else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s))) {
    [mo, d, y] = [+m[1], +m[2], +m[3]];                                   // M/D/Y (US)
  } else if ((m = /^(\d{1,2})[-.](\d{1,2})[-.](\d{4})$/.exec(s))) {
    [d, mo, y] = [+m[1], +m[2], +m[3]];                                   // D-M-Y / D.M.Y
  } else if ((m = /^([a-z]{3,})\.?[ -](\d{1,2})(?:st|nd|rd|th)?,?[ -](\d{4})$/i.exec(s))) {
    [mo, d, y] = [monthIdx(m[1]), +m[2], +m[3]];                          // Nov 16, 2026
  } else if ((m = /^(\d{1,2})(?:st|nd|rd|th)?[ -]([a-z]{3,})\.?,?[ -](\d{4})$/i.exec(s))) {
    [d, mo, y] = [+m[1], monthIdx(m[2]), +m[3]];                          // 16 Nov 2026
  } else if ((m = /^(\d{4})[ -]([a-z]{3,})\.?[ -](\d{1,2})$/i.exec(s))) {
    [y, mo, d] = [+m[1], monthIdx(m[2]), +m[3]];                          // 2026 Nov 16
  } else {
    throw `Couldn't understand "${raw.trim()}"`;
  }
  return h2dBuild(y, mo, d, h, mi, sec, ms, utc, offsetMin);
}

function h2dFromFields() {
  const v = h2dFields.map(el => el.value.trim());
  h2dFields.forEach(el => el.classList.remove('err'));
  const bad = v.findIndex((x, i) => i < 3 ? !/^\d+$/.test(x) : x !== '' && !/^\d+$/.test(x));
  if (bad >= 0) { h2dFields[bad].classList.add('err'); throw 'Year, month and day are required; use whole numbers'; }
  const [y, mo, d, h, mi, s] = v.map(x => +(x || 0));
  try { return h2dBuild(y, mo, d, h, mi, s, 0, h2dUtc(), null); }
  catch (e) {
    const i = mo < 1 || mo > 12 ? 1 : h > 23 ? 3 : mi > 59 ? 4 : s > 59 ? 5 : 2;
    h2dFields[i].classList.add('err');
    throw e;
  }
}

const H2D_LABELS = { s: '→ Unix time', ms: '→ Milliseconds', iso: '→ ISO 8601', auto: '→ Unix time' };
function h2dUpdateButtons() {
  for (const id of ['h2dFieldsBtn', 'h2dTextBtn']) document.getElementById(id).textContent = H2D_LABELS[unixFormatSelect.value];
}

function h2dApply(getDate, srcEl) {
  if (srcEl) srcEl.classList.remove('err');
  let d;
  try { d = getDate(); } catch (e) {
    if (srcEl) srcEl.classList.add('err');
    h2dHint.className = 'unix-h2d-hint bad';
    h2dHint.textContent = String(e);
    return;
  }
  const fmt = unixFormatSelect.value;
  unixInput.value = fmt === 'ms' ? String(d.getTime())
    : fmt === 'iso' ? d.toISOString().replace('.000Z', 'Z')
    : String(Math.floor(d.getTime() / 1000));
  updateUnixTime();
  h2dHint.className = 'unix-h2d-hint ok';
  h2dHint.textContent = '✓ ' + outLocal.value + '  =  ' + outUtc.value;
}

(function h2dInit() {
  const n = new Date();
  [n.getFullYear(), n.getMonth() + 1, n.getDate(), n.getHours(), n.getMinutes(), n.getSeconds()]
    .forEach((v, i) => { h2dFields[i].value = i ? pad(v) : v; });
  h2dUpdateButtons();
})();
document.getElementById('h2dFieldsBtn').onclick = () => h2dApply(h2dFromFields, null);
document.getElementById('h2dTextBtn').onclick = () => h2dApply(() => h2dParse(h2dText.value, h2dUtc()), h2dText);
h2dText.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('h2dTextBtn').click(); });
for (const el of h2dFields) el.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('h2dFieldsBtn').click(); });
h2dText.addEventListener('input', () => {
  h2dText.classList.remove('err');
  if (h2dHint.classList.contains('bad')) { h2dHint.className = 'unix-h2d-hint'; h2dHint.textContent = H2D_HINT; }
});
unixFormatSelect.addEventListener('change', h2dUpdateButtons);

/* ---------------- JWT Debugger ---------------- */
function b64urlToBytes(str) {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const b64urlToText = s => new TextDecoder().decode(b64urlToBytes(s));
const bytesToB64url = bytes =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

function highlightJSON(text) {
  return esc(text).replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b|\b(true|false|null)\b|([{}\[\],:])/g,
    (m, str, colon, num, lit, punct) => {
      if (str) return colon
        ? `<span class="j-key">${str}</span><span class="j-punct">${colon}</span>`
        : `<span class="j-str">${str}</span>`;
      if (num) return `<span class="j-num">${num}</span>`;
      if (lit) return `<span class="j-bool">${lit}</span>`;
      return `<span class="j-punct">${punct}</span>`;
    });
}

const ta = document.getElementById('token');
const hl = document.getElementById('highlight');
const verdict = document.getElementById('verdict');
const headerBox = document.getElementById('headerBox');
const payloadBox = document.getElementById('payloadBox');
const claimsMeta = document.getElementById('claimsMeta');
const algSel = document.getElementById('alg');
const secretInput = document.getElementById('secret');

function paintToken(v) {
  const parts = v.split('.');
  const cls = ['t-h', 't-p', 't-s'];
  let html = '';
  parts.forEach((p, i) => {
    if (i) html += `<span class="t-d">.</span>`;
    html += `<span class="${cls[i] || 't-d'}">${esc(p)}</span>`;
  });
  hl.innerHTML = html + '\n';
  hl.scrollTop = ta.scrollTop;
}

function prettyOrRaw(text) {
  try { return JSON.stringify(JSON.parse(text), null, 2); } catch { return text; }
}

function fmtTime(sec) {
  const d = new Date(sec * 1000);
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T` +
         `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` +
         `${sign}${pad(Math.floor(Math.abs(off)/60))}:${pad(Math.abs(off)%60)}`;
}

function setVerdict(state, text) {
  verdict.className = 'verdict' + (state === 'ok' ? '' : state === 'bad' ? ' bad' : ' idle');
  verdict.textContent = text;
}

let decoded = { header: null, payload: null };

async function runJwt() {
  const raw = ta.value.trim();
  paintToken(ta.value);

  if (!raw) {
    headerBox.innerHTML = ''; payloadBox.innerHTML = ''; claimsMeta.textContent = '';
    decoded = { header: null, payload: null };
    setVerdict('idle', 'Enter a JWT above');
    return;
  }

  const parts = raw.split('.');
  let headerText = '', payloadText = '', headerObj = null, payloadObj = null;

  try { headerText = prettyOrRaw(b64urlToText(parts[0] || '')); headerObj = JSON.parse(headerText); }
  catch { headerText = ''; }
  try { payloadText = prettyOrRaw(b64urlToText(parts[1] || '')); payloadObj = JSON.parse(payloadText); }
  catch { payloadText = ''; }

  headerBox.innerHTML = headerText
    ? highlightJSON(headerText) : '<span class="j-err">Invalid header segment</span>';
  payloadBox.innerHTML = payloadText
    ? highlightJSON(payloadText) : '<span class="j-err">Invalid payload segment</span>';
  decoded = { header: headerText, payload: payloadText };

  // claim timestamps
  const bits = [];
  if (payloadObj) {
    if (typeof payloadObj.iat === 'number') bits.push('Issued At: ' + fmtTime(payloadObj.iat));
    if (typeof payloadObj.nbf === 'number') bits.push('Not Before: ' + fmtTime(payloadObj.nbf));
    if (typeof payloadObj.exp === 'number') bits.push('Expires At: ' + fmtTime(payloadObj.exp));
  }
  claimsMeta.innerHTML = bits.length
    ? bits.map(esc).join('<br>') + ' <span style="opacity:.55">👁</span>' : '';

  // keep the alg picker in sync with the token header
  if (headerObj && typeof headerObj.alg === 'string') {
    const want = headerObj.alg.toUpperCase();
    if ([...algSel.options].some(o => o.value === want || o.text === want)) algSel.value = want;
  }
  const alg = algSel.value;
  document.getElementById('sigFn').textContent =
    alg.startsWith('HS') ? 'HMACSHA' + alg.slice(2) : alg;

  if (parts.length !== 3 || !parts[2]) { setVerdict('bad', '✕ Invalid JWT — expected three segments'); return; }
  if (!alg.startsWith('HS')) { setVerdict('idle', `Signature check for ${alg} is not supported`); return; }

  try {
    const key = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(secretInput.value),
      { name: 'HMAC', hash: 'SHA-' + alg.slice(2) }, false, ['sign']);
    const mac = new Uint8Array(await crypto.subtle.sign(
      'HMAC', key, new TextEncoder().encode(parts[0] + '.' + parts[1])));
    const ok = bytesToB64url(mac) === parts[2];
    setVerdict(ok ? 'ok' : 'bad', ok ? '✓ Signature Verified' : '✕ Invalid Signature');
  } catch (e) {
    setVerdict('bad', '✕ Could not verify: ' + e.message);
  }
}

ta.addEventListener('input', runJwt);
ta.addEventListener('scroll', () => { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; });
secretInput.addEventListener('input', runJwt);
algSel.addEventListener('change', runJwt);

/* ---------------- JWT toolbar actions ---------------- */
const SAMPLE = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.vqb33-7FqzFWPNlr0ElW1v2RjJRZBel3CdDHBWD7y_o';

document.getElementById('btnSample').onclick = () => { ta.value = SAMPLE; secretInput.value = 'your-secret'; runJwt(); };
document.getElementById('btnClear').onclick = () => { ta.value = ''; runJwt(); ta.focus(); };
document.getElementById('btnCopyToken').onclick = e => copyText(ta.value, e.currentTarget);
for (const b of document.querySelectorAll('[data-copy]'))
  b.onclick = e => copyText(decoded[b.dataset.copy] || '', e.currentTarget);

/* ---------------- URL Encode/Decode ---------------- */
const urlInput = document.getElementById('urlInput');
const urlOutput = document.getElementById('urlOutput');
const urlModeSel = document.getElementById('urlMode');
const urlStatus = document.getElementById('urlStatus');
const urlDir = () => document.querySelector('input[name="urlDir"]:checked').value;

const URL_SAMPLE = 'abc 0123 !@#$%^&*()|+?"<>\',.;:` {"store":{"book":[{"category":"reference", "sold": false,"author":"Nigel Rees","title":"Sayings of the Century","price":8.95},{"category":"fiction","author":"Evelyn Waugh","title":"Sword of Honour","price":12.99}],"bicycle":{"color":"red","price":19.95}}}';

// RFC 3986: only unreserved characters (A-Z a-z 0-9 - . _ ~) stay literal
const rfc3986Encode = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

function urlTransform(text, dir, mode) {
  if (dir === 'encode') {
    if (mode === 'form') return rfc3986Encode(text).replace(/%20/g, '+');
    if (mode === 'uri') return encodeURI(text).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
    return rfc3986Encode(text);
  }
  if (mode === 'form') text = text.replace(/\+/g, ' ');
  return mode === 'uri' ? decodeURI(text) : decodeURIComponent(text);
}

function runUrl() {
  urlInput.classList.remove('err');
  urlStatus.className = 'url-status';
  urlStatus.textContent = '';
  try {
    urlOutput.value = urlTransform(urlInput.value, urlDir(), urlModeSel.value);
  } catch (e) {
    urlOutput.value = '';
    urlInput.classList.add('err');
    urlStatus.className = 'url-status bad';
    urlStatus.textContent = 'Invalid percent-encoded input (' + e.message + ')';
  }
}

urlInput.addEventListener('input', runUrl);
urlModeSel.addEventListener('change', runUrl);
for (const r of document.querySelectorAll('input[name="urlDir"]')) r.addEventListener('change', runUrl);
document.getElementById('urlSample').onclick = () => {
  urlInput.value = urlDir() === 'decode' ? urlTransform(URL_SAMPLE, 'encode', urlModeSel.value) : URL_SAMPLE;
  runUrl();
};
document.getElementById('urlClear').onclick = () => { urlInput.value = ''; runUrl(); urlInput.focus(); };
document.getElementById('urlCopy').onclick = e => copyText(urlOutput.value, e.currentTarget);
document.getElementById('urlUseAsInput').onclick = () => {
  urlInput.value = urlOutput.value;
  document.querySelector('input[name="urlDir"]:not(:checked)').checked = true;
  runUrl();
};

/* ---------------- Base64 Encode/Decode ---------------- */
const b64Input = document.getElementById('b64Input');
const b64Output = document.getElementById('b64Output');
const b64Status = document.getElementById('b64Status');
const b64Dir = () => document.querySelector('input[name="b64Dir"]:checked').value;

const B64_SAMPLE = '{"store":{"book":[{"category":"reference", "sold": false,"author":"Nigel Rees","title":"Sayings of the Century","price":8.95},{"category":"fiction","author":"Evelyn Waugh","title":"Sword of Honour","price":12.99},{"category":"fiction","author":"J. R. R. Tolkien","title":"The Lord of the Rings","act": null,"isbn":"0-395-19395-8","price":22.99}],"bicycle":{"color":"red","price":19.95}}}';

function runB64() {
  b64Input.classList.remove('err');
  b64Status.className = 'url-status';
  b64Status.textContent = '';
  try {
    if (b64Dir() === 'encode') {
      b64Output.value = btoa(unescape(encodeURIComponent(b64Input.value)));
    } else {
      b64Output.value = decodeURIComponent(escape(atob(b64Input.value.replace(/\s/g, ''))));
    }
  } catch (e) {
    b64Output.value = '';
    b64Input.classList.add('err');
    b64Status.className = 'url-status bad';
    b64Status.textContent = 'Invalid Base64 input (' + e.message + ')';
  }
}

b64Input.addEventListener('input', runB64);
for (const r of document.querySelectorAll('input[name="b64Dir"]')) r.addEventListener('change', runB64);
document.getElementById('b64Sample').onclick = () => {
  b64Input.value = b64Dir() === 'decode' ? btoa(unescape(encodeURIComponent(B64_SAMPLE))) : B64_SAMPLE;
  runB64();
};
document.getElementById('b64Clear').onclick = () => { b64Input.value = ''; runB64(); b64Input.focus(); };
document.getElementById('b64Copy').onclick = e => copyText(b64Output.value, e.currentTarget);
document.getElementById('b64UseAsInput').onclick = () => {
  b64Input.value = b64Output.value;
  document.querySelector('input[name="b64Dir"]:not(:checked)').checked = true;
  runB64();
};

/* ---------------- YAML <-> JSON ---------------- */
function yamlResolvePlain(s) {
  if (s === '' || s === '~' || /^(null|Null|NULL)$/.test(s)) return null;
  if (/^(true|True|TRUE)$/.test(s)) return true;
  if (/^(false|False|FALSE)$/.test(s)) return false;
  let n;
  if (/^[-+]?\d+$/.test(s)) { n = Number(s); return Number.isSafeInteger(n) ? n : s; }
  if (/^0x[0-9a-fA-F]+$/.test(s)) { n = parseInt(s.slice(2), 16); return Number.isSafeInteger(n) ? n : s; }
  if (/^0o[0-7]+$/.test(s)) { n = parseInt(s.slice(2), 8); return Number.isSafeInteger(n) ? n : s; }
  if (/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return Number(s);
  return s;
}

// Parses a quoted scalar starting at text[pos]; returns {value, end} or null when the closing quote is missing.
function yamlParseQuoted(text, pos) {
  const q = text[pos];
  let cur = '', i = pos + 1;
  const ESC = {0:'\0',a:'\x07',b:'\b',t:'\t','\t':'\t',n:'\n',v:'\v',f:'\f',r:'\r',e:'\x1b',' ':' ','"':'"','/':'/','\\':'\\',N:'\u0085',_:'\u00a0',L:'\u2028',P:'\u2029'};
  let out = '';
  for (; i < text.length; i++) {
    const c = text[i];
    if (q === "'") {
      if (c === "'") {
        if (text[i + 1] === "'") { cur += "'"; i++; continue; }
        out += cur; return { value: yamlFoldQuoted(out), end: i + 1 };
      }
      cur += c;
    } else {
      if (c === '"') { out += cur; return { value: yamlFoldQuoted(out), end: i + 1 }; }
      if (c === '\\') {
        const d = text[++i];
        if (d === undefined) return null;
        if (d === '\n') { // escaped line break: join lines, drop leading whitespace of next line
          cur += '\u0001'; while (text[i + 1] === ' ' || text[i + 1] === '\t') i++;
        } else if (d === 'x' || d === 'u' || d === 'U') {
          const len = d === 'x' ? 2 : d === 'u' ? 4 : 8;
          const hex = text.slice(i + 1, i + 1 + len);
          if (!new RegExp('^[0-9a-fA-F]{' + len + '}$').test(hex)) throw new Error('Invalid escape sequence \\' + d + hex);
          const ch = String.fromCodePoint(parseInt(hex, 16));
          cur += '\u0002' + (ch === '\n' ? '\u0003' : ch) + '\u0002'; i += len;
        } else if (d in ESC) {
          cur += '\u0002' + (ESC[d] === '\n' ? '\u0003' : ESC[d]) + '\u0002';
        } else throw new Error('Unknown escape sequence \\' + d);
      } else cur += c;
    }
  }
  return null;
}

// Folds line breaks of a multi-line quoted scalar (\u0002 wraps escaped chars so they are never trimmed)
function yamlFoldQuoted(s) {
  const done = r => r.replace(/[\u0002]/g, '').replace(/\u0003/g, '\n');
  if (s.indexOf('\n') === -1 && s.indexOf('\u0001') === -1) return done(s);
  const lines = s.split('\n');
  let res = '';
  for (let k = 0; k < lines.length; k++) {
    let l = lines[k];
    if (k > 0) l = l.replace(/^[ \t]+/, '');
    if (k < lines.length - 1) l = l.replace(/[ \t]+$/, '');
    if (k === 0) { res = l; continue; }
    if (l === '') { res += '\n'; continue; }
    const prev = lines[k - 1].trim();
    res += (prev === '' ? '' : ' ') + l;
  }
  return done(res.replace(/ ?\u0001/g, ''));
}

function yamlStripComment(s) {
  let inS = false, inD = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], p = i ? s[i - 1] : ' ';
    if (inD) { if (c === '\\') i++; else if (c === '"') inD = false; continue; }
    if (inS) { if (c === "'") inS = false; continue; }
    if (c === '"' && /[\s\[{,:]/.test(p)) inD = true;
    else if (c === "'" && /[\s\[{,:]/.test(p)) inS = true;
    else if (c === '#' && /\s/.test(p)) return s.slice(0, i).trimEnd();
  }
  return s.trimEnd();
}

// Index of the key/value separating colon of a block-mapping line, or -1
function yamlFindColon(s) {
  if (s[0] === '"' || s[0] === "'") {
    let r; try { r = yamlParseQuoted(s, 0); } catch { return -1; }
    if (!r) return -1;
    let j = r.end;
    while (s[j] === ' ' || s[j] === '\t') j++;
    return s[j] === ':' && (j + 1 === s.length || /\s/.test(s[j + 1])) ? j : -1;
  }
  if (s[0] === '[' || s[0] === '{' || s[0] === '|' || s[0] === '>' || s[0] === '*' && !/\s:/.test(s)) return -1;
  for (let i = 0; i < s.length; i++)
    if (s[i] === ':' && (i + 1 === s.length || /\s/.test(s[i + 1]))) return i;
  return -1;
}

function yamlParseFlow(text, anchors) {
  let p = 0;
  const err = m => { throw new Error(m + ' in flow collection'); };
  const ws = () => { while (p < text.length && /[\s]/.test(text[p])) p++; };
  function scalar(inKey) {
    ws();
    const c = text[p];
    if (c === '"' || c === "'") {
      const r = yamlParseQuoted(text, p);
      if (!r) err('Unterminated string');
      p = r.end; return { v: r.value, quoted: true };
    }
    const start = p;
    while (p < text.length) {
      const d = text[p];
      if (',[]{}'.indexOf(d) !== -1) break;
      if (d === ':' && (p + 1 >= text.length || /[\s,\[\]{}]/.test(text[p + 1]))) break;
      p++;
    }
    const raw = text.slice(start, p).trim();
    if (raw[0] === '*') {
      const name = raw.slice(1);
      if (!(name in anchors)) throw new Error('Unknown alias *' + name);
      return { v: anchors[name], quoted: true };
    }
    return { v: yamlResolvePlain(raw), quoted: false, raw };
  }
  function value() {
    ws();
    if (text[p] === '[') {
      p++; const arr = [];
      for (;;) {
        ws();
        if (text[p] === ']') { p++; return arr; }
        if (p >= text.length) err('Missing "]"');
        let item = value();
        ws();
        if (text[p] === ':') { // single pair inside a sequence
          p++; const o = Object.create(null); o[String(item)] = value(); item = o; ws();
        }
        arr.push(item);
        if (text[p] === ',') p++;
        else if (text[p] !== ']') err('Expected "," or "]"');
      }
    }
    if (text[p] === '{') {
      p++; const obj = Object.create(null);
      for (;;) {
        ws();
        if (text[p] === '}') { p++; return obj; }
        if (p >= text.length) err('Missing "}"');
        const k = scalar(true); ws();
        let v = null;
        if (text[p] === ':') { p++; ws(); v = (text[p] === ',' || text[p] === '}') ? null : value(); }
        obj[String(k.v)] = v; ws();
        if (text[p] === ',') p++;
        else if (text[p] !== '}') err('Expected "," or "}"');
      }
    }
    const s = scalar(false);
    return s.quoted ? s.v : s.v;
  }
  const v = value();
  ws();
  if (p < text.length) err('Unexpected "' + text[p] + '"');
  return v;
}

function yamlParseDocument(text) {
  const lines = text.split('\n');
  const anchors = Object.create(null);
  let i = 0;
  const lineNo = () => 'line ' + (i + 1);
  const fail = m => { throw new Error(m + ' (' + lineNo() + ')'); };
  const indentOf = l => l.length - l.trimStart().length;
  const skipBlank = () => { while (i < lines.length && /^\s*(#.*)?$/.test(lines[i])) i++; };
  const isSeqLine = c => c === '-' || c.startsWith('- ') || c.startsWith('-\t');

  function parseBlock(indent) {
    skipBlank();
    if (i >= lines.length) return null;
    const line = lines[i];
    if (line.includes('\t') && /^\s*\t/.test(line)) fail('Tabs are not allowed for indentation');
    const content = yamlStripComment(line.trim());
    if (isSeqLine(content)) return parseSeq(indentOf(line));
    if (yamlFindColon(content) !== -1) return parseMap(indentOf(line));
    return parseValue(content, indent - 1);
  }

  function parseNested(parentInd, allowSameIndentSeq) {
    skipBlank();
    if (i >= lines.length) return null;
    const ind = indentOf(lines[i]);
    if (ind > parentInd) return parseBlock(ind);
    if (allowSameIndentSeq && ind === parentInd && isSeqLine(yamlStripComment(lines[i].trim()))) return parseSeq(ind);
    return null;
  }

  function parseSeq(ind) {
    const arr = [];
    for (;;) {
      skipBlank();
      if (i >= lines.length) break;
      const line = lines[i];
      const li = indentOf(line);
      const content = yamlStripComment(line.trim());
      if (li < ind) break;
      if (li > ind) fail('Bad indentation of a sequence entry');
      if (!isSeqLine(content)) break;
      const rest = content.slice(1);
      const restTrim = rest.trim();
      if (restTrim === '') { i++; arr.push(parseNested(ind, false)); continue; }
      const restIndent = li + 1 + (rest.length - rest.trimStart().length);
      lines[i] = ' '.repeat(restIndent) + line.trim().slice(1).trimStart();
      arr.push(parseBlock(restIndent));
    }
    return arr;
  }

  function parseMap(ind) {
    const obj = Object.create(null);
    const merges = [];
    for (;;) {
      skipBlank();
      if (i >= lines.length) break;
      const line = lines[i];
      const li = indentOf(line);
      if (li < ind) break;
      if (li > ind) fail('Bad indentation of a mapping entry');
      if (/^\s*\t/.test(line)) fail('Tabs are not allowed for indentation');
      const content = yamlStripComment(line.trim());
      const ci = yamlFindColon(content);
      if (ci === -1) { if (isSeqLine(content)) break; fail('Expected a "key: value" pair'); }
      let key;
      const kt = content.slice(0, ci).trim();
      if (kt[0] === '"' || kt[0] === "'") key = yamlParseQuoted(kt, 0).value;
      else if (kt[0] === '*') { key = anchors[kt.slice(1)]; if (key === undefined) fail('Unknown alias ' + kt); }
      else key = yamlResolvePlain(kt);
      key = String(key === null && kt !== 'null' && kt !== '~' && kt !== '' ? kt : key);
      const rest = content.slice(ci + 1).trim();
      let val;
      const m = rest.match(/^&([^\s,\[\]{}]+)\s*(.*)$/);
      if (m) {
        const inner = m[2];
        val = inner === '' ? (i++, parseNested(ind, true)) : parseValue(inner, ind);
        anchors[m[1]] = val;
      } else if (rest === '') { i++; val = parseNested(ind, true); }
      else val = parseValue(rest, ind);
      if (key === '<<' && kt === '<<') merges.push(val);
      else obj[key] = val;
    }
    for (const mv of merges)
      for (const src of Array.isArray(mv) ? mv : [mv])
        if (src && typeof src === 'object')
          for (const k of Object.keys(src)) if (!(k in obj)) obj[k] = src[k];
    return obj;
  }

  // Parses the scalar / flow value that starts on the current line (line i is consumed)
  function parseValue(rest, parentInd) {
    let anchor = null;
    const am = rest.match(/^&([^\s,\[\]{}]+)\s*(.*)$/);
    if (am) { anchor = am[1]; rest = am[2]; }
    rest = rest.replace(/^!\S*\s*/, ''); // ignore tags
    let v;
    if (rest === '') { i++; v = parseNested(parentInd, false); }
    else if (rest[0] === '|' || rest[0] === '>') { i++; v = parseBlockScalar(rest, parentInd); }
    else if (rest[0] === '"' || rest[0] === "'") {
      let text = rest, r = yamlParseQuoted(text, 0);
      while (!r && i + 1 < lines.length) { i++; text += '\n' + lines[i]; r = yamlParseQuoted(text, 0); }
      if (!r) fail('Unterminated quoted string');
      const trail = yamlStripComment(text.slice(r.end).trim());
      if (trail) fail('Unexpected text after quoted string');
      i++; v = r.value;
    } else if (rest[0] === '[' || rest[0] === '{') {
      let text = rest;
      const balanced = t => {
        let depth = 0, inS = false, inD = false;
        for (let k = 0; k < t.length; k++) {
          const c = t[k];
          if (inD) { if (c === '\\') k++; else if (c === '"') inD = false; continue; }
          if (inS) { if (c === "'") inS = false; continue; }
          if (c === '"') inD = true; else if (c === "'" && /[\s\[{,:]/.test(k ? t[k - 1] : ' ')) inS = true;
          else if (c === '[' || c === '{') depth++; else if (c === ']' || c === '}') depth--;
        }
        return depth <= 0;
      };
      while (!balanced(text) && i + 1 < lines.length) { i++; text += '\n' + yamlStripComment(lines[i]); }
      i++; v = yamlParseFlow(text, anchors);
    } else if (rest[0] === '*') {
      const name = rest.slice(1).trim();
      if (!(name in anchors)) fail('Unknown alias *' + name);
      i++; v = anchors[name];
    } else {
      let text = rest;
      if (yamlFindColon(rest) !== -1) fail('Mapping values are not allowed here');
      i++;
      for (;;) { // multi-line plain scalar
        let j = i;
        while (j < lines.length && lines[j].trim() === '') j++;
        if (j >= lines.length) break;
        const l = lines[j];
        if (indentOf(l) <= parentInd || /^\s*#/.test(l)) break;
        const cont = yamlStripComment(l.trim());
        if (yamlFindColon(cont) !== -1) { i = j; fail('Bad indentation of a mapping entry'); }
        text += (j - i > 0 ? '\n'.repeat(j - i) : ' ') + cont;
        i = j + 1;
      }
      v = yamlResolvePlain(text.replace(/ ?\n/g, m => m.trim() ? m : '\n'));
    }
    if (anchor) anchors[anchor] = v;
    return v;
  }

  function parseBlockScalar(header, parentInd) {
    const hm = header.match(/^([|>])([-+]?)(\d?)([-+]?)\s*(#.*)?$/);
    if (!hm) fail('Invalid block scalar header "' + header + '"');
    const style = hm[1], chomp = hm[2] || hm[4], explicit = hm[3] ? Number(hm[3]) : 0;
    let blockInd = -1;
    if (explicit) blockInd = Math.max(parentInd, 0) + explicit;
    else {
      let j = i;
      while (j < lines.length && lines[j].trim() === '') j++;
      if (j < lines.length && indentOf(lines[j]) > parentInd) blockInd = indentOf(lines[j]);
    }
    const body = [];
    if (blockInd >= 0)
      while (i < lines.length) {
        const l = lines[i];
        if (l.trim() === '') body.push(l.length > blockInd ? l.slice(blockInd) : '');
        else if (indentOf(l) >= blockInd) body.push(l.slice(blockInd));
        else break;
        i++;
      }
    let trailing = 0;
    while (body.length && body[body.length - 1] === '') { body.pop(); trailing++; }
    let text = '';
    if (style === '|') text = body.join('\n');
    else body.forEach((l, k) => {
      if (k === 0) { text = l; return; }
      const prev = body[k - 1];
      if (l === '') text += '\n';
      else if (prev === '') text += l;
      else if (/^[ \t]/.test(l) || /^[ \t]/.test(prev)) text += '\n' + l;
      else text += ' ' + l;
    });
    if (chomp === '-') return text;
    if (chomp === '+') return text + '\n'.repeat(body.length ? trailing + 1 : trailing);
    return body.length ? text + '\n' : '';
  }

  const result = parseBlock(0);
  skipBlank();
  if (i < lines.length) fail('Unexpected content');
  return result;
}

function yamlParse(src) {
  const docs = [];
  let cur = null;
  const push = () => { if (cur && cur.some(l => l.trim() && !/^\s*#/.test(l))) docs.push(cur.join('\n')); cur = null; };
  for (const raw of src.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/)) {
    if (/^---(\s|$)/.test(raw)) {
      push(); cur = [];
      const after = yamlStripComment(raw.slice(3).trim());
      if (after) cur.push(after);
    } else if (/^\.\.\.(\s|$)/.test(raw)) { push(); }
    else if (cur === null && /^%/.test(raw)) continue;
    else (cur = cur || []).push(raw);
  }
  push();
  const vals = docs.map(yamlParseDocument);
  if (!vals.length) return null;
  return vals.length === 1 ? vals[0] : vals;
}

/* ----- dump ----- */
function yamlNeedsQuotes(s) {
  if (s === '') return true;
  if (yamlResolvePlain(s) !== s) return true;
  if (/^(y|n|yes|no|on|off|true|false|null|~)$/i.test(s)) return true;
  if (/^[-+]?\.?\d[\d_.,:]*([eE][-+]?\d+)?$/.test(s) || /^0[xob]/i.test(s) || /^[-+]?\.(inf|nan)$/i.test(s)) return true;
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return true;
  if (/^\s|\s$/.test(s)) return true;
  if (/^[\[\]{},&*!|>'"%@`#]/.test(s)) return true;
  if (/^[-?:](\s|$)/.test(s)) return true;
  if (/:(\s|$)|\s#/.test(s)) return true;
  if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029\ufeff]/.test(s)) return true;
  return false;
}
const yamlStr = s => yamlNeedsQuotes(s) ? JSON.stringify(s) : s;
const yamlBlockable = s => s.includes('\n') && s.trim() !== '' && !/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u2028\u2029\ufeff]/.test(s) && !/^[ \n]/.test(s);

function yamlDump(v, step) {
  const pad = n => ' '.repeat(n);
  const inlineOf = x => {
    if (x === null || x === undefined) return 'null';
    if (typeof x === 'number') return isFinite(x) ? String(x) : 'null';
    if (typeof x === 'boolean') return String(x);
    if (typeof x === 'string') return yamlStr(x);
    if (Array.isArray(x)) return x.length ? null : '[]';
    return Object.keys(x).length ? null : '{}';
  };
  function put(prefix, x, col, out) {
    if (typeof x === 'string' && yamlBlockable(x)) {
      const m = x.match(/\n*$/)[0].length;
      const head = m === 0 ? '|-' : m === 1 ? '|' : '|+';
      out.push(pad(col) + prefix + ' ' + head);
      const body = m === 0 ? x : x.slice(0, x.length - m);
      for (const l of body.split('\n')) out.push(l === '' ? '' : pad(col + step) + l);
      for (let k = 1; k < m; k++) out.push('');
      return;
    }
    const il = inlineOf(x);
    if (il !== null) { out.push(pad(col) + prefix + ' ' + il); return; }
    if (prefix === '-') {
      const sub = [];
      coll(x, col + 2, sub);
      sub[0] = pad(col) + '- ' + sub[0].slice(col + 2);
      out.push(...sub);
    } else {
      out.push(pad(col) + prefix);
      coll(x, col + step, out);
    }
  }
  function coll(x, col, out) {
    if (Array.isArray(x)) for (const e of x) put('-', e, col, out);
    else for (const k of Object.keys(x)) put(yamlStr(k) + ':', x[k], col, out);
  }
  const il = inlineOf(v);
  if (il !== null) return il;
  const out = [];
  coll(v, 0, out);
  return out.join('\n');
}

function yamlLooksLikeJson(text) {
  const t = text.trim();
  if (t[0] !== '{' && t[0] !== '[') return false;
  try { JSON.parse(t); return true; } catch { return false; }
}

/* ---------------- YAML <-> Properties ---------------- */
// Escapes a key or value for the Java .properties format
function propEscape(s, isKey, unicode) {
  let r = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') r += '\\\\';
    else if (c === '\n') r += '\\n';
    else if (c === '\r') r += '\\r';
    else if (c === '\t') r += '\\t';
    else if (c === '\f') r += '\\f';
    else if (isKey && (c === ' ' || c === '=' || c === ':')) r += '\\' + c;
    else if (i === 0 && (c === ' ' || (isKey && (c === '#' || c === '!')))) r += '\\' + c;
    else if (c < ' ' || (unicode && c > '~')) r += '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0');
    else r += c;
  }
  return r;
}

function valueToProps(v, arrays, unicode) {
  if (v === null || v === undefined) return '';
  if (typeof v !== 'object') throw new Error('Top-level value must be a mapping or a list');
  const out = [];
  const walk = (x, path) => {
    if (Array.isArray(x) && x.length) {
      x.forEach((e, i) => walk(e, arrays === 'dot' ? (path ? path + '.' + i : String(i)) : path + '[' + i + ']'));
    } else if (x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).length) {
      for (const k of Object.keys(x)) walk(x[k], (path ? path + '.' : '') + propEscape(k, true, unicode));
    } else {
      const val = x === null || x === undefined || Array.isArray(x) || typeof x === 'object' ? '' : String(x);
      out.push(path + '=' + propEscape(val, false, unicode));
    }
  };
  walk(v, '');
  return out.join('\n');
}

// Parses .properties text into [[key, value], ...]
function propsParse(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/);
  const entries = [];
  const readEsc = (s, i, ln) => { // s[i] is the char after a backslash -> [char, nextIndex]
    const c = s[i];
    if (c === undefined) return ['', i];
    if (c === 'u') {
      const hex = s.slice(i + 1, i + 5);
      if (!/^[0-9a-fA-F]{4}$/.test(hex)) throw new Error('Malformed \\u escape (line ' + ln + ')');
      return [String.fromCharCode(parseInt(hex, 16)), i + 5];
    }
    const map = { n: '\n', r: '\r', t: '\t', f: '\f' };
    return [c in map ? map[c] : c, i + 1];
  };
  for (let n = 0; n < lines.length; n++) {
    let line = lines[n].replace(/^[ \t\f]+/, '');
    if (line === '' || line[0] === '#' || line[0] === '!') continue;
    const startLn = n + 1;
    while (/(^|[^\\])(\\\\)*\\$/.test(line) && n + 1 < lines.length) {
      line = line.slice(0, -1) + lines[++n].replace(/^[ \t\f]+/, '');
    }
    if (/(^|[^\\])(\\\\)*\\$/.test(line)) line = line.slice(0, -1);
    let i = 0, key = '';
    while (i < line.length) {
      const c = line[i];
      if (c === '\\') { const r = readEsc(line, i + 1, startLn); key += r[0]; i = r[1]; }
      else if (c === '=' || c === ':' || c === ' ' || c === '\t' || c === '\f') break;
      else { key += c; i++; }
    }
    while (/[ \t\f]/.test(line[i] || '')) i++;
    if (line[i] === '=' || line[i] === ':') i++;
    while (/[ \t\f]/.test(line[i] || '')) i++;
    let val = '';
    while (i < line.length) {
      if (line[i] === '\\') { const r = readEsc(line, i + 1, startLn); val += r[0]; i = r[1]; }
      else val += line[i++];
    }
    entries.push([key, val, startLn]);
  }
  return entries;
}

function propKeyPath(key, ln) {
  const segs = [];
  let buf = '';
  const flush = () => { if (buf !== '') segs.push({ k: buf, idx: false }); buf = ''; };
  for (let i = 0; i < key.length; i++) {
    const c = key[i];
    if (c === '.') flush();
    else if (c === '[') {
      const m = /^\[(\d+)\]/.exec(key.slice(i));
      if (m) { flush(); segs.push({ k: String(Number(m[1])), idx: true }); i += m[0].length - 1; }
      else buf += c;
    } else buf += c;
  }
  flush();
  if (!segs.length) throw new Error('Empty key (line ' + ln + ')');
  return segs;
}

function propsToValue(text, infer) {
  const entries = propsParse(text);
  if (!entries.length) return undefined;
  const mk = () => ({ kids: new Map(), hasIdx: false, hasKey: false, leaf: false, value: '' });
  const root = mk();
  for (const [key, value, ln] of entries) {
    let node = root, path = '';
    for (const s of propKeyPath(key, ln)) {
      path += (path ? '.' : '') + s.k;
      if (node.leaf) throw new Error("'" + path.slice(0, path.lastIndexOf('.')) + "' is both a value and a parent (line " + ln + ')');
      if (s.idx) node.hasIdx = true; else node.hasKey = true;
      let child = node.kids.get(s.k);
      if (!child) { child = mk(); node.kids.set(s.k, child); }
      node = child;
    }
    if (node.kids.size) throw new Error("'" + key + "' is both a value and a parent (line " + ln + ')');
    node.leaf = true; node.value = value;
  }
  const conv = node => {
    if (node.leaf) return infer && node.value !== '' ? yamlResolvePlain(node.value) : node.value;
    if (node.hasIdx && node.hasKey) throw new Error('A key mixes list indexes and names');
    const keys = [...node.kids.keys()];
    const contiguous = keys.length > 0 && keys.every(k => /^\d+$/.test(k)) && keys.map(Number).sort((a, b) => a - b).every((n, i) => n === i);
    if (node.hasIdx || contiguous) {
      const size = Math.max(...keys.map(Number)) + 1;
      if (size > 10000) throw new Error('List index too large');
      const arr = new Array(size).fill(null);
      for (const [k, c] of node.kids) arr[Number(k)] = conv(c);
      return arr;
    }
    return Object.fromEntries([...node.kids].map(([k, c]) => [k, conv(c)]));
  };
  return conv(root);
}

function propLooksLikeProps(text) {
  for (const raw of text.split(/\r?\n|\r/)) {
    const l = raw.trim();
    if (!l || l[0] === '#' || l[0] === '!') continue;
    if (/^(---|-\s|-$|\[|\{)/.test(l)) return false;
    const eq = l.indexOf('=');
    const m = /:(\s|$)/.exec(l);
    return eq !== -1 && (!m || eq < m.index);
  }
  return false;
}

/* ----- YAML / JSON / Properties screen ----- */
const CV_NAMES = { yaml: 'YAML', json: 'JSON', props: 'Properties' };
const cvInput = document.getElementById('cvInput');
const cvOutput = document.getElementById('cvOutput');
const cvFromSel = document.getElementById('cvFrom');
const cvToSel = document.getElementById('cvTo');
const cvIndentSel = document.getElementById('cvIndent');
const cvArraysSel = document.getElementById('cvArrays');
const cvUnicodeSel = document.getElementById('cvUnicode');
const cvValuesSel = document.getElementById('cvValues');
const cvStatus = document.getElementById('cvStatus');

const CV_SAMPLE_YAML = `# Application settings
server:
  port: 8080
  hosts:
    - alpha.example.com
    - beta.example.com
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/app
    username: admin
logging:
  level:
    root: INFO
`;

const cvDetect = text => yamlLooksLikeJson(text) ? 'json' : propLooksLikeProps(text) ? 'props' : 'yaml';
const cvFrom = text => cvFromSel.value === 'auto' ? cvDetect(text) : cvFromSel.value;

// Any format -> plain JS value (undefined when the input is empty)
function cvParse(text, fmt) {
  if (!text.trim()) return undefined;
  if (fmt === 'json') return JSON.parse(text);
  if (fmt === 'props') return propsToValue(text, cvValuesSel.value === 'infer');
  const v = yamlParse(text);
  return v === null && !/\S/.test(text.replace(/^\s*#.*$/gm, '')) ? undefined : v;
}

// Plain JS value -> any format
function cvSerialize(v, fmt) {
  if (v === undefined) return '';
  const indent = cvIndentSel.value;
  if (fmt === 'json') return indent === 'min' ? JSON.stringify(v) : JSON.stringify(v, null, indent === 'tab' ? '\t' : Number(indent));
  if (fmt === 'yaml') return yamlDump(v, indent === '4' ? 4 : 2);
  return valueToProps(v, cvArraysSel.value, cvUnicodeSel.value === 'esc');
}

function runCv() {
  const text = cvInput.value, from = cvFrom(text), to = cvToSel.value;
  const show = (id, on) => { document.getElementById(id).style.display = on ? '' : 'none'; };
  show('cvValuesWrap', from === 'props');
  show('cvIndentWrap', to !== 'props');
  show('cvArraysWrap', to === 'props');
  show('cvUnicodeWrap', to === 'props');
  for (const o of cvIndentSel.options) o.disabled = to === 'yaml' && (o.value === 'tab' || o.value === 'min');
  if (cvIndentSel.selectedOptions[0].disabled) cvIndentSel.value = '2';

  cvInput.classList.remove('err');
  cvStatus.className = 'url-status';
  cvStatus.textContent = '';
  let v;
  try {
    v = cvParse(text, from);
  } catch (e) {
    cvOutput.value = '';
    cvInput.classList.add('err');
    cvStatus.className = 'url-status bad';
    cvStatus.textContent = 'Invalid ' + CV_NAMES[from] + ': ' + e.message;
    return;
  }
  try {
    cvOutput.value = cvSerialize(v, to);
  } catch (e) {
    cvOutput.value = '';
    cvStatus.className = 'url-status bad';
    cvStatus.textContent = 'Can\'t convert to ' + CV_NAMES[to] + ': ' + e.message;
    return;
  }
  if (text.trim()) {
    cvStatus.textContent = (cvFromSel.value === 'auto' ? 'Detected ' : '') + CV_NAMES[from] + ' → ' + CV_NAMES[to] +
      (from === to ? ' (reformatted)' : '');
  }
}

cvInput.addEventListener('input', runCv);
for (const s of [cvFromSel, cvToSel, cvIndentSel, cvArraysSel, cvUnicodeSel, cvValuesSel]) s.addEventListener('change', runCv);
document.getElementById('cvSample').onclick = () => {
  const from = cvFromSel.value === 'auto' ? 'yaml' : cvFromSel.value;
  const v = yamlParse(CV_SAMPLE_YAML);
  cvInput.value = from === 'yaml' ? CV_SAMPLE_YAML
    : from === 'json' ? JSON.stringify(v, null, 2) : valueToProps(v, 'bracket', false);
  if (from === cvToSel.value) cvToSel.value = from === 'json' ? 'yaml' : 'json';
  runCv();
};
document.getElementById('cvClear').onclick = () => { cvInput.value = ''; runCv(); cvInput.focus(); };
document.getElementById('cvCopy').onclick = e => copyText(cvOutput.value, e.currentTarget);
document.getElementById('cvSwap').onclick = () => {
  const from = cvFrom(cvInput.value), to = cvToSel.value;
  if (!cvOutput.value) return;
  cvInput.value = cvOutput.value;
  if (cvFromSel.value !== 'auto') cvFromSel.value = to;
  cvToSel.value = from;
  runCv();
};

/* ---------------- Number Base Converter ---------------- */
const NB_DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';
const nbFields = [...document.querySelectorAll('#nbTool .nb-input')];
const nbCustomInput = document.getElementById('nbCustom');
const nbCustomBaseSel = document.getElementById('nbCustomBase');
const nbStatus = document.getElementById('nbStatus');

for (let b = 2; b <= 36; b++) nbCustomBaseSel.add(new Option(String(b), String(b)));
nbCustomBaseSel.value = '36';

function nbBaseOf(el) {
  return el === nbCustomInput ? Number(nbCustomBaseSel.value) : Number(el.dataset.base);
}

// Parses text in the given base into a BigInt (optional leading sign, spaces/underscores ignored)
function nbParse(text, base) {
  let s = text.replace(/[\s_]/g, '').toLowerCase();
  let neg = false;
  if (s[0] === '-' || s[0] === '+') { neg = s[0] === '-'; s = s.slice(1); }
  if (base === 16) s = s.replace(/^0x/, '');
  else if (base === 8) s = s.replace(/^0o/, '');
  else if (base === 2) s = s.replace(/^0b/, '');
  if (s === '') throw new Error('Missing digits');
  const B = BigInt(base);
  let n = 0n;
  for (const c of s) {
    const d = NB_DIGITS.indexOf(c);
    if (d < 0 || d >= base) throw new Error("Invalid digit '" + c + "' for base " + base);
    n = n * B + BigInt(d);
  }
  return neg ? -n : n;
}

function nbFormat(n, base) {
  return n.toString(base);
}

let nbValue = null; // the number currently shown (BigInt), or null when empty/invalid

function nbUpdate(source) {
  nbStatus.className = 'url-status';
  nbStatus.textContent = '';
  nbValue = null;
  for (const f of nbFields) f.classList.remove('err');
  const text = source.value;
  if (text.trim() === '') {
    for (const f of nbFields) if (f !== source) f.value = '';
    return;
  }
  let n;
  try {
    n = nbParse(text, nbBaseOf(source));
  } catch (e) {
    source.classList.add('err');
    nbStatus.className = 'url-status bad';
    nbStatus.textContent = e.message;
    for (const f of nbFields) if (f !== source) f.value = '';
    return;
  }
  nbValue = n;
  for (const f of nbFields) if (f !== source) f.value = nbFormat(n, nbBaseOf(f));
}

for (const f of nbFields) f.addEventListener('input', () => nbUpdate(f));
nbCustomBaseSel.addEventListener('change', () => {
  // keep the number; only redraw the custom-base field in the newly selected base
  if (nbValue !== null) {
    nbCustomInput.classList.remove('err');
    nbCustomInput.value = nbFormat(nbValue, nbBaseOf(nbCustomInput));
  }
});
document.querySelectorAll('#nbTool [data-nb-clear]').forEach(btn => {
  btn.onclick = () => {
    const el = document.getElementById(btn.dataset.nbClear);
    el.value = '';
    nbUpdate(el);
    el.focus();
  };
});
document.querySelectorAll('#nbTool [data-nb-copy]').forEach(btn => {
  btn.onclick = e => copyText(document.getElementById(btn.dataset.nbCopy).value, e.currentTarget);
});

/* ---------------- Date Calculator ---------------- */
const DC_DAY_MS = 86400000;
const dcEl = id => document.getElementById(id);
const dcStartEl = dcEl('dcStart'), dcEndEl = dcEl('dcEnd'), dcBaseEl = dcEl('dcBase');
const dcIncludeEl = dcEl('dcInclude');

// All dates are UTC midnight so DST never changes day counts
function dcMake(y, m, d) {
  const t = new Date(0);
  t.setUTCFullYear(y, m, d);
  return t;
}
function dcParse(v) {
  const m = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(v || '');
  return m ? dcMake(+m[1], +m[2] - 1, +m[3]) : null;
}
function dcIso(t) {
  return String(t.getUTCFullYear()).padStart(4, '0') + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate());
}
function dcToday() {
  const n = new Date();
  return dcMake(n.getFullYear(), n.getMonth(), n.getDate());
}
function dcDim(y, m) {
  if (m === 1) return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28;
  return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
}
// Adds calendar months, clamping the day (Jan 31 + 1 month = Feb 28/29)
function dcAddMonths(t, n) {
  const total = t.getUTCFullYear() * 12 + t.getUTCMonth() + n;
  const y = Math.floor(total / 12), m = total - y * 12;
  return dcMake(y, m, Math.min(t.getUTCDate(), dcDim(y, m)));
}
const dcAddDays = (t, n) => new Date(t.getTime() + n * DC_DAY_MS);
const dcDiffDays = (a, b) => Math.round((b - a) / DC_DAY_MS);

// Calendar difference a <= b as years / months / days
function dcBreakdown(a, b) {
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  if (dcAddMonths(a, months) > b) months--;
  return { years: Math.floor(months / 12), months: months % 12, days: dcDiffDays(dcAddMonths(a, months), b) };
}
// Number of Monday-Friday days among n consecutive days beginning at t
function dcWeekdays(t, n) {
  let count = Math.floor(n / 7) * 5;
  for (let i = 0; i < n % 7; i++) {
    const d = (t.getUTCDay() + i) % 7;
    if (d !== 0 && d !== 6) count++;
  }
  return count;
}

const dcPlural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const dcFmtLong = t => t.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const dcFmtShort = t => t.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

function dcShow(el, big, lines, bad) {
  el.className = 'dc-result' + (bad ? ' bad' : '');
  el.innerHTML = '<div class="dc-big">' + esc(big) + '</div>' +
    (lines || []).map(l => '<div class="dc-line">' + esc(l) + '</div>').join('');
}

function dcRunBetween() {
  const out = dcEl('dcBetweenResult');
  let a = dcParse(dcStartEl.value), b = dcParse(dcEndEl.value);
  if (!a || !b) return dcShow(out, 'Enter a valid start and end date', null, true);
  let reversed = false;
  if (b < a) { [a, b] = [b, a]; reversed = true; }
  const include = dcIncludeEl.checked;
  const days = dcDiffDays(a, b) + (include ? 1 : 0);
  const span = dcBreakdown(a, include ? dcAddDays(b, 1) : b);
  const parts = [];
  if (span.years) parts.push(dcPlural(span.years, 'year'));
  if (span.months) parts.push(dcPlural(span.months, 'month'));
  if (span.days || !parts.length) parts.push(dcPlural(span.days, 'day'));
  const wk = Math.floor(days / 7), rd = days % 7;
  const weekdays = dcWeekdays(a, days);
  const lines = [
    parts.join(', '),
    (wk ? dcPlural(wk, 'week') + ', ' : '') + dcPlural(rd, 'day'),
    dcPlural(weekdays, 'weekday') + ' (Mon\u2013Fri), ' + dcPlural(days - weekdays, 'weekend day'),
    dcPlural(days * 24, 'hour')
  ];
  const mid = dcAddDays(a, Math.floor(dcDiffDays(a, b) / 2));
  lines.push('Midpoint: ' + dcFmtLong(mid));
  if (reversed) lines.unshift('The end date is before the start date; showing the absolute difference.');
  dcShow(out, dcPlural(days, 'day'), lines, false);
}

function dcRunAdd() {
  const out = dcEl('dcAddResult');
  const base = dcParse(dcBaseEl.value);
  if (!base) return dcShow(out, 'Enter a valid start date', null, true);
  const num = id => {
    const v = dcEl(id).value.trim();
    return v === '' ? 0 : Number(v);
  };
  const y = num('dcYears'), mo = num('dcMonths'), w = num('dcWeeks'), d = num('dcDays');
  if (![y, mo, w, d].every(Number.isInteger)) return dcShow(out, 'Years, months, weeks and days must be whole numbers', null, true);
  const sign = document.querySelector('input[name=dcOp]:checked').value === 'sub' ? -1 : 1;
  const res = dcAddDays(dcAddMonths(base, sign * (y * 12 + mo)), sign * (w * 7 + d));
  if (isNaN(res) || Math.abs(res.getUTCFullYear()) > 275000) return dcShow(out, 'Result is out of the supported date range', null, true);
  const items = [];
  if (y) items.push(dcPlural(y, 'year'));
  if (mo) items.push(dcPlural(mo, 'month'));
  if (w) items.push(dcPlural(w, 'week'));
  if (d) items.push(dcPlural(d, 'day'));
  const desc = dcFmtShort(base) + (sign < 0 ? ' \u2212 ' : ' + ') + (items.join(', ') || '0 days');
  const diff = Math.abs(dcDiffDays(base, res));
  dcShow(out, dcFmtLong(res), [desc, dcPlural(diff, 'day') + (sign < 0 ? ' before' : ' after') + ' the start date'], false);
}

function runDc() {
  dcRunBetween();
  dcRunAdd();
}

{
  const today = dcIso(dcToday());
  dcStartEl.value = dcEndEl.value = dcBaseEl.value = today;
}
dcEl('dcTool').addEventListener('input', runDc);
dcEl('dcTool').addEventListener('change', runDc);
dcEl('dcSwap').onclick = () => {
  [dcStartEl.value, dcEndEl.value] = [dcEndEl.value, dcStartEl.value];
  runDc();
};
document.querySelectorAll('#dcTool [data-dc-today]').forEach(btn => {
  btn.onclick = () => {
    dcEl(btn.dataset.dcToday).value = dcIso(dcToday());
    runDc();
  };
});

/* ---------------- Hash Generator ---------------- */
/* HASH-ALGOS-BEGIN */
const HASH_MD2_S = [41,46,67,201,162,216,124,1,61,54,84,161,236,240,6,19,98,167,5,243,192,199,115,140,152,147,43,217,188,76,130,202,30,155,87,60,253,212,224,22,103,66,111,24,138,23,229,18,190,78,196,214,218,158,222,73,160,251,245,142,187,47,238,122,169,104,121,145,21,178,7,63,148,194,16,137,11,34,95,33,128,127,93,154,90,144,50,39,53,62,204,231,191,247,151,3,255,25,48,179,72,165,181,209,215,94,146,42,172,86,170,198,79,184,56,210,150,164,125,182,118,252,107,226,156,116,4,241,69,157,112,89,100,113,135,32,134,91,207,101,230,45,168,2,27,96,37,173,174,176,185,246,28,70,97,105,52,64,126,15,85,71,163,35,221,81,175,58,195,92,249,206,186,197,234,38,44,83,13,110,133,40,132,9,211,223,205,244,65,129,77,82,106,220,55,200,108,193,171,250,36,225,123,8,12,189,177,74,120,136,149,139,227,99,232,109,233,203,213,254,59,0,29,57,242,239,183,14,102,88,208,228,166,119,114,248,235,117,75,10,49,68,80,180,143,237,31,26,219,153,141,51,159,17,131,20];

const hashRol = (x, s) => (x << s) | (x >>> (32 - s));
const hashRor = (x, s) => (x >>> s) | (x << (32 - s));

// Appends 0x80, zero padding and the 64-bit bit-length (in a 'lenSize'-byte field) to a block multiple
function hashPad(bytes, block, lenSize, little) {
  const n = bytes.length;
  const total = Math.ceil((n + 1 + lenSize) / block) * block;
  const m = new Uint8Array(total);
  m.set(bytes);
  m[n] = 0x80;
  const dv = new DataView(m.buffer);
  const lo = (n * 8) >>> 0, hi = Math.floor(n / 0x20000000);
  if (little) { dv.setUint32(total - 8, lo, true); dv.setUint32(total - 4, hi, true); }
  else { dv.setUint32(total - 8, hi, false); dv.setUint32(total - 4, lo, false); }
  return m;
}

function hashWordsOut(words, little) {
  const out = new Uint8Array(words.length * 4);
  const dv = new DataView(out.buffer);
  words.forEach((w, i) => dv.setUint32(i * 4, w >>> 0, little));
  return out;
}

function hashMd2(bytes) {
  const S = HASH_MD2_S;
  const n = bytes.length, padLen = 16 - (n % 16);
  const m = new Uint8Array(n + padLen + 16);
  m.set(bytes);
  m.fill(padLen, n, n + padLen);
  const C = new Uint8Array(16);
  let L = 0;
  for (let i = 0; i < (n + padLen) / 16; i++) {
    for (let j = 0; j < 16; j++) { C[j] ^= S[m[i * 16 + j] ^ L]; L = C[j]; }
  }
  m.set(C, n + padLen);
  const X = new Uint8Array(48);
  for (let i = 0; i < m.length / 16; i++) {
    for (let j = 0; j < 16; j++) { X[16 + j] = m[i * 16 + j]; X[32 + j] = X[16 + j] ^ X[j]; }
    let t = 0;
    for (let j = 0; j < 18; j++) {
      for (let k = 0; k < 48; k++) { X[k] ^= S[t]; t = X[k]; }
      t = (t + j) & 255;
    }
  }
  return X.slice(0, 16);
}

function hashMd4(bytes) {
  const m = hashPad(bytes, 64, 8, true);
  const dv = new DataView(m.buffer);
  const X = new Array(16);
  let h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  const F = (x, y, z) => (x & y) | (~x & z);
  const G = (x, y, z) => (x & y) | (x & z) | (y & z);
  const H = (x, y, z) => x ^ y ^ z;
  const order2 = [0,4,8,12,1,5,9,13,2,6,10,14,3,7,11,15];
  const order3 = [0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15];
  for (let off = 0; off < m.length; off += 64) {
    for (let i = 0; i < 16; i++) X[i] = dv.getUint32(off + i * 4, true);
    let [a, b, c, d] = h;
    const step = (fn, k, s, K) => {
      a = hashRol((a + fn(b, c, d) + X[k] + K) | 0, s);
      [a, b, c, d] = [d, a, b, c];
    };
    for (let i = 0; i < 16; i++) step(F, i, [3, 7, 11, 19][i % 4], 0);
    for (let i = 0; i < 16; i++) step(G, order2[i], [3, 5, 9, 13][i % 4], 0x5a827999);
    for (let i = 0; i < 16; i++) step(H, order3[i], [3, 9, 11, 15][i % 4], 0x6ed9eba1);
    h = [(h[0] + a) | 0, (h[1] + b) | 0, (h[2] + c) | 0, (h[3] + d) | 0];
  }
  return hashWordsOut(h, true);
}

let HASH_MD5_K = null;
const HASH_MD5_S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
  4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
function hashMd5(bytes) {
  if (!HASH_MD5_K) HASH_MD5_K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0);
  const K = HASH_MD5_K;
  const m = hashPad(bytes, 64, 8, true);
  const dv = new DataView(m.buffer);
  const X = new Array(16);
  let h = [0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476];
  for (let off = 0; off < m.length; off += 64) {
    for (let i = 0; i < 16; i++) X[i] = dv.getUint32(off + i * 4, true);
    let [a, b, c, d] = h;
    for (let i = 0; i < 64; i++) {
      let f, g;
      if (i < 16) { f = (b & c) | (~b & d); g = i; }
      else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) % 16; }
      else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) % 16; }
      else { f = c ^ (b | ~d); g = (7 * i) % 16; }
      f = (f + a + K[i] + X[g]) | 0;
      a = d; d = c; c = b;
      b = (b + hashRol(f, HASH_MD5_S[i])) | 0;
    }
    h = [(h[0] + a) | 0, (h[1] + b) | 0, (h[2] + c) | 0, (h[3] + d) | 0];
  }
  return hashWordsOut(h, true);
}

function hashSha1(bytes) {
  const m = hashPad(bytes, 64, 8, false);
  const dv = new DataView(m.buffer);
  const w = new Array(80);
  let h = [0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476, 0xc3d2e1f0 | 0];
  for (let off = 0; off < m.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
    for (let i = 16; i < 80; i++) w[i] = hashRol(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    let [a, b, c, d, e] = h;
    for (let i = 0; i < 80; i++) {
      let f, k;
      if (i < 20) { f = (b & c) | (~b & d); k = 0x5a827999; }
      else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
      else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc | 0; }
      else { f = b ^ c ^ d; k = 0xca62c1d6 | 0; }
      const t = (hashRol(a, 5) + f + e + k + w[i]) | 0;
      e = d; d = c; c = hashRol(b, 30); b = a; a = t;
    }
    h = [(h[0] + a) | 0, (h[1] + b) | 0, (h[2] + c) | 0, (h[3] + d) | 0, (h[4] + e) | 0];
  }
  return hashWordsOut(h, false);
}

// SHA-2 constants are derived from the fractional parts of prime roots, computed exactly with BigInt
let HASH_SHA2 = null;
function hashSha2Consts() {
  if (HASH_SHA2) return HASH_SHA2;
  const primes = [];
  for (let n = 2; primes.length < 80; n++) if (primes.every(p => n % p)) primes.push(n);
  const root = (n, k) => {
    let x = 1n << BigInt(Math.ceil(n.toString(2).length / Number(k)));
    for (;;) {
      const y = ((k - 1n) * x + n / x ** (k - 1n)) / k;
      if (y >= x) return x;
      x = y;
    }
  };
  const M64 = (1n << 64n) - 1n;
  const cbrtFrac = p => root(BigInt(p) << 192n, 3n) & M64;
  const sqrtFrac = p => root(BigInt(p) << 128n, 2n) & M64;
  const K512 = primes.map(cbrtFrac);
  HASH_SHA2 = {
    K512,
    K256: K512.slice(0, 64).map(v => Number(v >> 32n) | 0),
    H256: primes.slice(0, 8).map(p => Number(sqrtFrac(p) >> 32n) | 0),
    H512: primes.slice(0, 8).map(sqrtFrac),
    H384: primes.slice(8, 16).map(sqrtFrac)
  };
  return HASH_SHA2;
}

function hashSha256Core(bytes, init, outWords) {
  const { K256 } = hashSha2Consts();
  const m = hashPad(bytes, 64, 8, false);
  const dv = new DataView(m.buffer);
  const w = new Array(64);
  let h = init.slice();
  for (let off = 0; off < m.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false) | 0;
    for (let i = 16; i < 64; i++) {
      const s0 = hashRor(w[i - 15], 7) ^ hashRor(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = hashRor(w[i - 2], 17) ^ hashRor(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = hashRor(e, 6) ^ hashRor(e, 11) ^ hashRor(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K256[i] + w[i]) | 0;
      const S0 = hashRor(a, 2) ^ hashRor(a, 13) ^ hashRor(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h = [a, b, c, d, e, f, g, hh].map((v, i) => (h[i] + v) | 0);
  }
  return hashWordsOut(h.slice(0, outWords), false);
}
const hashSha256 = bytes => hashSha256Core(bytes, hashSha2Consts().H256, 8);
const hashSha224 = bytes => hashSha256Core(bytes,
  [0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31, 0x68581511, 0x64f98fa7, 0xbefa4fa4].map(v => v | 0), 7);

function hashSha512Core(bytes, init, outBytes) {
  const { K512 } = hashSha2Consts();
  const M = (1n << 64n) - 1n;
  const ror = (x, n) => ((x >> n) | (x << (64n - n))) & M;
  const m = hashPad(bytes, 128, 16, false);
  const dv = new DataView(m.buffer);
  const w = new Array(80);
  let h = init.slice();
  for (let off = 0; off < m.length; off += 128) {
    for (let i = 0; i < 16; i++) w[i] = dv.getBigUint64(off + i * 8, false);
    for (let i = 16; i < 80; i++) {
      const s0 = ror(w[i - 15], 1n) ^ ror(w[i - 15], 8n) ^ (w[i - 15] >> 7n);
      const s1 = ror(w[i - 2], 19n) ^ ror(w[i - 2], 61n) ^ (w[i - 2] >> 6n);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) & M;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 80; i++) {
      const S1 = ror(e, 14n) ^ ror(e, 18n) ^ ror(e, 41n);
      const ch = (e & f) ^ (~e & M & g);
      const t1 = (hh + S1 + ch + K512[i] + w[i]) & M;
      const S0 = ror(a, 28n) ^ ror(a, 34n) ^ ror(a, 39n);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) & M;
      hh = g; g = f; f = e; e = (d + t1) & M; d = c; c = b; b = a; a = (t1 + t2) & M;
    }
    h = [a, b, c, d, e, f, g, hh].map((v, i) => (h[i] + v) & M);
  }
  const out = new Uint8Array(64);
  const odv = new DataView(out.buffer);
  h.forEach((v, i) => odv.setBigUint64(i * 8, v, false));
  return out.slice(0, outBytes);
}
const hashSha384 = bytes => hashSha512Core(bytes, hashSha2Consts().H384, 48);
const hashSha512 = bytes => hashSha512Core(bytes, hashSha2Consts().H512, 64);

const hashHex = u8 => Array.from(u8, b => b.toString(16).padStart(2, '0')).join('');
/* HASH-ALGOS-END */

const HG_ALGOS = [
  ['MD2', hashMd2], ['MD4', hashMd4], ['MD5', hashMd5], ['SHA1', hashSha1],
  ['SHA224', hashSha224], ['SHA256', hashSha256], ['SHA384', hashSha384], ['SHA512', hashSha512]
];
const HG_SAMPLE = 'Ut quidem aut expedita porro ut ipsa ea et earum dolorem sapiente molestias delectus dolores. Ducimus sunt eos enim dolor ullam sint doloremque et quas dolor molestias explicabo. Architecto eius vero quibusdam cupiditate facilis officiis aliquid adipisci. Excepturi quam voluptatem dolorem accusantium aliquid dolorem omnis voluptas porro ea eos maxime sint quia.';

const hgInput = document.getElementById('hgInput');
const hgInfo = document.getElementById('hgInfo');
const hgLower = document.getElementById('hgLower');
const hgFileInput = document.getElementById('hgFile');
const hgRows = document.getElementById('hgRows');
let hgFileData = null; // { name, bytes } when a file is loaded instead of text

const HG_BASH = {MD5:'md5sum', SHA1:'shasum -a 1', SHA224:'shasum -a 224', SHA256:'shasum -a 256', SHA384:'shasum -a 384', SHA512:'shasum -a 512'};
const hgOutputs = HG_ALGOS.map(([name]) => {
  const row = document.createElement('div');
  row.className = 'hg-row';
  const bashBtn = HG_BASH[name] ? '<button class="btn hg-bash">📋 Copy Bash Command</button>' : '';
  row.innerHTML = '<div class="hg-header"><span class="nb-label">' + name + ':</span>' +
    (bashBtn ? ' ' + bashBtn : '') + '</div>' +
    '<div class="nb-field"><input type="text" class="nb-input hg-input" readonly spellcheck="false"><button class="btn">📋 Copy</button></div>';
  hgRows.appendChild(row);
  const input = row.querySelector('input');
  row.querySelector('.nb-field .btn').onclick = e => copyText(input.value, e.currentTarget);
  if (HG_BASH[name]) {
    row.querySelector('.hg-bash').onclick = () => {
      const text = hgInput.value;
      const cmd = HG_BASH[name] + " ";
      navigator.clipboard.writeText(cmd).then(() => {
        const btn = row.querySelector('.hg-bash');
        const orig = btn.textContent;
        btn.textContent = '✓ Copied';
        setTimeout(() => btn.textContent = orig, 1500);
      });
    };
  }
  return input;
});

function runHg() {
  const bytes = hgFileData ? hgFileData.bytes : new TextEncoder().encode(hgInput.value);
  hgInfo.textContent = bytes.length + ' byte' + (bytes.length === 1 ? '' : 's') +
    (hgFileData ? ' (file: ' + hgFileData.name + ')' : ' (string)');
  HG_ALGOS.forEach(([, fn], i) => {
    const hex = hashHex(fn(bytes));
    hgOutputs[i].value = hgLower.checked ? hex : hex.toUpperCase();
  });
}

function hgSetText(text) {
  hgFileData = null;
  hgInput.disabled = false;
  hgInput.placeholder = '';
  hgInput.value = text;
  runHg();
}

hgInput.addEventListener('input', () => { hgFileData = null; runHg(); });
hgLower.addEventListener('change', runHg);
document.getElementById('hgSample').onclick = () => hgSetText(HG_SAMPLE);
document.getElementById('hgClear').onclick = () => { hgSetText(''); hgInput.focus(); };
document.getElementById('hgLoad').onclick = () => hgFileInput.click();
hgFileInput.addEventListener('change', async () => {
  const file = hgFileInput.files[0];
  hgFileInput.value = '';
  if (!file) return;
  hgFileData = { name: file.name, bytes: new Uint8Array(await file.arrayBuffer()) };
  hgInput.value = '';
  hgInput.placeholder = 'File loaded: ' + file.name + ' (type here to hash text instead)';
  runHg();
});

/* ---------------- Chmod Calculator ---------------- */
// mode is a 12-bit number: special(suid=4,sgid=2,sticky=1) << 9 | owner << 6 | group << 3 | other
const CM_CLASSES = [['Owner', 'u', 6], ['Group', 'g', 3], ['Public', 'o', 0]];
const CM_PERMS = [['r', 4], ['w', 2], ['x', 1]];
const CM_SPECIAL = [['cmSuid', 0o4000], ['cmSgid', 0o2000], ['cmSticky', 0o1000]];
const CM_PRESETS = [
  ['644', 'Regular file', 'Owner can read/write; everyone else can only read. The default for most files (configs, HTML, source code).'],
  ['755', 'Executable / directory', 'Owner has full access; others can read and execute. Standard for scripts, binaries and directories (x on a directory lets you cd into it).'],
  ['600', 'Private file', 'Only the owner can read/write; nobody else has any access. Use for secrets, .env files, ~/.ssh/config.'],
  ['700', 'Private dir / script', 'Only the owner can read, write and execute. Use for private directories like ~/.ssh or personal scripts.'],
  ['775', 'Group-writable', 'Owner and group have full access; others can read/execute. Handy for shared project dirs where a team shares a group.'],
  ['777', 'Everyone (avoid)', 'Anyone can read, write and execute. Almost never correct and a security risk; prefer 775 or 755.'],
  ['400', 'Read-only owner', 'Only the owner can read; no one can write. Required by ssh for private keys (e.g. AWS .pem files).'],
  ['1777', 'Shared dir like /tmp', 'Everyone can create files, but the sticky bit (t) means only a file\'s owner can delete or rename it. Used for /tmp.']
];

const cmNumeric = document.getElementById('cmNumeric');
const cmSymbolic = document.getElementById('cmSymbolic');
const cmFile = document.getElementById('cmFile');
const cmFrom = document.getElementById('cmFrom');
const cmFromSym = document.getElementById('cmFromSym');
const cmCmds = document.getElementById('cmCmds');
const cmGridBody = document.getElementById('cmGridBody');
let cmMode = 0o755;

const cmBoxes = []; // [{el, bit}]
const cmOctCells = [];
for (const [label, letter, shift] of CM_CLASSES) {
  const tr = document.createElement('tr');
  tr.innerHTML = '<th>' + label + '<small>(' + letter + ')</small></th>';
  for (const [, v] of CM_PERMS) {
    const td = document.createElement('td');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cmBoxes.push({ el: cb, bit: v << shift });
    td.appendChild(cb);
    tr.appendChild(td);
  }
  const oct = document.createElement('td');
  oct.className = 'cm-oct';
  tr.appendChild(oct);
  cmOctCells.push([oct, shift]);
  cmGridBody.appendChild(tr);
}
cmGridBody.closest('table').querySelector('thead tr').insertAdjacentHTML('beforeend', '<th>Octal</th>');
for (const [id, bit] of CM_SPECIAL) cmBoxes.push({ el: document.getElementById(id), bit });

const cmPresets = document.getElementById('cmPresets');
for (const [mode, name, desc] of CM_PRESETS) {
  const b = document.createElement('button');
  b.className = 'btn nb-mini cm-preset';
  b.textContent = mode;
  const tip = document.createElement('span');
  tip.className = 'cm-tip';
  tip.innerHTML = '<b></b><code></code><span></span>';
  tip.querySelector('b').textContent = name;
  tip.querySelector('code').textContent = cmToSymbolic(parseInt(mode, 8));
  tip.querySelector('span').textContent = desc;
  b.appendChild(tip);
  b.onclick = () => { cmMode = parseInt(mode, 8); runCm(); };
  cmPresets.appendChild(b);
}

function cmToSymbolic(m) {
  let s = '';
  for (const [, letter, shift] of CM_CLASSES) {
    const bits = (m >> shift) & 7;
    s += bits & 4 ? 'r' : '-';
    s += bits & 2 ? 'w' : '-';
    const x = bits & 1;
    const special = letter === 'u' ? m & 0o4000 : letter === 'g' ? m & 0o2000 : m & 0o1000;
    const ch = letter === 'o' ? 't' : 's';
    s += special ? (x ? ch : ch.toUpperCase()) : (x ? 'x' : '-');
  }
  return s;
}

// Accepts octal (1-4 digits) or symbolic (9 chars, optional leading type char like ls -l). Returns null if invalid.
function cmParse(text) {
  const t = text.trim();
  if (/^[0-7]{1,4}$/.test(t)) return parseInt(t, 8);
  const m = /^[-dlbcps]?([r-][w-][xsS-][r-][w-][xsS-][r-][w-][xtT-])$/.exec(t);
  if (!m) return null;
  const s = m[1];
  let mode = 0;
  CM_CLASSES.forEach(([, , shift], i) => {
    const [r, w, x] = s.slice(i * 3, i * 3 + 3);
    if (r === 'r') mode |= 4 << shift;
    if (w === 'w') mode |= 2 << shift;
    if ('xst'.includes(x)) mode |= 1 << shift;
    if ('sStT'.includes(x)) mode |= [0o4000, 0o2000, 0o1000][i];
  });
  return mode;
}

const cmOctal = m => (m & 0o7000 ? (m >> 9).toString() : '') + ((m >> 6) & 7) + ((m >> 3) & 7) + (m & 7);

// chmod u=rwx,g=rx,o=rx  (absolute symbolic)
function cmAbsolute(m) {
  const parts = CM_CLASSES.map(([, letter, shift]) => {
    const bits = (m >> shift) & 7;
    let p = CM_PERMS.filter(([, v]) => bits & v).map(([c]) => c).join('');
    if (letter === 'u' && m & 0o4000) p += 's';
    if (letter === 'g' && m & 0o2000) p += 's';
    if (letter === 'o' && m & 0o1000) p += 't';
    return [letter, p];
  });
  // collapse classes with identical perms (e.g. u=rwx,go=rx or a=rwx)
  const groups = new Map();
  for (const [letter, p] of parts) groups.set(p, (groups.get(p) || '') + letter);
  return [...groups].map(([p, who]) => (who === 'ugo' ? 'a' : who) + '=' + p).join(',');
}

// chmod u+x,go-w  (relative change from `from` to `to`); returns '' if no change
function cmRelative(from, to) {
  const ops = { '+': [], '-': [] };
  for (const [, letter, shift] of CM_CLASSES) {
    const special = letter === 'u' ? 0o4000 : letter === 'g' ? 0o2000 : 0o1000;
    const sch = letter === 'o' ? 't' : 's';
    for (const [op, a, b] of [['+', to, from], ['-', from, to]]) {
      let p = CM_PERMS.filter(([, v]) => ((a >> shift) & v) && !((b >> shift) & v)).map(([c]) => c).join('');
      if ((a & special) && !(b & special)) p += sch;
      if (p) ops[op].push([letter, p]);
    }
  }
  const out = [];
  for (const op of ['+', '-']) {
    const groups = new Map();
    for (const [letter, p] of ops[op]) groups.set(p, (groups.get(p) || '') + letter);
    for (const [p, who] of groups) out.push((who === 'ugo' ? 'a' : who) + op + p);
  }
  return out.join(',');
}

const cmQuote = f => /^[\w./@%+=:,-]+$/.test(f) ? f : "'" + f.replace(/'/g, "'\\''") + "'";

function runCm(skip) {
  for (const { el, bit } of cmBoxes) el.checked = !!(cmMode & bit);
  for (const [cell, shift] of cmOctCells) cell.textContent = (cmMode >> shift) & 7;
  if (skip !== cmNumeric) { cmNumeric.value = cmOctal(cmMode); cmNumeric.classList.remove('err'); }
  if (skip !== cmSymbolic) { cmSymbolic.value = cmToSymbolic(cmMode); cmSymbolic.classList.remove('err'); }

  const file = cmQuote(cmFile.value.trim() || 'file');
  const from = cmParse(cmFrom.value);
  cmFrom.classList.toggle('err', from === null);
  cmFromSym.textContent = from === null ? 'invalid' : cmToSymbolic(from);

  const rel = from === null ? null : cmRelative(from, cmMode);
  const rows = [
    ['Numeric', 'chmod ' + cmOctal(cmMode) + ' ' + file],
    ['Symbolic (=)', 'chmod ' + cmAbsolute(cmMode) + ' ' + file],
    ['Relative (+/-)', rel === null ? null : rel ? 'chmod ' + rel + ' ' + file : null,
      rel === null ? 'Enter a valid current mode' : 'No change from current mode'],
    ['Recursive', 'chmod -R ' + cmOctal(cmMode) + ' ' + file],
    ['ls -l', '-' + cmToSymbolic(cmMode)]
  ];
  cmCmds.innerHTML = '';
  for (const [label, cmd, msg] of rows) {
    const row = document.createElement('div');
    row.className = 'cm-cmd';
    row.innerHTML = '<span class="nb-label"></span><code></code>';
    row.querySelector('.nb-label').textContent = label;
    row.querySelector('code').textContent = cmd || msg;
    if (cmd) {
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = '📋 Copy';
      b.onclick = () => copyText(cmd, b);
      row.appendChild(b);
    } else {
      row.querySelector('code').style.color = 'var(--text-muted)';
    }
    cmCmds.appendChild(row);
  }
}

for (const { el, bit } of cmBoxes) el.addEventListener('change', () => {
  cmMode = el.checked ? cmMode | bit : cmMode & ~bit;
  runCm();
});
for (const input of [cmNumeric, cmSymbolic]) input.addEventListener('input', () => {
  const m = input === cmNumeric
    ? (/^[0-7]{1,4}$/.test(input.value.trim()) ? parseInt(input.value.trim(), 8) : null)
    : cmParse(input.value);
  input.classList.toggle('err', m === null);
  if (m === null) return;
  cmMode = m;
  runCm(input);
});
cmFile.addEventListener('input', () => runCm());
cmFrom.addEventListener('input', () => runCm());
document.querySelectorAll('[data-cm-copy]').forEach(b => {
  b.onclick = () => copyText(document.getElementById(b.dataset.cmCopy).value, b);
});

/* ---------------- Milliseconds to Seconds ---------------- */
const msMillis = document.getElementById('msMillis');
const msSeconds = document.getElementById('msSeconds');
const msHours = document.getElementById('msHours');
const msDays = document.getElementById('msDays');
const MS_FIELD_UNITS = new Map([[msHours, 3600000], [msDays, 86400000]]);
const msInfo = document.getElementById('msInfo');
const msJava = document.getElementById('msJava');
let msValue = 300000;

const MS_ONES = ['ZERO', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN',
  'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'];
const MS_TENS = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'];
const MS_SCALES = [[1e12, 'TRILLION'], [1e9, 'BILLION'], [1e6, 'MILLION'], [1e3, 'THOUSAND']];

// 1234 -> ONE_THOUSAND_TWO_HUNDRED_THIRTY_FOUR (Java identifiers can't start with a digit)
function msWords(n) {
  if (n < 20) return MS_ONES[n];
  if (n < 100) return MS_TENS[Math.floor(n / 10)] + (n % 10 ? '_' + MS_ONES[n % 10] : '');
  if (n < 1000) return MS_ONES[Math.floor(n / 100)] + '_HUNDRED' + (n % 100 ? '_' + msWords(n % 100) : '');
  for (const [v, w] of MS_SCALES) {
    if (n >= v) return msWords(Math.floor(n / v)) + '_' + w + (n % v ? '_' + msWords(n % v) : '');
  }
}

const msGroup = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '_'); // 300000 -> 300_000
const msTrim = (whole, frac, digits) => {
  const f = String(frac).padStart(digits, '0').replace(/0+$/, '');
  return whole + (f ? '.' + f : '');
};
const msDec = (ms, unit) => {
  const v = ms / unit;
  return Number.isInteger(v) ? String(v) : v.toFixed(6).replace(/0+$/, '');
};

// Matches java.time.Duration#toString (hours are not rolled into days)
function msIso(ms) {
  if (ms === 0) return 'PT0S';
  const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, f = ms % 1000;
  return 'PT' + (h ? h + 'H' : '') + (m ? m + 'M' : '') + (s || f ? msTrim(s, f, 3) + 'S' : '');
}

function msHuman(ms) {
  if (ms === 0) return '0ms';
  const parts = [[86400000, 'd'], [3600000, 'h'], [60000, 'm'], [1000, 's'], [1, 'ms']];
  const out = [];
  for (const [v, u] of parts) { const q = Math.floor(ms / v); ms %= v; if (q) out.push(q + u); }
  return out.join(' ');
}

// Picks the largest exact unit (days, hours, minutes, seconds, else millis) for the Duration factory + constant name
function msUnit(ms) {
  if (ms === 0) return { n: 0, name: 'ZERO', factory: 'Duration.ZERO', tu: 'SECONDS' };
  const pick = (n, word, method, tu) => ({
    n, name: msWords(n) + '_' + (n === 1 ? word.slice(0, -1) : word),
    factory: 'Duration.' + method + '(' + msGroup(n) + ')', tu
  });
  if (ms % 86400000 === 0) return pick(ms / 86400000, 'DAYS', 'ofDays', 'DAYS');
  if (ms % 3600000 === 0) return pick(ms / 3600000, 'HOURS', 'ofHours', 'HOURS');
  if (ms % 60000 === 0) return pick(ms / 60000, 'MINUTES', 'ofMinutes', 'MINUTES');
  if (ms % 1000 === 0) return pick(ms / 1000, 'SECONDS', 'ofSeconds', 'SECONDS');
  return pick(ms, 'MILLISECONDS', 'ofMillis', 'MILLISECONDS');
}

function msHighlight(code) {
  return code.split('\n').map(line => {
    const i = line.indexOf('//');
    const src = i < 0 ? line : line.slice(0, i);
    const body = esc(src).replace(/\b(import|private|static|final|long|new)\b|\b(\d[\d_]*L?)\b/g,
      (_, kw, num) => kw ? '<span class="k">' + kw + '</span>' : '<span class="n">' + num + '</span>');
    return body + (i < 0 ? '' : '<span class="c">' + esc(line.slice(i)) + '</span>');
  }).join('\n');
}

function msRow(parent, label, text) {
  const row = document.createElement('div');
  row.className = 'cm-cmd';
  row.innerHTML = '<span class="nb-label"></span><code></code><button class="btn">📋 Copy</button>';
  row.querySelector('.nb-label').textContent = label;
  row.querySelector('code').textContent = text;
  row.querySelector('button').onclick = e => copyText(text, e.currentTarget);
  parent.appendChild(row);
}

function msSnippet(label, code) {
  const box = document.createElement('div');
  box.className = 'ms-snip';
  box.innerHTML = '<div class="ms-snip-head"><span class="nb-label"></span><button class="btn nb-mini">📋 Copy</button></div><pre></pre>';
  box.querySelector('.nb-label').textContent = label;
  box.querySelector('pre').innerHTML = msHighlight(code);
  box.querySelector('button').onclick = e => copyText(code, e.currentTarget);
  msJava.appendChild(box);
}

function runMs(skip) {
  const ms = msValue;
  if (skip !== msMillis) { msMillis.value = String(ms); msMillis.classList.remove('err'); }
  if (skip !== msSeconds) { msSeconds.value = msTrim(Math.floor(ms / 1000), ms % 1000, 3); msSeconds.classList.remove('err'); }
  for (const [el, unit] of MS_FIELD_UNITS) {
    if (skip !== el) { el.value = msDec(ms, unit); el.classList.remove('err'); }
  }

  msInfo.innerHTML = '';
  msRow(msInfo, 'Minutes', msDec(ms, 60000));
  msRow(msInfo, 'Readable', msHuman(ms));
  msRow(msInfo, 'ISO-8601', msIso(ms));

  const u = msUnit(ms);
  const tuExpr = ms === 0 ? '0L' : 'TimeUnit.' + u.tu + '.toMillis(' + msGroup(u.n) + ')';
  msJava.innerHTML = '';
  msSnippet('Constant — java.time.Duration (recommended, Java 8+)',
    'import java.time.Duration;\n\n' +
    'private static final Duration ' + u.name + ' = ' + u.factory + ';');
  msSnippet('Using it',
    'Thread.sleep(' + u.name + ');  // Java 19+ accepts a Duration\n' +
    'HttpClient.newBuilder().connectTimeout(' + u.name + ');\n' +
    'long millis = ' + u.name + '.toMillis();  // ' + msGroup(ms) + ' — for APIs that still take a long');
  msSnippet('When you need a long (legacy APIs)',
    'private static final long ' + u.name + '_MS = ' + (ms === 0 ? '0L' : u.factory + '.toMillis()') + ';  // ' + msGroup(ms) + '\n' +
    '// or: ' + tuExpr);
  const note = document.createElement('p');
  note.className = 'ms-note';
  note.textContent = 'Prefer passing a Duration over a raw long: the unit travels with the value, so there\'s no ' +
    '"was that seconds or millis?" bug. Avoid magic numbers like 300000; if you must write a literal, use underscores (' +
    msGroup(ms) + 'L).';
  msJava.appendChild(note);
}

function msParse(input) {
  const t = input.value.trim().replace(/[_,\s]/g, '');
  if (input === msMillis) return /^\d+$/.test(t) && Number.isSafeInteger(+t) ? +t : null;
  if (MS_FIELD_UNITS.has(input)) {
    // hours/days: any decimal, rounded to the nearest millisecond
    if (!/^\d+(\.\d+)?$/.test(t)) return null;
    const ms = Math.round(parseFloat(t) * MS_FIELD_UNITS.get(input));
    return Number.isSafeInteger(ms) ? ms : null;
  }
  const m = /^(\d+)(?:\.(\d{1,3}))?$/.exec(t);
  if (!m) return null;
  const ms = +m[1] * 1000 + +(m[2] || '0').padEnd(3, '0');
  return Number.isSafeInteger(ms) ? ms : null;
}

for (const input of [msMillis, msSeconds, msHours, msDays]) input.addEventListener('input', () => {
  const v = msParse(input);
  input.classList.toggle('err', v === null);
  if (v === null) return;
  msValue = v;
  runMs(input);
});
document.querySelectorAll('[data-ms-copy]').forEach(b => {
  b.onclick = () => copyText(document.getElementById(b.dataset.msCopy).value, b);
});
const msPresets = document.getElementById('msPresets');
for (const [label, v] of [['500ms', 500], ['1s', 1000], ['30s', 30000], ['90s', 90000], ['5m', 300000], ['1h', 3600000], ['1d', 86400000]]) {
  const b = document.createElement('button');
  b.className = 'btn nb-mini';
  b.textContent = label;
  b.onclick = () => { msValue = v; runMs(); };
  msPresets.appendChild(b);
}

/* ---------------- Cron Expression ---------------- */
// Internally day-of-week is always 0-6 (Sunday = 0) and months 1-12, whatever the source format.
const CR_DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const CR_MON = MONTHS.map(m => m.toUpperCase());
const CR_FIELDS = {
  sec: { label: 'Second', min: 0, max: 59, unit: 'second' },
  min: { label: 'Minute', min: 0, max: 59, unit: 'minute' },
  hour: { label: 'Hour', min: 0, max: 23, unit: 'hour' },
  dom: { label: 'Day of month', min: 1, max: 31, unit: 'day' },
  month: { label: 'Month', min: 1, max: 12, unit: 'month' },
  dow: { label: 'Day of week', min: 0, max: 6, unit: 'day' },
  year: { label: 'Year', min: 1970, max: 2099, unit: 'year' }
};
const CR_FORMATS = {
  linux: {
    name: 'Linux crontab', fields: ['min', 'hour', 'dom', 'month', 'dow'], dowRaw: [0, 7], q: false, specials: false, orDays: true,
    hint: '5 fields: minute hour day-of-month month day-of-week',
    macros: { '@yearly': '0 0 1 1 *', '@annually': '0 0 1 1 *', '@monthly': '0 0 1 * *', '@weekly': '0 0 * * 0', '@daily': '0 0 * * *', '@midnight': '0 0 * * *', '@hourly': '0 * * * *' }
  },
  quartz: {
    name: 'Quartz', fields: ['sec', 'min', 'hour', 'dom', 'month', 'dow', 'year'], dowRaw: [1, 7], q: true, specials: true, orDays: false,
    hint: '6–7 fields: second minute hour day-of-month month day-of-week [year]', macros: null
  },
  spring: {
    name: 'Spring', fields: ['sec', 'min', 'hour', 'dom', 'month', 'dow'], dowRaw: [0, 7], q: true, specials: true, orDays: false,
    hint: '6 fields: second minute hour day-of-month month day-of-week',
    macros: { '@yearly': '0 0 0 1 1 *', '@annually': '0 0 0 1 1 *', '@monthly': '0 0 0 1 * *', '@weekly': '0 0 0 * * 0', '@daily': '0 0 0 * * *', '@midnight': '0 0 0 * * *', '@hourly': '0 0 * * * *' }
  }
};
const CR_DEFAULTS = { linux: '*/15 9-17 * * 1-5', quartz: '0 */15 9-17 ? * MON-FRI', spring: '0 */15 9-17 * * MON-FRI' };
// Presets are written in Spring syntax (a superset) and converted to the active format; ones that can't convert are hidden.
const CR_PRESETS = [
  ['Every minute', '0 * * * * *'], ['Every 30 seconds', '*/30 * * * * *'], ['Every 5 minutes', '0 */5 * * * *'],
  ['Every 15 minutes', '0 */15 * * * *'], ['Every hour, on the hour', '0 0 * * * *'], ['Every 2 hours', '0 0 */2 * * *'],
  ['Every day at midnight', '0 0 0 * * *'], ['Every day at 09:00', '0 0 9 * * *'], ['Weekdays at 09:00', '0 0 9 * * MON-FRI'],
  ['Every 15 min, business hours', '0 */15 9-17 * * MON-FRI'], ['Every Sunday at midnight', '0 0 0 * * SUN'],
  ['1st of every month', '0 0 0 1 * *'], ['Every quarter', '0 0 0 1 */3 *'], ['Once a year (Jan 1)', '0 0 0 1 1 *'],
  ['Last day of the month', '0 0 0 L * *'], ['Last weekday of the month', '0 0 18 LW * *'],
  ['Last Friday of the month', '0 0 17 * * FRIL'], ['2nd Monday of the month', '0 0 9 * * MON#2']
];

const crDowToInternal = (fmt, raw) => fmt === 'quartz' ? raw - 1 : raw % 7;
const crDowToRaw = (fmt, i) => fmt === 'quartz' ? i + 1 : i;
const crDowTok = (fmt, i) => fmt === 'linux' ? String(i) : CR_DOW[i];
const crIsSpecial = it => ['L', 'LW', 'W', 'lastDow', 'nth'].includes(it.k);
const crFree = tok => tok === '*' || tok === '?';

// Parses one field into { any, q, star, items, set }. Throws a readable message on error.
function crParseField(tok, key, fmt) {
  const F = CR_FIELDS[key], FM = CR_FORMATS[fmt];
  const [lo, hi] = key === 'dow' ? FM.dowRaw : [F.min, F.max];
  const toI = raw => key === 'dow' ? crDowToInternal(fmt, raw) : raw;
  const ast = { tok, key, any: false, q: false, star: tok.startsWith('*'), items: [], set: new Set() };
  if (tok === '?') {
    if (!FM.q) throw 'Linux cron doesn\'t support "?" (use *)';
    if (key !== 'dom' && key !== 'dow') throw '"?" is only allowed in day-of-month or day-of-week';
    ast.any = ast.q = true;
    return ast;
  }
  if (tok === '*') {
    ast.any = true;
    for (let v = lo; v <= hi; v++) ast.set.add(toI(v));
    return ast;
  }
  const val = s => {
    if (/^\d+$/.test(s)) {
      const n = +s;
      if (n < lo || n > hi) throw `${s} is out of range (${lo}–${hi})`;
      return n;
    }
    const u = s.toUpperCase();
    if (key === 'month' && CR_MON.includes(u)) return CR_MON.indexOf(u) + 1;
    if (key === 'dow' && CR_DOW.includes(u)) return crDowToRaw(fmt, CR_DOW.indexOf(u));
    throw `"${s}" isn't a valid ${F.label.toLowerCase()}`;
  };
  for (const part of tok.split(',')) {
    if (!part) throw 'empty value in list';
    let m;
    if (FM.specials && key === 'dom') {
      if ((m = /^L(?:-(\d+))?$/i.exec(part))) {
        const off = +(m[1] || 0);
        if (off > 30) throw 'L-n offset must be 0–30';
        ast.items.push({ k: 'L', off });
        continue;
      }
      if (/^LW$/i.test(part)) { ast.items.push({ k: 'LW' }); continue; }
      if ((m = /^(\d+)W$/i.exec(part))) { ast.items.push({ k: 'W', day: val(m[1]) }); continue; }
    }
    if (FM.specials && key === 'dow') {
      if (fmt === 'quartz' && /^L$/i.test(part)) { ast.items.push({ k: 'v', a: 6 }); ast.set.add(6); continue; }
      if ((m = /^(\w+?)L$/i.exec(part))) { ast.items.push({ k: 'lastDow', d: toI(val(m[1])) }); continue; }
      if ((m = /^(\w+)#(\d+)$/i.exec(part))) {
        if (+m[2] < 1 || +m[2] > 5) throw '# must be followed by 1–5 (e.g. MON#2)';
        ast.items.push({ k: 'nth', d: toI(val(m[1])), n: +m[2] });
        continue;
      }
    }
    m = /^(?:(\*)|(\w+)(?:-(\w+))?)(?:\/(\d+))?$/.exec(part);
    if (!m) throw `can't understand "${part}"`;
    const step = m[4] === undefined ? 1 : +m[4];
    if (step < 1) throw 'step must be at least 1';
    let a, b, k;
    if (m[1]) { a = lo; b = hi; k = 'all'; }
    else {
      a = val(m[2]);
      b = m[3] !== undefined ? val(m[3]) : m[4] !== undefined ? hi : a;
      k = m[3] !== undefined ? 'range' : m[4] !== undefined ? 'from' : 'v';
    }
    if (a > b) throw `range "${part}" goes backwards`;
    for (let v = a; v <= b; v += step) ast.set.add(toI(v));
    ast.items.push({ k, a: toI(a), b: toI(b), step });
  }
  if (ast.items.length > 1 && ast.items.some(crIsSpecial)) throw 'L, W and # can\'t be combined with other values';
  return ast;
}

function crParse(expr, fmt) {
  const FM = CR_FORMATS[fmt];
  let text = expr.trim(), macro = null;
  if (!text) return { fmt, err: 'Enter a cron expression' };
  if (text.startsWith('@')) {
    const low = text.toLowerCase();
    if (low === '@reboot') return { fmt, err: '@reboot runs once at startup; it has no repeating schedule' };
    if (!FM.macros || !FM.macros[low]) {
      return { fmt, err: `${FM.name} doesn't support ${text}` + (FM.macros ? ' (try @yearly, @monthly, @weekly, @daily or @hourly)' : '') };
    }
    macro = low;
    text = FM.macros[low];
  }
  const toks = text.split(/\s+/);
  const ok = fmt === 'quartz' ? toks.length === 6 || toks.length === 7 : toks.length === FM.fields.length;
  if (!ok) {
    const names = FM.fields.map(k => CR_FIELDS[k].label.toLowerCase());
    if (fmt === 'quartz') names[6] = '[year]';
    let tip = '';
    if (fmt === 'linux' && toks.length === 6) tip = ' Looks like it has a seconds field; switch to Quartz or Spring above.';
    if (fmt !== 'linux' && toks.length === 5) tip = ' Looks like a Linux expression (no seconds); switch to Linux crontab above.';
    return { fmt, toks, err: `${FM.name} expressions have ${fmt === 'quartz' ? '6 or 7' : FM.fields.length} fields (${names.join(', ')}); found ${toks.length}.${tip}` };
  }
  const f = {}, tokens = {}, fieldErr = {};
  FM.fields.forEach((k, i) => {
    const t = toks[i] ?? '*';
    tokens[k] = t;
    try { f[k] = crParseField(t, k, fmt); } catch (e) { fieldErr[k] = String(e); }
  });
  if (fmt === 'quartz' && f.dom && f.dow) {
    if (f.dom.q && f.dow.q) fieldErr.dow = 'Quartz allows "?" in only one of day-of-month / day-of-week';
    else if (!f.dom.q && !f.dow.q) {
      fieldErr[f.dow.any ? 'dow' : 'dom'] = 'Quartz needs "?" in exactly one of day-of-month or day-of-week, e.g. "0 0 12 * * ?" or "0 0 12 ? * MON"';
    }
  }
  const errs = Object.entries(fieldErr);
  return {
    fmt, f, tokens, toks, macro, fieldErr,
    err: errs.length ? errs.map(([k, e]) => CR_FIELDS[k].label + ': ' + e).join(' · ') : null
  };
}

/* --- matching & next run times --- */
const crDaysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const crWd = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
function crNearestWeekday(y, m, n, last) {
  if (n > last) return -1;
  const w = crWd(y, m, n);
  if (w === 6) return n === 1 ? 3 : n - 1;
  if (w === 0) return n === last ? n - 2 : n + 1;
  return n;
}
function crDomMatch(ast, y, m, d, last) {
  if (ast.set.has(d)) return true;
  for (const it of ast.items) {
    if (it.k === 'L' && d === last - it.off) return true;
    if (it.k === 'LW') { const w = crWd(y, m, last); if (d === (w === 6 ? last - 1 : w === 0 ? last - 2 : last)) return true; }
    if (it.k === 'W' && d === crNearestWeekday(y, m, it.day, last)) return true;
  }
  return false;
}
function crDowMatch(ast, d, wd, last) {
  if (ast.set.has(wd)) return true;
  return ast.items.some(it =>
    (it.k === 'lastDow' && it.d === wd && d + 7 > last) || (it.k === 'nth' && it.d === wd && Math.ceil(d / 7) === it.n));
}
function crDayMatch(p, y, m, d, wd, last) {
  const { dom, dow } = p.f;
  const a = dom.any || crDomMatch(dom, y, m, d, last);
  const b = dow.any || crDowMatch(dow, d, wd, last);
  // Linux quirk: if neither day field starts with "*", the job runs when EITHER matches
  return CR_FORMATS[p.fmt].orDays && !dom.star && !dow.star ? a || b : a && b;
}
function crNext(p, from, count, utc) {
  const out = [];
  const sorted = ast => [...ast.set].sort((x, y) => x - y);
  const secs = p.f.sec ? sorted(p.f.sec) : [0], mins = sorted(p.f.min), hours = sorted(p.f.hour);
  const years = p.f.year && !p.f.year.any ? p.f.year.set : null;
  let y = utc ? from.getUTCFullYear() : from.getFullYear();
  let m = (utc ? from.getUTCMonth() : from.getMonth()) + 1;
  let d = utc ? from.getUTCDate() : from.getDate();
  let wd = crWd(y, m, d), last = crDaysIn(y, m);
  const endY = y + 30;
  while (y <= endY) {
    if (years && !years.has(y)) {
      y++; m = 1; d = 1; wd = crWd(y, 1, 1); last = 31;
      continue;
    }
    if (p.f.month.set.has(m) && crDayMatch(p, y, m, d, wd, last)) {
      for (const h of hours) for (const mi of mins) for (const s of secs) {
        const t = utc ? new Date(Date.UTC(y, m - 1, d, h, mi, s)) : new Date(y, m - 1, d, h, mi, s);
        if (t <= from) continue;
        if (!utc && (t.getHours() !== h || t.getMinutes() !== mi)) continue; // skipped by a DST change
        out.push(t);
        if (out.length >= count) return out;
      }
    }
    d++; wd = (wd + 1) % 7;
    if (d > last) { d = 1; m++; if (m > 12) { m = 1; y++; } last = crDaysIn(y, m); }
  }
  return out;
}

/* --- plain-English description --- */
const crOrd = n => ['first', 'second', 'third', 'fourth', 'fifth'][n - 1];
const crJoin = arr => arr.length <= 1 ? (arr[0] || '') : arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
const crHM = (h, m, s) => pad(h) + ':' + pad(m) + (s === undefined ? '' : ':' + pad(s));
const crValName = (key, v) => key === 'month' ? MONTHS_FULL[v - 1] : key === 'dow' ? DAYS_FULL[v] : String(v);
const crPlural = (n, u) => n === 1 ? u : n + ' ' + u + 's';

function crItemText(it, key) {
  const n = v => crValName(key, v);
  switch (it.k) {
    case 'v': return n(it.a);
    case 'range': return n(it.a) + ' through ' + n(it.b) + (it.step > 1 ? ` (every ${it.step})` : '');
    case 'from': return `every ${it.step} starting at ${n(it.a)}`;
    case 'all': return `every ${it.step}`;
    case 'L': return it.off ? `the ${it.off + 1}${crSuffix(it.off + 1)}-to-last day of the month` : 'the last day of the month';
    case 'LW': return 'the last weekday (Mon–Fri) of the month';
    case 'W': return `the weekday (Mon–Fri) nearest the ${it.day}${crSuffix(it.day)}`;
    case 'lastDow': return `the last ${DAYS_FULL[it.d]} of the month`;
    case 'nth': return `the ${crOrd(it.n)} ${DAYS_FULL[it.d]} of the month`;
  }
}
const crSuffix = n => (n % 100 >= 11 && n % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th';

function crUnitPhrase(ast, key) {
  const u = CR_FIELDS[key].unit;
  if (ast.any) return 'every ' + u;
  const its = ast.items;
  if (its.length === 1) {
    const it = its[0];
    if (it.k === 'all') return 'every ' + crPlural(it.step, u);
    if (it.k === 'v') return `at ${u} ${it.a}`;
    if (it.k === 'from') return `every ${crPlural(it.step, u)} starting at ${u} ${it.a}`;
    if (it.k === 'range') return `every ${crPlural(it.step, u)} from ${it.a} through ${it.b}`;
  }
  return `at ${u}s ` + crJoin(its.map(it => crItemText(it, key)));
}

function crTimePhrase(f) {
  const simple = a => a && !a.any && a.items.every(i => i.k === 'v');
  const vals = a => [...a.set].sort((x, y) => x - y);
  const secZero = !f.sec || (simple(f.sec) && f.sec.set.size === 1 && f.sec.set.has(0));
  if (simple(f.min) && simple(f.hour) && (secZero || simple(f.sec))) {
    const ss = secZero ? [undefined] : vals(f.sec);
    if (f.min.set.size * f.hour.set.size * ss.length <= 6) {
      const times = [];
      for (const h of vals(f.hour)) for (const m of vals(f.min)) for (const s of ss) times.push(crHM(h, m, s));
      return 'at ' + crJoin(times);
    }
  }
  const parts = [];
  if (!secZero) parts.push(crUnitPhrase(f.sec, 'sec'));
  if (secZero || !f.min.any) parts.push(crUnitPhrase(f.min, 'min'));
  const h = f.hour;
  if (h.any) {
    if (simple(f.min) && f.min.set.size === 1 && secZero) parts[parts.length - 1] += ' past every hour';
  } else if (h.items.length === 1 && h.items[0].k === 'all') {
    parts.push('every ' + crPlural(h.items[0].step, 'hour'));
  } else if (h.items.length === 1 && h.items[0].k === 'range' && h.items[0].step === 1) {
    parts.push(`between ${crHM(h.items[0].a, 0)} and ${crHM(h.items[0].b, 59)}`);
  } else if (simple(h)) {
    parts.push(h.set.size === 1 ? `between ${crHM(vals(h)[0], 0)} and ${crHM(vals(h)[0], 59)}`
      : 'during the ' + crJoin(vals(h).map(x => crHM(x, 0))) + ' hours');
  } else {
    parts.push('past hours ' + crJoin(h.items.map(it => crItemText(it, 'hour'))));
  }
  return parts.join(', ');
}

function crDomPhrase(ast) {
  const its = ast.items;
  if (its.length === 1) {
    const it = its[0];
    if (it.k === 'all') return 'every ' + crPlural(it.step, 'day');
    if (it.k === 'from') return `every ${crPlural(it.step, 'day')} starting on the ${it.a}${crSuffix(it.a)}`;
    if (it.k === 'range') return it.step === 1 ? `on days ${it.a} through ${it.b} of the month` : `every ${crPlural(it.step, 'day')} from day ${it.a} through ${it.b}`;
    if (crIsSpecial(it)) return 'on ' + crItemText(it, 'dom');
  }
  if (its.every(i => i.k === 'v')) return 'on day ' + crJoin(its.map(i => String(i.a))) + ' of the month';
  return 'on days ' + crJoin(its.map(it => crItemText(it, 'dom'))) + ' of the month';
}

function crListPhrase(ast, key, prefix) {
  const its = ast.items;
  const U = key === 'month' ? 'month' : 'year';
  if (its.length === 1 && its[0].k === 'all') return 'every ' + crPlural(its[0].step, U);
  if (its.length === 1 && its[0].k === 'from') return `every ${crPlural(its[0].step, U)} starting in ${crValName(key, its[0].a)}`;
  return prefix + crJoin(its.map(it => crItemText(it, key)));
}

function crDescribe(p) {
  const f = p.f;
  const out = [crTimePhrase(f)];
  const domP = f.dom.any ? '' : crDomPhrase(f.dom);
  const dowP = f.dow.any ? '' : 'on ' + crJoin(f.dow.items.map(it => it.k === 'all' && it.step > 1
    ? `every ${it.step}${crSuffix(it.step)} day of the week` : crItemText(it, 'dow')));
  if (domP && dowP) {
    out.push(CR_FORMATS[p.fmt].orDays && !f.dom.star && !f.dow.star ? `${domP} OR ${dowP}` : `${domP}, but only ${dowP}`);
  } else if (domP || dowP) out.push(domP || dowP);
  if (!f.month.any) out.push(crListPhrase(f.month, 'month', 'only in '));
  if (f.year && !f.year.any) out.push(crListPhrase(f.year, 'year', 'in '));
  const s = out.filter(Boolean).join(', ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* --- conversion between formats --- */
function crCompress(vals, fmtVal) {
  const v = [...vals].sort((a, b) => a - b), out = [];
  for (let i = 0; i < v.length;) {
    let j = i;
    while (j + 1 < v.length && v[j + 1] === v[j] + 1) j++;
    if (j - i >= 2) out.push(fmtVal(v[i]) + '-' + fmtVal(v[j]));
    else for (let k = i; k <= j; k++) out.push(fmtVal(v[k]));
    i = j + 1;
  }
  return out.join(',');
}
// Vixie cron doesn't accept "5/15"; it needs "5-59/15"
const crLinuxSteps = (tok, max) => tok.split(',').map(s => s.replace(/^(\d+)\/(\d+)$/, `$1-${max}/$2`)).join(',');

function crConvert(p, to) {
  const T = CR_FORMATS[to], f = p.f, t = p.tokens, lin = to === 'linux';
  const out = {};
  if (T.fields.includes('sec')) out.sec = t.sec ?? '0';
  else if (t.sec !== undefined && t.sec !== '0') return { err: `Linux cron can't schedule seconds (seconds field is "${t.sec}")` };
  if (t.year !== undefined && t.year !== '*') {
    if (!T.fields.includes('year')) return { err: `${T.name} has no year field (year is "${t.year}")` };
    out.year = t.year;
  }
  out.min = lin ? crLinuxSteps(t.min, 59) : t.min;
  out.hour = lin ? crLinuxSteps(t.hour, 23) : t.hour;
  out.month = crFree(t.month) ? '*' : lin && /[a-z]/i.test(t.month) ? crCompress(f.month.set, String) : lin ? crLinuxSteps(t.month, 12) : t.month;
  if (lin && (f.dom.items.some(crIsSpecial) || f.dow.items.some(crIsSpecial))) {
    return { err: 'Linux cron has no L, W or # (last day, nearest weekday, nth weekday)' };
  }
  let dom = crFree(t.dom) ? '*' : lin ? crLinuxSteps(t.dom, 31) : t.dom;
  let dow = '*';
  if (!crFree(t.dow)) {
    const special = f.dow.items.filter(crIsSpecial).map(it => CR_DOW[it.d] + (it.k === 'lastDow' ? 'L' : '#' + it.n));
    dow = special.length ? special.join(',') : f.dow.set.size === 7 ? '*' : crCompress(f.dow.set, i => crDowTok(to, i));
  }
  const domR = !crFree(dom), dowR = !crFree(dow);
  if (domR && dowR) {
    const srcOr = CR_FORMATS[p.fmt].orDays && !f.dom.star && !f.dow.star;
    if (srcOr && !lin) return { err: `Linux runs when EITHER the day-of-month OR the day-of-week matches; ${T.name} needs both to match, so it can't be expressed exactly` };
    if (!srcOr && lin && !dom.startsWith('*') && !dow.startsWith('*')) return { err: 'This needs BOTH day-of-month and day-of-week to match; Linux would run when either one matches' };
    if (to === 'quartz') return { err: 'Quartz can\'t restrict both day-of-month and day-of-week (one of them must be "?")' };
  }
  if (to === 'quartz') {
    if (!domR && !dowR) { dom = '*'; dow = '?'; }
    else if (domR) dow = '?';
    else dom = '?';
  }
  out.dom = dom;
  out.dow = dow;
  return { expr: T.fields.filter(k => out[k] !== undefined).map(k => out[k]).join(' ') };
}

/* --- UI --- */
const crExpr = document.getElementById('crExpr');
const crChips = document.getElementById('crChips');
const crDesc = document.getElementById('crDesc');
const crNotice = document.getElementById('crNotice');
const crBuilder = document.getElementById('crBuilder');
const crNextEl = document.getElementById('crNext');
const crUtc = document.getElementById('crUtc');
const crEquiv = document.getElementById('crEquiv');
let crFmt = 'linux';
let crRows = {}; // key -> { el, st, token }

function crSelect(options, value, onChange) {
  const wrap = document.createElement('div');
  wrap.className = 'select';
  const sel = document.createElement('select');
  for (const [v, label] of options) {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = label;
    sel.appendChild(o);
  }
  sel.value = String(value);
  sel.onchange = () => onChange(sel.value);
  wrap.appendChild(sel);
  wrap.insertAdjacentHTML('beforeend', '<span class="chev">▲<br>▼</span>');
  return wrap;
}
function crValueOptions(key) {
  const F = CR_FIELDS[key], opts = [];
  if (key === 'year') {
    const y0 = new Date().getFullYear();
    for (let y = y0; y <= Math.min(y0 + 30, F.max); y++) opts.push([y, String(y)]);
    return opts;
  }
  for (let v = F.min; v <= F.max; v++) {
    opts.push([v, key === 'month' ? MONTHS[v - 1] : key === 'dow' ? DAYS[v] : key === 'hour' ? pad(v) + ':00' : String(v)]);
  }
  return opts;
}
function crModes(key) {
  const FM = CR_FORMATS[crFmt];
  const every = { sec: 'Every second', min: 'Every minute', hour: 'Every hour', dom: 'Every day', month: 'Every month', dow: 'Any day of the week', year: 'Every year' };
  const u = CR_FIELDS[key].unit;
  if (key === 'year') return [['every', every.year], ['range', 'Range of years'], ['custom', 'Custom…']];
  const modes = [['every', every[key]]];
  if (key !== 'dow') modes.push(['step', `Every N ${u}s…`]);
  modes.push(['specific', key === 'dow' ? 'Specific days…' : `Specific ${u}s…`], ['range', 'Range…']);
  if (FM.specials && key === 'dom') modes.push(['last', 'Last day of the month'], ['lastWeekday', 'Last weekday of the month'], ['nearest', 'Weekday nearest day…']);
  if (FM.specials && key === 'dow') modes.push(['lastDow', 'Last … of the month'], ['nth', 'Nth … of the month']);
  modes.push(['custom', 'Custom…']);
  return modes;
}

function crTokenToState(tok, key) {
  const F = CR_FIELDS[key], y0 = new Date().getFullYear();
  const st = {
    mode: 'custom', custom: tok, n: key === 'sec' || key === 'min' ? 15 : 2, a: key === 'year' ? y0 : F.min,
    b: key === 'year' ? y0 + 1 : key === 'dow' ? 5 : F.max, sel: new Set(), d: 5, nth: 1, day: 15
  };
  if (key === 'dow') st.a = 1;
  if (crFree(tok)) { st.mode = 'every'; return st; }
  let ast;
  try { ast = crParseField(tok, key, crFmt); } catch { return st; }
  const its = ast.items, it = its[0];
  if (key !== 'year') st.sel = new Set(ast.set); // so switching to "Specific" keeps the current values
  if (its.length === 1) {
    if (key !== 'dow' && key !== 'year' && (it.k === 'all' || it.k === 'from' || (it.k === 'range' && it.step > 1 && it.b === F.max))) {
      return Object.assign(st, { mode: 'step', n: it.step, a: it.k === 'all' ? F.min : it.a });
    }
    if (it.k === 'range' && it.step === 1 && it.a <= it.b) return Object.assign(st, { mode: 'range', a: it.a, b: it.b });
    if (it.k === 'L' && !it.off) return Object.assign(st, { mode: 'last' });
    if (it.k === 'LW') return Object.assign(st, { mode: 'lastWeekday' });
    if (it.k === 'W') return Object.assign(st, { mode: 'nearest', day: it.day });
    if (it.k === 'lastDow') return Object.assign(st, { mode: 'lastDow', d: it.d });
    if (it.k === 'nth') return Object.assign(st, { mode: 'nth', d: it.d, nth: it.n });
  }
  if (key !== 'year' && its.every(i => i.k === 'v' || (i.k === 'range' && i.step === 1))) {
    return Object.assign(st, { mode: 'specific', sel: new Set(ast.set) });
  }
  return st;
}

function crStateToken(st, key) {
  const F = CR_FIELDS[key], lin = crFmt === 'linux';
  const v = x => key === 'dow' ? crDowTok(crFmt, x) : String(x);
  switch (st.mode) {
    case 'every': return '*';
    case 'step': return (+st.a === F.min ? '*' : lin ? `${st.a}-${F.max}` : String(st.a)) + '/' + st.n;
    case 'specific': return st.sel.size ? crCompress(st.sel, v) : '*';
    case 'range': {
      const [a, b] = +st.a <= +st.b ? [+st.a, +st.b] : [+st.b, +st.a];
      return a === b ? v(a) : v(a) + '-' + v(b);
    }
    case 'last': return 'L';
    case 'lastWeekday': return 'LW';
    case 'nearest': return st.day + 'W';
    case 'lastDow': return CR_DOW[st.d] + 'L';
    case 'nth': return CR_DOW[st.d] + '#' + st.nth;
    default: return st.custom.trim() || '*';
  }
}

function crRenderControls(r) {
  const { key, st } = r, ctl = r.el.querySelector('.cr-ctl');
  ctl.innerHTML = '';
  const F = CR_FIELDS[key];
  const set = (prop, val) => { st[prop] = val; crFromBuilder(key); };
  const text = s => ctl.appendChild(document.createTextNode(s));
  const valSel = prop => crSelect(crValueOptions(key), st[prop], v => set(prop, +v));
  const dowSel = () => crSelect(DAYS_FULL.map((n, i) => [i, n]), st.d, v => set('d', +v));
  switch (st.mode) {
    case 'every':
      ctl.appendChild(Object.assign(document.createElement('span'), { textContent: '*' }));
      break;
    case 'step': {
      const nOpts = [];
      for (let i = 1; i <= Math.min(F.max - F.min, 59); i++) nOpts.push([i, String(i)]);
      text('every');
      ctl.appendChild(crSelect(nOpts, st.n, v => set('n', +v)));
      text(F.unit + '(s), starting at');
      ctl.appendChild(valSel('a'));
      break;
    }
    case 'specific': {
      const pick = document.createElement('div');
      pick.className = 'cr-pick';
      for (const [v, label] of crValueOptions(key)) {
        const b = document.createElement('button');
        b.textContent = key === 'hour' ? pad(v) : label;
        b.classList.toggle('on', st.sel.has(v));
        b.onclick = () => {
          st.sel.has(v) ? st.sel.delete(v) : st.sel.add(v);
          b.classList.toggle('on', st.sel.has(v));
          crFromBuilder(key);
        };
        pick.appendChild(b);
      }
      ctl.appendChild(pick);
      break;
    }
    case 'range':
      text('from');
      ctl.appendChild(valSel('a'));
      text('through');
      ctl.appendChild(valSel('b'));
      break;
    case 'nearest': {
      const days = [];
      for (let i = 1; i <= 31; i++) days.push([i, i + crSuffix(i)]);
      text('nearest weekday to the');
      ctl.appendChild(crSelect(days, st.day, v => set('day', +v)));
      break;
    }
    case 'lastDow':
      text('the last');
      ctl.appendChild(dowSel());
      text('of the month');
      break;
    case 'nth':
      text('the');
      ctl.appendChild(crSelect([1, 2, 3, 4, 5].map(n => [n, crOrd(n)]), st.nth, v => set('nth', +v)));
      ctl.appendChild(dowSel());
      text('of the month');
      break;
    case 'custom': {
      const inp = document.createElement('input');
      inp.className = 'nb-input';
      inp.value = st.custom;
      inp.spellcheck = false;
      inp.placeholder = 'e.g. 1,15 or 5-20/5';
      inp.oninput = () => { st.custom = inp.value; crFromBuilder(key); };
      ctl.appendChild(inp);
      break;
    }
  }
}

function crRenderRow(key, tok) {
  const r = crRows[key];
  r.token = tok;
  r.st = crTokenToState(tok, key);
  const modeWrap = r.el.querySelector('.cr-mode');
  modeWrap.innerHTML = '';
  modeWrap.appendChild(crSelect(crModes(key), r.st.mode, mode => {
    r.st.mode = mode;
    if (mode === 'specific' && !r.st.sel.size) r.st.sel.add(key === 'dow' ? 1 : CR_FIELDS[key].min);
    if (mode === 'custom') r.st.custom = r.token;
    crRenderControls(r);
    crFromBuilder(key);
  }));
  crRenderControls(r);
}

function crBuildRows(tokens) {
  crBuilder.innerHTML = '';
  crRows = {};
  for (const key of CR_FORMATS[crFmt].fields) {
    const el = document.createElement('div');
    el.className = 'cr-brow';
    el.innerHTML = '<span class="nb-label"></span><div class="cr-mode"></div><div class="cr-ctl"></div>';
    el.querySelector('.nb-label').textContent = CR_FIELDS[key].label + (key === 'year' ? ' (optional)' : '');
    crBuilder.appendChild(el);
    crRows[key] = { key, el };
    crRenderRow(key, tokens[key] ?? '*');
  }
}

// A builder control changed: rebuild that field's token, apply Quartz's "?" rule, and rewrite the expression.
function crFromBuilder(key) {
  const r = crRows[key];
  r.token = crStateToken(r.st, key);
  if (crFmt === 'quartz' && (key === 'dom' || key === 'dow')) {
    const other = crRows[key === 'dom' ? 'dow' : 'dom'];
    const setOther = tok => { if (other.token !== tok) crRenderRow(other.key, tok); };
    if (r.st.mode === 'every') {
      if (!crFree(other.token)) r.token = '?';
      else if (key === 'dom') { r.token = '*'; setOther('?'); }
      else { r.token = '?'; setOther('*'); }
    } else setOther('?');
  }
  const toks = CR_FORMATS[crFmt].fields.map(k => crRows[k].token);
  if (crFmt === 'quartz' && toks[6] === '*') toks.pop();
  crExpr.value = toks.join(' ');
  crNotice.textContent = '';
  runCr();
}

function crFmtDate(t, utc) {
  const g = utc
    ? [t.getUTCDay(), t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes(), t.getUTCSeconds()]
    : [t.getDay(), t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds()];
  const secs = crFmt === 'linux' ? '' : ':' + pad(g[6]);
  return `${DAYS[g[0]]} ${g[1]}-${pad(g[2] + 1)}-${pad(g[3])} ${pad(g[4])}:${pad(g[5])}${secs}`;
}
function crRel(ms) {
  const s = Math.round(ms / 1000);
  if (s < 60) return `in ${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `in ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 48) return `in ${h} h` + (m % 60 ? ` ${m % 60} min` : '');
  const d = Math.floor(h / 24);
  if (d < 60) return `in ${d} days`;
  if (d < 730) return `in ~${Math.round(d / 30.44)} months`;
  return `in ~${Math.round(d / 365.25)} years`;
}

function runCr() {
  const p = crParse(crExpr.value, crFmt);
  crExpr.classList.toggle('err', !!p.err);

  crChips.innerHTML = '';
  if (p.tokens) {
    for (const key of CR_FORMATS[crFmt].fields) {
      if (key === 'year' && p.toks.length < 7) continue;
      const chip = document.createElement('div');
      chip.className = 'cr-chip' + (p.fieldErr[key] ? ' err' : '');
      chip.title = p.fieldErr[key] || 'Click to edit in the builder';
      chip.innerHTML = '<b></b><span></span>';
      chip.querySelector('b').textContent = p.tokens[key];
      chip.querySelector('span').textContent = CR_FIELDS[key].label;
      chip.onclick = () => {
        const row = crRows[key].el;
        row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        row.classList.add('flash');
        setTimeout(() => row.classList.remove('flash'), 700);
      };
      crChips.appendChild(chip);
    }
    for (const key of CR_FORMATS[crFmt].fields) {
      if (crRows[key] && crRows[key].token !== p.tokens[key]) crRenderRow(key, p.tokens[key]);
    }
  }

  crEquiv.innerHTML = '';
  crNextEl.innerHTML = '';
  if (p.err) {
    crDesc.className = 'cr-desc bad';
    crDesc.textContent = p.err;
    crNextEl.innerHTML = '<li class="none">Fix the expression to see run times.</li>';
    return;
  }
  crDesc.className = 'cr-desc';
  crDesc.textContent = crDescribe(p) + '.';
  const sub = [];
  if (p.macro) sub.push(`${p.macro} is shorthand for "${CR_FORMATS[crFmt].macros[p.macro]}".`);
  if (CR_FORMATS[crFmt].orDays && !p.f.dom.star && !p.f.dow.star) {
    sub.push('Note: in Linux cron, when both day-of-month and day-of-week are set, the job runs when EITHER one matches.');
  }
  if (sub.length) crDesc.insertAdjacentHTML('beforeend', '<small>' + esc(sub.join(' ')) + '</small>');

  const utc = crUtc.checked, now = new Date();
  document.getElementById('crTz').textContent = 'Times in ' + (utc ? 'UTC' : Intl.DateTimeFormat().resolvedOptions().timeZone + ' (your local time zone)');
  const runs = crNext(p, now, 10, utc);
  if (!runs.length) crNextEl.innerHTML = '<li class="none">Never runs in the next 30 years (e.g. 30 February or a past year).</li>';
  for (const t of runs) {
    const li = document.createElement('li');
    li.innerHTML = '<span></span><em></em>';
    li.querySelector('span').textContent = crFmtDate(t, utc);
    li.querySelector('em').textContent = crRel(t - now);
    crNextEl.appendChild(li);
  }

  for (const to of Object.keys(CR_FORMATS)) {
    if (to === crFmt) continue;
    const c = crConvert(p, to);
    const row = document.createElement('div');
    row.className = 'cm-cmd';
    row.innerHTML = '<span class="nb-label"></span><code></code>';
    row.querySelector('.nb-label').textContent = CR_FORMATS[to].name;
    const code = row.querySelector('code');
    if (c.expr) {
      code.textContent = c.expr;
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = '📋 Copy';
      b.onclick = () => copyText(c.expr, b);
      row.appendChild(b);
    } else {
      code.textContent = 'Not expressible: ' + c.err;
      code.style.color = 'var(--text-muted)';
      code.style.whiteSpace = 'normal';
    }
    crEquiv.appendChild(row);
  }
}

function crRenderStatic() {
  const FM = CR_FORMATS[crFmt];
  document.querySelectorAll('#crFormat button').forEach(b => b.classList.toggle('on', b.dataset.fmt === crFmt));
  document.getElementById('crFmtHint').textContent = FM.hint;
  crExpr.placeholder = CR_DEFAULTS[crFmt];

  const presets = document.getElementById('crPresets');
  presets.innerHTML = '';
  for (const [label, spring] of CR_PRESETS) {
    const expr = crFmt === 'spring' ? spring : crConvert(crParse(spring, 'spring'), crFmt).expr;
    if (!expr) continue;
    const b = document.createElement('button');
    b.innerHTML = '<span></span><code></code>';
    b.querySelector('span').textContent = label;
    b.querySelector('code').textContent = expr;
    b.onclick = () => { crExpr.value = expr; crNotice.textContent = ''; runCr(); };
    presets.appendChild(b);
  }

  const dowAllowed = {
    linux: '<code>0-7</code> or <code>SUN-SAT</code> (0 and 7 = Sunday)',
    quartz: '<code>1-7</code> or <code>SUN-SAT</code> (<b>1 = Sunday</b>, 2 = Monday)',
    spring: '<code>0-7</code> or <code>SUN-SAT</code> (0 and 7 = Sunday)'
  }[crFmt];
  const base = '<code>* , - /</code>';
  const ref = {
    sec: ['<code>0-59</code>', base], min: ['<code>0-59</code>', base], hour: ['<code>0-23</code>', base],
    dom: ['<code>1-31</code>', FM.specials ? '<code>* , - / ? L W</code>' : base],
    month: ['<code>1-12</code> or <code>JAN-DEC</code>', base],
    dow: [dowAllowed, FM.specials ? '<code>* , - / ? L #</code>' : base],
    year: ['empty or <code>1970-2099</code>', base]
  };
  document.getElementById('crRef').innerHTML = '<tr><th>Field</th><th>Allowed values</th><th>Special characters</th></tr>' +
    FM.fields.map(k => `<tr><td>${CR_FIELDS[k].label}</td><td>${ref[k][0]}</td><td>${ref[k][1]}</td></tr>`).join('');

  const legend = [['*', 'any value'], [',', 'list (1,15)'], ['-', 'range (9-17)'], ['/', 'step (*/15)']];
  if (FM.specials) legend.push(['?', 'no specific value'], ['L', 'last (day / weekday of month)'], ['W', 'nearest weekday'], ['#', 'nth weekday (MON#2)']);
  if (FM.macros) legend.push(['@daily', '@hourly, @weekly, @monthly, @yearly shortcuts']);
  document.getElementById('crLegend').innerHTML = legend.map(([c, d]) => `<span><code>${esc(c)}</code> ${esc(d)}</span>`).join('');

  const diffs = {
    linux: '<b>Linux crontab:</b> 5 fields, no seconds. Day-of-week 0-7 (0 and 7 = Sunday). If both day-of-month and day-of-week are set, it runs when <b>either</b> matches. Names can\'t be used in lists or ranges on many systems, so numbers are safest.',
    quartz: '<b>Quartz:</b> 6 or 7 fields, seconds first, optional year at the end. Day-of-week is <b>1-7 with 1 = Sunday</b>. Exactly one of day-of-month / day-of-week must be <code>?</code>. Supports L, W and #.',
    spring: '<b>Spring</b> (<code>@Scheduled(cron = …)</code>, Spring 5.3+): 6 fields, seconds first, no year. Day-of-week is 0-7 like Linux (0 and 7 = Sunday), not like Quartz. <code>?</code> is optional. Supports L, W, # and @daily-style macros. Both day fields must match.'
  };
  document.getElementById('crDiff').innerHTML = Object.entries(diffs).map(([k, html]) => `<li class="${k === crFmt ? 'cur' : ''}">${html}</li>`).join('');
}

function crSetFormat(fmt) {
  if (fmt === crFmt) return;
  const p = crParse(crExpr.value, crFmt);
  let expr = null, why = '';
  if (!p.err) {
    const c = crConvert(p, fmt);
    expr = c.expr;
    why = c.err;
  }
  const from = CR_FORMATS[crFmt].name;
  crFmt = fmt;
  crNotice.textContent = expr ? '' : `Couldn't convert from ${from}${why ? ': ' + why : ''}. Loaded an example instead.`;
  crExpr.value = expr || CR_DEFAULTS[fmt];
  const p2 = crParse(crExpr.value, fmt);
  crBuildRows(p2.tokens || {});
  crRenderStatic();
  runCr();
}

document.querySelectorAll('#crFormat button').forEach(b => { b.onclick = () => crSetFormat(b.dataset.fmt); });
crExpr.addEventListener('input', () => { crNotice.textContent = ''; runCr(); });
crUtc.addEventListener('change', runCr);
document.getElementById('crCopy').onclick = e => copyText(crExpr.value.trim(), e.currentTarget);
crExpr.value = CR_DEFAULTS.linux;
crBuildRows(crParse(crExpr.value, 'linux').tokens);
crRenderStatic();

/* ---------------- SAML Parser ---------------- */
const sbInput = document.getElementById('sbInput');
const sbOut = document.getElementById('sbOut');
const sbStepsEl = document.getElementById('sbSteps');
const sbStatusEl = document.getElementById('sbStatus');

const SB_NS_DS = 'http://www.w3.org/2000/09/xmldsig#';
const SB_STEPS = [
  ['query', 'Query string parsed'], ['url', 'URL decoded'], ['b64', 'Base64 decoded'],
  ['inflate', 'Inflated'], ['xml', 'XML parsed & formatted']
];
const SB_TYPES = {
  Response: 'SAML Response', AuthnRequest: 'Authentication Request (AuthnRequest)',
  LogoutRequest: 'Logout Request', LogoutResponse: 'Logout Response', Assertion: 'SAML Assertion',
  ArtifactResolve: 'Artifact Resolve', ArtifactResponse: 'Artifact Response', AttributeQuery: 'Attribute Query',
  EntityDescriptor: 'SAML Metadata (EntityDescriptor)', EntitiesDescriptor: 'SAML Metadata (EntitiesDescriptor)',
  RequestSecurityTokenResponse: 'WS-Federation Token Response',
  RequestSecurityTokenResponseCollection: 'WS-Federation Token Response'
};
const SB_URIS = {
  'http://www.w3.org/2001/10/xml-exc-c14n#': 'Exclusive C14N',
  'http://www.w3.org/2001/10/xml-exc-c14n#WithComments': 'Exclusive C14N (with comments)',
  'http://www.w3.org/TR/2001/REC-xml-c14n-20010315': 'C14N 1.0',
  'http://www.w3.org/2006/12/xml-c14n11': 'C14N 1.1',
  'http://www.w3.org/2000/09/xmldsig#enveloped-signature': 'Enveloped signature',
  'http://www.w3.org/2000/09/xmldsig#rsa-sha1': 'RSA-SHA1',
  'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256': 'RSA-SHA256',
  'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384': 'RSA-SHA384',
  'http://www.w3.org/2001/04/xmldsig-more#rsa-sha512': 'RSA-SHA512',
  'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256': 'ECDSA-SHA256',
  'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384': 'ECDSA-SHA384',
  'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512': 'ECDSA-SHA512',
  'http://www.w3.org/2000/09/xmldsig#sha1': 'SHA-1',
  'http://www.w3.org/2001/04/xmlenc#sha256': 'SHA-256',
  'http://www.w3.org/2001/04/xmldsig-more#sha384': 'SHA-384',
  'http://www.w3.org/2001/04/xmlenc#sha512': 'SHA-512',
  'http://www.w3.org/2001/04/xmlenc#aes128-cbc': 'AES-128-CBC',
  'http://www.w3.org/2001/04/xmlenc#aes256-cbc': 'AES-256-CBC',
  'http://www.w3.org/2009/xmlenc11#aes128-gcm': 'AES-128-GCM',
  'http://www.w3.org/2009/xmlenc11#aes256-gcm': 'AES-256-GCM',
  'http://www.w3.org/2001/04/xmlenc#rsa-oaep-mgf1p': 'RSA-OAEP',
  'http://www.w3.org/2009/xmlenc11#rsa-oaep': 'RSA-OAEP (1.1)',
  'http://www.w3.org/2001/04/xmlenc#rsa-1_5': 'RSA PKCS#1 v1.5'
};
const SB_ATTR_OIDS = {
  '0.9.2342.19200300.100.1.1': 'uid', '0.9.2342.19200300.100.1.3': 'mail', '2.5.4.3': 'cn', '2.5.4.4': 'sn',
  '2.5.4.42': 'givenName', '2.5.4.10': 'o', '2.5.4.11': 'ou', '2.5.4.12': 'title', '2.5.4.20': 'telephoneNumber',
  '2.16.840.1.113730.3.1.241': 'displayName', '2.16.840.1.113730.3.1.3': 'employeeNumber',
  '1.3.6.1.4.1.5923.1.1.1.1': 'eduPersonAffiliation', '1.3.6.1.4.1.5923.1.1.1.6': 'eduPersonPrincipalName',
  '1.3.6.1.4.1.5923.1.1.1.7': 'eduPersonEntitlement', '1.3.6.1.4.1.5923.1.1.1.9': 'eduPersonScopedAffiliation',
  '1.3.6.1.4.1.5923.1.1.1.10': 'eduPersonTargetedID'
};
const SB_X509_OIDS = {
  '2.5.4.3': 'CN', '2.5.4.6': 'C', '2.5.4.7': 'L', '2.5.4.8': 'ST', '2.5.4.10': 'O', '2.5.4.11': 'OU',
  '2.5.4.5': 'serialNumber', '1.2.840.113549.1.9.1': 'E', '0.9.2342.19200300.100.1.25': 'DC',
  '1.2.840.113549.1.1.5': 'SHA1 with RSA', '1.2.840.113549.1.1.11': 'SHA256 with RSA',
  '1.2.840.113549.1.1.12': 'SHA384 with RSA', '1.2.840.113549.1.1.13': 'SHA512 with RSA',
  '1.2.840.113549.1.1.10': 'RSASSA-PSS', '1.2.840.10045.4.3.2': 'ECDSA with SHA256',
  '1.2.840.10045.4.3.3': 'ECDSA with SHA384', '1.2.840.10045.4.3.4': 'ECDSA with SHA512',
  '1.2.840.113549.1.1.1': 'RSA', '1.2.840.10045.2.1': 'EC', '1.3.101.112': 'Ed25519',
  '1.2.840.10045.3.1.7': 'P-256', '1.3.132.0.34': 'P-384', '1.3.132.0.35': 'P-521'
};

/* --- small helpers --- */
const sbEscA = s => esc(String(s)).replace(/"/g, '&quot;');
const sbKids = (el, name) => el ? [...el.children].filter(c => c.localName === name) : [];
const sbKid = (el, name) => sbKids(el, name)[0] || null;
const sbAll = (el, name) => el ? [...el.getElementsByTagNameNS('*', name)] : [];
const sbFind = (el, name) => sbAll(el, name)[0] || null;
const sbText = el => el ? el.textContent.trim() : '';
const sbAttr = (el, a) => el && el.hasAttribute(a) ? el.getAttribute(a) : '';
const sbCode = v => v ? `<code>${esc(v)}</code>` : '';
const sbBadge = (text, lvl) => `<span class="sb-badge ${lvl}">${esc(text)}</span>`;
const sbIdOf = el => sbAttr(el, 'ID') || sbAttr(el, 'AssertionID') || sbAttr(el, 'ResponseID') || sbAttr(el, 'Id');

function sbShort(v) {
  if (!v) return '';
  if (SB_URIS[v]) return SB_URIS[v];
  const oid = v.match(/^urn:oid:([\d.]+)$/);
  if (oid) return SB_ATTR_OIDS[oid[1]] || v;
  const m = v.replace(/[#/]+$/, '').match(/[#:/]([^#:/]+)$/);
  return m ? m[1] : v;
}
// Friendly label plus the full URI underneath
function sbUrn(v) {
  if (!v) return '';
  const s = sbShort(v);
  return s === v ? sbCode(v) : `<b class="sb-name">${esc(s)}</b> <span class="sb-dim">${esc(v)}</span>`;
}
function sbRel(ms) {
  let s = Math.round(Math.abs(ms) / 1000), u = 'second';
  for (const [n, name] of [[60, 'minute'], [60, 'hour'], [24, 'day'], [365, 'year']]) {
    if (s < n * (name === 'year' ? 2 : 1)) break;
    s = Math.round(s / n); u = name;
  }
  const t = `${s} ${u}${s === 1 ? '' : 's'}`;
  return ms >= 0 ? `in ${t}` : `${t} ago`;
}
function sbTime(v) {
  if (!v) return '';
  const d = new Date(v);
  if (isNaN(d)) return sbCode(v) + ' ' + sbBadge('Invalid date', 'bad');
  return `${sbCode(v)} <span class="sb-dim">${esc(d.toLocaleString())} · ${sbRel(d - Date.now())}</span>`;
}
function sbTable(rows) {
  const r = rows.filter(([, v]) => v !== '' && v != null);
  if (!r.length) return '';
  return `<table class="sb-kv">${r.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</table>`;
}

let sbCopies = [];
const sbCopyBtn = (text, label = '📋 Copy') => `<button class="btn" data-sb-copy="${sbCopies.push(text) - 1}">${label}</button>`;

/* --- decoding pipeline --- */
function sbB64Bytes(s) {
  let t = s.replace(/[\r\n\t]/g, '').trim().replace(/ /g, '+').replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  if (!t || !/^[A-Za-z0-9+/]+$/.test(t) || t.length % 4 === 1) return null;
  t += '='.repeat((4 - t.length % 4) % 4);
  const bin = atob(t);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function sbBytesB64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
async function sbStream(bytes, stream) {
  const out = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}
const sbUtf8 = bytes => { try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { return null; } };
const sbLooksXml = s => /^\s*﻿?</.test(s);

async function sbDecode(raw) {
  const steps = {}, info = {};
  let s = raw.trim();
  const fail = (step, msg) => { steps[step] = 'fail'; return { steps, info, error: msg }; };

  if (!sbLooksXml(s) && /(?:^|[?&])(SAMLRequest|SAMLResponse|wresult)=/.test(s)) {
    const q = s.indexOf('?');
    if (q > 0) info.endpoint = s.slice(0, q);
    const params = new URLSearchParams((q >= 0 ? s.slice(q + 1) : s).split('#')[0]);
    info.params = [...params];
    info.param = ['SAMLRequest', 'SAMLResponse', 'wresult'].find(k => params.has(k));
    s = params.get(info.param).trim();
    steps.query = steps.url = 'done';
  } else if (!sbLooksXml(s) && /%[0-9A-Fa-f]{2}/.test(s)) {
    try { s = decodeURIComponent(s).trim(); } catch { return fail('url', 'The input contains an invalid % escape sequence.'); }
    steps.url = 'done';
  }

  let xml;
  if (sbLooksXml(s)) {
    xml = s;
  } else {
    const bytes = sbB64Bytes(s);
    if (!bytes) return fail('b64', 'This is not valid Base64, XML or a URL containing SAMLRequest / SAMLResponse.');
    steps.b64 = 'done';
    const text = sbUtf8(bytes);
    if (text !== null && sbLooksXml(text)) {
      xml = text;
      info.binding = info.param === 'wresult' ? null : 'HTTP-POST';
    } else {
      if (typeof DecompressionStream === 'undefined') return fail('inflate', 'This browser cannot inflate (DecompressionStream is not supported).');
      for (const fmt of ['deflate-raw', 'deflate']) {
        try {
          const t = sbUtf8(await sbStream(bytes, new DecompressionStream(fmt)));
          if (t !== null && sbLooksXml(t)) { xml = t; break; }
        } catch { /* try the next format */ }
      }
      if (!xml) return fail('inflate', 'Base64 decoded to binary data that is not XML and could not be inflated (DEFLATE).');
      steps.inflate = 'done';
      info.binding = 'HTTP-Redirect';
    }
  }

  xml = xml.replace(/^﻿/, '').trim();
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const perr = doc.getElementsByTagName('parsererror')[0];
  if (perr) return { ...fail('xml', 'The decoded text is not well-formed XML: ' + perr.textContent.trim().split('\n').slice(0, 2).join(' ')), xml };
  steps.xml = 'done';
  return { steps, info, xml, doc };
}

/* --- XML pretty printer with highlighting --- */
function sbPretty(doc, raw) {
  let txt = '', html = '';
  const put = (t, cls) => { txt += t; html += cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t); };
  const xA = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const xT = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const other = (n, pad) => {
    if (n.nodeType === 3) put(pad + xT(n.nodeValue.trim()) + '\n');
    else if (n.nodeType === 4) put(pad + '<![CDATA[' + n.nodeValue + ']]>\n', 'x');
    else if (n.nodeType === 8) put(pad + '<!--' + n.nodeValue + '-->\n', 'c');
    else if (n.nodeType === 7) put(pad + `<?${n.target} ${n.data}?>\n`, 'c');
  };
  function el(e, d) {
    const pad = '  '.repeat(d);
    put(pad); put('<' + e.nodeName, 't');
    const attrs = [...e.attributes];
    const long = attrs.length > 1 && attrs.reduce((n, a) => n + a.name.length + a.value.length + 4, pad.length + e.nodeName.length) > 110;
    attrs.forEach((a, i) => {
      put(long && i ? '\n' + pad + ' '.repeat(e.nodeName.length + 2) : ' ');
      put(a.name, 'a'); put('='); put('"' + xA(a.value) + '"', 'v');
    });
    const kids = [...e.childNodes].filter(n => !(n.nodeType === 3 && !n.nodeValue.trim()));
    if (!kids.length) { put('/>', 't'); put('\n'); return; }
    put('>', 't');
    if (kids.length === 1 && kids[0].nodeType === 3) {
      put(xT(kids[0].nodeValue.trim()), 'x');
    } else {
      put('\n');
      for (const k of kids) k.nodeType === 1 ? el(k, d + 1) : other(k, pad + '  ');
      put(pad);
    }
    put('</' + e.nodeName + '>', 't'); put('\n');
  }
  const decl = raw.match(/^\s*(<\?xml[^?]*\?>)/);
  if (decl) put(decl[1] + '\n', 'c');
  for (const n of doc.childNodes) n.nodeType === 1 ? el(n, 0) : other(n, '');
  return { txt: txt.trimEnd(), html: html.replace(/\s+$/, '') };
}

/* --- X.509 (DER) --- */
function sbParseCert(b64) {
  const der = sbB64Bytes(b64);
  if (!der) return null;
  const read = pos => {
    let len = der[pos + 1], p = pos + 2;
    if (len & 0x80) { const n = len & 0x7f; len = 0; for (let i = 0; i < n; i++) len = len * 256 + der[p++]; }
    if (p + len > der.length) throw new Error('truncated');
    return { tag: der[pos], start: p, end: p + len };
  };
  const kids = node => { const out = []; for (let p = node.start; p < node.end;) { const c = read(p); out.push(c); p = c.end; } return out; };
  const oid = node => {
    const b = der.subarray(node.start, node.end), parts = [Math.floor(b[0] / 40), b[0] % 40];
    let v = 0;
    for (let i = 1; i < b.length; i++) { v = v * 128 + (b[i] & 0x7f); if (!(b[i] & 0x80)) { parts.push(v); v = 0; } }
    return parts.join('.');
  };
  const str = node => {
    const b = der.subarray(node.start, node.end);
    if (node.tag === 0x1e) { let s = ''; for (let i = 0; i + 1 < b.length; i += 2) s += String.fromCharCode(b[i] << 8 | b[i + 1]); return s; }
    return new TextDecoder(node.tag === 0x0c ? 'utf-8' : 'latin1').decode(b);
  };
  const name = node => kids(node).flatMap(set => kids(set).map(atv => {
    const [o, v] = kids(atv), id = oid(o);
    return `${SB_X509_OIDS[id] || id}=${str(v)}`;
  })).reverse().join(', ');
  const time = node => {
    const s = str(node);
    const m = node.tag === 0x17 ? s.match(/^(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)?Z$/) : s.match(/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)?Z$/);
    if (!m) return null;
    let y = +m[1]; if (node.tag === 0x17) y += y < 50 ? 2000 : 1900;
    return new Date(Date.UTC(y, m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)));
  };
  try {
    const cert = read(0), [tbs, sigAlg] = kids(cert);
    let f = kids(tbs);
    if (f[0].tag === 0xa0) f = f.slice(1);
    const [serial, , issuer, validity, subject, spki] = f;
    const [nb, na] = kids(validity).map(time);
    const [alg, bits] = kids(spki), [kOid, kParam] = kids(alg), keyType = SB_X509_OIDS[oid(kOid)] || oid(kOid);
    let key = keyType;
    if (keyType === 'RSA') {
      const mod = kids(read(bits.start + 1))[0];
      let i = mod.start; while (der[i] === 0) i++;
      key += ` ${(mod.end - i) * 8 - (Math.clz32(der[i]) - 24)} bits`;
    } else if (keyType === 'EC' && kParam && kParam.tag === 0x06) {
      key += ' ' + (SB_X509_OIDS[oid(kParam)] || oid(kParam));
    }
    const serialHex = [...der.subarray(serial.start, serial.end)].map(b => b.toString(16).padStart(2, '0')).join('').replace(/^00(?=.)/, '').toUpperCase();
    const sa = oid(kids(sigAlg)[0]);
    return { der, subject: name(subject), issuer: name(issuer), notBefore: nb, notAfter: na, serial: serialHex, key, sigAlg: SB_X509_OIDS[sa] || sa };
  } catch { return null; }
}
let sbDers = [];
function sbCertHtml(b64, label, checks) {
  const clean = b64.replace(/\s+/g, '');
  const pem = '-----BEGIN CERTIFICATE-----\n' + clean.match(/.{1,64}/g).join('\n') + '\n-----END CERTIFICATE-----';
  const c = sbParseCert(clean);
  if (!c) return `<div class="sb-cert"><div class="sb-cert-head"><b>${esc(label)}</b> ${sbBadge('Could not parse certificate', 'bad')}<span class="spacer"></span>${sbCopyBtn(pem, '📋 Copy PEM')}</div></div>`;
  const now = Date.now();
  let valid;
  if (c.notAfter && c.notAfter < now) { valid = sbBadge('Expired', 'bad'); checks.push(['warn', `Certificate “${c.subject}” expired ${sbRel(c.notAfter - now)}. Many SPs ignore this, but check your IdP rotation.`]); }
  else if (c.notBefore && c.notBefore > now) valid = sbBadge('Not yet valid', 'bad');
  else valid = sbBadge('Valid', 'ok');
  if (/SHA1/.test(c.sigAlg)) checks.push(['warn', `Certificate “${c.subject}” is signed with SHA-1.`]);
  const fmt = d => d ? `${sbCode(d.toISOString().replace('.000', ''))} <span class="sb-dim">${sbRel(d - now)}</span>` : '';
  const idx = sbDers.push(c.der) - 1;
  return `<div class="sb-cert">
    <div class="sb-cert-head"><b>${esc(label)}</b> ${valid}${c.subject === c.issuer ? sbBadge('Self-signed', 'info') : ''}<span class="spacer"></span>${sbCopyBtn(pem, '📋 Copy PEM')}</div>
    ${sbTable([
      ['Subject', sbCode(c.subject)], ['Issuer', sbCode(c.issuer)], ['Serial number', sbCode(c.serial)],
      ['Valid from', fmt(c.notBefore)], ['Valid to', fmt(c.notAfter)], ['Public key', esc(c.key)], ['Signature algorithm', esc(c.sigAlg)],
      ['SHA-1 thumbprint', `<code data-sb-thumb="${idx}" data-alg="SHA-1">…</code>`],
      ['SHA-256 thumbprint', `<code data-sb-thumb="${idx}" data-alg="SHA-256">…</code>`]
    ])}</div>`;
}
async function sbFillThumbs() {
  for (const el of sbOut.querySelectorAll('[data-sb-thumb]')) {
    try {
      const h = new Uint8Array(await crypto.subtle.digest(el.dataset.alg, sbDers[+el.dataset.sbThumb]));
      el.textContent = [...h].map(b => b.toString(16).padStart(2, '0').toUpperCase()).join(':');
    } catch { el.closest('tr').remove(); }
  }
}

/* --- analysis --- */
function sbStatusHtml(st, checks) {
  if (!st) return '';
  const code = sbKid(st, 'StatusCode'), val = sbAttr(code, 'Value');
  const sub = sbAttr(sbKid(code, 'StatusCode'), 'Value');
  const msg = sbText(sbKid(st, 'StatusMessage'));
  const ok = /:Success$|^samlp?:Success$/.test(val);
  if (!ok) checks.push(['bad', `Status is ${sbShort(val) || 'missing'}${sub ? ' / ' + sbShort(sub) : ''}${msg ? ': “' + msg + '”' : ''}.`]);
  return `${sbBadge(sbShort(val) || '?', ok ? 'ok' : 'bad')} ${sub ? sbBadge(sbShort(sub), 'bad') : ''} <span class="sb-dim">${esc(val)}${sub ? '<br>' + esc(sub) : ''}</span>${msg ? `<div class="sb-msg">${esc(msg)}</div>` : ''}`;
}
function sbWindow(nb, noa, checks, what) {
  const now = Date.now(), b = nb ? new Date(nb) : null, a = noa ? new Date(noa) : null;
  if (b && b > now) { checks.push(['bad', `${what}: not valid yet (starts ${sbRel(b - now)}). Check for clock skew between IdP and SP.`]); return sbBadge('Not yet valid', 'bad'); }
  if (a && a <= now) { checks.push(['bad', `${what}: expired ${sbRel(a - now)}.`]); return sbBadge('Expired', 'bad'); }
  if (a || b) { checks.push(['ok', `${what}: currently valid${a ? ' (expires ' + sbRel(a - now) + ')' : ''}.`]); return sbBadge('Valid now', 'ok'); }
  return '';
}

function sbAssertion(a, n, total, ctx, checks) {
  const v1 = /SAML:1\./.test(a.namespaceURI || '');
  const id = sbIdOf(a), issuer = sbText(sbKid(a, 'Issuer')) || sbAttr(a, 'Issuer');
  const signed = sbKids(a, 'Signature').length > 0;
  const what = total > 1 ? `Assertion ${n}` : 'Assertion';
  let h = `<section class="dc-card"><h3 class="dc-title">${what} ${signed ? sbBadge('Signed', 'ok') : sbBadge('Not signed', 'warn')} ${v1 ? sbBadge('SAML 1.1', 'info') : ''}</h3>`;
  h += sbTable([
    ['ID', sbCode(id)], ['Issue instant', sbTime(sbAttr(a, 'IssueInstant'))], ['Issuer', sbCode(issuer)],
    ['Version', v1 ? `${sbAttr(a, 'MajorVersion')}.${sbAttr(a, 'MinorVersion')}` : esc(sbAttr(a, 'Version'))]
  ]);
  if (ctx.issuer && issuer && ctx.issuer !== issuer) checks.push(['warn', `${what} issuer (${issuer}) differs from the Response issuer (${ctx.issuer}).`]);

  // Subject
  const subj = v1 ? sbFind(a, 'Subject') : sbKid(a, 'Subject');
  if (subj) {
    const nid = sbKid(subj, 'NameID') || sbKid(subj, 'NameIdentifier');
    const rows = [
      ['Name ID', sbCode(sbText(nid))], ['Format', sbUrn(sbAttr(nid, 'Format'))],
      ['Name qualifier', sbCode(sbAttr(nid, 'NameQualifier'))], ['SP name qualifier', sbCode(sbAttr(nid, 'SPNameQualifier'))],
      ['Encrypted ID', sbKid(subj, 'EncryptedID') ? sbBadge('Encrypted — needs the SP private key', 'warn') : '']
    ];
    for (const sc of sbKids(subj, 'SubjectConfirmation')) {
      const data = sbKid(sc, 'SubjectConfirmationData');
      const noa = sbAttr(data, 'NotOnOrAfter'), rcpt = sbAttr(data, 'Recipient'), irt = sbAttr(data, 'InResponseTo');
      rows.push(['Confirmation', sbUrn(sbAttr(sc, 'Method') || sbText(sbKid(sc, 'ConfirmationMethod')))],
        ['Recipient', sbCode(rcpt)], ['Not before', sbTime(sbAttr(data, 'NotBefore'))],
        ['Not on or after', noa ? sbTime(noa) + ' ' + sbWindow(sbAttr(data, 'NotBefore'), noa, checks, `${what} subject confirmation`) : ''],
        ['In response to', sbCode(irt)], ['Address', sbCode(sbAttr(data, 'Address'))]);
      if (rcpt && ctx.destination && rcpt !== ctx.destination) checks.push(['warn', `Subject confirmation Recipient (${rcpt}) does not match the Response Destination (${ctx.destination}).`]);
      if (irt && ctx.inResponseTo && irt !== ctx.inResponseTo) checks.push(['warn', `Subject confirmation InResponseTo (${irt}) does not match the Response InResponseTo (${ctx.inResponseTo}).`]);
    }
    h += `<h4 class="sb-h">Subject</h4>` + sbTable(rows);
  }

  // Conditions
  const cond = sbKid(a, 'Conditions');
  if (cond) {
    const nb = sbAttr(cond, 'NotBefore'), noa = sbAttr(cond, 'NotOnOrAfter');
    const auds = sbAll(cond, 'Audience').map(x => sbCode(sbText(x))).join('<br>');
    h += `<h4 class="sb-h">Conditions ${sbWindow(nb, noa, checks, `${what} conditions`)}</h4>` + sbTable([
      ['Not before', sbTime(nb)], ['Not on or after', sbTime(noa)], ['Audience', auds],
      ['One-time use', sbFind(cond, 'OneTimeUse') ? 'Yes' : ''], ['Proxy restriction', sbFind(cond, 'ProxyRestriction') ? 'Yes' : '']
    ]);
    if (ctx.audience === undefined) ctx.audience = auds;
  }

  // Authentication statements
  for (const st of [...sbKids(a, 'AuthnStatement'), ...sbKids(a, 'AuthenticationStatement')]) {
    const auth = sbAll(st, 'AuthenticatingAuthority').map(x => sbCode(sbText(x))).join('<br>');
    h += `<h4 class="sb-h">Authentication</h4>` + sbTable([
      ['Authn instant', sbTime(sbAttr(st, 'AuthnInstant') || sbAttr(st, 'AuthenticationInstant'))],
      ['Session index', sbCode(sbAttr(st, 'SessionIndex'))], ['Session ends', sbTime(sbAttr(st, 'SessionNotOnOrAfter'))],
      ['Context class', sbUrn(sbText(sbFind(st, 'AuthnContextClassRef')) || sbAttr(st, 'AuthenticationMethod'))],
      ['Authenticating authority', auth], ['Client address', sbCode(sbAttr(sbFind(st, 'SubjectLocality'), 'Address') || sbAttr(sbFind(st, 'SubjectLocality'), 'IPAddress'))]
    ]);
  }

  // Attributes
  const attrs = sbAll(a, 'Attribute').filter(x => /AttributeStatement$/.test(x.parentElement.localName));
  if (attrs.length) {
    h += `<h4 class="sb-h">Attributes <span class="sb-dim">(${attrs.length})</span></h4><table class="sb-kv sb-attrs"><tr><th>Name</th><th>Value</th></tr>`;
    for (const at of attrs) {
      const name = sbAttr(at, 'Name') || sbAttr(at, 'AttributeName');
      const label = sbAttr(at, 'FriendlyName') || sbShort(name);
      const vals = sbKids(at, 'AttributeValue').map(v =>
        v.getAttributeNS('http://www.w3.org/2001/XMLSchema-instance', 'nil') === 'true' ? '<span class="sb-dim">(nil)</span>'
          : v.children.length ? sbCode(new XMLSerializer().serializeToString(v).replace(/^<[^>]*>|<\/[^>]*>$/g, '')) : sbCode(v.textContent) || '<span class="sb-dim">(empty)</span>');
      h += `<tr><th><b class="sb-name">${esc(label)}</b>${label !== name ? `<span class="sb-dim">${esc(name)}</span>` : ''}${sbAttr(at, 'NameFormat') || sbAttr(at, 'AttributeNamespace') ? `<span class="sb-dim">${esc(sbShort(sbAttr(at, 'NameFormat') || sbAttr(at, 'AttributeNamespace')))}</span>` : ''}</th><td>${vals.join('<br>')}</td></tr>`;
    }
    h += '</table>';
  }
  return h + '</section>';
}

function sbSignatures(root, info, checks) {
  const sigs = sbAll(root, 'Signature').filter(s => s.namespaceURI === SB_NS_DS);
  let h = `<section class="dc-card"><h3 class="dc-title">Signatures</h3><p class="sb-note">Signatures are decoded and described here, not cryptographically verified. Verify them with your SAML library using the IdP's trusted certificate.</p>`;
  const sp = info.params && new Map(info.params);
  if (sp && sp.has('Signature')) {
    const alg = sp.get('SigAlg') || '';
    if (/sha1/i.test(alg)) checks.push(['warn', 'The HTTP-Redirect signature uses SHA-1.']);
    checks.push(['info', 'Signed with the HTTP-Redirect binding (SigAlg and Signature query parameters).']);
    h += `<h4 class="sb-h">HTTP-Redirect query string signature</h4>` + sbTable([['Algorithm', sbUrn(alg)], ['Signature', `<code class="sb-trunc" title="${sbEscA(sp.get('Signature'))}">${esc(sp.get('Signature'))}</code>`]]);
  }
  if (!sigs.length && !(sp && sp.has('Signature'))) h += '<p class="sb-note">No XML signatures found.</p>';
  sigs.forEach((sig, i) => {
    const parent = sig.parentElement, pid = sbIdOf(parent);
    const sm = sbAttr(sbFind(sig, 'SignatureMethod'), 'Algorithm');
    const ref = sbFind(sig, 'Reference'), uri = sbAttr(ref, 'URI');
    const dm = sbAttr(sbFind(ref, 'DigestMethod'), 'Algorithm');
    const transforms = sbAll(ref, 'Transform').map(t => sbUrn(sbAttr(t, 'Algorithm'))).join('<br>');
    let refBadge = '';
    if (uri && pid && uri !== '#' + pid) {
      refBadge = sbBadge('Does not match parent ID', 'bad');
      checks.push(['bad', `Signature on ${parent.localName} references ${uri}, not its parent element (#${pid}). This is a signature-wrapping red flag.`]);
    } else if (uri) refBadge = sbBadge('Matches parent', 'ok');
    if (/sha1/i.test(sm) || /sha1/i.test(dm)) checks.push(['warn', `Signature on ${parent.localName} uses SHA-1 (${sbShort(sm)} / ${sbShort(dm)}). Prefer SHA-256.`]);
    const sv = sbText(sbFind(sig, 'SignatureValue')).replace(/\s+/g, '');
    h += `<h4 class="sb-h">Signature ${sigs.length > 1 ? i + 1 + ' ' : ''}on <code>${esc(parent.localName)}</code></h4>` + sbTable([
      ['Signed element', `${esc(parent.nodeName)} ${sbCode(pid)}`], ['Reference URI', sbCode(uri) + ' ' + refBadge],
      ['Signature method', sbUrn(sm)], ['Canonicalization', sbUrn(sbAttr(sbFind(sig, 'CanonicalizationMethod'), 'Algorithm'))],
      ['Transforms', transforms], ['Digest method', sbUrn(dm)], ['Digest value', sbCode(sbText(sbFind(ref, 'DigestValue')))],
      ['Signature value', sv ? `<code class="sb-trunc" title="${sbEscA(sv)}">${esc(sv)}</code>` : '']
    ]);
    sbAll(sig, 'X509Certificate').forEach((c, j, arr) => h += sbCertHtml(sbText(c), arr.length > 1 ? `Certificate ${j + 1}` : 'Certificate', checks));
  });
  return h + '</section>';
}

function sbMetadata(root, checks) {
  const eds = root.localName === 'EntitiesDescriptor' ? sbAll(root, 'EntityDescriptor') : [root];
  let h = '';
  for (const ed of eds) {
    const roles = [...ed.children].filter(c => /Descriptor$/.test(c.localName));
    let rows = '';
    for (const r of roles) for (const ep of r.children) {
      if (!sbAttr(ep, 'Location')) continue;
      rows += `<tr><td>${esc(r.localName.replace('Descriptor', ''))}</td><td>${esc(ep.localName)}${ep.hasAttribute('index') ? ` <span class="sb-dim">#${esc(ep.getAttribute('index'))}${sbAttr(ep, 'isDefault') === 'true' ? ' default' : ''}</span>` : ''}</td><td>${esc(sbShort(sbAttr(ep, 'Binding')))}</td><td>${sbCode(sbAttr(ep, 'Location'))}</td></tr>`;
    }
    h += `<section class="dc-card"><h3 class="dc-title">Entity ${sbCode(sbAttr(ed, 'entityID'))}</h3>` + sbTable([
      ['Roles', roles.map(r => esc(r.localName)).join(', ')], ['Valid until', sbTime(sbAttr(ed, 'validUntil'))],
      ['Name ID formats', sbAll(ed, 'NameIDFormat').map(x => sbUrn(sbText(x))).join('<br>')],
      ['Signs requests', esc(sbAttr(sbFind(ed, 'SPSSODescriptor'), 'AuthnRequestsSigned'))],
      ['Wants signed assertions', esc(sbAttr(sbFind(ed, 'SPSSODescriptor'), 'WantAssertionsSigned'))],
      ['Wants signed requests', esc(sbAttr(sbFind(ed, 'IDPSSODescriptor'), 'WantAuthnRequestsSigned'))]
    ]);
    if (rows) h += `<h4 class="sb-h">Endpoints</h4><table class="sb-kv sb-ep"><tr><th>Role</th><th>Service</th><th>Binding</th><th>Location</th></tr>${rows}</table>`;
    sbAll(ed, 'KeyDescriptor').forEach(kd => sbAll(kd, 'X509Certificate').forEach(c =>
      h += sbCertHtml(sbText(c), `${kd.parentElement.localName.replace('Descriptor', '')} ${sbAttr(kd, 'use') || 'signing & encryption'} certificate`, checks)));
    h += '</section>';
  }
  return h;
}

function sbAnalyze(res) {
  const { doc, info } = res, root = doc.documentElement, type = root.localName;
  const checks = [], now = Date.now();
  const v1 = /SAML:1\./.test(root.namespaceURI || '');
  const isMeta = /^Entit(y|ies)Descriptor$/.test(type);
  const isWsFed = /^RequestSecurityTokenResponse/.test(type);
  const issuer = sbText(sbKid(root, 'Issuer')) || (type === 'Assertion' ? sbAttr(root, 'Issuer') : '');
  const ctx = { issuer, destination: sbAttr(root, 'Destination') || sbAttr(root, 'Recipient'), inResponseTo: sbAttr(root, 'InResponseTo') };

  // Summary
  const ver = v1 ? `${sbAttr(root, 'MajorVersion')}.${sbAttr(root, 'MinorVersion')}` : sbAttr(root, 'Version');
  const rows = [
    ['Message type', `<b class="sb-name">${esc(SB_TYPES[type] || type)}</b>${ver ? ` <span class="sb-dim">SAML ${esc(ver)}</span>` : ''}`],
    ['Binding', info.binding ? esc(info.binding) + (info.param ? ` <span class="sb-dim">via ${esc(info.param)} parameter</span>` : '') : isWsFed ? 'WS-Federation (wresult)' : ''],
    ['ID', sbCode(isMeta ? '' : sbIdOf(root))], ['In response to', sbCode(ctx.inResponseTo)],
    ['Issue instant', sbTime(sbAttr(root, 'IssueInstant'))], ['Issuer', sbCode(issuer)], ['Destination', sbCode(ctx.destination)]
  ];
  if (sbKid(root, 'Status')) rows.push(['Status', sbStatusHtml(sbKid(root, 'Status'), checks)]);
  if (type === 'AuthnRequest') {
    const pol = sbKid(root, 'NameIDPolicy'), rac = sbKid(root, 'RequestedAuthnContext');
    rows.push(['ACS URL', sbCode(sbAttr(root, 'AssertionConsumerServiceURL'))], ['ACS index', esc(sbAttr(root, 'AssertionConsumerServiceIndex'))],
      ['Protocol binding', sbUrn(sbAttr(root, 'ProtocolBinding'))], ['Provider name', esc(sbAttr(root, 'ProviderName'))],
      ['Force authn', esc(sbAttr(root, 'ForceAuthn'))], ['Is passive', esc(sbAttr(root, 'IsPassive'))],
      ['Name ID policy', pol ? sbUrn(sbAttr(pol, 'Format')) + (pol.hasAttribute('AllowCreate') ? ` <span class="sb-dim">AllowCreate=${esc(sbAttr(pol, 'AllowCreate'))}</span>` : '') : ''],
      ['Requested authn context', rac ? `<span class="sb-dim">${esc(sbAttr(rac, 'Comparison') || 'exact')}:</span> ` + sbAll(rac, 'AuthnContextClassRef').map(x => sbUrn(sbText(x))).join('<br>') : '']);
  }
  if (type === 'LogoutRequest') {
    const nid = sbKid(root, 'NameID');
    rows.push(['Name ID', sbCode(sbText(nid)) + (nid && nid.hasAttribute('Format') ? ' ' + sbUrn(sbAttr(nid, 'Format')) : '')],
      ['Session index', sbKids(root, 'SessionIndex').map(x => sbCode(sbText(x))).join('<br>')],
      ['Reason', sbUrn(sbAttr(root, 'Reason'))], ['Not on or after', sbTime(sbAttr(root, 'NotOnOrAfter'))]);
  }
  if (isWsFed) {
    const rstr = type === 'RequestSecurityTokenResponse' ? root : sbFind(root, 'RequestSecurityTokenResponse');
    const life = sbFind(rstr, 'Lifetime');
    rows.push(['Context', sbCode(sbAttr(rstr, 'Context'))], ['Applies to', sbCode(sbText(sbFind(sbFind(rstr, 'AppliesTo'), 'Address')))],
      ['Token type', sbUrn(sbText(sbFind(rstr, 'TokenType')))], ['Created', sbTime(sbText(sbFind(life, 'Created')))],
      ['Expires', sbTime(sbText(sbFind(life, 'Expires')))]);
    if (life) sbWindow(sbText(sbFind(life, 'Created')), sbText(sbFind(life, 'Expires')), checks, 'Token lifetime');
  }
  if (isMeta) rows.push(['Entities', esc(String(type === 'EntitiesDescriptor' ? sbAll(root, 'EntityDescriptor').length : 1))]);

  // Assertions
  const assertions = sbAll(root, 'Assertion').filter(a => /^urn:oasis:names:tc:SAML:[12]\.\d:assertion$/.test(a.namespaceURI || ''));
  const encrypted = sbAll(root, 'EncryptedAssertion');
  let body = assertions.map((a, i) => sbAssertion(a, i + 1, assertions.length, ctx, checks)).join('');
  if (encrypted.length) {
    checks.push(['info', `${encrypted.length} encrypted assertion${encrypted.length > 1 ? 's' : ''}: the contents can only be read with the SP's private key.`]);
    body += encrypted.map(e => {
      const data = sbFind(e, 'EncryptedData'), key = sbFind(e, 'EncryptedKey');
      return `<section class="dc-card"><h3 class="dc-title">Encrypted assertion ${sbBadge('Encrypted', 'warn')}</h3>` + sbTable([
        ['Data encryption', sbUrn(sbAttr(sbKid(data, 'EncryptionMethod'), 'Algorithm'))],
        ['Key transport', sbUrn(sbAttr(sbKid(key, 'EncryptionMethod'), 'Algorithm'))],
        ['Key digest', sbUrn(sbAttr(sbFind(sbKid(key, 'EncryptionMethod'), 'DigestMethod'), 'Algorithm'))],
        ['Recipient', sbCode(sbAttr(key, 'Recipient'))]
      ]) + sbAll(key, 'X509Certificate').map(c => sbCertHtml(sbText(c), 'SP encryption certificate', checks)).join('') + '</section>';
    }).join('');
  }
  if (sbAll(root, 'EncryptedAttribute').length) checks.push(['info', 'Some attributes are encrypted (EncryptedAttribute).']);
  if (/Response$/.test(type) && !isWsFed && type !== 'LogoutResponse' && assertions.length + encrypted.length === 0 && /:Success$/.test(sbAttr(sbFind(root, 'StatusCode'), 'Value')))
    checks.push(['warn', 'The Response has a Success status but contains no assertion.']);
  if (assertions.length + encrypted.length > 1 && type === 'Response') checks.push(['warn', `The Response contains ${assertions.length + encrypted.length} assertions; most SPs expect exactly one.`]);
  if (isMeta) body += sbMetadata(root, checks);

  // Signature coverage
  const sigs = sbAll(root, 'Signature').filter(s => s.namespaceURI === SB_NS_DS);
  const redirectSig = info.params && info.params.some(([k]) => k === 'Signature');
  if (type === 'Response' && assertions.length && !sigs.length) checks.push(['bad', 'Neither the Response nor its assertion is signed.']);
  else if (type === 'Response' && assertions.length && !assertions.every(a => sbKids(a, 'Signature').length)) checks.push(['info', 'Only the Response is signed, not the assertion. That is fine if your SP requires a signed Response.']);
  if (/Request$/.test(type) && !sigs.length && !redirectSig) checks.push(['info', `The ${type} is not signed. That is fine unless the IdP requires signed requests.`]);

  // Duplicate IDs (XML signature wrapping indicator)
  const ids = {};
  for (const e of root.getElementsByTagName('*')) { const id = sbIdOf(e); if (id) ids[id] = (ids[id] || 0) + 1; }
  for (const [id, n] of Object.entries(ids)) if (n > 1) checks.push(['bad', `ID “${id}” appears ${n} times. Duplicate IDs are a signature-wrapping red flag.`]);

  if (sbAttr(root, 'IssueInstant')) {
    const age = now - new Date(sbAttr(root, 'IssueInstant'));
    if (age < -60000) checks.push(['warn', `IssueInstant is ${sbRel(-age).replace('in ', '')} in the future. Check for clock skew.`]);
  }

  const sigHtml = sigs.length || redirectSig || /Response$|Request$|^Assertion$/.test(type) ? sbSignatures(root, info, checks) : '';

  // Render
  let html = '';
  if (info.params) {
    html += `<section class="dc-card"><h3 class="dc-title">Query parameters</h3>` + sbTable([
      ['Endpoint', sbCode(info.endpoint || '')],
      ...info.params.map(([k, v]) => [k, k === info.param ? `<span class="sb-dim">decoded below (${v.length} characters)</span>`
        : k === 'SigAlg' ? sbUrn(v) : `<code class="sb-trunc" title="${sbEscA(v)}">${esc(v)}</code>`])
    ]) + '</section>';
  }
  const icon = { ok: '✓', warn: '!', bad: '✕', info: 'i' };
  const order = { bad: 0, warn: 1, info: 2, ok: 3 };
  checks.sort((a, b) => order[a[0]] - order[b[0]]);
  html += `<div class="dc-cards">
    <section class="dc-card"><h3 class="dc-title">Summary</h3>${sbTable(rows)}</section>
    <section class="dc-card"><h3 class="dc-title">Checks</h3>${checks.length
      ? `<ul class="sb-checks">${checks.map(([l, m]) => `<li class="${l}"><span class="sb-ico">${icon[l]}</span><span>${esc(m)}</span></li>`).join('')}</ul>`
      : '<p class="sb-note">Nothing to check for this message type.</p>'}
      <p class="sb-note">Times are compared with this computer's clock (${esc(new Date().toLocaleString())}).</p></section>
  </div>`;
  return html + body + sigHtml;
}

let sbSeq = 0;
async function runSb() {
  const seq = ++sbSeq;
  const raw = sbInput.value;
  sbCopies = []; sbDers = [];
  if (!raw.trim()) {
    sbStepsEl.innerHTML = SB_STEPS.map(([, l]) => `<span class="sb-step">${l}</span>`).join('');
    sbStatusEl.textContent = 'Paste a SAMLRequest / SAMLResponse value, a full redirect URL or raw XML. Decoding happens entirely in your browser.';
    sbStatusEl.className = 'url-status';
    sbInput.classList.remove('err');
    sbOut.innerHTML = '';
    return;
  }
  const res = await sbDecode(raw);
  if (seq !== sbSeq) return;
  sbStepsEl.innerHTML = SB_STEPS.map(([k, l]) => {
    const st = res.steps[k];
    return `<span class="sb-step ${st || 'skip'}">${st === 'done' ? '✓' : st === 'fail' ? '✕' : '–'} ${l}</span>`;
  }).join('');
  sbInput.classList.toggle('err', !!res.error);
  if (res.error) {
    sbStatusEl.textContent = res.error;
    sbStatusEl.className = 'url-status bad';
    sbOut.innerHTML = res.xml ? `<section class="dc-card"><h3 class="dc-title">Decoded text</h3><pre class="sb-xml">${esc(res.xml)}</pre></section>` : '';
    return;
  }
  sbStatusEl.textContent = '';
  sbStatusEl.className = 'url-status';
  const pretty = sbPretty(res.doc, res.xml);
  let html;
  try { html = sbAnalyze(res); } catch (e) { html = `<p class="url-status bad">Could not analyse this message: ${esc(e.message)}</p>`; }
  html += `<section class="dc-card"><div class="sb-xml-head"><h3 class="dc-title">Decoded XML</h3><span class="spacer"></span>
    ${sbCopyBtn(pretty.txt, '📋 Copy formatted')}${sbCopyBtn(res.xml, '📋 Copy original')}</div>
    <p class="sb-note">The formatted view adds whitespace, which breaks XML signatures. Use “Copy original” if you need to re-verify or re-submit the message.</p>
    <pre class="sb-xml">${pretty.html}</pre></section>`;
  sbOut.innerHTML = html;
  sbFillThumbs();
}

/* --- samples --- */
const SB_SAMPLE_CERT = 'MIIC+DCCAeACCQDzHquyS2engzANBgkqhkiG9w0BAQsFADA+MQswCQYDVQQGEwJVUzEVMBMGA1UECgwMRXhhbXBsZSBDb3JwMRgwFgYDVQQDDA9pZHAuZXhhbXBsZS5jb20wHhcNMjYxMTE2MTc1NjI0WhcNMzYxMTEzMTc1NjI0WjA+MQswCQYDVQQGEwJVUzEVMBMGA1UECgwMRXhhbXBsZSBDb3JwMRgwFgYDVQQDDA9pZHAuZXhhbXBsZS5jb20wggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDOUthjGBa7l2vBLtjHodu2YpTKcvjc2CisZ9x4J4FIOTVuQJZRgxKPUQZGgL1Ws+ZQRvUPul9OVC57k/W4zBX/gjU2WkU7MqHqwFj9uP0meZrighQaHsBhQ61gaBfBwYmae6MVzlPgkk9d1jM8hB8vE5Q/TQ3LJuAeWS39AfpoJf0ZAkldSP5sudRaUkhHcJLMCphhVOmafd0WhhRzn04sWtsSF6GK7K6di5bEz3QofKtX/egsrms9pEfKIPneyM+rEOEgpzCUdwR3d5yxYnOLQcbc1TPJECkcqrGryP7RqOZ+CxIpzmaE+3+21UGd1obK3CkLaoWDCZv8nK7EXD9hAgMBAAEwDQYJKoZIhvcNAQELBQADggEBAIN1pg3lgBuD2SYgVCyWul+XXu5JF7lPYWIVMIjYgZ1XspK+eT9O6e9BY/XwG62ziLEbGfCjgBFoHg5fE0o7AmYxasiAA6saNPQxBHKbP6L9ooDRNuSJf99VDk425d+zl2qt5AcWOvIX2uncnkVFD1WhZmCEzYpiPpaxF16WFQWv/O8260n3xbU0x2k6eGHBcCBoWmixEUMgGjB4CmNaEjwWtIqkaDXM/BFikToIFI24AUhMqofPHHEIZIqyw+IXOV7ymM7nLuNF/oa1Yg8PT0qlKY3NQ4pQNFeL5XWHSugEcl6wjFNoG33dZb4oM0K4kpKi64D4is5DmWCKfz1FJug=';
const sbIso = ms => new Date(ms).toISOString().replace(/\.\d+Z$/, 'Z');
const sbRand = n => sbBytesB64(crypto.getRandomValues(new Uint8Array(n)));
const SB_REQ_ID = '_4fee3b046395c4e751011e97f8900b5273d56685';

function sbSampleResponse() {
  const now = Date.now(), t = sbIso(now), aid = '_d71a3a8e9fcc45c9e9d248ef7049393fc8f04e5f75';
  const xml = `<samlp:Response xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol" xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion" ID="_8e8dc5f69a98cc4c1ff3427e5ce34606fd672f91e6" Version="2.0" IssueInstant="${t}" Destination="https://app.example.com/saml/acs" InResponseTo="${SB_REQ_ID}">`
    + `<saml:Issuer>https://idp.example.com/saml</saml:Issuer><samlp:Status><samlp:StatusCode Value="urn:oasis:names:tc:SAML:2.0:status:Success"/></samlp:Status>`
    + `<saml:Assertion xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xs="http://www.w3.org/2001/XMLSchema" ID="${aid}" Version="2.0" IssueInstant="${t}">`
    + `<saml:Issuer>https://idp.example.com/saml</saml:Issuer>`
    + `<ds:Signature xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><ds:SignedInfo><ds:CanonicalizationMethod Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/><ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/>`
    + `<ds:Reference URI="#${aid}"><ds:Transforms><ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/><ds:Transform Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/></ds:Transforms>`
    + `<ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${sbRand(32)}</ds:DigestValue></ds:Reference></ds:SignedInfo>`
    + `<ds:SignatureValue>${sbRand(256)}</ds:SignatureValue><ds:KeyInfo><ds:X509Data><ds:X509Certificate>${SB_SAMPLE_CERT}</ds:X509Certificate></ds:X509Data></ds:KeyInfo></ds:Signature>`
    + `<saml:Subject><saml:NameID SPNameQualifier="https://app.example.com/saml/metadata" Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress">jane.doe@example.com</saml:NameID>`
    + `<saml:SubjectConfirmation Method="urn:oasis:names:tc:SAML:2.0:cm:bearer"><saml:SubjectConfirmationData NotOnOrAfter="${sbIso(now + 300000)}" Recipient="https://app.example.com/saml/acs" InResponseTo="${SB_REQ_ID}"/></saml:SubjectConfirmation></saml:Subject>`
    + `<saml:Conditions NotBefore="${sbIso(now - 30000)}" NotOnOrAfter="${sbIso(now + 300000)}"><saml:AudienceRestriction><saml:Audience>https://app.example.com/saml/metadata</saml:Audience></saml:AudienceRestriction></saml:Conditions>`
    + `<saml:AuthnStatement AuthnInstant="${t}" SessionNotOnOrAfter="${sbIso(now + 8 * 3600000)}" SessionIndex="_be9967abd904ddcae3c0eb4189adbe3f71e327cf93"><saml:AuthnContext><saml:AuthnContextClassRef>urn:oasis:names:tc:SAML:2.0:ac:classes:PasswordProtectedTransport</saml:AuthnContextClassRef></saml:AuthnContext></saml:AuthnStatement>`
    + `<saml:AttributeStatement>`
    + `<saml:Attribute Name="http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:uri"><saml:AttributeValue xsi:type="xs:string">jane.doe@example.com</saml:AttributeValue></saml:Attribute>`
    + `<saml:Attribute Name="urn:oid:2.5.4.42" FriendlyName="givenName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:uri"><saml:AttributeValue xsi:type="xs:string">Jane</saml:AttributeValue></saml:Attribute>`
    + `<saml:Attribute Name="urn:oid:2.5.4.4" FriendlyName="sn" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:uri"><saml:AttributeValue xsi:type="xs:string">Doe</saml:AttributeValue></saml:Attribute>`
    + `<saml:Attribute Name="groups" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic"><saml:AttributeValue xsi:type="xs:string">Engineering</saml:AttributeValue><saml:AttributeValue xsi:type="xs:string">Admins</saml:AttributeValue></saml:Attribute>`
    + `</saml:AttributeStatement></saml:Assertion></samlp:Response>`;
  return sbBytesB64(new TextEncoder().encode(xml));
}
async function sbSampleRequest() {
  const xml = `<samlp:AuthnRequest xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol" xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion" ID="${SB_REQ_ID}" Version="2.0" IssueInstant="${sbIso(Date.now())}" Destination="https://idp.example.com/saml/sso" ProtocolBinding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" AssertionConsumerServiceURL="https://app.example.com/saml/acs">`
    + `<saml:Issuer>https://app.example.com/saml/metadata</saml:Issuer><samlp:NameIDPolicy Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress" AllowCreate="true"/>`
    + `<samlp:RequestedAuthnContext Comparison="exact"><saml:AuthnContextClassRef>urn:oasis:names:tc:SAML:2.0:ac:classes:PasswordProtectedTransport</saml:AuthnContextClassRef></samlp:RequestedAuthnContext></samlp:AuthnRequest>`;
  const deflated = sbBytesB64(await sbStream(new TextEncoder().encode(xml), new CompressionStream('deflate-raw')));
  return 'https://idp.example.com/saml/sso?SAMLRequest=' + encodeURIComponent(deflated)
    + '&RelayState=' + encodeURIComponent('/dashboard?tab=billing')
    + '&SigAlg=' + encodeURIComponent('http://www.w3.org/2001/04/xmldsig-more#rsa-sha256')
    + '&Signature=' + encodeURIComponent(sbRand(256));
}

let sbTimer;
sbInput.addEventListener('input', () => { clearTimeout(sbTimer); sbTimer = setTimeout(runSb, 250); });
document.getElementById('sbDecode').onclick = () => { clearTimeout(sbTimer); runSb(); };
document.getElementById('sbSampleResp').onclick = () => { sbInput.value = sbSampleResponse(); runSb(); };
document.getElementById('sbSampleReq').onclick = async () => {
  try { sbInput.value = await sbSampleRequest(); } catch { sbInput.value = ''; }
  runSb();
};
document.getElementById('sbClear').onclick = () => { sbInput.value = ''; runSb(); sbInput.focus(); };
sbOut.addEventListener('click', e => {
  const b = e.target.closest('[data-sb-copy]');
  if (b) copyText(sbCopies[+b.dataset.sbCopy], b);
});

/* ---------------- JSON Path Highlighter ---------------- */
const jpText = document.getElementById('jpText');
const jpBack = document.getElementById('jpBack');
const jpExpr = document.getElementById('jpExpr');
const jpStatus = document.getElementById('jpStatus');
const jpCount = document.getElementById('jpCount');
const jpEditor = document.getElementById('jpEditor');
const jpCursorPath = document.getElementById('jpCursorPath');
const jpFileInfo = document.getElementById('jpFileInfo');

// JSON parser that keeps the source offsets of every value and key
function jpParse(src) {
  let i = 0;
  const fail = msg => { const e = new Error(msg); e.pos = i; throw e; };
  const ws = () => {
    for (;;) {
      const c = src.charCodeAt(i);
      if (c === 32 || c === 9 || c === 10 || c === 13 || c === 0xfeff) i++; else break;
    }
  };
  const ch = () => i < src.length ? `'${src[i]}'` : 'end of input';
  function str() {
    let out = '';
    i++;
    for (;;) {
      if (i >= src.length) fail('Unterminated string');
      const c = src[i];
      if (c === '"') { i++; return out; }
      if (c === '\\') {
        const e = src[i + 1];
        const map = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' };
        if (e in map) { out += map[e]; i += 2; }
        else if (e === 'u' && /^[0-9a-fA-F]{4}$/.test(src.substr(i + 2, 4))) { out += String.fromCharCode(parseInt(src.substr(i + 2, 4), 16)); i += 6; }
        else { i++; fail('Invalid escape sequence in string'); }
      } else if (c.charCodeAt(0) < 32) fail('Control character in string (use \\n, \\t …)');
      else { out += c; i++; }
    }
  }
  const NUM = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
  function value() {
    ws();
    const start = i, c = src[i];
    if (c === '{') {
      i++;
      const node = { type: 'object', start, entries: [], map: new Map() };
      ws();
      if (src[i] === '}') { i++; node.end = i; return node; }
      for (;;) {
        ws();
        if (src[i] !== '"') fail(`Expected a "quoted" key but found ${ch()}`);
        const keyStart = i, key = str(), keyEnd = i;
        ws();
        if (src[i] !== ':') fail(`Expected ':' after key "${key}" but found ${ch()}`);
        i++;
        const child = value();
        const entry = { key, keyStart, keyEnd, node: child };
        node.entries.push(entry); node.map.set(key, entry);
        ws();
        if (src[i] === ',') { i++; ws(); if (src[i] === '}') fail('Trailing comma before }'); continue; }
        if (src[i] === '}') { i++; node.end = i; return node; }
        fail(`Expected ',' or '}' but found ${ch()}`);
      }
    }
    if (c === '[') {
      i++;
      const node = { type: 'array', start, items: [] };
      ws();
      if (src[i] === ']') { i++; node.end = i; return node; }
      for (;;) {
        node.items.push(value());
        ws();
        if (src[i] === ',') { i++; ws(); if (src[i] === ']') fail('Trailing comma before ]'); continue; }
        if (src[i] === ']') { i++; node.end = i; return node; }
        fail(`Expected ',' or ']' but found ${ch()}`);
      }
    }
    if (c === '"') { const v = str(); return { type: 'string', start, end: i, value: v }; }
    NUM.lastIndex = i;
    const m = NUM.exec(src);
    if (m && m[0] !== '-') { i += m[0].length; return { type: 'number', start, end: i }; }
    for (const [w, t] of [['true', 'boolean'], ['false', 'boolean'], ['null', 'null']]) {
      if (src.startsWith(w, i)) { i += w.length; return { type: t, start, end: i }; }
    }
    fail(`Unexpected ${ch()}`);
  }
  const root = value();
  ws();
  if (i < src.length) fail(`Unexpected ${ch()} after the end of the JSON`);
  return root;
}

// Path expression parser: $.a.b, a[0].b, ['key'], [*], .*, ..name, [0,2], [1:3], [-1]
function jpParsePath(expr) {
  const s = expr.trim();
  const steps = [];
  let i = 0;
  if (s[0] === '$' || s[0] === '@') i = 1;
  const fail = msg => { throw new Error(msg); };
  const name = rec => {
    const m = s.slice(i).match(/^[^.[\]\s]+/);
    if (!m) fail(`Expected a key name at position ${i + 1}`);
    i += m[0].length;
    steps.push(m[0] === '*' ? { kind: 'wild', rec } : { kind: 'name', v: m[0], rec });
  };
  const bracket = rec => {
    i++;
    const sels = [];
    for (;;) {
      while (s[i] === ' ') i++;
      const q = s[i];
      if (q === '"' || q === "'") {
        let v = ''; i++;
        while (i < s.length && s[i] !== q) { if (s[i] === '\\') i++; v += s[i++]; }
        if (s[i] !== q) fail('Unterminated quoted key');
        i++; sels.push({ kind: 'name', v });
      } else if (q === '*') { i++; sels.push({ kind: 'wild' }); }
      else {
        const m = s.slice(i).match(/^(-?\d*)\s*(?::\s*(-?\d*)\s*(?::\s*(-?\d+))?)?/);
        if (!m || !m[0].trim()) fail(`Expected an index, 'key' or * inside [ ] at position ${i + 1}`);
        i += m[0].length;
        if (m[0].includes(':')) sels.push({ kind: 'slice', a: m[1] === '' ? null : +m[1], b: m[2] === '' || m[2] === undefined ? null : +m[2], step: m[3] ? +m[3] : 1 });
        else sels.push({ kind: 'index', v: +m[1] });
      }
      while (s[i] === ' ') i++;
      if (s[i] === ',') { i++; continue; }
      if (s[i] === ']') { i++; break; }
      fail(`Expected ']' at position ${i + 1}`);
    }
    steps.push(sels.length === 1 ? { ...sels[0], rec } : { kind: 'union', sels, rec });
  };
  if (i === 0 && s && s[0] !== '.' && s[0] !== '[') name(false);
  while (i < s.length) {
    if (s.startsWith('..', i)) { i += 2; s[i] === '[' ? bracket(true) : name(true); }
    else if (s[i] === '.') { i++; s[i] === '[' ? bracket(false) : name(false); }
    else if (s[i] === '[') bracket(false);
    else fail(`Unexpected '${s[i]}' at position ${i + 1}`);
  }
  return steps;
}

const jpSeg = k => typeof k === 'number' ? `[${k}]` : /^[A-Za-z_$][\w$]*$/.test(k) ? `.${k}` : `['${k.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}']`;
const jpPathStr = path => '$' + path.map(jpSeg).join('');
function jpChildren(node) {
  if (node.type === 'object') return node.entries.map(e => ({ node: e.node, key: e.key, entry: e }));
  if (node.type === 'array') return node.items.map((n, i) => ({ node: n, key: i }));
  return [];
}
function jpSelect(r, sel) {
  const n = r.node, out = [];
  const add = (node, key, entry) => out.push({ node, path: [...r.path, key], entry });
  if (sel.kind === 'wild') jpChildren(n).forEach(c => add(c.node, c.key, c.entry));
  else if (sel.kind === 'name') {
    if (n.type === 'object' && n.map.has(sel.v)) { const e = n.map.get(sel.v); add(e.node, e.key, e); }
    else if (n.type === 'array' && /^-?\d+$/.test(sel.v)) return jpSelect(r, { kind: 'index', v: +sel.v });
  } else if (sel.kind === 'index' && n.type === 'array') {
    const idx = sel.v < 0 ? n.items.length + sel.v : sel.v;
    if (idx >= 0 && idx < n.items.length) add(n.items[idx], idx);
  } else if (sel.kind === 'slice' && n.type === 'array') {
    const len = n.items.length, norm = (v, d) => v === null ? d : v < 0 ? Math.max(0, len + v) : Math.min(v, len);
    const step = sel.step || 1;
    if (step > 0) for (let k = norm(sel.a, 0); k < norm(sel.b, len); k += step) add(n.items[k], k);
    else for (let k = sel.a === null ? len - 1 : norm(sel.a, len - 1); k > (sel.b === null ? -1 : norm(sel.b, -1)); k += step) if (k < len) add(n.items[k], k);
  } else if (sel.kind === 'union') sel.sels.forEach(s => out.push(...jpSelect(r, s)));
  return out;
}
function jpEvaluate(root, steps) {
  let cur = [{ node: root, path: [] }];
  for (let si = 0; si < steps.length; si++) {
    const step = steps[si];
    let base = cur;
    if (step.rec) {
      base = [];
      const walk = r => { base.push(r); jpChildren(r.node).forEach(c => walk({ node: c.node, path: [...r.path, c.key], entry: c.entry })); };
      cur.forEach(walk);
    }
    const next = base.flatMap(r => jpSelect(r, step));
    if (!next.length) return { results: [], failedAt: si, last: cur };
    cur = next;
  }
  return { results: cur };
}

// Deepest node containing a text offset, with its path
function jpPathAt(root, off) {
  let r = { node: root, path: [] };
  for (;;) {
    const hit = jpChildren(r.node).find(c => off >= (c.entry ? c.entry.keyStart : c.node.start) && off < c.node.end);
    if (!hit) return r;
    r = { node: hit.node, path: [...r.path, hit.key], entry: hit.entry };
  }
}

let jpRoot = null, jpErr = null, jpLines = [0], jpResults = [], jpIdx = 0, jpSrc = '';
function jpLineCol(off) {
  let lo = 0, hi = jpLines.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (jpLines[mid] <= off) lo = mid; else hi = mid - 1; }
  return { line: lo + 1, col: off - jpLines[lo] + 1 };
}
function jpReparse() {
  jpSrc = jpText.value;
  jpLines = [0];
  for (let i = 0; i < jpSrc.length; i++) if (jpSrc.charCodeAt(i) === 10) jpLines.push(i + 1);
  jpRoot = null; jpErr = null;
  if (!jpSrc.trim()) return;
  try { jpRoot = jpParse(jpSrc); } catch (e) { jpErr = e; }
}
function jpSummary(node) {
  if (node.type === 'object') return `object · ${node.entries.length} key${node.entries.length === 1 ? '' : 's'}`;
  if (node.type === 'array') return `array · ${node.items.length} item${node.items.length === 1 ? '' : 's'}`;
  const raw = jpSrc.slice(node.start, node.end);
  return `${node.type} · ${raw.length > 60 ? raw.slice(0, 57) + '…' : raw}`;
}

function jpRender(scroll) {
  const marks = [];
  if (jpErr && jpErr.pos !== undefined) {
    const p = Math.min(jpErr.pos, jpSrc.length);
    marks.push({ s: p, e: Math.min(p + 1, jpSrc.length) || p, cls: 'jp-err' });
  }
  jpResults.forEach((r, k) => {
    const cls = k === jpIdx ? 'jp-cur' : 'jp-oth';
    if (r.entry) marks.push({ s: r.entry.keyStart, e: r.entry.keyEnd, cls: cls + ' jp-key', cur: k === jpIdx });
    marks.push({ s: r.node.start, e: r.node.end, cls, cur: k === jpIdx });
  });
  // Keep the current match; drop other marks that overlap something already placed
  marks.sort((a, b) => (b.cur ? 1 : 0) - (a.cur ? 1 : 0));
  const placed = [];
  for (const m of marks) if (!placed.some(p => m.s < p.e && p.s < m.e)) placed.push(m);
  placed.sort((a, b) => a.s - b.s);
  let html = '', pos = 0;
  for (const m of placed) {
    html += esc(jpSrc.slice(pos, m.s)) + `<mark class="${m.cls}">${esc(jpSrc.slice(m.s, m.e)) || ' '}</mark>`;
    pos = m.e;
  }
  jpBack.innerHTML = html + esc(jpSrc.slice(pos)) + '\n ';
  jpSyncScroll();
  if (scroll) {
    const el = jpBack.querySelector('mark.jp-cur') || jpBack.querySelector('mark.jp-err');
    if (el) {
      const top = el.offsetTop, left = el.offsetLeft;
      if (top < jpText.scrollTop + 10 || top > jpText.scrollTop + jpText.clientHeight - 40) jpText.scrollTop = Math.max(0, top - jpText.clientHeight / 3);
      if (left < jpText.scrollLeft || left > jpText.scrollLeft + jpText.clientWidth - 60) jpText.scrollLeft = Math.max(0, left - 40);
      jpSyncScroll();
    }
  }
}
function jpSyncScroll() {
  jpBack.scrollTop = jpText.scrollTop;
  jpBack.scrollLeft = jpText.scrollLeft;
}

function jpSetStatus(html, cls = '') { jpStatus.innerHTML = html; jpStatus.className = 'url-status ' + cls; }

function runJp(scroll = true) {
  jpResults = []; jpIdx = 0;
  jpExpr.classList.remove('err');
  jpCount.textContent = '';
  if (!jpSrc.trim()) {
    jpSetStatus('Paste JSON, open a file or drop one onto the editor, then type a path such as <code>onlyIf[0].children[2]</code>.');
    jpRender(false); jpUpdateCursor(); return;
  }
  if (jpErr) {
    const lc = jpLineCol(jpErr.pos || 0);
    jpSetStatus(`Invalid JSON at line ${lc.line}, column ${lc.col}: ${esc(jpErr.message)}`, 'bad');
    jpRender(true); jpUpdateCursor(); return;
  }
  const expr = jpExpr.value.trim();
  if (!expr || expr === '$') {
    jpSetStatus(`Valid JSON · ${esc(jpSummary(jpRoot))} · ${jpLines.length} lines. Type a path above, or click in the JSON to see its path.`, 'ok');
    jpRender(false); jpUpdateCursor(); return;
  }
  let steps;
  try { steps = jpParsePath(expr); } catch (e) {
    jpExpr.classList.add('err');
    jpSetStatus(esc(e.message), 'bad');
    jpRender(false); return;
  }
  const res = jpEvaluate(jpRoot, steps);
  jpResults = res.results;
  if (!jpResults.length) {
    jpExpr.classList.add('err');
    let hint = '';
    if (res.last.length === 1) {
      const n = res.last[0].node, at = jpPathStr(res.last[0].path);
      if (n.type === 'object') hint = ` <code>${esc(at)}</code> has keys: ${n.entries.slice(0, 12).map(e => `<code>${esc(e.key)}</code>`).join(', ')}${n.entries.length > 12 ? ', …' : ''}`;
      else if (n.type === 'array') hint = ` <code>${esc(at)}</code> is an array with ${n.items.length} item${n.items.length === 1 ? '' : 's'} (indexes 0–${n.items.length - 1}).`;
      else hint = ` <code>${esc(at)}</code> is a ${n.type}, so it has no children.`;
      jpResults = [];
      jpRender(false);
    } else jpRender(false);
    jpSetStatus(`No match.${hint}`, 'bad');
    jpUpdateCursor();
    return;
  }
  jpShowMatch(scroll);
}
function jpShowMatch(scroll = true) {
  const r = jpResults[jpIdx];
  const lc = jpLineCol(r.entry ? r.entry.keyStart : r.node.start);
  jpCount.textContent = `${jpIdx + 1} of ${jpResults.length}`;
  jpSetStatus(`<code>${esc(jpPathStr(r.path))}</code> · ${esc(jpSummary(r.node))} · line ${lc.line}, column ${lc.col}`, 'ok');
  jpRender(scroll);
}
function jpStep(d) {
  if (!jpResults.length) return;
  jpIdx = (jpIdx + d + jpResults.length) % jpResults.length;
  jpShowMatch(true);
}
let jpCursor = null;
function jpUpdateCursor() {
  jpCursor = null;
  if (jpRoot && document.activeElement === jpText) {
    const r = jpPathAt(jpRoot, jpText.selectionStart);
    jpCursor = jpPathStr(r.path);
  }
  jpCursorPath.textContent = jpCursor || '—';
}

function jpLoad(text, name) {
  jpText.value = text;
  jpFileInfo.textContent = name ? `${name} · ${text.length.toLocaleString()} characters` : '';
  jpReparse(); runJp();
}
function jpReadFile(file) {
  if (!file) return;
  file.text().then(t => jpLoad(t, file.name)).catch(() => jpSetStatus('Could not read ' + esc(file.name), 'bad'));
}
// Pretty-print from the parsed tree so numbers keep their exact text
function jpFormat(node, ind = '') {
  const nx = ind + '  ';
  if (node.type === 'object') return node.entries.length ? '{\n' + node.entries.map(e => nx + jpSrc.slice(e.keyStart, e.keyEnd) + ': ' + jpFormat(e.node, nx)).join(',\n') + '\n' + ind + '}' : '{}';
  if (node.type === 'array') return node.items.length ? '[\n' + node.items.map(n => nx + jpFormat(n, nx)).join(',\n') + '\n' + ind + ']' : '[]';
  return jpSrc.slice(node.start, node.end);
}

const JP_SAMPLE = {
  name: 'deploy-pipeline', version: 3,
  onlyIf: [
    { branch: 'main', children: [{ step: 'checkout' }, { step: 'build', cache: true }, { step: 'test', parallel: 4, retries: 2 }, { step: 'package' }] },
    { branch: 'release/*', children: [{ step: 'checkout' }, { step: 'sign', keyId: 'prod-2026' }] }
  ],
  env: { REGION: 'us-east-1', 'log.level': 'info', timeoutMs: 300000 },
  owners: ['platform-team', 'sre']
};

let jpTimer;
jpText.addEventListener('input', () => { clearTimeout(jpTimer); jpTimer = setTimeout(() => { jpReparse(); runJp(false); }, 200); });
jpText.addEventListener('scroll', jpSyncScroll);
['click', 'keyup', 'focus'].forEach(ev => jpText.addEventListener(ev, () => { if (!jpTimer || jpSrc === jpText.value) jpUpdateCursor(); }));
jpExpr.addEventListener('input', () => runJp(true));
jpExpr.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); jpStep(e.shiftKey ? -1 : 1); } });
document.getElementById('jpPrev').onclick = () => jpStep(-1);
document.getElementById('jpNext').onclick = () => jpStep(1);
document.getElementById('jpOpen').onclick = () => document.getElementById('jpFile').click();
document.getElementById('jpFile').onchange = e => { jpReadFile(e.target.files[0]); e.target.value = ''; };
document.getElementById('jpSample').onclick = () => { jpLoad(JSON.stringify(JP_SAMPLE, null, 2), ''); if (!jpExpr.value.trim()) { jpExpr.value = 'onlyIf[0].children[2]'; runJp(); } };
document.getElementById('jpFormat').onclick = () => { if (jpRoot) { const name = jpFileInfo.textContent.split(' · ')[0]; jpLoad(jpFormat(jpRoot), name); } };
document.getElementById('jpClear').onclick = () => { jpLoad('', ''); jpText.focus(); };
document.getElementById('jpCopyPath').onclick = e => { if (jpCursor) copyText(jpCursor, e.currentTarget); };
document.getElementById('jpUsePath').onclick = () => { if (jpCursor) { jpExpr.value = jpCursor; runJp(true); } };
document.getElementById('jpCopyValue').onclick = e => { const r = jpResults[jpIdx]; if (r) copyText(jpSrc.slice(r.node.start, r.node.end), e.currentTarget); };
// drag & drop
let jpDrag = 0;
jpEditor.addEventListener('dragenter', e => { e.preventDefault(); jpDrag++; jpEditor.classList.add('drag'); });
jpEditor.addEventListener('dragover', e => e.preventDefault());
jpEditor.addEventListener('dragleave', () => { if (--jpDrag <= 0) { jpDrag = 0; jpEditor.classList.remove('drag'); } });
jpEditor.addEventListener('drop', e => {
  e.preventDefault(); jpDrag = 0; jpEditor.classList.remove('drag');
  const f = e.dataTransfer.files[0];
  if (f) jpReadFile(f);
  else { const t = e.dataTransfer.getData('text/plain'); if (t) jpLoad(t, ''); }
});
jpReparse();

/* ---------------- Text Comparator ---------------- */
const tdA = document.getElementById('tdA');
const tdB = document.getElementById('tdB');
const tdOut = document.getElementById('tdOut');
const tdStats = document.getElementById('tdStats');
let tdView = 'split';

// Myers O(ND) diff on two arrays of comparable keys -> [['=',i,j] | ['-',i,-1] | ['+',-1,j]]
function tdDiff(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let ea = a.length, eb = b.length;
  while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
  const A = a.slice(s, ea), B = b.slice(s, eb), n = A.length, m = B.length;
  const ops = [];
  for (let k = 0; k < s; k++) ops.push(['=', k, k]);
  if (!n) B.forEach((_, j) => ops.push(['+', -1, j + s]));
  else if (!m) A.forEach((_, i) => ops.push(['-', i + s, -1]));
  else {
    const max = n + m, off = max + 1, v = new Int32Array(2 * max + 3), trace = [];
    let D = 0;
    outer: for (let d = 0; d <= max; d++) {
      trace.push(v.slice(off - d - 1, off + d + 2));
      for (let k = -d; k <= d; k += 2) {
        let x = (k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])) ? v[off + k + 1] : v[off + k - 1] + 1;
        let y = x - k;
        while (x < n && y < m && A[x] === B[y]) { x++; y++; }
        v[off + k] = x;
        if (x >= n && y >= m) { D = d; break outer; }
      }
    }
    const mid = [];
    let x = n, y = m;
    for (let d = D; d > 0; d--) {
      const g = k => trace[d][k + d + 1];
      const k = x - y;
      const pk = (k === -d || (k !== d && g(k - 1) < g(k + 1))) ? k + 1 : k - 1;
      const px = g(pk), py = px - pk;
      while (x > px && y > py) { mid.push(['=', x - 1 + s, y - 1 + s]); x--; y--; }
      if (pk === k + 1) mid.push(['+', -1, y - 1 + s]); else mid.push(['-', x - 1 + s, -1]);
      x = px; y = py;
    }
    while (x > 0 && y > 0) { mid.push(['=', x - 1 + s, y - 1 + s]); x--; y--; }
    ops.push(...mid.reverse());
  }
  for (let k = 0; k < a.length - ea; k++) ops.push(['=', ea + k, eb + k]);
  return ops;
}

function tdOpts() {
  return {
    case: document.getElementById('tdCase').checked,
    ws: document.getElementById('tdWs').checked,
    empty: document.getElementById('tdEmpty').checked,
    changes: document.getElementById('tdChanges').checked
  };
}
function tdKey(s, o) {
  if (o.ws) s = s.replace(/\s+/g, ' ').trim();
  if (o.case) s = s.toLowerCase();
  return s;
}

// Word-level diff of two lines, refined to characters inside small changed hunks
function tdInline(a, b, o) {
  const tok = s => s.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu) || [];
  const key = t => { let k = o.case ? t.toLowerCase() : t; if (o.ws && /^\s+$/.test(k)) k = ' '; return k; };
  const ta = tok(a), tb = tok(b);
  const ops = tdDiff(ta.map(key), tb.map(key));
  const L = [], R = [];
  let dA = '', dB = '', same = 0;
  const flush = () => {
    if (!dA && !dB) return;
    if (dA && dB && dA.length <= 200 && dB.length <= 200) {
      const ca = [...dA], cb = [...dB];
      const k = c => o.case ? c.toLowerCase() : c;
      const cops = tdDiff(ca.map(k), cb.map(k));
      const common = cops.filter(x => x[0] === '=').length;
      if (common >= Math.max(ca.length, cb.length) * 0.5) {
        for (const [t, i, j] of cops) {
          if (t === '=') { L.push([ca[i], 0]); R.push([cb[j], 0]); same += ca[i].length; }
          else if (t === '-') L.push([ca[i], 1]); else R.push([cb[j], 1]);
        }
        dA = dB = ''; return;
      }
    }
    if (dA) L.push([dA, 1]);
    if (dB) R.push([dB, 1]);
    dA = dB = '';
  };
  for (const [t, i, j] of ops) {
    if (t === '=') { flush(); L.push([ta[i], 0]); R.push([tb[j], 0]); same += ta[i].length; }
    else if (t === '-') dA += ta[i]; else dB += tb[j];
  }
  flush();
  return { L, R, sim: (2 * same) / ((a.length + b.length) || 1) };
}
function tdSegHtml(segs, cls, o) {
  let html = '', buf = '', flag = 0;
  const out = () => { if (buf) html += flag ? `<span class="${cls}">${esc(buf)}</span>` : esc(buf); buf = ''; };
  for (const [t, f0] of segs) {
    const f = f0 && !(o.ws && /^\s+$/.test(t)) ? 1 : 0;
    if (f !== flag) { out(); flag = f; }
    buf += t;
  }
  out();
  return html;
}

function tdBuildRows(o) {
  const split = s => { const lines = s.split(/\r\n|\r|\n/); return lines.map((t, i) => ({ t, n: i + 1 })); };
  let la = split(tdA.value), lb = split(tdB.value);
  if (o.empty) { la = la.filter(l => l.t.trim()); lb = lb.filter(l => l.t.trim()); }
  const ops = tdDiff(la.map(l => tdKey(l.t, o)), lb.map(l => tdKey(l.t, o)));
  const rows = [];
  let dels = [], adds = [];
  const flush = () => {
    const pairs = Math.min(dels.length, adds.length);
    const block = [];
    for (let k = 0; k < Math.max(dels.length, adds.length); k++) {
      const a = dels[k], b = adds[k];
      if (k < pairs) {
        const inl = tdInline(a.t, b.t, o);
        if (inl.sim >= 0.35) block.push({ type: 'mod', a, b, L: tdSegHtml(inl.L, 'td-del', o), R: tdSegHtml(inl.R, 'td-ins', o) });
        else block.push({ type: 'mod', a, b, L: esc(a.t), R: esc(b.t), whole: true });
      } else if (a) block.push({ type: 'del', a, L: esc(a.t) });
      else block.push({ type: 'add', b, R: esc(b.t) });
    }
    rows.push(...block);
    dels = []; adds = [];
  };
  for (const [t, i, j] of ops) {
    if (t === '=') { flush(); rows.push({ type: 'eq', a: la[i], b: lb[j], L: esc(la[i].t), R: esc(lb[j].t) }); }
    else if (t === '-') dels.push(la[i]);
    else adds.push(lb[j]);
  }
  flush();
  return rows;
}

function tdCollapse(rows, ctx = 3) {
  const keep = rows.map(() => false);
  rows.forEach((r, i) => { if (r.type !== 'eq') for (let k = Math.max(0, i - ctx); k <= Math.min(rows.length - 1, i + ctx); k++) keep[k] = true; });
  const out = [];
  for (let i = 0; i < rows.length;) {
    if (keep[i]) { out.push(rows[i++]); continue; }
    let j = i; while (j < rows.length && !keep[j]) j++;
    out.push({ type: 'gap', n: j - i });
    i = j;
  }
  return out;
}

function runTd() {
  const o = tdOpts();
  if (!tdA.value && !tdB.value) {
    tdStats.innerHTML = '<span class="url-status">Paste or drop two texts to compare. Differences are highlighted down to the word or character.</span>';
    tdOut.innerHTML = '';
    return;
  }
  let rows = tdBuildRows(o);
  const cnt = { add: 0, del: 0, mod: 0 };
  rows.forEach(r => { if (r.type in cnt) cnt[r.type]++; });
  const identical = !cnt.add && !cnt.del && !cnt.mod;
  tdStats.innerHTML = identical
    ? `<span class="td-stat same">✓ No differences${o.case || o.ws || o.empty ? ' (with the selected ignore options)' : ''}</span>`
    : `<span class="td-stat add">+${cnt.add} added</span><span class="td-stat del">−${cnt.del} removed</span><span class="td-stat mod">~${cnt.mod} modified</span>`;
  if (o.changes && !identical) rows = tdCollapse(rows);
  const ln = l => l ? l.n : '';
  let html = '';
  if (tdView === 'split') {
    html = '<table class="td-table td-split"><colgroup><col class="td-ln"><col><col class="td-ln"><col></colgroup>';
    for (const r of rows) {
      if (r.type === 'gap') { html += `<tr class="td-gap"><td colspan="4">⋯ ${r.n} unchanged line${r.n === 1 ? '' : 's'}</td></tr>`; continue; }
      const lc = r.type === 'eq' ? '' : r.a ? (r.whole || r.type === 'del' ? 'del whole' : 'del') : 'none';
      const rc = r.type === 'eq' ? '' : r.b ? (r.whole || r.type === 'add' ? 'add whole' : 'add') : 'none';
      html += `<tr><td class="td-n ${lc}">${ln(r.a)}</td><td class="td-c ${lc}">${r.a ? r.L || ' ' : ''}</td><td class="td-n ${rc}">${ln(r.b)}</td><td class="td-c ${rc}">${r.b ? r.R || ' ' : ''}</td></tr>`;
    }
  } else {
    html = '<table class="td-table td-unified"><colgroup><col class="td-ln"><col class="td-ln"><col class="td-sign"><col></colgroup>';
    const line = (cls, a, b, sign, body) => `<tr class="${cls}"><td class="td-n">${a}</td><td class="td-n">${b}</td><td class="td-s">${sign}</td><td class="td-c">${body || ' '}</td></tr>`;
    // Within a changed block, show all removed lines and then all added lines (git style)
    let block = [];
    const flush = () => {
      for (const r of block) if (r.a) html += line('del' + (r.whole || r.type === 'del' ? ' whole' : ''), r.a.n, '', '−', r.L);
      for (const r of block) if (r.b) html += line('add' + (r.whole || r.type === 'add' ? ' whole' : ''), '', r.b.n, '+', r.R);
      block = [];
    };
    for (const r of rows) {
      if (r.type === 'gap') { flush(); html += `<tr class="td-gap"><td colspan="4">⋯ ${r.n} unchanged line${r.n === 1 ? '' : 's'}</td></tr>`; }
      else if (r.type === 'eq') { flush(); html += line('', r.a.n, r.b.n, '', r.L); }
      else block.push(r);
    }
    flush();
  }
  tdOut.innerHTML = html + '</table>';
}

const TD_SAMPLE_A = `server:
  host: api.example.com
  port: 8080
  timeout: 30s
logging:
  level: info
  format: json
features:
  - search
  - export
  - billing`;
const TD_SAMPLE_B = `server:
  host: api.example.org
  port: 8443
  timeout: 30s
  tls: true
logging:
  level: debug
  format: json
features:
  - search
  - billing
  - audit-log`;

let tdTimer;
const tdSchedule = () => { clearTimeout(tdTimer); tdTimer = setTimeout(runTd, 150); };
[tdA, tdB].forEach(t => t.addEventListener('input', tdSchedule));
['tdCase', 'tdWs', 'tdEmpty', 'tdChanges'].forEach(id => document.getElementById(id).addEventListener('change', runTd));
document.querySelectorAll('#tdView button').forEach(b => b.onclick = () => {
  tdView = b.dataset.view;
  document.querySelectorAll('#tdView button').forEach(x => x.classList.toggle('on', x === b));
  runTd();
});
document.getElementById('tdSample').onclick = () => { tdA.value = TD_SAMPLE_A; tdB.value = TD_SAMPLE_B; runTd(); };
document.getElementById('tdSwap').onclick = () => { [tdA.value, tdB.value] = [tdB.value, tdA.value]; runTd(); };
document.getElementById('tdClear').onclick = () => { tdA.value = tdB.value = ''; runTd(); tdA.focus(); };
[tdA, tdB].forEach(t => {
  t.addEventListener('dragover', e => { e.preventDefault(); t.classList.add('drag'); });
  t.addEventListener('dragleave', () => t.classList.remove('drag'));
  t.addEventListener('drop', e => {
    const f = e.dataTransfer.files[0];
    t.classList.remove('drag');
    if (!f) return;
    e.preventDefault();
    f.text().then(txt => { t.value = txt; runTd(); });
  });
});

/* ---------------- VS Code Workspace Colors ---------------- */
const VC_AREAS = [
  ['activity', 'Activity bar', 'activityBar.background'],
  ['title', 'Title bar', 'titleBar.activeBackground'],
  ['status', 'Status bar', 'statusBar.background'],
  ['editor', 'Editor background', 'editor.background']
];
// Approximations of each theme's own colors for these four areas
const VC_PRESETS = [
  ['dark', 'Dark Modern', '#181818', '#181818', '#181818', '#1f1f1f'],
  ['dark', 'Dark+ (classic)', '#333333', '#3c3c3c', '#007acc', '#1e1e1e'],
  ['dark', 'Monokai', '#272822', '#1e1f1c', '#414339', '#272822'],
  ['dark', 'Dracula', '#343746', '#21222c', '#191a21', '#282a36'],
  ['dark', 'One Dark Pro', '#282c34', '#21252b', '#21252b', '#282c34'],
  ['dark', 'Solarized Dark', '#003847', '#002c39', '#00212b', '#002b36'],
  ['dark', 'Nord', '#2e3440', '#2e3440', '#3b4252', '#2e3440'],
  ['dark', 'GitHub Dark', '#010409', '#010409', '#0d1117', '#0d1117'],
  ['dark', 'Night Owl', '#011627', '#011627', '#011627', '#011627'],
  ['dark', 'Tokyo Night', '#16161e', '#16161e', '#16161e', '#1a1b26'],
  ['dark', 'Gruvbox Dark', '#282828', '#282828', '#282828', '#282828'],
  ['dark', 'Catppuccin Mocha', '#11111b', '#11111b', '#11111b', '#1e1e2e'],
  ['light', 'Light Modern', '#f8f8f8', '#f8f8f8', '#f8f8f8', '#ffffff'],
  ['light', 'Light+ (classic)', '#2c2c2c', '#dddddd', '#007acc', '#ffffff'],
  ['light', 'Solarized Light', '#ddd6c1', '#eee8d5', '#eee8d5', '#fdf6e3'],
  ['light', 'GitHub Light', '#ffffff', '#f6f8fa', '#ffffff', '#ffffff'],
  ['light', 'Catppuccin Latte', '#dce0e8', '#dce0e8', '#dce0e8', '#eff1f5'],
  ['light', 'Quiet Light', '#ededf5', '#c4b7d7', '#705697', '#f5f5f5'],
  ['light', 'Ayu Light', '#f8f9fa', '#f8f9fa', '#f8f9fa', '#fcfcfc'],
  ['light', 'Atom One Light', '#fafafa', '#eaeaeb', '#fafafa', '#fafafa']
];
// Hue offsets: status bar takes the main accent, title bar the second (null = a shade of the base)
const VC_HARMONY = {
  complementary: ['Complementary', 180, null], analogous: ['Analogous', 30, -30], triadic: ['Triadic', 120, 240],
  split: ['Split complementary', 150, 210], tetradic: ['Tetradic (square)', 180, 90], mono: ['Monochromatic', null, null]
};

const vcClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const vcHex = s => {
  let t = (s || '').trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(t)) t = t.replace(/./g, c => c + c);
  return /^[0-9a-f]{6}$/i.test(t) ? '#' + t.toLowerCase() : null;
};
const vcRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const vcToHex = (r, g, b) => '#' + [r, g, b].map(v => Math.round(vcClamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
function vcHsl(hex) {
  const [r, g, b] = vcRgb(hex).map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100];
}
function vcFromHsl(h, s, l) {
  h = ((h % 360) + 360) % 360; s = vcClamp(s, 0, 100) / 100; l = vcClamp(l, 0, 100) / 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return vcToHex(f(0) * 255, f(8) * 255, f(4) * 255);
}
const vcLum = hex => {
  const [r, g, b] = vcRgb(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const vcContrast = (a, b) => { const x = vcLum(a), y = vcLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const vcFg = bg => vcContrast(bg, '#ffffff') >= vcContrast(bg, '#1e1e1e') ? '#ffffff' : '#1e1e1e';
const vcIsDark = hex => vcLum(hex) < 0.18;
const vcShade = (hex, dl) => { const [h, s, l] = vcHsl(hex); return vcFromHsl(h, s, l + dl); };
const vcMix = (a, b, t) => { const A = vcRgb(a), B = vcRgb(b); return vcToHex(...A.map((v, i) => v + (B[i] - v) * t)); };

const vcState = { activity: '#1e3a8a', title: '#172c6b', status: '#8a6d1e', editor: '#14161c' };
const vcLocks = new Set();
let vcMode = 'dark';
const vcBase = document.getElementById('vcBase');
const vcBaseHex = document.getElementById('vcBaseHex');
const vcHarmonySel = document.getElementById('vcHarmony');
const vcRows = document.getElementById('vcRows');
const vcWin = document.getElementById('vcWin');
const vcJson = document.getElementById('vcJson');

function vcSettings() {
  const { activity: a, title: t, status: s, editor: e } = vcState;
  const full = document.getElementById('vcFull').checked;
  const fa = vcFg(a), ft = vcFg(t), fs = vcFg(s), dark = vcIsDark(e), fe = dark ? '#d4d4d4' : '#1f1f1f';
  // Accent for badges and highlights: the status bar color unless it blends into the activity bar
  let accent = s;
  if (vcContrast(accent, a) < 1.6) { const [h, sat] = vcHsl(a); accent = vcFromHsl(h + 180, Math.max(sat, 55), vcIsDark(a) ? 55 : 42); }
  const [sh, ss] = vcHsl(s);
  const debug = vcFromHsl(sh + 180, Math.max(ss, 55), 42);
  const c = {
    'activityBar.background': a,
    'activityBar.foreground': fa,
    'activityBar.inactiveForeground': fa + '99',
    'activityBar.activeBorder': fa,
    'activityBarBadge.background': accent,
    'activityBarBadge.foreground': vcFg(accent),
    'titleBar.activeBackground': t,
    'titleBar.activeForeground': ft,
    'titleBar.inactiveBackground': t + '99',
    'titleBar.inactiveForeground': ft + '99',
    'titleBar.border': t,
    'statusBar.background': s,
    'statusBar.foreground': fs,
    'statusBar.border': s,
    'statusBarItem.hoverBackground': vcShade(s, vcIsDark(s) ? 10 : -10),
    'statusBarItem.remoteBackground': vcShade(s, vcIsDark(s) ? 6 : -6),
    'statusBarItem.remoteForeground': fs,
    'statusBar.noFolderBackground': s,
    'statusBar.debuggingBackground': debug,
    'statusBar.debuggingForeground': vcFg(debug),
    'editor.background': e,
    'editor.foreground': fe,
    'editorGutter.background': e,
    'editor.lineHighlightBackground': fe + '12',
    'editorLineNumber.foreground': fe + '66',
    'editorLineNumber.activeForeground': fe + 'cc'
  };
  if (full) {
    const side = vcShade(e, -3), border = vcMix(side, fe, dark ? 0.1 : 0.12);
    Object.assign(c, {
      'sideBar.background': side,
      'sideBar.foreground': fe + 'cc',
      'sideBar.border': border,
      'sideBarSectionHeader.background': side,
      'editorGroupHeader.tabsBackground': side,
      'editorGroupHeader.tabsBorder': border,
      'tab.activeBackground': e,
      'tab.activeForeground': fe,
      'tab.inactiveBackground': side,
      'tab.inactiveForeground': fe + '99',
      'tab.border': border,
      'tab.activeBorderTop': accent,
      'panel.background': e,
      'panel.border': border,
      'terminal.background': e,
      'focusBorder': accent
    });
  }
  return c;
}

function vcRenderPreview(c) {
  const dark = vcIsDark(vcState.editor);
  const def = dark ? { side: '#181818', fg: '#cccccc', border: '#2b2b2b' } : { side: '#f8f8f8', fg: '#3b3b3b', border: '#e5e5e5' };
  const v = {
    act: c['activityBar.background'], actFg: c['activityBar.foreground'], actIfg: c['activityBar.inactiveForeground'],
    badge: c['activityBarBadge.background'], badgeFg: c['activityBarBadge.foreground'],
    title: c['titleBar.activeBackground'], titleFg: c['titleBar.activeForeground'],
    status: c['statusBar.background'], statusFg: c['statusBar.foreground'], statusHover: c['statusBarItem.hoverBackground'],
    remote: c['statusBarItem.remoteBackground'],
    ed: c['editor.background'], edFg: c['editor.foreground'], ln: c['editorLineNumber.foreground'], lnAct: c['editorLineNumber.activeForeground'],
    lh: c['editor.lineHighlightBackground'],
    side: c['sideBar.background'] || def.side, sideFg: c['sideBar.foreground'] || def.fg, border: c['sideBar.border'] || def.border,
    tabs: c['editorGroupHeader.tabsBackground'] || def.side, tabTop: c['tab.activeBorderTop'] || 'transparent',
    accent: c['focusBorder'] || c['activityBarBadge.background'],
    kw: dark ? '#569cd6' : '#0000ff', str: dark ? '#ce9178' : '#a31515', fn: dark ? '#dcdcaa' : '#795e26',
    cm: dark ? '#6a9955' : '#008000', num: dark ? '#b5cea8' : '#098658', vr: dark ? '#9cdcfe' : '#001080'
  };
  for (const [k, val] of Object.entries(v)) vcWin.style.setProperty('--vc-' + k, val);
}

function vcHighlightJson(text) {
  return esc(text).replace(/("(?:[^"\\]|\\.)*")(\s*:)?/g, (m, str, colon) => {
    if (colon) return `<span class="k">${str}</span>${colon}`;
    const hex = str.match(/^"(#[0-9a-f]{6})([0-9a-f]{2})?"$/i);
    return hex ? `<span class="s"><i class="vc-dot" style="background:${hex[1]}${hex[2] ? ';opacity:' + (parseInt(hex[2], 16) / 255).toFixed(2) : ''}"></i>${str}</span>` : `<span class="s">${str}</span>`;
  });
}
let vcText = '';
function runVc() {
  const c = vcSettings();
  const settings = {};
  if (document.getElementById('vcTitleStyle').checked) settings['window.titleBarStyle'] = 'custom';
  settings['workbench.colorCustomizations'] = c;
  vcText = JSON.stringify(settings, null, 2);
  vcJson.innerHTML = vcHighlightJson(vcText);
  vcRenderPreview(c);
  for (const [key] of VC_AREAS) {
    const row = vcRows.querySelector(`[data-area="${key}"]`), hex = vcState[key];
    row.querySelector('input[type=color]').value = hex;
    const txt = row.querySelector('.vc-hex');
    if (document.activeElement !== txt) { txt.value = hex; txt.classList.remove('err'); }
    const fg = key === 'editor' ? c['editor.foreground'] : vcFg(hex), ratio = vcContrast(hex, fg);
    const badge = row.querySelector('.vc-ratio');
    badge.textContent = `${ratio.toFixed(1)}:1 ${ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'low'}`;
    badge.className = 'vc-ratio sb-badge ' + (ratio >= 4.5 ? 'ok' : ratio >= 3 ? 'warn' : 'bad');
    badge.title = `Contrast of the ${fg === '#ffffff' ? 'white' : 'dark'} text VS Code will use on this color`;
    row.querySelector('.vc-lock').classList.toggle('on', vcLocks.has(key));
    row.querySelector('.vc-lock').textContent = vcLocks.has(key) ? '🔒' : '🔓';
  }
  document.querySelectorAll('#vcPresets .vc-preset').forEach(b => {
    const p = VC_PRESETS[+b.dataset.i];
    b.classList.toggle('on', p.slice(2).join() === VC_AREAS.map(([k]) => vcState[k]).join());
  });
}

function vcHarmonyColors(base, kind) {
  const [h, s, l] = vcHsl(base), [, so, to] = VC_HARMONY[kind];
  return {
    title: to === null ? vcFromHsl(h, s, l + (l > 30 ? -10 : 10)) : vcFromHsl(h + to, s, l),
    status: so === null ? vcFromHsl(h, s, l + (l > 55 ? -18 : 18)) : vcFromHsl(h + so, s, l),
    editor: vcMode === 'dark' ? vcFromHsl(h, Math.min(s, 22), 10) : vcFromHsl(h, Math.min(s, 35), 97)
  };
}
function vcGenerate() {
  const base = vcBase.value, kind = vcHarmonySel.value, g = vcHarmonyColors(base, kind);
  if (!vcLocks.has('activity')) vcState.activity = base;
  for (const k of ['title', 'status', 'editor']) if (!vcLocks.has(k)) vcState[k] = g[k];
  vcRenderSwatches();
  runVc();
}
function vcRenderSwatches() {
  const base = vcBase.value, [h, s, l] = vcHsl(base), [, so, to] = VC_HARMONY[vcHarmonySel.value];
  const hues = [0, so, to].filter(x => x !== null);
  const sw = [...hues.map(o => vcFromHsl(h + o, s, l)), vcFromHsl(h, s, l + 15), vcFromHsl(h, s, l - 15)];
  document.getElementById('vcSwatches').innerHTML = [...new Set(sw)].map(c =>
    `<button class="vc-sw" style="background:${c};color:${vcFg(c)}" data-hex="${c}" title="Use ${c} as the base color">${c}</button>`).join('');
}
function vcSetBase(hex, generate = true) {
  vcBase.value = hex; vcBaseHex.value = hex; vcBaseHex.classList.remove('err');
  if (generate) vcGenerate(); else vcRenderSwatches();
  if (typeof vcMarkBase === 'function') vcMarkBase();
}

// Build the four color rows
vcRows.innerHTML = VC_AREAS.map(([key, label, setting]) => `
  <div class="vc-row" data-area="${key}">
    <label class="nb-label" title="${setting}">${label}</label>
    <input type="color" class="vc-color" aria-label="${label} color">
    <input type="text" class="nb-input vc-hex" spellcheck="false" autocomplete="off" maxlength="7" aria-label="${label} hex">
    <button class="btn icon vc-lock" title="Lock this color so Generate keeps it"></button>
    <span class="vc-ratio"></span>
  </div>`).join('');
vcRows.querySelectorAll('.vc-row').forEach(row => {
  const key = row.dataset.area;
  row.querySelector('input[type=color]').addEventListener('input', e => { vcState[key] = e.target.value; runVc(); });
  row.querySelector('.vc-hex').addEventListener('input', e => {
    const h = vcHex(e.target.value);
    e.target.classList.toggle('err', !h);
    if (h) { vcState[key] = h; runVc(); }
  });
  row.querySelector('.vc-hex').addEventListener('blur', runVc);
  row.querySelector('.vc-lock').onclick = () => { vcLocks.has(key) ? vcLocks.delete(key) : vcLocks.add(key); runVc(); };
});
vcHarmonySel.innerHTML = Object.entries(VC_HARMONY).map(([k, [n]]) => `<option value="${k}">${n}</option>`).join('');
vcBase.addEventListener('input', () => { vcBaseHex.value = vcBase.value; vcBaseHex.classList.remove('err'); vcGenerate(); });
vcBaseHex.addEventListener('input', () => {
  const h = vcHex(vcBaseHex.value);
  vcBaseHex.classList.toggle('err', !h);
  if (h) { vcBase.value = h; vcGenerate(); }
});
vcHarmonySel.addEventListener('change', vcGenerate);
document.getElementById('vcGen').onclick = vcGenerate;
document.getElementById('vcRandom').onclick = () => vcSetBase(vcFromHsl(Math.random() * 360, 50 + Math.random() * 30, 30 + Math.random() * 18));
document.querySelectorAll('#vcMode button').forEach(b => b.onclick = () => {
  vcMode = b.dataset.mode;
  document.querySelectorAll('#vcMode button').forEach(x => x.classList.toggle('on', x === b));
  vcGenerate();
});
document.getElementById('vcSwatches').addEventListener('click', e => { const b = e.target.closest('.vc-sw'); if (b) vcSetBase(b.dataset.hex); });
['vcFull', 'vcTitleStyle'].forEach(id => document.getElementById(id).addEventListener('change', runVc));
document.getElementById('vcCopy').onclick = e => copyText(vcText, e.currentTarget);
document.getElementById('vcDownload').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([vcText + '\n'], { type: 'application/json' }));
  a.download = 'settings.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

// Preset library
document.getElementById('vcPresets').innerHTML = ['dark', 'light'].map(group => `
  <div class="vc-preset-group"><span class="nb-label">${group === 'dark' ? 'Dark themes' : 'Light themes'}</span><div class="vc-preset-list">
  ${VC_PRESETS.map((p, i) => p[0] !== group ? '' : `<button class="vc-preset" data-i="${i}" title="${p[1]}: activity ${p[2]}, title ${p[3]}, status ${p[4]}, editor ${p[5]}">
    <span class="vc-mini"><i style="background:${p[3]}"></i><i style="background:${p[2]}"></i><i style="background:${p[5]}"></i><i style="background:${p[4]}"></i></span>${p[1]}</button>`).join('')}
  </div></div>`).join('');
document.getElementById('vcPresets').addEventListener('click', e => {
  const b = e.target.closest('.vc-preset');
  if (!b) return;
  const p = VC_PRESETS[+b.dataset.i];
  VC_AREAS.forEach(([k], i) => vcState[k] = p[2 + i]);
  vcMode = p[0];
  document.querySelectorAll('#vcMode button').forEach(x => x.classList.toggle('on', x.dataset.mode === vcMode));
  vcSetBase(p[2], false);
  runVc();
});
// Curated base colors: all keep white text at WCAG AA (4.5:1) or better
const VC_BASES = [
  ['Indigo', '#4f46e5'], ['Royal blue', '#1d4ed8'], ['Ocean', '#0369a1'], ['Teal', '#0f766e'], ['Olive', '#4d7c0f'],
  ['Violet', '#7c3aed'], ['Plum', '#a21caf'], ['Crimson', '#be123c'], ['Rust', '#c2410c'], ['Slate', '#334155']
];
const vcBasePresets = document.getElementById('vcBasePresets');
vcBasePresets.innerHTML = VC_BASES.map(([n, c]) =>
  `<button class="vc-bp" data-hex="${c}" style="background:${c}" title="${n} ${c} (${vcContrast(c, '#ffffff').toFixed(1)}:1 with white)" aria-label="${n}"></button>`).join('');
vcBasePresets.addEventListener('click', e => { const b = e.target.closest('.vc-bp'); if (b) vcSetBase(b.dataset.hex); });
const vcMarkBase = () => vcBasePresets.querySelectorAll('.vc-bp').forEach(b => b.classList.toggle('on', b.dataset.hex === vcBase.value));
vcBase.addEventListener('input', vcMarkBase);
vcBaseHex.addEventListener('input', vcMarkBase);
vcSetBase(VC_BASES[0][1]);

/* ---------------- JavaScript Formatter / Minifier ---------------- */
/* --- tokenizer --- */
// Reserved words (contextual ones like get/set/of/static are left out so `obj.get(x)` and `{ of: 1 }` stay operands)
const JS_RESERVED = new Set(('break case catch class const continue debugger default delete do else export extends ' +
  'finally for function if import in instanceof new return super switch this throw try typeof var void while with yield let await').split(' '));
const JS_PUNCTS = ['>>>=', '...', '===', '!==', '**=', '<<=', '>>=', '>>>', '&&=', '||=', '??=', '=>', '==', '!=', '<=', '>=',
  '&&', '||', '??', '?.', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<', '>>', '**',
  '{', '}', '(', ')', '[', ']', ';', ',', '<', '>', '+', '-', '*', '/', '%', '&', '|', '^', '!', '~', '?', ':', '=', '.', '@'];
const JS_ID_RE = /#?(?:[\p{ID_Start}$_]|\\u[0-9a-fA-F]{4}|\\u\{[0-9a-fA-F]+\})(?:[\p{ID_Continue}$\u200c\u200d]|\\u[0-9a-fA-F]{4}|\\u\{[0-9a-fA-F]+\})*/uy;
const JS_NUM_RE = /(?:0[xX][\da-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?)n?/y;
const JS_LT = /[\n\r\u2028\u2029]/;
const jsIsComment = t => t.type === 'line' || t.type === 'block';
const jsIsKw = t => t.type === 'id' && !t.prop && JS_RESERVED.has(t.v) && t.v !== 'this' && t.v !== 'super';
// true when the token can end an operand (so a following `/` is division, `(` is a call, `++` is postfix)
const jsOperandEnd = t => !!t.postfix || (t.type === 'id' ? !jsIsKw(t)
  : t.type === 'punc' ? t.v === ')' || t.v === ']' || t.v === '}' : t.type !== 'tplHead' && t.type !== 'tplMid');

// Splits source into tokens: {type: id|num|str|re|punc|tpl|tplHead|tplMid|tplTail|line|block, v, nl, brk}.
// nl = line breaks in the whitespace just before the token; brk = a line break (including one inside a
// block comment) since the previous non-comment token. Templates are split at ${ } so their expressions are tokens too.
function jsLex(src) {
  const toks = [], braces = [];
  const n = src.length;
  let i = 0, nl = 0, brk = false, last = null;
  const lineAt = p => src.slice(0, p).split(/\r\n|[\n\r\u2028\u2029]/).length;
  const fail = (msg, p) => { throw new Error(msg + ' on line ' + lineAt(p)); };
  const push = (type, v, extra) => {
    const t = { type, v, nl, brk, ...extra };
    toks.push(t);
    nl = 0;
    if (!jsIsComment(t)) { last = t; brk = false; }
  };
  const regexOK = () => !last || (last.type === 'id' ? jsIsKw(last)
    : last.type === 'punc' ? ![')', ']', '}', '++', '--'].includes(last.v) : last.type === 'tplHead' || last.type === 'tplMid');
  const scanTpl = start => {
    for (let j = start; j < n; j++) {
      if (src[j] === '\\') j++;
      else if (src[j] === '`') return [j + 1, false];
      else if (src[j] === '$' && src[j + 1] === '{') return [j + 2, true];
    }
    fail('Unterminated template literal', start);
  };

  if (src.startsWith('#!')) { const e = src.search(JS_LT); i = e < 0 ? n : e; push('line', src.slice(0, i)); }
  while (i < n) {
    const c = src[i];
    if (c === '\r' && src[i + 1] === '\n') { i++; continue; }
    if (JS_LT.test(c)) { nl++; brk = true; i++; continue; }
    if (/[\s\ufeff]/.test(c)) { i++; continue; }

    if (c === '/' && src[i + 1] === '/') {
      let e = i + 2;
      while (e < n && !JS_LT.test(src[e])) e++;
      push('line', src.slice(i, e)); i = e; continue;
    }
    if (c === '/' && src[i + 1] === '*') {
      const e = src.indexOf('*/', i + 2);
      if (e < 0) fail('Unterminated comment', i);
      const v = src.slice(i, e + 2);
      push('block', v); i = e + 2;
      if (JS_LT.test(v)) brk = true;
      continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      for (; j < n && src[j] !== c; j++) {
        if (src[j] === '\\') { j++; if (src[j] === '\r' && src[j + 1] === '\n') j++; }
        else if (src[j] === '\n' || src[j] === '\r') fail('Unterminated string', i);
      }
      if (j >= n) fail('Unterminated string', i);
      push('str', src.slice(i, j + 1)); i = j + 1; continue;
    }
    if (c === '`' || (c === '}' && braces[braces.length - 1] === 't')) {
      if (c === '}') braces.pop();
      const [e, open] = scanTpl(i + 1);
      push(c === '`' ? (open ? 'tplHead' : 'tpl') : (open ? 'tplMid' : 'tplTail'), src.slice(i, e));
      if (open) braces.push('t');
      i = e; continue;
    }
    if (/\d/.test(c) || (c === '.' && /\d/.test(src[i + 1] || ''))) {
      JS_NUM_RE.lastIndex = i;
      const m = JS_NUM_RE.exec(src);
      push('num', m[0]); i += m[0].length; continue;
    }
    JS_ID_RE.lastIndex = i;
    const id = JS_ID_RE.exec(src);
    if (id) {
      const prop = !!last && last.type === 'punc' && (last.v === '.' || last.v === '?.');
      push('id', id[0], { prop }); i += id[0].length; continue;
    }
    if (c === '/' && regexOK()) {
      let j = i + 1, cls = false;
      for (; j < n; j++) {
        const d = src[j];
        if (JS_LT.test(d)) fail('Unterminated regular expression', i);
        if (d === '\\') j++;
        else if (d === '[') cls = true;
        else if (d === ']') cls = false;
        else if (d === '/' && !cls) break;
      }
      if (j >= n) fail('Unterminated regular expression', i);
      for (j++; j < n && /[\p{ID_Continue}$]/u.test(src[j]); j++);
      push('re', src.slice(i, j)); i = j; continue;
    }
    let p = JS_PUNCTS.find(q => src.startsWith(q, i));
    if (p === '?.' && /\d/.test(src[i + 2] || '')) p = '?';   // `a?.5:b` is a ternary
    if (!p) fail('Unexpected character "' + c + '"', i);
    if (p === '{') braces.push('b');
    else if (p === '}') braces.pop();
    push('punc', p); i += p.length;
  }
  if (braces.includes('t')) fail('Unterminated template literal', n);
  return toks;
}

/* --- line breaks that matter (automatic semicolon insertion) --- */
const JS_RESTRICTED = new Set(['return', 'throw', 'break', 'continue', 'yield', 'async']);
const JS_NEXT_SAFE = new Set([')', ']', '}', ',', ';', '.', '?.', '?', ':', '=', '==', '===', '!=', '!==', '<', '>', '<=', '>=',
  '+', '-', '*', '/', '%', '**', '&', '|', '^', '&&', '||', '??', '+=', '-=', '*=', '/=', '%=', '**=', '<<=', '>>=', '>>>=',
  '&=', '|=', '^=', '&&=', '||=', '??=', '<<', '>>', '>>>', '(', '[']);

// Whether the line break between p and t can be removed without changing meaning. Conservative:
// keeps it after `)`/`]`/`}`/`++`/`--`/operands unless the next token clearly continues the expression.
function jsJoinable(p, t) {
  if (!p || p.type === 'tplHead' || p.type === 'tplMid') return true;
  if (p.type === 'punc' && ![')', ']', '}', '++', '--'].includes(p.v)) return true;
  if (p.type === 'id' && !p.prop && JS_RESTRICTED.has(p.v)) return false;
  if (t.type === 'punc') return JS_NEXT_SAFE.has(t.v);
  if (t.type === 'id' && ['else', 'catch', 'finally', 'in', 'instanceof'].includes(t.v)) return true;   // can't start a statement
  return t.type !== 'id' && t.type !== 'num' && t.type !== 'str' && t.type !== 're';
}

/* --- minify --- */
const JS_WORD_END = /[\p{ID_Continue}$\u200c\u200d\\]$/u, JS_WORD_START = /^[\p{ID_Continue}$\\]/u;
// Whether a and b would lex differently if written with nothing between them
function jsNeedSpace(a, b) {
  const x = a.v, y = b.v, l = x[x.length - 1], f = y[0];
  if ((JS_WORD_END.test(x) || a.type === 're') && JS_WORD_START.test(y)) return true;
  if (a.type === 'num' && /^\d[\d_]*$/.test(x) && f === '.') return true;   // `1 .toString()`
  if ((l === '+' || l === '-') && f === l) return true;                     // `a + +b`, `a - --b`
  if (l === '/' && (f === '/' || f === '*')) return true;                   // would start a comment
  return (l === '<' && f === '!') || (x.endsWith('--') && f === '>');       // HTML-like comments
}

// Removes comments (except /*! license */ ones) and whitespace; keeps a line break wherever dropping it could
// change how automatic semicolon insertion reads the code.
function jsMinify(toks) {
  let out = '', prev = null;
  for (const t of toks) {
    if (jsIsComment(t)) {
      if (t.type === 'block' && t.v.startsWith('/*!')) out += (out && !out.endsWith('\n') ? '\n' : '') + t.v + '\n';
      continue;
    }
    if (prev && !out.endsWith('\n')) {
      if (t.brk && !jsJoinable(prev, t)) out += '\n';
      else if (jsNeedSpace(prev, t)) out += ' ';
    }
    out += t.v;
    prev = t;
  }
  return out;
}

/* --- format --- */
function jsSpaceBefore(P, t) {
  const v = t.v, pv = P.v;
  if (t.type === 'tplMid' || t.type === 'tplTail' || P.type === 'tplHead' || P.type === 'tplMid') return false;
  if (t.type === 'punc' && [')', ']', ',', ';', '.', '?.', ':'].includes(v)) return false;
  if (P.type === 'punc' && ['(', '[', '.', '?.', '...', '!', '~', '@'].includes(pv)) return false;
  if (P.unary || t.postfix) return false;
  if (t.type === 'punc' && (v === '(' || v === '[')) return jsIsKw(P) ? !(v === '(' && pv === 'import') : !jsOperandEnd(P);
  if ((t.type === 'tpl' || t.type === 'tplHead') && P.type === 'id' && !jsIsKw(P)) return false;   // tagged template
  return true;
}

// Object literal (`= {`, `({`, `a: {`, `return {`) or block (`) {`, `=> {`, `else {`, statement start)
function jsBraceKind(P) {
  if (!P) return 'block';
  if (P.type === 'id') return !P.prop && ['return', 'yield', 'await', 'typeof', 'case', 'import', 'export', 'in', 'of', 'throw', 'new', 'void', 'delete'].includes(P.v) ? 'obj' : 'block';
  if (P.type === 'punc') return [')', ']', '}', ';', '{', '=>'].includes(P.v) ? 'block' : 'obj';
  return 'obj';
}

function jsFormat(toks, unit) {
  // mark unary +/- and prefix/postfix ++/--
  let p = null;
  for (const t of toks) {
    if (jsIsComment(t)) continue;
    if (t.type === 'punc' && ['+', '-', '++', '--'].includes(t.v)) {
      if (p && jsOperandEnd(p) && !(t.v.length === 2 && t.brk)) { if (t.v.length === 2) t.postfix = true; }
      else t.unary = true;
    }
    p = t;
  }
  // matching bracket indexes
  const match = [], stack = [];
  toks.forEach((t, j) => {
    if (t.type !== 'punc') return;
    if (t.v === '{' || t.v === '(' || t.v === '[') stack.push(j);
    else if (t.v === '}' || t.v === ')' || t.v === ']') { const o = stack.pop(); if (o !== undefined) match[o] = j; }
  });
  const nextSig = j => { for (let q = j + 1; q < toks.length; q++) if (!jsIsComment(toks[q])) return q; return -1; };

  let out = '', depth = 0, lineStart = true, P = null, prevTok = null, lastParenKw = null, caseLabel = false, caseColon = false;
  const ctx = [];
  const top = () => ctx[ctx.length - 1] || {};
  const inTpl = () => ctx.some(c => c.kind === 'tpl');
  const newline = () => { if (!lineStart && out) { out += '\n'; lineStart = true; } };
  const emit = (text, space, t) => {
    if (lineStart) {
      if (t && t.nl > 1 && out && !out.endsWith('\n\n') && !out.endsWith('{\n') && !(t.type === 'punc' && '})]'.includes(t.v))) out += '\n';
      const dedent = top().isSwitch && t && t.type === 'id' && (t.v === 'case' || t.v === 'default') ? 1 : 0;
      out += unit.repeat(Math.max(0, depth - dedent)) + text;
      lineStart = false;
    } else out += (space || (P && t && !jsIsComment(t) && jsNeedSpace(P, t)) ? ' ' : '') + text;
  };

  toks.forEach((t, k) => {
    const inline = inTpl();
    if (jsIsComment(t)) {
      if (t.nl > 0 && !inline) newline();
      emit(t.v, true, t);
      if (t.type === 'line') { out += '\n'; lineStart = true; }
      prevTok = t;
      return;
    }
    // keep source line breaks that end a statement without a semicolon, or that followed a comment
    if (!inline && ((P && t.brk && !jsJoinable(P, t)) || (prevTok && jsIsComment(prevTok) && t.nl > 0))) newline();
    const space = !P || jsIsComment(prevTok) || jsSpaceBefore(P, t);
    const v = t.type === 'punc' ? t.v : null;
    const afterCase = caseColon;
    caseColon = false;

    if (v === '{') {
      let kind = afterCase ? 'block' : jsBraceKind(P);   // `case 1: {` opens a block
      const m = match[k], first = nextSig(k);
      if (m !== undefined && first === m) kind = 'inline';                 // {}
      else if (inline) kind = 'inline';
      else if (kind === 'obj' && m !== undefined && toks[k + 1].nl === 0) {
        let len = 0, short = true;
        for (let j = k + 1; j < m && short; j++) {
          const u = toks[j];
          if (jsIsComment(u) || u.v === '{' || u.type === 'tplHead') short = false;
          len += u.v.length + 1;
        }
        if (short && len <= 60) kind = 'inline';
      }
      const isSwitch = !!P && P.v === ')' && lastParenKw === 'switch';
      emit('{', space, t);
      // a `case x: {` block keeps the case's statement indent; its `}` lines up with `case`
      const caseBlock = afterCase && kind === 'block';
      ctx.push({ kind, isSwitch, caseBlock, isDo: !!P && P.v === 'do' && !P.prop, tern: 0 });
      if (kind !== 'inline') { depth += isSwitch ? 2 : caseBlock ? 0 : 1; newline(); }
    } else if (v === '}') {
      const c = ctx.pop() || { kind: 'block' };
      if (c.kind === 'inline') emit('}', P.v !== '{', t);
      else {
        depth = Math.max(0, depth - (c.isSwitch ? 2 : c.caseBlock ? 0 : 1));
        newline();
        if (c.caseBlock) depth--;
        emit('}', false, t);
        if (c.caseBlock) depth++;
        const N = toks[nextSig(k)];
        if (N && c.kind === 'block' && !inTpl() && N.type !== 'punc' && N.type !== 'tplMid' && N.type !== 'tplTail' &&
            !(N.type === 'id' && (['else', 'catch', 'finally'].includes(N.v) || (N.v === 'while' && c.isDo)))) newline();
      }
    } else if (v === '(' || v === '[') {
      emit(v, space, t);
      ctx.push({ kind: v === '(' ? 'paren' : 'bracket', kw: P && jsIsKw(P) ? P.v : null, tern: 0 });
    } else if (v === ')' || v === ']') {
      const c = ctx.pop() || {};
      lastParenKw = c.kw || null;
      emit(v, false, t);
    } else if (t.type === 'tplHead') {
      emit(t.v, space, t);
      ctx.push({ kind: 'tpl', tern: 0 });
    } else if (t.type === 'tplTail') {
      ctx.pop();
      emit(t.v, false, t);
    } else if (v === ';') {
      emit(';', false, t);
      if (!(top().kind === 'paren' && top().kw === 'for') && !inline) newline();
    } else if (v === ',') {
      emit(',', false, t);
      if (top().kind === 'obj') newline();
    } else if (v === '?') {
      top().tern = (top().tern || 0) + 1;
      emit('?', true, t);
    } else if (v === ':') {
      if (top().tern > 0) { top().tern--; emit(':', true, t); }
      else {
        emit(':', false, t);
        if (caseLabel) {
          caseLabel = false; caseColon = true;
          const N = toks[nextSig(k)];
          if (!inline && !(N && N.type === 'punc' && N.v === '{')) newline();   // `case 2: {` stays on one line
        }
      }
    } else {
      emit(t.v, space, t);
      if (t.type === 'id' && !t.prop && (t.v === 'case' || t.v === 'default') && top().isSwitch) caseLabel = true;
    }
    P = t;
    prevTok = t;
  });
  return out.replace(/[ \t]+$/gm, '').trimEnd();
}

// Same tokens (ignoring comments) in both texts, so formatting/minifying cannot have merged or split anything
function jsSameTokens(srcToks, out) {
  const sig = ts => ts.filter(t => !jsIsComment(t)).map(t => t.type + '\u0000' + t.v);
  const a = sig(srcToks), b = sig(jsLex(out));
  return a.length === b.length && a.every((x, k) => x === b[k]);
}

/* --- UI --- */
const jsInput = document.getElementById('jsInput');
const jsOutput = document.getElementById('jsOutput');
const jsStatus = document.getElementById('jsStatus');
const jsIndentSel = document.getElementById('jsIndent');
const jsMode = () => document.querySelector('input[name="jsMode"]:checked').value;

const JS_SAMPLE = `/**
 * Small sample: classes, templates, regex, switch and ASI-style lines without semicolons.
 */
const API = 'https://api.example.com'
const EMAIL_RE = /^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i

class UserService {
  #cache = new Map()

  constructor(fetchFn = fetch) { this.fetch = fetchFn }

  async get(id) {
    if (this.#cache.has(id)) return this.#cache.get(id)
    const res = await this.fetch(\`\${API}/users/\${encodeURIComponent(id)}\`)
    if (!res.ok) throw new Error(\`HTTP \${res.status} for user \${id}\`)
    const user = await res.json()
    this.#cache.set(id, user)
    return user
  }
}

function describe(user) {
  switch (user.role) {
    case 'admin': return 'Administrator'
    case 'dev': { const langs = user.langs?.join(', ') ?? 'none'; return \`Developer (\${langs})\` }
    default: return EMAIL_RE.test(user.email) ? user.email : 'Unknown'
  }
}

const total = [1, 2, 3].map(n => n * 2).reduce((a, b) => a + b, 0) // 12
export { UserService, describe, total }
`;

function runJs() {
  const minify = jsMode() === 'minify';
  document.getElementById('jsIndentWrap').style.display = minify ? 'none' : '';
  jsOutput.classList.toggle('wrap', minify);
  jsInput.classList.remove('err');
  jsStatus.className = 'url-status';
  jsStatus.textContent = '';
  const src = jsInput.value;
  if (!src.trim()) { jsOutput.value = ''; return; }

  let toks;
  try {
    toks = jsLex(src);
  } catch (e) {
    jsOutput.value = '';
    jsInput.classList.add('err');
    jsStatus.className = 'url-status bad';
    jsStatus.textContent = 'Can\'t read the JavaScript: ' + e.message;
    return;
  }
  const unit = jsIndentSel.value === 'tab' ? '\t' : ' '.repeat(+jsIndentSel.value);
  const out = minify ? jsMinify(toks) : jsFormat(toks, unit);
  jsOutput.value = out;

  const bytes = s => new TextEncoder().encode(s).length;
  const a = bytes(src), b = bytes(out), pct = Math.round((b / a - 1) * 100);
  jsStatus.textContent = (minify ? 'Minified' : 'Formatted') + ` · ${a.toLocaleString()} → ${b.toLocaleString()} bytes` +
    (minify ? ` (${pct > 0 ? '+' : pct < 0 ? '−' : ''}${Math.abs(pct)}%) · comments removed except /*! … */` : ` · ${out.split('\n').length.toLocaleString()} lines`);
  let same = false;
  try { same = jsSameTokens(toks, out); } catch { /* re-lex failed: treat as a mismatch */ }
  if (!same) {
    jsStatus.className = 'url-status bad';
    jsStatus.textContent += ' · ⚠ the output\'s tokens differ from the input, so check the result';
  }
}

jsInput.addEventListener('input', runJs);
jsIndentSel.addEventListener('change', runJs);
for (const r of document.querySelectorAll('input[name="jsMode"]')) r.addEventListener('change', runJs);
document.getElementById('jsSample').onclick = () => { jsInput.value = JS_SAMPLE; runJs(); };
document.getElementById('jsClear').onclick = () => { jsInput.value = ''; runJs(); jsInput.focus(); };
document.getElementById('jsCopy').onclick = e => copyText(jsOutput.value, e.currentTarget);
document.getElementById('jsUseAsInput').onclick = () => {
  if (!jsOutput.value) return;
  jsInput.value = jsOutput.value;
  document.querySelector('input[name="jsMode"]:not(:checked)').checked = true;
  runJs();
};

/* ---------------- Variable Name Formats ---------------- */
const vnName = document.getElementById('vnName');
const vnPrefix = document.getElementById('vnPrefix');
const vnValue = document.getElementById('vnValue');
const vnStatus = document.getElementById('vnStatus');
const vnCases = document.getElementById('vnCases');
const vnSpring = document.getElementById('vnSpring');
const vnSearch = document.getElementById('vnSearch');
const VN_SAMPLE = 'my.service.baseUrl';

// "billingFirstName" / "first_name" / "XMLHttpRequest" / "base64Url" -> lowercase words
function vnWords(s) {
  return s.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w => w.toLowerCase());
}
const vnCap = w => w.charAt(0).toUpperCase() + w.slice(1);
const vnCamel = ws => ws.map((w, i) => i ? vnCap(w) : w).join('');

const VN_CASES = [
  ['camelCase', ws => vnCamel(ws)],
  ['PascalCase', ws => ws.map(vnCap).join('')],
  ['snake_case', ws => ws.join('_')],
  ['SCREAMING_SNAKE_CASE', ws => ws.join('_').toUpperCase(), 'constants, environment variables'],
  ['kebab-case', ws => ws.join('-')],
  ['SCREAMING-KEBAB-CASE', ws => ws.join('-').toUpperCase(), 'also called COBOL-CASE'],
  ['Train-Case', ws => ws.map(vnCap).join('-'), 'HTTP header style'],
  ['dot.case', ws => ws.join('.')],
  ['path/case', ws => ws.join('/')],
  ['Title Case', ws => ws.map(vnCap).join(' ')],
  ['Sentence case', ws => vnCap(ws.join(' '))],
  ['lower case', ws => ws.join(' ')],
  ['UPPER CASE', ws => ws.join(' ').toUpperCase()]
];

// "servers[0]" -> { words: ['servers'], idx: ['0'] }
function vnSegment(seg) {
  const m = seg.match(/^([^[\]]*)((?:\[\d+\])*)$/);
  const name = m ? m[1] : seg.replace(/[[\]]/g, ' ');
  return { words: vnWords(name), idx: m ? [...m[2].matchAll(/\d+/g)].map(x => x[0]) : [] };
}
const vnIdx = (seg, open = '[', close = ']') => seg.idx.map(i => open + i + close).join('');
const vnKebab = seg => seg.words.join('-') + vnIdx(seg);
const vnShell = s => /^[\w@%+=:,./-]+$/.test(s) ? s : "'" + s.replace(/'/g, "'\\''") + "'";
const vnYamlValue = s => s !== '' && /^[\w./@$-][\w ./@$:-]*$/.test(s) && !/:\s|\s$|^[-.]|^(true|false|yes|no|on|off|y|n|null|~)$/i.test(s) && (!/^[-+]?\.?\d/.test(s) || /^[-+]?(0|[1-9]\d*)$/.test(s)) ? s : JSON.stringify(s);

function vnRow(list, label, text, hint) {
  const row = document.createElement('div');
  row.className = 'cm-cmd';
  const lab = document.createElement('span');
  lab.className = 'nb-label';
  lab.textContent = label;
  if (hint) {
    const h = document.createElement('span');
    h.className = 'vn-hint';
    h.textContent = hint;
    lab.appendChild(h);
  }
  const code = document.createElement('code');
  code.textContent = text;
  const b = document.createElement('button');
  b.className = 'btn';
  b.textContent = '📋 Copy';
  b.onclick = () => copyText(text, b);
  row.append(lab, code, b);
  list.appendChild(row);
}

function vnStatusMsg(msg, bad) {
  vnStatus.textContent = msg;
  vnStatus.classList.toggle('bad', !!bad);
}

function runVn() {
  vnCases.innerHTML = '';
  vnSpring.innerHTML = '';
  vnSearch.innerHTML = '';
  const raw = vnName.value.trim();
  if (!raw) { vnStatusMsg(''); return; }

  const words = vnWords(raw);
  if (!words.length) { vnStatusMsg('The name has no letters or digits.', true); return; }
  for (const [label, fn, hint] of VN_CASES) vnRow(vnCases, label, fn(words), hint);

  // Spring property path: prefix segments + name segments
  const prefixRaw = vnPrefix.value.trim().replace(/^\.+|\.+$/g, '');
  const prefixSegs = prefixRaw ? prefixRaw.split('.').map(vnSegment) : [];
  const nameSegs = raw.replace(/^\.+|\.+$/g, '').split('.').map(vnSegment);
  const segs = prefixSegs.concat(nameSegs);
  if (segs.some(s => !s.words.length)) {
    vnStatusMsg('A part of the property name between dots is empty or has no letters or digits.', true);
    return;
  }
  const hasIdx = segs.some(s => s.idx.length);
  const canonical = segs.map(vnKebab).join('.');
  const camel = segs.map(s => vnCamel(s.words) + vnIdx(s)).join('.');
  const under = segs.map(s => s.words.join('_') + vnIdx(s)).join('.');
  const envDoc = segs.map(s => s.words.join('') + vnIdx(s, '_', '')).join('_').toUpperCase();
  const envLegacy = segs.map(s => s.words.join('_') + vnIdx(s, '_', '')).join('_').toUpperCase();

  const value = vnValue.value;
  const shown = value === '' ? '<value>' : value;
  const arg = s => value === '' ? s + shown : vnShell(s + value);   // shell-quoted unless it's the placeholder
  const yv = value === '' ? shown : vnYamlValue(value);

  const notes = ['Canonical name: ' + canonical + '.'];
  if (!prefixRaw && nameSegs.length === 1 && /^[\p{Lu}\p{N}]+(_[\p{Lu}\p{N}]+)+$/u.test(raw)) {
    notes.push('This looks like an environment variable: each underscore could stand for "." or "-". Type the dotted property name (or set the prefix) for exact Spring names.');
  }
  vnStatusMsg(notes.join(' '));

  vnRow(vnSpring, 'Canonical (kebab-case)', canonical, 'recommended everywhere');
  vnRow(vnSpring, '.properties', canonical + '=' + shown, 'kebab-case (recommended)');
  if (camel !== canonical) vnRow(vnSpring, '.properties (camelCase)', camel + '=' + shown);
  if (under !== canonical) vnRow(vnSpring, '.properties (underscore)', under + '=' + shown);
  vnRow(vnSpring, 'application.yml', vnYaml(segs, ws => ws.join('-'), yv), 'kebab-case (recommended)');
  if (camel !== canonical) vnRow(vnSpring, 'application.yml (camelCase)', vnYaml(segs, vnCamel, yv));
  vnRow(vnSpring, '@Value', '@Value("${' + canonical + '}")', 'use the canonical name');

  // @ConfigurationProperties: the prefix box, or else everything before the last part
  const cpPrefix = prefixRaw ? prefixSegs : segs.slice(0, -1);
  const cpField = prefixRaw ? nameSegs : segs.slice(-1);
  if (cpPrefix.length && !cpPrefix.some(s => s.idx.length)) {
    const field = cpField[0];
    const type = field.idx.length ? 'List<String>' : cpField.length > 1 ? vnCap(vnCamel(field.words)) : 'String';
    const lines = ['@ConfigurationProperties(prefix = "' + cpPrefix.map(vnKebab).join('.') + '")',
      'public class ' + vnCap(vnCamel(cpPrefix[cpPrefix.length - 1].words)) + 'Properties {',
      '    private ' + type + ' ' + vnCamel(field.words) + ';' + (cpField.length > 1 ? '   // nested: ' + cpField.map(s => vnCamel(s.words) + vnIdx(s)).join('.') : ''),
      '}'];
    vnRow(vnSpring, '@ConfigurationProperties', lines.join('\n'), 'prefix must be canonical');
  }

  vnRow(vnSpring, 'Environment variable', envDoc, "Spring's documented form (dashes removed)");
  if (envLegacy !== envDoc) vnRow(vnSpring, 'Environment variable (alt)', envLegacy, 'dashes as underscores; also binds');
  vnRow(vnSpring, 'Shell', 'export ' + envDoc + '=' + (value === '' ? shown : vnShell(value)));
  vnRow(vnSpring, 'Docker Compose', 'environment:\n  ' + envDoc + ': ' + yv);
  vnRow(vnSpring, 'Kubernetes', 'env:\n  - name: ' + envDoc + '\n    value: ' + (value === '' ? '"<value>"' : JSON.stringify(value)), 'values must be strings');
  vnRow(vnSpring, 'Command-line argument', 'java -jar app.jar ' + arg('--' + canonical + '='));
  vnRow(vnSpring, 'JVM system property', 'java ' + arg('-D' + canonical + '=') + ' -jar app.jar');

  let json;
  if (hasIdx) {
    json = JSON.stringify({ [canonical]: value === '' ? shown : value });
  } else {
    json = JSON.stringify(value === '' ? shown : value);
    for (let i = segs.length - 1; i >= 0; i--) json = '{' + JSON.stringify(segs[i].words.join('-')) + ':' + json + '}';
  }
  vnRow(vnSpring, 'SPRING_APPLICATION_JSON', "SPRING_APPLICATION_JSON='" + json.replace(/'/g, "'\\''") + "'");

  vnSearchRows(segs);
}

// YAML for a property path: nested maps, list items for [n] indexes
function vnYaml(segs, keyFn, yv) {
  const lines = [];
  let indent = '';
  let pending = '';          // "- " to put before the next key when we are inside a list item
  segs.forEach((s, i) => {
    const last = i === segs.length - 1;
    let line = indent + pending + keyFn(s.words) + ':';
    if (pending) indent += '  ';
    pending = '';
    if (!s.idx.length) {
      lines.push(last ? line + ' ' + yv : line);
      indent += '  ';
      return;
    }
    lines.push(line);
    s.idx.forEach((n, k) => {
      if (n !== '0') lines.push(indent + '# list item [' + n + ']: items before it must be listed too');
      if (k < s.idx.length - 1) { lines.push(indent + '-'); indent += '  '; }
    });
    if (last) lines.push(indent + '- ' + yv);
    else pending = '- ';
  });
  return lines.join('\n');
}

// Regex that finds a property in all the spellings a Spring Boot project uses. Between words: an optional
// "-", "_" or "." (base-url, base_url, BASE_URL, baseUrl). List indexes: "[0]", "_0" or ".0". The prefix is
// optional so @ConfigurationProperties fields and nested YAML keys match; get/set/is/with cover accessors.
// ere: POSIX extended syntax for grep -E (plain groups, no \b - use grep -w instead).
function vnPattern(segs, { ere = false, full = false } = {}) {
  const G = ere ? '(' : '(?:';
  const SEP = '[-_.]?';
  const seg = s => s.words.join(SEP) + s.idx.map(i => G + '\\[' + i + '\\]|' + SEP + i + ')').join('');
  const prefix = segs.slice(0, -1).map(seg).join(SEP);
  const last = seg(segs[segs.length - 1]);
  const body = full ? prefix + SEP + last
    : (prefix ? G + prefix + SEP + ')?' : '') + G + 'get|set|is|with)?' + last;
  return ere ? body : '\\b' + body + '\\b';
}

function vnSearchRows(segs) {
  const pat = vnPattern(segs);
  const ere = vnPattern(segs, { ere: true });
  vnRow(vnSearch, 'Regex', pat, 'IntelliJ / VS Code Find in Files: Regex on, Match Case off');
  vnRow(vnSearch, 'Regex (case flag)', '(?i)' + pat, 'Java, ripgrep, PCRE, Python');
  vnRow(vnSearch, 'Java', 'Pattern.compile("' + pat.replace(/\\/g, '\\\\') + '", Pattern.CASE_INSENSITIVE)');
  vnRow(vnSearch, 'JavaScript', '/' + pat + '/gi');
  vnRow(vnSearch, 'ripgrep', "rg -n -i --hidden -g '!.git' '" + pat + "' .", 'respects .gitignore; --hidden includes .env files');
  vnRow(vnSearch, 'grep', "grep -rniwE --exclude-dir={.git,target,build,node_modules} '" + ere + "' .", 'macOS and GNU grep; -w = whole words');
  if (segs.length > 1) {
    const strict = vnPattern(segs, { full: true });
    vnRow(vnSearch, 'Full name only', strict, 'when the last part alone is too common');
    vnRow(vnSearch, 'Full name only (grep)', "grep -rniwE --exclude-dir={.git,target,build,node_modules} '" + vnPattern(segs, { ere: true, full: true }) + "' .");
  }
}

// Collapsible sections: the heading button hides everything else in its card
document.querySelectorAll('#vnTool .vn-toggle').forEach(btn => {
  btn.onclick = () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.closest('.vn-section').classList.toggle('collapsed', !open);
  };
});

vnName.addEventListener('input', runVn);
vnPrefix.addEventListener('input', runVn);
vnValue.addEventListener('input', runVn);
document.getElementById('vnSample').onclick = () => { vnName.value = VN_SAMPLE; vnPrefix.value = ''; runVn(); vnName.focus(); };
document.getElementById('vnClear').onclick = () => { vnName.value = ''; vnPrefix.value = ''; vnValue.value = ''; runVn(); vnName.focus(); };

/* boot with Unix Time Converter */
selectTool('Unix Time Converter');
ta.value = SAMPLE;
