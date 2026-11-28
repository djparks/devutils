# There are possible issues when trying to copy an Application Value

This bookmarklet reads a `localStorage` key and copies its value to your clipboard. Change the `KEY` value to fit your needs.

## Bookmarklet code (one line, paste as the bookmark URL)

```js
javascript:(async()=>{const KEY='authToken',STORE=localStorage;const v=STORE.getItem(KEY);const toast=(m,ok=true)=>{const d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;top:16px;right:16px;z-index:2147483647;color:#fff;padding:10px 16px;border-radius:8px;font:14px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3);background:'+(ok?'#1a73e8':'#d93025');document.body.appendChild(d);setTimeout(()=>d.remove(),2500)};if(v===null){toast('Key "'+KEY+'" not found',false);return}try{await navigator.clipboard.writeText(v)}catch(e){const t=document.createElement('textarea');t.value=v;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}toast('Copied "'+KEY+'" ✓')})();
```

## Readable version

```js
(async () => {
  // ---- Edit these ----
  const KEY = 'authToken';      // the key name shown in Application > Storage
  const STORE = localStorage;   // or sessionStorage
  // --------------------

  const toast = (msg, ok = true) => {
    const d = document.createElement('div');
    d.textContent = msg;
    d.style.cssText = `
      position:fixed; top:16px; right:16px; z-index:2147483647;
      color:#fff; padding:10px 16px; border-radius:8px;
      font:14px system-ui,sans-serif; box-shadow:0 2px 8px rgba(0,0,0,.3);
      background:${ok ? '#1a73e8' : '#d93025'};
    `;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 2500);
  };

  const value = STORE.getItem(KEY);
  if (value === null) {
    toast(`Key "${KEY}" not found`, false);
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
  } catch (e) {
    const t = document.createElement('textarea');
    t.value = value;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(t);
    t.select();
    document.execCommand('copy');
    t.remove();
  }

  toast(`Copied "${KEY}" ✓`);
})();
```

## Variations to swap in

**Nested JSON value.** If the stored value is a JSON object and you want one field:

```js
const value = JSON.parse(STORE.getItem(KEY))?.user?.id;
```

**Cookie.** This only works for cookies that aren't `HttpOnly`:

```js
const value = document.cookie.split('; ')
  .find(c => c.startsWith('sessionId='))?.split('=') [developer.chrome](https://developer.chrome.com/docs/devtools/console/reference);
```

**Whole storage as JSON:**

```js
const value = JSON.stringify(Object.fromEntries(Object.entries(STORE)), null, 2);
```

**Partial key match.** This helps when key names include random IDs:

```js
const k = Object.keys(STORE).find(k => k.includes('token'));
const value = STORE.getItem(k);
```

## Limitations

- **Same origin only.** The bookmarklet reads the storage of the page you're on. It can't read another site's storage.
- **Not available:** `HttpOnly` cookies, and IndexedDB without extra async code. IndexedDB needs its own `indexedDB.open(...)` logic.
- **Iframes.** Storage inside an iframe belongs to the iframe's origin, so the bookmarklet won't see it from the top page.
- **Strict CSP.** Some sites block bookmarklets. If it fails, the console in DevTools still works.
- **Sensitive values.** Auth tokens on your clipboard can be read by other apps or clipboard history, so clear it when you're done.