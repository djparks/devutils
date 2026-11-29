# Bookmarklets

Small tools that run on the page you're viewing when you click a bookmark. Each one is a `.js` file. Its `.md` file explains what it does and how to set it up.

| Bookmarklet | What it does |
| --- | --- |
| [appValue](appValue.md) | Copies one `localStorage` or `sessionStorage` value, such as an auth token |
| [navigatorUseragent](navigatorUseragent.md) | Copies the browser's user agent string |
| [valueCopy](valueCopy.md) | Copies a fixed value that you set in the bookmark |
| [textFormatter](textFormatter.md) | Changes text case, encodes and decodes, converts Java `.properties` to Spring Boot formats |
| [local-storage-manager](local-storage-manager.md) | Views, searches, edits, exports and clears page storage |
| [form-auto-filler](form-auto-filler.md) | Fills form fields with safe fake test data (test sites only) |

## Installing a bookmarklet in Chrome

A bookmark URL has to be a single line that starts with `javascript:`. [appValue.js](appValue.js), [navigatorUseragent.js](navigatorUseragent.js) and [valueCopy.js](valueCopy.js) are already in that form. [textFormatter.js](textFormatter.js), [local-storage-manager.js](local-storage-manager.js) and [form-auto-filler.js](form-auto-filler.js) are readable multi-line sources, so minify them to one line first.

1. Show the bookmarks bar with ⌘⇧B (Mac) or Ctrl+Shift+B (Windows/Linux).
2. Right-click the bookmarks bar and choose **Add page…**.
3. Enter a name, paste the whole one-line `javascript:…` code into **URL**, and click **Save**.
4. Open any normal web page and click the bookmark.

Bookmarklets don't run on `chrome://` pages, the New Tab page or the Chrome Web Store. Some sites block them.

When editing a bookmarklet's code, write a literal `%` as `%25`. Chrome URL-decodes a bookmark before running it, so `%` followed by two hex digits would turn into a different character.

## Sharing bookmarklets in Chrome

### Share a single bookmarklet

Send the one-line code (or its `.js` file). The other person installs it as above. To copy an installed one, right-click it, choose **Edit…**, and copy the **URL** field.

### Create a file from an existing bookmark folder

Chrome's **Export bookmarks** always saves *all* your bookmarks, including private ones. To share only one folder, such as a folder of bookmarklets, use one of these methods.

#### Option A: the export-bookmark-folder.py script (recommended)

[export-bookmark-folder.py](export-bookmark-folder.py) reads Chrome's own bookmarks file without changing it. It writes a standard bookmarks HTML file that contains only the folder you name and its subfolders. It needs Python 3 and nothing else.

```sh
cd Bookmarklets

# 1. List your folders with their full paths
python3 export-bookmark-folder.py --list

# 2. Export one folder, by name or by full path if the name is used more than once
python3 export-bookmark-folder.py "Bookmarklets"
python3 export-bookmark-folder.py "Bookmarks bar/Dev/Bookmarklets" -o my-bookmarklets.html
```

- By default it reads the Chrome profile named `Default`.
- **Another profile:** point `--bookmarks` at that profile's file, such as `".../Chrome/Profile 1/Bookmarks"`. The profile's folder is shown as **Profile Path** on `chrome://version`.

| OS | Default bookmarks file |
| --- | --- |
| macOS | `~/Library/Application Support/Google/Chrome/Default/Bookmarks` |
| Windows | `%LOCALAPPDATA%\Google\Chrome\User Data\Default\Bookmarks` |
| Linux | `~/.config/google-chrome/Default/Bookmarks` |

It's safe to run while Chrome is open. If you added a bookmark in the last few seconds, wait a moment so Chrome saves it to disk first.

#### Option B: export everything, then trim the file by hand

1. Open the Bookmark Manager with ⌘⌥B (Mac) or Ctrl+Shift+O (Windows/Linux).
2. Click the **⋮** menu at the top right and choose **Export bookmarks**. Save the HTML file.
3. Open the file in a text editor. Find the folder's line, `<DT><H3 …>Folder name</H3>`.
4. Keep that line, the `<DL><p>` after it, and everything up to the matching `</DL><p>`. Delete every other bookmark and folder between the file's outer `<DL><p>` and `</DL><p>`. Leave the header lines (`<!DOCTYPE …>` through `<H1>`) in place.
5. Save the file. Before sending it, open it in a browser to check that only the folder you meant is listed.

For more ways to share, such as using a separate Chrome profile or an extension that keeps a shared folder in sync, see [ShareBookmarkets.md](ShareBookmarkets.md).

### Importing a shared file

1. In Chrome, open **⋮ > Bookmarks and lists > Import bookmarks and settings**.
2. Choose **Bookmarks HTML File**, click **Choose file**, and select the file.
3. Chrome adds the bookmarks in a folder named **Imported**, either on the bookmarks bar or under **Other bookmarks**. Drag them wherever you want.

The same file also imports into Edge, Firefox, Safari and Brave.

### Before installing bookmarklets from someone else

A bookmarklet runs with full access to the page you click it on. It can read what's on the page, the site's storage and any cookies that aren't `HttpOnly`, and it can act as you on that site. Read the code before installing one. Treat any of these with suspicion: `fetch`, `XMLHttpRequest`, `navigator.sendBeacon`, `new Image().src`, `eval`, or a URL that loads another script.

## References

- [Form Autofiller and other useful Bookmarklets](https://github.com/threatner/browser-bookmarklets/blob/master/bookmarklets/form-auto-filler.js)
- [Storage Manager](https://github.com/threatner/browser-bookmarklets/blob/master/bookmarklets/local-storage-manager.js)
- [Text Formatter including camel-case, etc](https://github.com/threatner/browser-bookmarklets/blob/master/docs/text-formatter.md)
