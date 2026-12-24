// Form Auto-Filler Bookmarklet
// Fills form fields with test data, including fields in same-origin iframes and open shadow roots.
// It never submits the form.
//
// The data is deliberately fake: emails and websites use the reserved example.com/.org/.net domains
// (RFC 2606), and phone numbers are in the 555-0100..0199 range reserved for fiction. That way a form
// that sends email or texts cannot reach a real person.

javascript:(function () {
  const testData = {
    firstNames: ['Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Jamie', 'Riley', 'Avery', 'Quinn', 'Cameron'],
    lastNames: ['Smith', 'Johnson', 'Brown', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor', 'Anderson', 'Thomas'],
    companies: ['TechCorp', 'DataSoft', 'CloudInc', 'DevSolutions', 'CodeWorks', 'WebTech', 'AppForge', 'DigitalHub'],
    domains: ['example.com', 'example.org', 'example.net'],
    streets: ['Main St', 'Oak Ave', 'Park Rd', 'First St', 'Second Ave', 'Elm St', 'Pine Rd', 'Cedar Ave'],
    cities: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'],
    countries: [
      { name: 'Mexico', codes: ['MX', 'MEX'] },
      { name: 'India', codes: ['IN', 'IND'] },
      { name: 'Canada', codes: ['CA', 'CAN'] }
    ]
  };

  const pick = array => array[Math.floor(Math.random() * array.length)];
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pad = (n, width) => String(n).padStart(width, '0');

  function generateData() {
    const firstName = pick(testData.firstNames);
    const lastName = pick(testData.lastNames);
    const company = pick(testData.companies);
    const age = randInt(18, 67);
    const birth = new Date(new Date().getFullYear() - age, randInt(0, 11), randInt(1, 28));
    return {
      firstName,
      middleName: pick(testData.firstNames.filter(name => name !== firstName)),
      lastName,
      fullName: firstName + ' ' + lastName,
      email: firstName.toLowerCase() + '.' + lastName.toLowerCase() + '@' + pick(testData.domains),
      phone: '+1-' + randInt(200, 999) + '-555-01' + pad(randInt(0, 99), 2),
      company,
      address: randInt(1, 9999) + ' ' + pick(testData.streets),
      city: pick(testData.cities),
      country: pick(testData.countries).name,
      zipCode: String(randInt(10000, 99999)),
      age: String(age),
      birthDate: birth.getFullYear() + '-' + pad(birth.getMonth() + 1, 2) + '-' + pad(birth.getDate(), 2),
      website: 'https://' + company.toLowerCase() + '.example.com/',
      username: firstName.toLowerCase() + randInt(1, 999),
      password: 'TestPass123!'
    };
  }

  /* ---------- classification ---------- */

  // The autocomplete attribute is the page author's own statement of what a field is, so it wins.
  const AUTOCOMPLETE = {
    'given-name': 'firstName', 'additional-name': 'middleName', 'family-name': 'lastName', name: 'fullName',
    email: 'email', tel: 'phone', 'tel-national': 'phone', username: 'username',
    'new-password': 'password', 'current-password': 'password', organization: 'company',
    'street-address': 'address', 'address-line1': 'address', 'address-level2': 'city',
    country: 'country', 'country-name': 'country', 'postal-code': 'zipCode', url: 'website', bday: 'birthDate'
  };

  // Checked in order; the first match wins. Patterns run on words (see words()), so "age" does not
  // match "message".
  const RULES = [
    ['email', /\be ?mail\b/],
    ['phone', /\b(phone|mobile|cell|tel|telephone)\b/],
    ['firstName', /\b(first ?name|given ?name|fname|forename)\b/],
    ['middleName', /\b(middle ?name|mname)\b/],
    ['lastName', /\b(last ?name|family ?name|surname|lname)\b/],
    ['country', /\bcountry(name)?\b(?! ?code)/],
    // Only used for dropdowns: a "country code" text box may want a dialling code, so it is left blank.
    ['countryCode', /\bcountry ?code\b/],
    ['username', /\b(user ?name|user ?id|login|user)\b/],
    ['company', /\b(company|organi[sz]ation|employer|business)\b/],
    ['fullName', /\b(full ?name|your name|name)\b/],
    ['zipCode', /\b(zip|zip ?code|postal|post ?code|postcode)\b/],
    ['city', /\b(city|town)\b/],
    ['address', /\b(address|street|addr|address line ?1)\b/],
    ['birthDate', /\b(birth ?date|date of birth|dob|birthday)\b/],
    ['age', /\bage\b/],
    ['website', /\b(website|web ?site|url|homepage)\b/]
  ];

  // "billingFirstName" / "first_name" / "First-Name" -> "billing first name"
  const words = s => String(s || '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  function labelText(el) {
    const parts = [];
    if (el.labels) for (const label of el.labels) parts.push(label.textContent);
    const ids = (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
    const root = el.getRootNode();
    for (const id of ids) {
      const ref = root.getElementById ? root.getElementById(id) : null;
      if (ref) parts.push(ref.textContent);
    }
    if (!parts.length) {
      const prev = el.previousElementSibling;
      if (prev && (prev.tagName === 'LABEL' || prev.tagName === 'SPAN')) parts.push(prev.textContent);
    }
    return parts.join(' ');
  }

  function identifyFieldType(el) {
    const type = (el.type || '').toLowerCase();
    if (type === 'password') return 'password';
    if (type === 'email') return 'email';
    if (type === 'tel') return 'phone';
    if (type === 'date') return 'birthDate';

    const tokens = (el.getAttribute('autocomplete') || '').toLowerCase().split(/\s+/);
    for (const t of tokens) if (AUTOCOMPLETE[t]) return AUTOCOMPLETE[t];

    const combined = ' ' + [el.name, el.id, el.placeholder, el.getAttribute('aria-label'), labelText(el)].map(words).join(' ') + ' ';
    for (const [field, re] of RULES) if (re.test(combined)) return field;
    if (type === 'url') return 'website';
    return 'text';
  }

  /* ---------- finding fields (document, same-origin iframes, open shadow roots) ---------- */
  const FIELD_SELECTOR = [
    'input[type="text"]', 'input[type="email"]', 'input[type="tel"]', 'input[type="password"]', 'input[type="url"]',
    'input[type="number"]', 'input[type="search"]', 'input[type="date"]', 'input:not([type])', 'textarea',
    'select:not([multiple])'
  ].join(',');

  function collectFields(root, out) {
    out.push(...root.querySelectorAll(FIELD_SELECTOR));
    for (const el of root.querySelectorAll('*')) {
      if (el.shadowRoot) collectFields(el.shadowRoot, out);
      if (el.tagName === 'IFRAME' || el.tagName === 'FRAME') {
        let doc = null;
        try { doc = el.contentDocument; } catch (e) { /* cross-origin frame: not accessible */ }
        if (doc && doc.documentElement) collectFields(doc, out);
      }
    }
    return out;
  }

  /* ---------- filling ---------- */

  // React (and similar) replace the element's own `value` property to track changes. Setting the
  // value through the prototype's native setter, then dispatching `input`, makes the framework see
  // the change and update its state.
  function setNativeValue(el, value) {
    let proto = Object.getPrototypeOf(el);
    let desc;
    while (proto && !(desc = Object.getOwnPropertyDescriptor(proto, 'value'))) proto = Object.getPrototypeOf(proto);
    if (desc && desc.set) desc.set.call(el, value); else el.value = value;
  }

  function fillField(el, value) {
    if (value === undefined || value === null || value === '') return false;
    if ((el.type || '').toLowerCase() === 'number') value = String(value).replace(/\D/g, '');
    if (value === '') return false;
    setNativeValue(el, value);
    notifyChange(el);
    return el.value !== '';
  }

  // Finds a country's option by name ("Mexico"), then by code ("MX", "MEX"), then by a name inside
  // longer text ("Mexico (MX)"). Both the option's text and its value are checked.
  function findCountryOption(options, country) {
    const name = words(country.name);
    const matchers = [
      s => words(s) === name,
      s => country.codes.includes(s.trim().toUpperCase()),
      s => (' ' + words(s) + ' ').includes(' ' + name + ' ')
    ];
    for (const matches of matchers) {
      const option = options.find(o => matches(o.text) || matches(o.value));
      if (option) return option;
    }
    return null;
  }

  // Country is the only kind of dropdown that is filled. If the list does not offer the generated
  // country, the other test countries are tried.
  function fillSelect(el, field) {
    if (field !== 'country' && field !== 'countryCode') return false;
    const options = Array.from(el.options).filter(o => !o.disabled);
    const preferred = testData.countries.filter(c => c.name === data.country);
    for (const country of preferred.concat(testData.countries)) {
      const option = findCountryOption(options, country);
      if (!option) continue;
      el.selectedIndex = option.index;
      notifyChange(el);
      return true;
    }
    return false;
  }

  function notifyChange(el) {
    const win = el.ownerDocument.defaultView || window;
    el.dispatchEvent(new win.Event('input', { bubbles: true, composed: true }));
    el.dispatchEvent(new win.Event('change', { bubbles: true }));
    // blur does not bubble; focusout is its bubbling twin, which delegated validators listen for.
    el.dispatchEvent(new win.FocusEvent('blur'));
    el.dispatchEvent(new win.FocusEvent('focusout', { bubbles: true, composed: true }));
  }

  /* ---------- main ---------- */
  const data = generateData();
  let filledCount = 0;

  for (const input of collectFields(document, [])) {
    if (input.disabled || input.readOnly) continue;
    const field = identifyFieldType(input);
    const filled = input.tagName === 'SELECT' ? fillSelect(input, field) : fillField(input, data[field]);
    if (!filled) continue;
    filledCount++;
    const previous = input.style.backgroundColor;
    input.style.backgroundColor = '#e8f5e8';
    setTimeout(() => {
      if (input.style.backgroundColor === 'rgb(232, 245, 232)') input.style.backgroundColor = previous;
    }, 2000);
  }

  /* ---------- notification (built with textContent, no innerHTML) ---------- */
  const notification = document.createElement('div');
  notification.setAttribute('role', 'status');
  notification.style.cssText = 'position:fixed;top:20px;right:20px;background:#28a745;color:#fff;padding:15px 20px;' +
    'border-radius:8px;font:14px/1.4 Arial,sans-serif;z-index:2147483647;box-shadow:0 4px 12px rgba(0,0,0,.3);' +
    'opacity:0;transform:translateX(100%);transition:opacity .3s ease,transform .3s ease';
  const title = document.createElement('strong');
  title.textContent = '📝 Form Auto-Filled!';
  notification.append(title, document.createElement('br'),
    'Filled ' + filledCount + ' field' + (filledCount === 1 ? '' : 's') + ' with test data');
  (document.body || document.documentElement).append(notification);

  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 10);
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
})();
