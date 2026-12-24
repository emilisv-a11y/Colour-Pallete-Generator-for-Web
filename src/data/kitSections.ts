/* Sections drawn for one starter kit each (Bistro and Counsel): their own hero, prices, people and contact
   part, so the kits don't share a skeleton. They also work on their own in the Layouts tab.
   Names, prices, phone numbers and promises are examples a client has to replace or confirm. */

import type { Col, FormItem, Item, SectionSpec, TextItem } from '../lib/diviLayouts'

const one = (items: Item[]): Col => ({ width: '4_4', items })
const col = (width: string, items: Item[], extra: Partial<Col> = {}): Col => ({ width, items, ...extra })
const h = (level: 1 | 2 | 3 | 4, text: string, look?: 1 | 2 | 3 | 4 | 5 | 6): Item => ({ type: 'heading', level, text, ...(look ? { look } : {}) })
const t = (html: string, more: Partial<TextItem> = {}): Item => ({ type: 'text', html: html.startsWith('<') ? html : `<p>${html}</p>`, ...more })
const muted = { tone: 'muted' as const }
const photo = (name: string, label: string, ratio = 4 / 3, cover = false): Item => ({ type: 'image', kind: 'photo', ratio, label, photo: name, ...(cover ? { cover } : {}) })

/* ---------- Bistro ---------- */

const dish = (name: string, what: string, price: string) => `<h4>${name}</h4><p>${what} <strong>${price}</strong></p>`
const weekDish = (name: string, what: string, price: string) => col('1_4', [h(3, name, 5), t(`${what} <strong>${price}</strong>`)])

