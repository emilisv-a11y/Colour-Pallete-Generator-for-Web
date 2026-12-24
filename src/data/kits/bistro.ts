/* Bistro: the evening passes on one table while you scroll. Names, prices and promises are examples to replace. */

import { CHERRY } from './art'
import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const big = (name: string, what: string, price: string) => `<h3>${name} <strong>${price}</strong></h3><p>${what}</p>`
const dish = (name: string, what: string, price: string) => `<h4>${name}</h4><p>${what} <strong>${price}</strong></p>`
const hour = (photo: string, label: string, title: string, text: string) => col('1_4', [pic(photo, label, 'bi-pic', 1.6), h(2, title, 'clamp(2.5rem, 5vw, 5.75rem)', { lineHeight: '1em', tracking: '-0.02em' }), t(text, LEAD)])

const sections: Kit['sections'] = [
  header('header-bistro', 'Header: name, Divi menu and phone', 'Vyšnia', ['Menu', 'Private dinners', 'Contact'], '<p><a href="tel:+37060000000">+370 600 00000</a></p>', 'secondary', 'bistro'),
  {
    id: 'bistro-hero',
    label: 'Restaurant hero: big headline over a still life',
    kind: 'secondary',
    cls: 'bi-hero',
    air: ['clamp(2rem, 4vw, 4rem)', '0px'],
    rows: [
      wide([col('4_4', [h(1, 'The table is yours all evening', 'clamp(3.25rem, 8.8vw, 10rem)', { lineHeight: '0.9em', tracking: '-0.025em' })])], { align: 'center' }),
      wide(
        [
          col('1_4', [t('A 34-seat bistro in Užupis. We cook what came in that morning and pour wine from small growers.', LEAD), btn('Request a table', '#ask')]),
          col('1_2', [pic('bistro-cherries.webp', 'A bowl of cherries and two glasses of red wine', 'bi-still', 1.27)]),
          col('1_4', [t('<p>Tuesday to Sunday, from 17:00</p><p>Užupio g. 00, Vilnius</p>', { cls: 'bi-where' })]),
        ],
        { gap: '2rem' },
      ),
    ],
  },
  {
    id: 'bistro-evening',
    label: 'One table, four moments (changes as you scroll)',
    kind: 'dark',
    cls: 'bi-eve fx-pin',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cls: 'bi-stage',
        cols: [
          hour('bistro-eve-1.webp', 'A table for two from above: empty plates and a loaf of rye', 'At six, bread', 'Our own rye, still warm, with salted butter.'),
          hour('bistro-eve-2.webp', 'The same table with salmon on the plates', 'At half past seven, salmon', 'Cured here, with dill oil and pickled cabbage.'),
          hour('bistro-eve-3.webp', 'The same table by candlelight with a cherry dessert', 'At nine, cherries', 'Sour ones, on cold cream. It is where our name comes from.'),
          hour('bistro-eve-4.webp', 'The same table late at night, candles still burning', 'By ten, nobody is in a hurry', 'We take one booking per table a night. Yours.'),
        ],
      },
    ],
  },
  {
    id: 'bistro-menu',
    label: 'Menu: this week large, the regulars small',
    kind: 'light',
    anchor: 'menu',
    cls: 'bi-menu',
    air: AIR,
    rows: [
      wide([
        col('1_3', [h(2, 'This week', 'clamp(2.25rem, 4.6vw, 4.75rem)', { lineHeight: '1em' }), t('4 to 10 January', LEAD)]),
        col('2_3', [t(big('Country terrine', 'Pickled plums, grain mustard, small leaves.', '€13') + big('Cured salmon', 'Trout roe, pickled cabbage, dill oil.', '€14') + big('Cherries and cream', 'Sour cherries, cold cream, rye crumbs.', '€8'), { cls: 'bi-big' })]),
      ]),
      wide(
        [
          col('1_3', [t(`<h3>To start, always</h3>${dish('Cold beet soup', 'Kefir, egg, hot potatoes. Vegetarian.', '€7')}${dish('Smoked eel', 'Black bread, horseradish.', '€12')}${dish('Tomatoes and curd', 'Basil, rapeseed oil. Vegetarian.', '€9')}`, { cls: 'd5-dishes' })]),
          col('1_3', [t(`<h3>Mains</h3>${dish('Duck leg', 'Red cabbage, apple.', '€19')}${dish('Pike-perch', 'Leeks, brown butter.', '€21')}${dish('Potato dumplings', 'Mushrooms, sour cream. Vegetarian.', '€14')}`, { cls: 'd5-dishes' })]),
          col('1_3', [t(`<h3>To finish</h3>${dish('Honey cake', 'Sour cream, burnt honey.', '€7')}${dish('Poppy seed ice cream', 'Warm plums.', '€6')}${dish('Curd cheese', 'Rye crisps, quince.', '€9')}`, { cls: 'd5-dishes' })]),
        ],
        { cls: 'bi-always' },
      ),
    ],
  },
  {
    id: 'bistro-bread',
    label: 'The loaf that rises as you scroll',
    kind: 'accent',
    cls: 'bi-bread',
    air: ['clamp(4rem, 8vw, 8rem)', 'clamp(4rem, 8vw, 8rem)'],
    rows: [
      wide(
        [
          col('1_2', [pic('bistro-loaf.webp', 'A round loaf of dark rye bread', 'bi-loaf fx-in', 1.4)]),
          col('1_2', [h(2, 'Friday’s loaf starts on Wednesday', 'clamp(2.25rem, 4.6vw, 4.75rem)', { lineHeight: '1em' }), t('Our rye takes two days, from a starter older than the restaurant. Tick the box when you ask for a table, and we keep a loaf for you on Friday.', LEAD)]),
        ],
        { middle: true, gap: 'clamp(2rem, 7vw, 8rem)' },
      ),
    ],
  },
  {
    id: 'bistro-room',
    label: 'Private dinners over the long table',
    kind: 'dark',
    anchor: 'room',
    cls: 'bi-room fx-pass',
    air: NO_AIR,
    rows: [
      full([pic('bistro-long.webp', 'A long table set for twenty, lit by candles', 'bi-long', 1.85)]),
      wide([col('1_2', [h(2, 'Bring twenty people', 'clamp(2.75rem, 7.2vw, 8rem)', { lineHeight: '0.95em', tracking: '-0.02em' })]), col('1_2', [t('One long table in the back room, a set menu from €45 a person, and nobody rushing you out.', LEAD), btn('Ask about a date', '#ask', 'light')], { cls: 'bi-side' })], { end: true, cls: 'bi-over' }),
    ],
  },
  {
    id: 'bistro-visit',
    label: 'Table request and opening hours',
    kind: 'light',
    anchor: 'ask',
    cls: 'bi-visit',
    air: AIR,
    rows: [
      wide(
        [
          col('1_2', [
            h(2, 'Ask for a table', 'clamp(2.75rem, 7.2vw, 8rem)', { lineHeight: '0.95em', tracking: '-0.02em' }),
            t('This is a request, not a booking yet. We text you to confirm, usually within two hours. For tonight, please call <a href="tel:+37060000000">+370 600 00000</a>.', LEAD),
            t('<table><tbody><tr><th>Monday</th><td>Closed</td></tr><tr><th>Tuesday to Thursday</th><td>17:00 to 23:00</td></tr><tr><th>Friday, Saturday</th><td>17:00 to 24:00</td></tr><tr><th>Sunday</th><td>17:00 to 22:00</td></tr></tbody></table>', { cls: 'bi-hours' }),
          ]),
          col('1_2', [
            form('Request a table', 'Thank you, we have your request. We will text you to confirm, usually within two hours. Need to change something? Call +370 600 00000.', [
              { id: 'date', label: 'Date, for example Friday 8 January', kind: 'input' },
              { id: 'time', label: 'Time', kind: 'select', width: '1_2', options: ['17:00', '18:00', '19:00', '20:00', '21:00'] },
              { id: 'guests', label: 'Guests', kind: 'select', width: '1_2', options: ['1', '2', '3 or 4', '5 to 8', '9 to 20, in the back room'] },
              { id: 'name', label: 'Name', kind: 'input', width: '1_2' },
              { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
              { id: 'note', label: 'Allergies or a high chair? (optional)', kind: 'input', optional: true },
              { id: 'loaf', label: 'Bread to take home', kind: 'checkbox', options: ['Keep a loaf of rye for me on Friday'], optional: true },
            ]),
          ]),
        ],
        { gap: 'clamp(2.5rem, 8vw, 9rem)' },
      ),
    ],
  },
  {
    id: 'footer-bistro',
    label: 'Footer: address, links and a very large name',
    kind: 'dark',
    part: 'footer',
    kit: 'bistro',
    cls: 'k-foot bi-foot fx-in',
    air: ['clamp(4rem, 8vw, 8rem)', '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Come hungry. Stay late.', 'clamp(1.75rem, 3vw, 3rem)', { lineHeight: '1.05em' })]),
        col('1_4', [t('<p><strong>Find us</strong></p><p>Užupio g. 00, Vilnius<br><a href="#">Open in Maps</a></p>')]),
        col('1_4', [t('<p><strong>Talk to us</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="#">Instagram</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">Vyšn<i>ı</i>a</p>', { cls: 'k-word bi-word' })]),
    ],
  },
]

