# textFormatter.js: format and convert text

Opens a dialog on the current page for changing the case of text, cleaning it up, encoding and decoding it, and converting Java `.properties` into Spring Boot formats. The selected text on the page, including a selection inside a text box, is copied into the dialog's input when it opens.

[textFormatter.js](textFormatter.js) is the readable source. Minify it to one line starting with `javascript:` and paste that as the bookmark URL.

Based on the Text Formatter from [threatner/browser-bookmarklets](https://github.com/threatner/browser-bookmarklets/blob/master/docs/text-formatter.md), rewritten to fix its bugs and deprecated calls and to add the Spring Boot conversions.

## Buttons

Each button reads the input box and writes the result to the output box. Copy Output copies the result; Clear empties both boxes.

| Group | Buttons |
| --- | --- |
| Text Transformations | UPPERCASE, lowercase, Capitalize Words, Sentence case, camelCase, PascalCase, snake_case, kebab-case, esreveR (reverse), Remove Spaces, Remove Line Breaks, Trim Whitespace |
| Special Formats | URL Encode/Decode, Base64 Encode/Decode, HTML Encode/Decode |
| Java .properties → Spring Boot | → application.yml, → Env Variables, → Command Line, → JVM -D Props, All Spring Formats |

Notes on the text buttons:

- **camelCase, PascalCase, snake_case, kebab-case** split words from any style (`helloWorld`, `hello_world`, `Hello World`) and convert each line separately.
- **Trim Whitespace** trims each line, collapses runs of spaces and keeps line breaks. **Remove Line Breaks** joins everything onto one line.
- **Base64** handles any Unicode text, and Decode also accepts the URL-safe alphabet (`-`, `_`) and input with whitespace.
- **HTML Decode** decodes once, so `&amp;lt;` becomes `&lt;`, and it understands numeric entities such as `&#x1F600;`.
- The line under the buttons shows characters, words, lines and sentences for the input, or for the output after a transformation.

## Spring Boot conversions

Paste Java `.properties` lines. The parser follows Java's rules: `#` and `!` comments, `=`, `:` or a space as the separator, lines continued with a trailing `\`, and escapes such as `é`.

| Button | Example output for `spring.datasource.hikari.maximum-pool-size=10` |
| --- | --- |
| → application.yml | nested YAML: `spring:` / `datasource:` / `hikari:` / `maximum-pool-size: 10` |
| → Env Variables | `SPRING_DATASOURCE_HIKARI_MAXIMUMPOOLSIZE=10` |
| → Command Line | `java -jar app.jar \` then `--spring.datasource.hikari.maximum-pool-size=10` |
| → JVM -D Props | `java \`, `-Dspring.datasource.hikari.maximum-pool-size=10 \`, `-jar app.jar` |
| All Spring Formats | all four, one after another |

- **YAML:** `list[0]` keys become YAML lists, and `map[x.y]` keys become `"[x.y]"`, Spring's bracket notation for keys that contain dots. Values that YAML would otherwise change are quoted: `1.10` would become the number 1.1, `010` would become 8, and `yes` or `on` would become `true`.
- **Clashing keys:** if a key can't be nested, such as `a=1` together with `a.b=2`, it is listed as a `# Not converted` comment at the top instead of being dropped silently.
- **Environment variables:** follow Spring's rule, which replaces dots with underscores, removes dashes and uppercases. `list[0]` becomes `LIST_0`.
- **Shell quoting:** command-line and environment-variable values are single-quoted where a shell needs it, including keys with `[` and `]`.

## Using the dialog

- Esc or ✕ closes it. Running the bookmarklet again replaces the open dialog.
- The dialog has its own isolated styles, so the page's CSS doesn't change it. Typing in it doesn't trigger the site's keyboard shortcuts.
- **Clipboard blocked:** Copy Output selects the result and the button reads "Press ⌘C / Ctrl+C".

## Limitations

- A site's keyboard shortcuts can still fire if the site listens for keys on `window` in the capture phase and registered that listener before the dialog opened. That's uncommon.
- Sentence case can't tell abbreviations from sentence ends: "e.g. this" becomes "E.g. This".
- Some sites block bookmarklets entirely.