const TABLE_FORM: FormItem = {
  type: 'form',
  button: 'Request a table',
  success: 'Thank you, we have your request. We will text you to confirm, usually within two hours. Need to change something? Call +370 600 00000.',
  fields: [
    { id: 'date', label: 'Date, for example Friday 8 January', kind: 'input', width: '1_2' },
    { id: 'time', label: 'Time', kind: 'select', width: '1_4', options: ['12:00 (Sunday)', '13:00 (Sunday)', '14:00 (Sunday)', '15:00 (Sunday)', '16:00 (Sunday)', '17:00', '18:00', '19:00', '20:00', '21:00'] },
    { id: 'guests', label: 'Guests', kind: 'select', width: '1_4', options: ['1', '2', '3 or 4', '5 to 8', '9 to 20, in the back room'] },
    { id: 'name', label: 'Name', kind: 'input', width: '1_2' },
    { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
    { id: 'note', label: 'Allergies or a high chair? (optional)', kind: 'input', optional: true },
    { id: 'loaf', label: 'Bread to take home', kind: 'checkbox', options: ['Keep a loaf of rye for me on Friday'], optional: true },
  ],
}

const BISTRO: SectionSpec[] = [
  {
    id: 'header-bistro',
    label: 'Header: logo in the middle, Divi menu',
    kind: 'secondary',
    part: 'header',
    pad: 'none',
    rows: [
      {
        middle: true,
        cols: [
          col('1_3', [{ type: 'menu', sample: ['Menu', 'Private dinners', 'Contact'] }], { phone: '1_3' }),
          col('1_3', [t('<p><a href="/">Vyšnia</a></p>', { cls: 'd5-wordmark d5-wordmark-mid' })], { phone: '1_3' }),
          col('1_3', [t('<p><a href="tel:+37060000000">Call us</a></p>', { cls: 'd5-end d5-menu-end' })], { phone: '1_3' }),
        ],
      },
    ],
  },
  {
    id: 'bistro-hero',
    label: 'Restaurant hero with a full-height photo',
    kind: 'secondary',
    pad: 'none',
    rows: [
      {
        bleed: true,
        cols: [
          col('1_2', [
            h(1, 'Dinner follows the market. The table is yours all evening.'),
            t('A 34-seat bistro in Užupis. We cook what came in that morning and pour wine from small growers.'),
            { type: 'button', text: 'Request a table', variant: 'primary', url: '#ask' },
            t('Open Tuesday to Sunday.<br>Užupio g. 00, Vilnius.'),
          ]),
          col('1_2', [photo('bistro-plate', 'A plate of country terrine with mustard and salad', 1, true)]),
        ],
      },
    ],
  },
  {
    id: 'bistro-week',
    label: 'This week’s dishes in one band',
    kind: 'accent',
    pad: 'tight',
    rows: [
      {
        cols: [
          col('1_4', [h(2, 'This week', 4), t('4 to 10 January')]),
          weekDish('Country terrine', 'Pickled plums, grain mustard, small leaves.', '€13'),
          weekDish('Cured salmon', 'Trout roe, pickled cabbage, dill oil.', '€14'),
          weekDish('Rye bread pudding', 'Sour cherries and cold cream.', '€8'),
        ],
      },
    ],
  },
  {
    id: 'bistro-menu',
    label: 'Menu set like a printed card',
    kind: 'surface',
    anchor: 'menu',
    rows: [
      { align: 'center', cols: [one([h(2, 'Always on the menu'), t('Nine plates we never take off, because people would complain.')])] },
      {
        align: 'center',
        cols: [
          col('1_3', [t(`<h3>To start</h3>${dish('Cold beet soup', 'Kefir, egg, hot potatoes. Vegetarian.', '€7')}${dish('Smoked eel', 'Black bread, horseradish.', '€12')}${dish('Tomatoes and curd', 'Basil, rapeseed oil. Vegetarian.', '€9')}`, { cls: 'd5-dishes' })]),
          col('1_3', [t(`<h3>Mains</h3>${dish('Duck leg', 'Red cabbage, apple.', '€19')}${dish('Pike-perch', 'Leeks, brown butter.', '€21')}${dish('Potato dumplings', 'Mushrooms, sour cream. Vegetarian.', '€14')}`, { cls: 'd5-dishes' })]),
          col('1_3', [t(`<h3>To finish</h3>${dish('Honey cake', 'Sour cream, burnt honey.', '€7')}${dish('Poppy seed ice cream', 'Warm plums.', '€6')}${dish('Curd cheese', 'Rye crisps, quince.', '€9')}`, { cls: 'd5-dishes' })]),
        ],
      },
      { align: 'center', cols: [one([{ type: 'button', text: 'Full menu with allergens', variant: 'outline' }])] },
    ],
  },
  {
    id: 'bistro-quote',
    label: 'One guest review (add a real one)',
    kind: 'surface',
    pad: 'tight',
    rows: [{ align: 'center', cols: [one([t('<p>Put one real sentence from a guest here. Choose the one that mentions a dish.</p><p>Guest’s name and where they wrote it. No review yet? Delete this section.</p>', { cls: 'd5-quote' })])] }],
  },
  {
    id: 'bistro-bread',
    label: 'Story beside a full-height photo',
    kind: 'light',
    pad: 'none',
    rows: [
      {
        bleed: true,
        cols: [
          col('3_5', [h(2, 'Friday’s loaf starts on Wednesday'), t('Our rye takes two days, from a starter that is older than the restaurant. Want some at home? Tick the box when you ask for a table, and we will keep a loaf for you on Friday.')]),
          col('2_5', [photo('bistro-bread', 'Dark bread on a wooden board', 1, true)]),
        ],
      },
    ],
  },
  {
    id: 'bistro-room',
    label: 'Private dinners over a wide photo',
    kind: 'surface',
    anchor: 'room',
    backdrop: { photo: 'bistro-table', label: 'A long table set for dinner' },
    rows: [
      {
        cols: [
          col('1_2', []),
          col('1_2', [h(2, 'Bring twenty people'), t('Take the back room for a birthday or a work dinner. One long table, a set menu from €45 a person, and nobody rushing you out.'), { type: 'button', text: 'Ask about a date', variant: 'light', url: '#ask' }], { tone: 'brand' }),
        ],
      },
    ],
  },
  {
    id: 'bistro-visit',
    label: 'Opening hours and table request',
    kind: 'secondary',
    anchor: 'ask',
    rows: [
      {
        cols: [
          col('1_2', [h(2, 'Come and eat')]),
          col('1_4', [t('<p><strong>Monday</strong><br>Closed</p><p><strong>Tuesday to Thursday</strong><br>17:00 to 22:00</p><p><strong>Friday, Saturday</strong><br>17:00 to 24:00</p><p><strong>Sunday</strong><br>12:00 to 18:00</p>')]),
          col('1_4', [t('<p>Užupio g. 00, Vilnius<br><a href="#">Open in Maps</a></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a></p>')]),
        ],
      },
      { cols: [{ width: '4_4', card: true, items: [t('This is a request, not a booking yet. We text you to confirm, usually within two hours. For tonight, please call.'), TABLE_FORM] }] },
    ],
  },
  {
    id: 'footer-bistro',
    label: 'Footer: one line',
    kind: 'dark',
    part: 'footer',
    pad: 'tight',
    rows: [{ middle: true, cols: [col('1_2', [t('Vyšnia, Užupio g. 00, Vilnius')]), col('1_2', [t('<p><a href="#">Instagram</a> &nbsp; <a href="/privacy-policy/">Privacy policy</a></p>', { cls: 'd5-end d5-stack' })])] }],
  },
]

/* ---------- Counsel (law firm) ---------- */

const TOPICS = [
  { id: 'price-home', q: 'I am buying or selling a home', who: 'Tomas', what: 'We check the property and the contract, and sit beside you at the notary. Notary and registry fees are separate.', ready: 'the draft contract, if there is one.', price: '€650' },
  { id: 'price-job', q: 'My employer let me go', who: 'Mantas', what: 'We read the papers, tell you if the dismissal was lawful, and write to your employer.', ready: 'the dismissal letter.', price: 'from €220' },
  { id: 'price-family', q: 'We are separating', who: 'Rūta', what: 'We write an agreement on children, home and money, ready to sign or take to court.', ready: 'nothing yet. Just your questions.', price: 'from €480' },
  { id: 'price-debt', q: 'A client will not pay me', who: 'Eglė', what: 'We send a formal demand, then apply for a court order if they still do not pay.', ready: 'the unpaid invoice and their last message.', price: 'from €140' },
  { id: 'price-will', q: 'I need to sort out a will', who: 'Tomas', what: 'One meeting and the finished document. Notary fees are separate.', ready: 'a short list of what you own.', price: '€150' },
]
const lawyer = (name: string, area: string, languages: string, last: number) =>
  col('1_4', [{ type: 'image', kind: 'portrait', ratio: 1, label: `Portrait of ${name.split(' ')[0]}` }, h(3, name, 5), t(`<p><strong>${area}</strong><br>${languages}<br><a href="tel:+3706000000${last}">+370 600 0000${last}</a></p>`)], { phone: '1_2' })
const step = (title: string, text: string) => col('1_3', [h(3, title, 5), t(text)], { rule: true })

const CALL_FORM: FormItem = {
  type: 'form',
  button: 'Ask for a free call',
  success: 'Thank you, we have your request. A lawyer will call within one working day, in the morning or afternoon as you chose. To change it, call +370 600 00000.',
  fields: [
    { id: 'topic', label: 'What is it about?', kind: 'select', options: [...TOPICS.map((x) => `${x.q} (${x.who})`), 'Something else'] },
    { id: 'name', label: 'Name', kind: 'input', width: '1_2' },
    { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
    { id: 'when', label: 'When can we call?', kind: 'select', options: ['In the morning, 9:00 to 12:00', 'In the afternoon, 12:00 to 17:30'] },
    { id: 'note', label: 'Anything to add? (optional)', kind: 'text', optional: true },
  ],
}

const LAW: SectionSpec[] = [
  {
    id: 'header-law',
    label: 'Header: name, Divi menu and phone',
    kind: 'light',
    part: 'header',
    pad: 'none',
    rows: [
      {
        middle: true,
        cols: [
          col('1_3', [t('<p><a href="/">Rimkus ir Daukantė</a></p>', { cls: 'd5-wordmark' })], { phone: '3_4' }),
          col('1_3', [{ type: 'menu', sample: ['Prices', 'Lawyers', 'Contact'], right: true }], { phone: '1_4' }),
          col('1_3', [t('<p><a href="tel:+37060000000">+370 600 00000</a></p>', { cls: 'd5-end d5-menu-end' })], { hidePhone: true }),
        ],
      },
    ],
  },
  {
    id: 'law-hero',
    label: 'Hero with the client’s problems as links',
    kind: 'light',
    rows: [
      {
        cols: [
          col('1_2', [h(1, 'Talk to a lawyer before you sign'), t('We help families and small companies in Kaunas. The first call takes 20 minutes and is free. Already signed? Call anyway.', muted), { type: 'button', text: 'Ask for a free call', variant: 'primary', url: '#call' }]),
          col('1_2', [t(`<p><strong>Choose your problem to see the price</strong></p><ul>${TOPICS.map((x) => `<li><a href="#${x.id}">${x.q}</a></li>`).join('')}</ul>`, { cls: 'd5-links' })]),
        ],
      },
    ],
  },
  {
    id: 'law-prices',
    label: 'Price list by problem',
    kind: 'light',
    anchor: 'prices',
    rows: [
      { cols: [one([h(2, 'What it costs'), t('If your case needs more than this, you get a written quote before we start.', muted)])] },
      ...TOPICS.map((x) => ({
        rule: true,
        anchor: x.id,
        cols: [
          col('1_4', [h(3, x.q, 5)]),
          col('1_2', [t(`<p>${x.what}</p><p><strong>Have ready for the call:</strong> ${x.ready}</p>`)]),
          col('1_4', [t(`<p><strong>${x.price}</strong> incl. VAT</p><p><a href="#call">Ask ${x.who}</a></p>`, { cls: 'd5-price' })]),
        ],
      })),
    ],
  },
  {
    id: 'law-steps',
    label: 'What happens next, in three steps',
    kind: 'secondary',
    rows: [
      { cols: [one([h(2, 'What happens after you ask', 3)])] },
      {
        cols: [
          step('We listen for 20 minutes', 'Tell us what happened. We say honestly whether you need a lawyer at all.'),
          step('You get a plan in two working days', 'Your options, the likely time and the price, in writing. You pay only after you accept the price.'),
          step('We work until it is done', 'We write, file and negotiate. You approve every document before it leaves.'),
        ],
      },
    ],
  },
  {
    id: 'law-people',
    label: 'The team with direct phone numbers',
    kind: 'light',
    anchor: 'people',
    rows: [
      {
        middle: true,
        cols: [
          col('2_5', [photo('law-door', 'An old wooden front door', 1.15)]),
          col('3_5', [
            h(2, 'One lawyer stays with you from the first call to the last letter'),
            t('You get their direct number and a written summary after every meeting, in plain language. If something changes, you hear it from them first.'),
            t('Put one real sentence from a client here, or your bar membership and years in practice. Nothing to add yet? Delete this line.', muted),
          ]),
        ],
      },
      { cols: [lawyer('Tomas Rimkus', 'Property and wills', 'Lithuanian, English, Polish', 1), lawyer('Rūta Daukantė', 'Family and mediation', 'Lithuanian, English', 2), lawyer('Mantas Žilys', 'Employment', 'Lithuanian, English', 3), lawyer('Eglė Šimkutė', 'Contracts and debts', 'Lithuanian, German', 4)] },
    ],
  },
  {
    id: 'law-contact',
    label: 'Free call request',
    kind: 'surface',
    anchor: 'call',
    rows: [
      {
        cols: [
          col('2_5', [h(2, 'Ask for a free call'), t('<p>We call you back within one working day.</p><p>Rather call now?<br><a href="tel:+37060000000">+370 600 00000</a></p><p>Laisvės al. 00, Kaunas<br>Monday to Friday, 9:00 to 17:30</p>')]),
          col('3_5', [CALL_FORM, t('Have your papers ready, but please do not send them yet. See our <a href="/privacy-policy/">privacy policy</a>.', muted)]),
        ],
      },
    ],
  },
  {
    id: 'footer-law',
    label: 'Footer: address, phone and policies',
    kind: 'dark',
    part: 'footer',
    pad: 'tight',
    rows: [{ middle: true, cols: [col('1_2', [t('Rimkus ir Daukantė, Laisvės al. 00, Kaunas')]), col('1_2', [t('<p><a href="tel:+37060000000">+370 600 00000</a> &nbsp; <a href="/privacy-policy/">Privacy policy</a></p>', { cls: 'd5-end d5-stack' })])] }],
  },
]

export const KIT_SECTIONS: SectionSpec[] = [...BISTRO.map((s) => ({ ...s, group: 'restaurant' as const })), ...LAW.map((s) => ({ ...s, group: 'advice' as const }))]

export const KIT_PAGES: { id: string; label: string; sections: string[] }[] = [
  { id: 'bistro-home', label: 'Bistro home', sections: ['bistro-hero', 'bistro-week', 'bistro-menu', 'bistro-quote', 'bistro-bread', 'bistro-room', 'bistro-visit'] },
  { id: 'law-home', label: 'Law firm home', sections: ['law-hero', 'law-prices', 'law-steps', 'law-people', 'law-contact'] },
]
