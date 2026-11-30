# appValue.js: copy a storage value

Copies one value from the current page's `localStorage` (or `sessionStorage`) to the clipboard, for example an auth token you would otherwise dig out of DevTools under **Application > Storage**.

## Install

Create a bookmark and paste the whole contents of [appValue.js](appValue.js) (one line, starting `javascript:`) as its URL.

## Configure

Edit the start of the line before saving the bookmark:

```js
const KEY='authToken',STORE=localStorage;
```

- `KEY`: the storage key to copy. `{origin}` in it is replaced with the current page's origin when the bookmarklet runs, such as `https://myapp.com`.
- `STORE`: `localStorage` or `sessionStorage`.

### Keys that include the app's URL

Some apps store values under a key that contains their own URL, such as `https://myapp.com/thekey`. The host changes per environment, so put `{origin}` where the URL goes and one bookmark works in every environment:

```js
const KEY='{origin}/thekey',STORE=sessionStorage;
```

| Page you click it on | Key it reads |
| --- | --- |
| `https://myapp-dev.example.com/orders` | `https://myapp-dev.example.com/thekey` |
| `https://myapp.example.com/` | `https://myapp.example.com/thekey` |
| `http://localhost:8080/home` | `http://localhost:8080/thekey` |

`{origin}` is the scheme, host and port only, with no path and no trailing `/`. If the stored key contains more, such as a context path, write it out: `'{origin}/myapp/thekey'`. The toast shows the full key it looked for, so a "not found" message tells you exactly what to compare against DevTools.

DevTools lists storage as **Session Storage > https://myapp.com**, with the keys in a table. If the **Key** column shows only `thekey`, the URL is the folder, not part of the key: use `KEY='thekey'`. The bookmarklet always reads the storage of the page you're on, so it already follows the environment.

Inside the quotes, write `\'` for a `'` and `\\` for a `\`. Write `%` as `%25`, because Chrome URL-decodes a bookmark before running it.

## What it does

- **Key found:** copies the value and shows a blue "Copied "authToken" ✓" toast (with `{origin}` filled in).
- **Quoted value:** many apps save strings with `JSON.stringify`, so the stored value is `"abc123"`. Surrounding double quotes are removed and escapes such as `\"` are decoded, so `abc123` is copied. Objects, arrays and unquoted values are copied unchanged.
- **Key missing:** shows a red "Key "authToken" not found" toast and copies nothing.
- **Clipboard blocked** (for example on a plain `http:` page): shows the value pre-selected in a small dialog with "Press ⌘C / Ctrl+C". The dialog closes when you copy, press Esc, or click outside it.

## Variations

Replace `let v=STORE.getItem(K);` with one of these. `K` is `KEY` with `{origin}` filled in. Keep the result `null` when nothing is found, so the "not found" toast still works.

**One field of a JSON value:**

```js
let v=JSON.parse(STORE.getItem(K)??'null')?.user?.id??null;
```

**A cookie** (only cookies that aren't `HttpOnly`):

```js
let v=document.cookie.split('; ').find(c=>c.startsWith(K+'='))?.slice(K.length+1)??null;
```

**The whole store as JSON** (`KEY` is then only the name shown in the toast):

```js
let v=JSON.stringify(Object.fromEntries(Object.entries(STORE)),null,2);
```

**First key containing some text** (when key names include random IDs):

```js
const k=Object.keys(STORE).find(k=>k.includes(K));let v=k===undefined?null:STORE.getItem(k);
```

## Limitations

- **Same origin only.** It reads the storage of the page you're on, not of iframes or other sites.
- **Not reachable:** `HttpOnly` cookies and IndexedDB.
- **Some sites block bookmarklets.** The DevTools console still works there.
- **Sensitive values.** Clipboard managers and macOS Universal Clipboard keep and sync what you copy. Clear the clipboard after pasting a token.
