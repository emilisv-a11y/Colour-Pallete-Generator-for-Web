/* Counsel (law firm): a clause of small print turns into plain words while you scroll. Names, prices and promises are examples to replace. */

import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const TOPICS = [
  { id: 'price-home', q: 'I am buying or selling a home', who: 'Tomas', what: 'We check the property and the contract, and sit beside you at the notary.', ready: 'the draft contract, if there is one', price: '€650' },
  { id: 'price-job', q: 'My employer let me go', who: 'Mantas', what: 'We tell you if the dismissal was lawful, and write to your employer.', ready: 'the dismissal letter', price: 'from €220' },
  { id: 'price-family', q: 'We are separating', who: 'Rūta', what: 'We write an agreement on children, home and money, ready to sign.', ready: 'nothing yet, just your questions', price: 'from €480' },
  { id: 'price-debt', q: 'A client will not pay me', who: 'Eglė', what: 'We send a formal demand, then apply for a court order.', ready: 'the unpaid invoice', price: 'from €140' },
  { id: 'price-will', q: 'I need to sort out a will', who: 'Tomas', what: 'One meeting and the finished document.', ready: 'a short list of what you own', price: '€150' },
]
const H2 = 'clamp(2.25rem, 5vw, 5.25rem)'
const step = (title: string, text: string) => col('1_3', [h(3, title, 'clamp(1.375rem, 2vw, 2rem)', { lineHeight: '1.15em' }), t(text)])
const lawyer = (name: string, area: string, languages: string, last: number) => col('1_4', [h(3, name, 'clamp(1.5rem, 2.2vw, 2.25rem)', { lineHeight: '1.05em' }), t(`<p>${area}<br>${languages}</p><p><a href="tel:+3706000000${last}">+370 600 0000${last}</a></p>`)], { phone: '1_2' })

