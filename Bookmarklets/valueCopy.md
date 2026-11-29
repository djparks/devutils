# valueCopy.js: copy a fixed value

Copies one constant value to the clipboard from any page. Useful for text you paste often, such as a test account name, a ticket prefix or a standard reply.

## Install

1. Open [valueCopy.js](valueCopy.js) and copy the whole line (it starts with `javascript:`).
2. Change the value at the start (see below).
3. Create a bookmark and paste the line as its URL. Make one bookmark per value.

## Configure

```js
javascript:(async()=>{const VALUE='Replace this with the value to copy';…
```

Replace the text between the quotes:

- Write `\'` for a `'` and `\\` for a `\`.
- Write `\n` for a line break, because the bookmarklet has to stay on one line.
- Write `%` as `%25`, because Chrome URL-decodes a bookmark before running it.

## What it does

- Copies the value and shows a "Value copied ✓" toast.
- **Clipboard blocked** (for example on a plain `http:` page): shows the value pre-selected in a small dialog with "Press ⌘C / Ctrl+C". The dialog closes when you copy, press Esc, or click outside it.

## Don't store secrets in it

The value is saved as plain text in your bookmarks. It syncs to your Google account, appears in any bookmarks export, and is visible to anyone you share the bookmark with. Don't put passwords, API keys or tokens in `VALUE`.
