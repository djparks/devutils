# appValue.js: copy a storage value

Copies one value from the current page's `localStorage` (or `sessionStorage`) to the clipboard, for example an auth token you would otherwise dig out of DevTools under **Application > Storage**.

## Install

Create a bookmark and paste the whole contents of [appValue.js](appValue.js) (one line, starting `javascript:`) as its URL.

## Configure

Edit the start of the line before saving the bookmark:

```js
const KEY='authToken',STORE=localStorage;
```

- `KEY`: the storage key to copy.
- `STORE`: `localStorage` or `sessionStorage`.

Inside the quotes, write `\'` for a `'` and `\\` for a `\`. Write `%` as `%25`, because Chrome URL-decodes a bookmark before running it.

## What it does

- **Key found:** copies the value and shows a blue "Copied "authToken" ✓" toast.
- **Key missing:** shows a red "Key "authToken" not found" toast and copies nothing.
- **Clipboard blocked** (for example on a plain `http:` page): shows the value pre-selected in a small dialog with "Press ⌘C / Ctrl+C". The dialog closes when you copy, press Esc, or click outside it.

## Variations

Replace `const v=STORE.getItem(KEY);` with one of these. Keep the result `null` when nothing is found, so the "not found" toast still works.

**One field of a JSON value:**

```js
const v=JSON.parse(STORE.getItem(KEY)??'null')?.user?.id??null;
```

**A cookie** (only cookies that aren't `HttpOnly`):

```js
const v=document.cookie.split('; ').find(c=>c.startsWith(KEY+'='))?.slice(KEY.length+1)??null;
```

**The whole store as JSON** (`KEY` is then only the name shown in the toast):

```js
const v=JSON.stringify(Object.fromEntries(Object.entries(STORE)),null,2);
```

**First key containing some text** (when key names include random IDs):

```js
const k=Object.keys(STORE).find(k=>k.includes(KEY));const v=k===undefined?null:STORE.getItem(k);
```

## Limitations

- **Same origin only.** It reads the storage of the page you're on, not of iframes or other sites.
- **Not reachable:** `HttpOnly` cookies and IndexedDB.
- **Some sites block bookmarklets.** The DevTools console still works there.
- **Sensitive values.** Clipboard managers and macOS Universal Clipboard keep and sync what you copy. Clear the clipboard after pasting a token.