const sections: Kit['sections'] = [
  header('header-law', 'Header: name, Divi menu and phone', 'Rimkus ir Daukantė', ['Prices', 'Lawyers', 'Contact'], '<p><a href="tel:+37060000000">+370 600 00000</a></p>', 'secondary', 'law'),
  {
    id: 'law-hero',
    label: 'Law firm hero: the contract and the pen',
    kind: 'secondary',
    cls: 'la-hero',
    air: ['clamp(1.5rem, 3vw, 3rem)', '0px'],
    rows: [
      wide(
        [
          col('1_2', [h(1, 'Talk to a lawyer before you sign', 'clamp(3rem, 7.6vw, 8.5rem)', { lineHeight: '0.92em', tracking: '-0.035em' }), t('We help families and small companies in Kaunas. The first call takes 20 minutes and is free. Already signed? Call anyway.', LEAD), btn('Ask for a free call', '#call')]),
          col('1_2', [pic('law-paper.webp', 'A lease agreement and a fountain pen, not signed yet', 'la-paper fx-pass', 1.12)]),
        ],
        { middle: true, gap: '0px' },
      ),
    ],
  },
  {
    id: 'law-clause',
    label: 'Small print that turns into plain words (as you scroll)',
    kind: 'light',
    cls: 'la-clause fx-pin',
    air: NO_AIR,
    rows: [
      wide([
        col('4_4', [
          t(
            '<p>Notwithstanding any provision to the contrary contained herein, <b>you</b>, being the party named in the second schedule, <b>can</b>, subject to due service in the prescribed form, <b>leave</b> the demised premises and be released from all further covenants <b>with</b> a period of no less than <b>two months’</b> prior written <b>notice</b> to the landlord or its agents.</p>',
            { cls: 'la-small', size: 'clamp(1.5rem, 3.5vw, 3.75rem)', lineHeight: '1.32em' },
          ),
          t('That is all it says. We read the rest, so you don’t have to.', { cls: 'la-plain', ...LEAD }),
        ]),
      ]),
    ],
  },
  {
    id: 'law-prices',
    label: 'Price list by problem, in large type',
    kind: 'light',
    anchor: 'prices',
    cls: 'la-prices',
    air: ['clamp(3rem, 6vw, 6rem)', AIR[1]],
    rows: [
      wide([col('1_2', [h(2, 'What brings you here?', H2, { lineHeight: '1em' })]), col('1_2', [t('Every price includes VAT. Notary and registry fees are separate. If your case needs more, you get a written quote before we start.', LEAD)])], { end: true }),
      ...TOPICS.map((x) =>
        wide([col('1_2', [h(3, x.q, 'clamp(1.5rem, 2.9vw, 3rem)', { lineHeight: '1.08em' })]), col('1_4', [t(`<p>${x.what}</p><p>Have ready: ${x.ready}.</p>`)]), col('1_4', [t(`<p><strong>${x.price}</strong></p><p><a href="#call" data-pick="${x.q} (${x.who})">Ask ${x.who}</a></p>`, { cls: 'd5-price' })])], { rule: true, anchor: x.id }),
      ),
    ],
  },
  {
    id: 'law-steps',
    label: 'Three steps, signed at the end',
    kind: 'surface',
    cls: 'la-steps fx-pass',
    air: AIR,
    rows: [
      wide([col('4_4', [h(2, 'What happens after you ask', H2, { lineHeight: '1em' })])]),
      wide([col('4_4', [{ type: 'code', label: 'Signature that draws itself', html: '<svg class="la-ink" viewBox="0 0 1200 170" fill="none" aria-hidden="true"><path pathLength="1" d="M4 112H792c30 0 52-14 66-44 9-20 6-44-8-42-18 3-32 62-26 90 4 20 22 10 34-10 10-16 18-34 24-28 7 8-14 40 0 42 13 2 21-40 32-38 9 2-10 36 4 38 14 1 20-38 32-36 10 2-10 34 6 36 24 2 42-94 64-92 15 2-22 94-6 98 18 4 34-66 50-62 12 3-14 56 6 58 26 3 70-40 118-46"/></svg>' }])]),
      wide([step('We listen for 20 minutes', 'Tell us what happened. We say honestly whether you need a lawyer at all.'), step('You get a plan in two working days', 'Your options, the likely time and the price, in writing. You pay only after you accept it.'), step('We work until it is done', 'We write, file and negotiate. You approve every document before it leaves.')], { gap: 'clamp(2rem, 5vw, 5rem)' }),
    ],
  },
  {
    id: 'law-people',
    label: 'The lawyers, with direct phone numbers',
    kind: 'light',
    anchor: 'people',
    cls: 'la-people',
    air: ['0px', AIR[1]],
    rows: [
      full([pic('law-room.webp', 'Two green chairs at a round table in the sun', 'k-view fx-pass', 1.5)]),
      wide([col('1_2', [h(2, 'One lawyer, from the first call to the last letter', H2, { lineHeight: '1em' })]), col('1_2', [t('You get their direct number and a plain summary after every meeting. If something changes, you hear it from them first.', LEAD)])], { end: true, gap: 'clamp(2rem, 6vw, 7rem)' }),
      wide([lawyer('Tomas Rimkus', 'Property and wills', 'Lithuanian, English, Polish', 1), lawyer('Rūta Daukantė', 'Family and mediation', 'Lithuanian, English', 2), lawyer('Mantas Žilys', 'Employment', 'Lithuanian, English', 3), lawyer('Eglė Šimkutė', 'Contracts and debts', 'Lithuanian, German', 4)]),
    ],
  },
  {
    id: 'law-contact',
    label: 'Free call request',
    kind: 'surface',
    anchor: 'call',
    cls: 'la-call',
    air: AIR,
    rows: [
      wide(
        [
          col('1_2', [h(2, 'Ask for a free call', 'clamp(2.75rem, 7vw, 7.5rem)', { lineHeight: '0.95em', tracking: '-0.03em' }), t('We call back within one working day. Rather call now? <a href="tel:+37060000000">+370 600 00000</a>, Monday to Friday, 9:00 to 17:30.', LEAD)]),
          col('1_2', [
            form('Ask for a free call', 'Thank you, we have your request. A lawyer will call within one working day, in the morning or afternoon as you chose. To change it, call +370 600 00000.', [
              { id: 'topic', label: 'What is it about?', kind: 'select', options: [...TOPICS.map((x) => `${x.q} (${x.who})`), 'Something else'] },
              { id: 'name', label: 'Name', kind: 'input', width: '1_2' },
              { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
              { id: 'when', label: 'When can we call?', kind: 'select', options: ['In the morning, 9:00 to 12:00', 'In the afternoon, 12:00 to 17:30'] },
              { id: 'note', label: 'Anything to add? (optional)', kind: 'text', optional: true },
            ]),
            t('Please do not send papers yet. See our <a href="/privacy-policy/">privacy policy</a>.', { tone: 'muted' }),
          ]),
        ],
        { gap: 'clamp(2.5rem, 8vw, 9rem)' },
      ),
    ],
  },
  {
    id: 'footer-law',
    label: 'Footer: address, links and the name on a signature line',
    kind: 'secondary',
    part: 'footer',
    kit: 'law',
    cls: 'k-foot la-foot',
    air: ['clamp(4rem, 8vw, 8rem)', 'clamp(1.5rem, 3vw, 3rem)'],
    rows: [
      wide([
        col('1_2', [h(3, 'Not sure if you need us? That call is free too.', 'clamp(1.75rem, 3vw, 3rem)', { lineHeight: '1.08em' })]),
        col('1_4', [t('<p><strong>Office</strong></p><p>Laisvės al. 00, Kaunas<br>Monday to Friday<br>9:00 to 17:30</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:info@example.com">info@example.com</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      wide([col('4_4', [t('<p aria-hidden="true">Rimkus ir Daukantė</p>', { cls: 'k-word la-word' })])]),
    ],
  },
]

const css = `
.la-hero{overflow:clip}
.la-hero>.et_pb_row{display:flex;flex-wrap:nowrap}
.la-hero .et_pb_column:first-child{position:relative;z-index:1;width:54%;flex:0 0 54%;padding-block:2rem clamp(3rem,6vw,6rem);gap:clamp(1.25rem,2vw,2rem)}
.la-hero .et_pb_column:first-child .et_pb_text{max-width:27rem}
.la-hero .et_pb_column:last-child{width:46%;flex:0 0 46%}
.la-paper{width:134%;max-width:none;margin:0 -12% -9% -14%;transform:translateY(calc((.5 - var(--p,.5))*7%)) rotate(calc((var(--p,.5) - .5)*-9deg))}
.la-paper img{width:100%;height:auto}
.la-clause{display:grid;align-items:center;min-height:100svh}
.la-clause .et_pb_column{padding-block:clamp(4rem,10vw,9rem);gap:clamp(1.5rem,3vw,3rem)}
.la-small p{font-family:var(--font-heading);font-weight:500;letter-spacing:-.015em;text-wrap:pretty;color:var(--text-muted);padding:0}
.la-small b{font-weight:inherit;color:var(--text);background:linear-gradient(var(--ink-mark),var(--ink-mark)) 0 88%/100% .42em no-repeat}
.la-small{--ink-mark:color-mix(in srgb,var(--accent) 34%,transparent)}
.d5fx .la-clause{display:block;height:280vh}
.d5fx .la-clause>.et_pb_row{margin:0 auto;position:sticky;top:0;min-height:100vh;min-height:100svh;display:flex;align-items:center}
.d5fx .la-small{--q:clamp(0,calc((var(--p,0) - .12)*2.2),1)}
.d5fx .la-small p{color:color-mix(in srgb,var(--text) calc(100% - var(--q)*87%),transparent)}
.d5fx .la-small b{background-size:calc(clamp(0,calc((var(--p,0) - .2)*2.6),1)*100%) .42em}
.d5fx .la-plain{opacity:clamp(0,calc((var(--p,0) - .66)*7),1);transform:translateY(calc((1 - clamp(0,calc((var(--p,0) - .66)*7),1))*1rem))}
.la-prices .et_pb_row:first-child{padding-bottom:clamp(2.5rem,5vw,5rem)}
.la-prices .et_pb_row:not(:first-child){padding-block:clamp(1.75rem,3vw,3rem)}
.la-prices .et_pb_text p{padding-bottom:.35em}
.la-prices .d5-price strong{font-family:var(--font-heading);font-weight:500;font-size:clamp(1.5rem,2.2vw,2.25rem)}
@media(hover:hover){.la-prices .et_pb_row:not(:first-child){transition:background-color .25s}.la-prices .et_pb_row:not(:first-child):hover{background-color:var(--surface)}}
.la-ink{display:block;width:100%;height:auto;overflow:visible}
.la-ink path{stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1.002;stroke-dashoffset:calc(1 - clamp(0,calc((var(--p,1) - .3)*3.2),1))}
.la-people .et_pb_row:nth-child(2){padding-top:clamp(3rem,6vw,6rem)}
.la-people .et_pb_row:nth-child(3){padding-top:clamp(2rem,4vw,4rem)}
.la-foot .la-word p{font-size:10.4vw;font-weight:500;line-height:1;letter-spacing:-.045em;padding:.35em 0 .04em;border-bottom:3px solid currentColor;white-space:nowrap}
@media(max-width:980px){
.la-hero>.et_pb_row{flex-wrap:wrap}
.la-hero .et_pb_column:first-child,.la-hero .et_pb_column:last-child{width:100%;flex:0 0 100%;padding-bottom:0}
.la-paper{width:120%;margin:0 -10% -6%}
}
`

export const law: Kit = {
  id: 'law',
  group: 'advice',
  page: { id: 'law-home', label: 'Law firm home', sections: ['law-hero', 'law-clause', 'law-prices', 'law-steps', 'law-people', 'law-contact'] },
  sections,
  css,
}
