# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

DevUtils is a browser-based set of small developer tools (Unix time, JWT, Base64, URL, YAML/JSON/Properties, hashes, chmod, cron, SAML, JSON Path, text diff, VS Code workspace colors, and others), styled like a macOS desktop window with a sidebar.

It is plain HTML, CSS and JavaScript with **no build step, no package manager, no dependencies and no tests**. To run it, open `DevUtils.html` in a browser. Everything runs on the client, and nothing is fetched at runtime.

## Files

- `DevUtils.html`: the app shell (titlebar, sidebar, `<main>`) plus the markup for **every** tool view. The views are sibling `<div id="xxTool">` elements, and all except the Unix tool start with `style="display:none"`.
- `DevUtils.js`: all the logic, about 4.7k lines, loaded by a single `<script>` at the end of the body. Top-level code runs as soon as the script loads and looks elements up by id directly, so element ids in the HTML and JS must stay in sync.
- `DevUtils.css`: one dark theme driven by CSS custom properties in `:root` (`--accent`, `--panel-bg`, `--green`, and so on). Use these variables rather than hard-coded colors.
- `application.png`: the favicon (Flaticon attribution is in the footer).
- `SplunkLinks.html` / `.css` / `.js`: a separate standalone page, not part of the DevUtils sidebar. It lists Splunk search links by environment and project, plus predefined queries.
  - **Configuration stays inline in the HTML:** the `<script>` defines the constants `SPLUNK_URL`, `EARLIEST`/`LATEST`, `ENVIRONMENTS`, `PROJECTS` (each with an `envs` list of where it's available), `FILTER_QUERY` and `PREDEFINED`. It must load before `SplunkLinks.js`, which reads those constants as globals.
  - `Bookmarks.html` / `.js` follow the same pattern. The `BOOKMARKS` array (`{ title, url }`) is inline in the HTML and the logic is in `Bookmarks.js`. `Bookmarks.css` is self-contained: it repeats the shared palette and base styles from `SplunkLinks.css`, so a look change meant for both pages has to be made in both files.
  - **The help text is also in the HTML,** as markdown in `<script type="text/markdown" id="helpMarkdown">`. There is no separate .md file. `mdRender` in `SplunkLinks.js` supports only what that text uses: headings, paragraphs, `-` lists, code fences, pipe tables, `` `code` ``, `**bold**` and http(s) links.

## Architecture of DevUtils.js

The file is split into sections by `/* ---------------- Tool Name ---------------- */` banners, with `/* --- subsection --- */` inside larger tools. Search for a banner to find a tool.

- **Sidebar and routing (top of file):** `TOOLS` is an array of `[icon, name]` pairs. `renderNav(filter)` builds the sidebar and does a case-insensitive name search (⌘/ or Ctrl+/ focuses the search box). `selectTool(name)` hides every tool view, shows the matching one with `display:flex`, and calls that tool's `runXx()` to refresh its output. Unmatched names fall back to the `otherTool` placeholder.
- **Shared helpers** (in the `helpers` section): `esc` for HTML-escaping, `pad`, day and month name arrays, and `copyText`. Any `.btn-copy` button with `data-copy-target="<id>"` copies that element's `.value` automatically.
- **Per-tool pattern:** each tool has a short id prefix (`jwt`, `url`, `b64`, `cv`, `nb`, `dc`, `hg`, `cm`, `ms`, `cr`, `sb`, `jp`, `td`, `vc`, `js`, `vn`, …), used for its DOM ids, JS constants and functions, and CSS classes. Each tool caches its elements in `const`s, defines a `runXx()` that recomputes all output from the current inputs, and connects `input` listeners to it. Outputs update live as you type; there is no submit step.
- **Algorithms are hand-written, not imported:** a YAML parser and dumper, a Java `.properties` parser and serializer, a cron parser with English descriptions and next-run times, a DER/X.509 decoder for SAML, a text diff, a JavaScript tokenizer/formatter/minifier (`jsLex`, `jsFormat`, `jsMinify`; `jsJoinable` decides which line breaks automatic semicolon insertion depends on, and `jsSameTokens` re-lexes the output to confirm no tokens changed), and MD2/MD4/MD5/SHA-1/SHA-2 (between the `HASH-ALGOS-BEGIN` and `HASH-ALGOS-END` markers). Browser APIs are used only where needed: `crypto.subtle` for JWT HMAC verification, and `DecompressionStream` for inflating SAML.
- Many tools also have a "Sample" button with a sample constant (`SAMPLE`, `URL_SAMPLE`, `CV_SAMPLE_YAML`, …).

## Adding a new tool

You have to change all three files:

1. Add `[icon, 'Name']` to `TOOLS`.
2. Add a `<div class="url-tool …" id="xxTool" style="display:none">` view in `DevUtils.html`, reusing the existing layout classes (`toolbar`, `url-pane`, `side-by-side`, `nb-tool`, `dc-card`).
3. In `selectTool`, look up the element, add it to the hide list, and add an `else if` branch that shows it and calls `runXx()`.
4. Add a new banner section at the end of `DevUtils.js`, and any styles in `DevUtils.css`.

## Screen implementation rules (from `.junie/guidelines.md`)

- Do not add a "Clipboard" (paste-from-clipboard) button to any tool screen, even if a reference screenshot shows one.
- Do not add a "Settings" or gear button to any tool screen. If a screen needs options, show them as a visible control, such as a dropdown.
- Do not add CSS or JS for these omitted controls (for example, `navigator.clipboard.readText()` handlers). Copy-to-clipboard buttons are fine.
