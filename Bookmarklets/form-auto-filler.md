# form-auto-filler.js: fill forms with test data

Fills the text fields on the current page with made-up test data, so you don't have to type a name, email, address and so on every time you test a form. It never submits the form.

Based on the Form Auto-Filler from [threatner/browser-bookmarklets](https://github.com/threatner/browser-bookmarklets/blob/master/bookmarklets/form-auto-filler.js), rewritten so the data can't reach real people and the field detection is more accurate. [form-auto-filler.js](form-auto-filler.js) is the readable source; minify it to one line starting with `javascript:` and paste that as the bookmark URL.

## Use it only on test sites

It fills **every** field it recognises, including passwords (`TestPass123!`), on whatever page you run it on. On a real site you may end up saving fake details to your account, or your password manager may offer to save `TestPass123!`. It also fills hidden "honeypot" fields, which can make a site's bot detection reject the form.

## The test data

A new random person is generated each time. Every value is fake, and the email, phone and website values are in ranges reserved for testing, so a form that sends email or texts can't reach anyone:

| Field | Example | Why it's safe |
| --- | --- | --- |
| Email | `taylor.moore@example.org` | `example.com`, `.org` and `.net` are reserved for documentation and testing (RFC 2606) |
| Phone | `+1-415-555-0123` | 555-0100 to 555-0199 is reserved for fictional use |
| Website | `https://codeworks.example.com/` | reserved domain |
| Password | `TestPass123!` | fixed |

It also fills first, middle, last and full name, username, company, street address, city, country (Mexico, India or Canada), a 5-digit ZIP code, age, and a date of birth that matches the age.

## How fields are recognised

For each field it checks, in this order:

1. **The field type:** `password`, `email`, `tel` and `date` decide on their own.
2. **The page's `autocomplete` attribute**, such as `given-name` or `postal-code`. This is the page author's own statement of what the field is for.
3. **Words in the field's name, id, placeholder, `aria-label` and label text.** `billingFirstName`, `first_name` and "First name" all count as "first name". Whole words are matched, so "message" isn't taken for "age".

Fields it doesn't recognise, disabled fields and read-only fields are left alone. Each filled field flashes green for 2 seconds, and a notice says how many were filled.

## What it fills

- **Fields:** text, email, tel, password, url, number, search and date inputs, inputs with no type, and textareas. Number fields get digits only.
- **Country dropdowns:** a `<select>` for a country is set by country name or by code (`MX`/`MEX`, `IN`/`IND`, `CA`/`CAN`), checked against each option's text and value. If the list doesn't offer the generated country, another of the three is used; if it has none of them, it's left alone.
- **Where:** the page, open shadow roots, and iframes from the same origin. Cross-origin iframes are skipped.
- **Frameworks:** values are set the way React and similar frameworks notice, followed by `input`, `change`, `blur` and `focusout` events, so the app's state and validation update.

## Limitations

- It doesn't fill `<select>` dropdowns other than country, checkboxes or radio buttons.
- Every field gets the same generated person; run it again for a new one.
