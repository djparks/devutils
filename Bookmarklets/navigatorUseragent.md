# navigatorUseragent.js: copy the browser's user agent

Copies `navigator.userAgent` to the clipboard, which is handy for bug reports and for checking what a site sees.

## Install

Create a bookmark and paste the whole contents of [navigatorUseragent.js](navigatorUseragent.js) (one line, starting `javascript:`) as its URL. There is nothing to configure.

## What it does

- Copies the user agent string and shows a "User agent copied ✓" toast.
- **Clipboard blocked** (for example on a plain `http:` page): shows the string pre-selected in a small dialog with "Press ⌘C / Ctrl+C". The dialog closes when you copy, press Esc, or click outside it.

## Limitations

- **Chrome reduces the user agent.** The minor version, OS version and device model are frozen to generic values, so the string may not tell you the exact build. For full details, run this in the DevTools console:

  ```js
  await navigator.userAgentData.getHighEntropyValues(['fullVersionList', 'platformVersion', 'model', 'architecture'])
  ```

  For the exact version you can also open `chrome://version`.
- It reports the browser the bookmarklet runs in, including any user agent override set in DevTools.