const css = `
.bi-hero{overflow:clip}
.bi-hero h1{text-wrap:balance}
.bi-hero .et_pb_row:last-child{position:relative}
.bi-hero .et_pb_row:last-child>.et_pb_column{padding-top:clamp(1rem,3vw,3rem);position:relative;z-index:1}
.bi-hero .et_pb_row:last-child>.et_pb_column:nth-child(2){padding-top:0;z-index:0}
.bi-still{margin:calc(clamp(0rem,1.5vw,2rem)*-1) -9% -4%;width:118%;max-width:none}
.bi-still img{width:100%;height:auto;-webkit-mask:linear-gradient(90deg,transparent,#000 9%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 9%,#000 88%,transparent)}
.bi-where{text-align:right}
.bi-where p{padding-bottom:.25em}
.bi-eve{--cherry:#4a1024;background:#2a0612}
.bi-eve .et_pb_column{padding-bottom:2rem;gap:1rem}
.bi-eve :is(.et_pb_heading,.et_pb_text,h2){color:#fdeeec;padding-inline:1rem}
.d5fx .bi-eve{height:480vh}
.d5fx .bi-stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;display:block;margin:0}
.d5fx .bi-stage>.et_pb_column{--t:calc(var(--p,0)*4.15);position:absolute;inset:0;width:100%;max-width:none;margin:0;padding:0 var(--pad) clamp(2rem,4.5vw,4.5rem);display:flex;flex-flow:row wrap;justify-content:space-between;align-items:flex-end;gap:1rem 3rem;pointer-events:none}
.d5fx .bi-stage>.et_pb_column:nth-child(1){--i:0}.d5fx .bi-stage>.et_pb_column:nth-child(2){--i:1}.d5fx .bi-stage>.et_pb_column:nth-child(3){--i:2}.d5fx .bi-stage>.et_pb_column:nth-child(4){--i:3}
.d5fx .bi-stage>.et_pb_column>*{padding:0;margin:0;opacity:min(clamp(0,calc((var(--t) - var(--i) + .04)*7),1),clamp(0,calc((var(--i) + .92 - var(--t))*8),1));position:relative;z-index:1}
.d5fx .bi-stage>.et_pb_column:nth-child(1)>*{opacity:clamp(0,calc((.92 - var(--t))*8),1)}
.d5fx .bi-stage>.et_pb_column:nth-child(4)>*{opacity:clamp(0,calc((var(--t) - 2.96)*7),1)}
.d5fx .bi-stage>.et_pb_column .bi-pic{position:absolute;inset:0;z-index:0;max-width:none;width:100%;opacity:clamp(0,calc((var(--t) - var(--i) + .12)*4.5),1)}
.d5fx .bi-stage>.et_pb_column:nth-child(1) .bi-pic{opacity:1}
.bi-pic img{width:100%;height:auto}
.d5fx .bi-pic :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;object-fit:cover;object-position:50% 40%;transform:scale(calc(1.06 - var(--p,0)*.06))}
.d5fx .bi-stage :is(h2,p){padding:0;margin:0}
.d5fx .bi-stage .et_pb_heading,.d5fx .bi-stage .et_pb_column>h2{max-width:none;flex:0 1 auto}
.d5fx .bi-stage .et_pb_text{max-width:19rem;padding-bottom:.4em}
.bi-big h3{display:flex;justify-content:space-between;gap:1.5rem;align-items:baseline;font-size:clamp(1.75rem,4.2vw,4.25rem);line-height:1.05;letter-spacing:-.018em;padding:0;margin:0 0 .3em;color:var(--text)}
.bi-big h3 strong{font-weight:inherit;white-space:nowrap}
.bi-big p{padding:0 0 clamp(2rem,4vw,3.75rem);margin:0;font-size:1.125rem;color:var(--text-muted)}
.bi-big p:last-child{padding:0}
.bi-always{margin-top:clamp(3rem,7vw,7rem)}
.bi-bread{overflow:clip}
.bi-loaf{transform-origin:50% 85%;transform:scale(calc(.6 + min(var(--p,1)*1.15,1)*.4))}
.bi-loaf img{width:100%;height:auto}
.bi-room{position:relative;overflow:clip;background:#120a18}
.bi-long{width:100%;max-width:none;height:max(100vh,40rem);height:max(100svh,40rem);margin:0}
.bi-long .et_pb_image_wrap{display:block;width:100%;height:100%}
.bi-long img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.16 - var(--p,1)*.16))}
.bi-room::after{content:"";visibility:visible;height:auto;display:block;position:absolute;inset:30% 0 0;z-index:3;background:linear-gradient(transparent,rgba(12,5,14,.9));pointer-events:none}
.bi-over{position:absolute;z-index:4;left:var(--pad);bottom:clamp(2rem,5vw,5rem);margin:0}
.bi-over :is(h2,p,.et_pb_text){color:#fff}
.bi-side{align-items:flex-start;max-width:26rem;margin-left:auto}
.bi-hours table{width:100%;max-width:28rem;border:0;margin:clamp(1.5rem,3vw,3rem) 0 0}
.bi-hours :is(th,td){padding:.7rem 0;border:0;text-align:left;font-weight:400;color:var(--text)}
.bi-hours th{font-weight:600}
.bi-foot{background:#4a1024;color:#fdeeec;overflow:clip}
.bi-foot :is(h3,p,a,strong){color:#fdeeec}
.bi-word p{font-size:33vw;font-weight:600;line-height:.8;letter-spacing:-.055em;color:#f3a9a4;padding:.1em 0 .04em;margin-bottom:-.02em;text-align:center}
.bi-word i{font-style:normal;position:relative}
.bi-word i::before{content:"";position:absolute;left:50%;top:.4em;width:.21em;height:.21em;margin-left:-.1em;background:var(--art) center/contain no-repeat;transform-origin:50% -140%;transform:rotate(calc((1 - var(--p,1))*-38deg))}
.bi-word{--art:none}
@media(max-width:980px){
.bi-hero .et_pb_row:last-child>.et_pb_column{padding-top:0}
.bi-still{margin:0 -14% ;width:128%}
.bi-where{text-align:left;padding-bottom:2.5rem}
.d5fx .bi-stage>.et_pb_column{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-end}
.d5fx .bi-stage .et_pb_heading,.d5fx .bi-stage .et_pb_column>h2{max-width:none}
.d5fx .bi-pic :is(.et_pb_image_wrap,img){object-position:27% 40%}
.bi-side{margin-left:0;max-width:none}
}
`
// data URI kept out of the block above: declarations get !important, custom properties don't need it
const art = `.bi-word{--art:url(${CHERRY})}`

export const bistro: Kit = {
  id: 'bistro',
  group: 'restaurant',
  page: { id: 'bistro-home', label: 'Bistro home', sections: ['bistro-hero', 'bistro-evening', 'bistro-menu', 'bistro-bread', 'bistro-room', 'bistro-visit'] },
  sections,
  css: css.replace('.bi-word{--art:none}', art),
}
