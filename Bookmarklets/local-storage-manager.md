# local-storage-manager.js: view and edit page storage

Opens a panel for browsing, searching, editing, exporting and clearing the current page's `localStorage` and `sessionStorage`, without opening DevTools.

Based on the Storage Manager from [threatner/browser-bookmarklets](https://github.com/threatner/browser-bookmarklets/blob/master/bookmarklets/local-storage-manager.js), rewritten to fix a markup-injection bug and several others. [local-storage-manager.js](local-storage-manager.js) is the readable source; minify it to one line starting with `javascript:` and paste that as the bookmark URL.

## Features

- **Tabs:** switch between `localStorage` and `sessionStorage`.
- **Search:** filters entries by key or value as you type.
- **Summary:** number of items, number matching the search, and approximate size. Size is counted at about 2 bytes per character, which is how browsers measure the roughly 5 MB per-site limit.
- **Per entry:** the key, the value (the first 1,000 characters), its size, and Edit, Copy Value and Delete buttons.
- **Toolbar:** Add Item, Copy JSON (the whole store as one JSON object), Clear Store and Close.
- **Closing:** Close, Esc, clicking outside the panel, or running the bookmarklet again.

## Behaviour details

- **Keys and values are shown as plain text.** A key or value containing HTML or quotes is displayed as text and can't inject markup into the panel. Each row's buttons act on exactly the key shown.
- **Edit, Delete and Clear Store change the site's real data immediately.** Delete and Clear Store ask for confirmation first. Neither can be undone, and clearing can sign you out of the site.
- **Storage blocked:** if the browser blocks a store, for example in a sandboxed frame or when site data is blocked, the panel still opens and says that store can't be read.
- **Clipboard blocked:** Copy Value or Copy JSON shows the text selected in the panel and asks you to press ⌘C / Ctrl+C.
- The panel has its own isolated styles, so the page's CSS doesn't change it. Typing in the search box doesn't trigger the site's keyboard shortcuts.

## Limitations and cautions

- **Top page only.** It shows the storage of the page you're on, not of iframes from other origins. Cookies and IndexedDB aren't shown.
- **Secrets.** Storage often holds auth tokens. Copy JSON puts all of them on the clipboard, where clipboard managers and macOS Universal Clipboard keep them.
- Edit and Add use the browser's `prompt` dialog, which is awkward for long or multi-line values.
