/* Rida (used-car dealer): a light travels along a dark car while you scroll. Names, prices, faults and promises are examples to replace. */

import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2rem, 4.3vw, 4.25rem)'
const calm = { lineHeight: '1.12em', tracking: '-0.03em' }
const CARS = ['Grand tourer, 2019', 'Five-door fastback, 2021', 'Coupé, 2016', 'Rear-engined coupé, 2018', 'Off-roader, 2016', 'Long saloon, 2018']
const car = (width: string, n: number, photo: string, label: string, price: string, km: string, faults: string, cls: string) =>
  col(width, [pic(photo, label, `k-par fx-pass ri-${cls}`), t(`<h3>${CARS[n]} <strong>${price}</strong></h3><p>${km} km</p><p><b>Known faults:</b> ${faults}</p><p><a href="#book" data-pick="${CARS[n]}">Ask to drive it</a></p>`, { cls: 'ri-car' })], { cls: `ri-at-${cls}` })
const check = (title: string, text: string) => col('1_3', [h(3, title, 'clamp(1.25rem, 1.6vw, 1.6rem)', { lineHeight: '1.3em', tracking: '-0.015em' }), t(text, { tone: 'muted' })])

const sections: Kit['sections'] = [
  { ...header('header-rida', 'Header: name, Divi menu and phone, over the first picture', 'RIDA', ['Cars', 'Seven days', 'How we check'], '<p><a href="tel:+37060000000">+370 600 00000</a></p>', 'dark', 'rida'), cls: 'k-head ri-head' },
  {
    id: 'rida-hero',
    label: 'Hero: a light travels along a dark car (as you scroll)',
    kind: 'dark',
    cls: 'ri-hero fx-pin',
    air: NO_AIR,
    rows: [
      full([pic('car-outline.webp', 'Outline of a dark saloon, lit only along its roof', 'ri-night', 1.6)]),
      wide([col('2_3', [h(1, 'We tell you what’s wrong with it first', 'clamp(2.35rem, 5.6vw, 5.75rem)', { lineHeight: '1.08em', tracking: '-0.03em' })]), col('1_3', [t('Used cars in Panevėžys. Each one comes with a written list of its faults.', LEAD), btn('See the six cars', '#stock', 'light')])], { gap: '6vw' }),
    ],
  },
  {
    id: 'rida-stock',
    label: 'Cars in stock: large pictures, price and known faults',
    kind: 'light',
    anchor: 'stock',
    cls: 'ri-stock',
    air: AIR,
    rows: [
      wide([col('2_3', [h(2, 'Six cars this week', H2, calm)]), col('1_3', [t('Prices are final and include the inspection.', LEAD)])], { end: true, gap: '6vw' }),
      wide([car('4_4', 0, 'car-grand-tourer.webp', 'Grey two-door grand tourer in a car park', '€118,000', '31,000', 'stone chips on the front bumper, one tyre near its limit.', 'wide')]),
      wide([car('2_5', 1, 'car-fastback.webp', 'Silver fastback on a mountain road at sunset', '€96,500', '44,000', 'rear door resprayed. We measured the paint and wrote it down.', 'tall'), car('3_5', 2, 'car-coupe.webp', 'Blue coupé with its headlights on at dusk', '€44,900', '78,000', 'front wheel scuffed, parking sensor beeps in heavy rain.', 'low')], { gap: '8vw' }),
      wide([car('4_4', 3, 'car-snow.webp', 'White sports coupé in front of snowy mountains', '€139,000', '22,000', 'none we could find in two days.', 'wide')]),
      wide([car('3_5', 4, 'car-offroader.webp', 'Side view of a black off-roader in front of a pale wall', '€41,800', '112,000', 'rear door hinge replaced in 2023, driver’s seat worn.', 'mid'), car('2_5', 5, 'car-saloon.webp', 'Black saloon on a motorway', '€72,400', '69,000', 'headlight replaced after a stone chip. We have the receipt.', 'mid')], { end: true, gap: 'clamp(1.5rem, 3vw, 3rem)' }),
    ],
  },
  {
    id: 'rida-drive',
    label: 'Seven-day return with a counter (runs as you scroll)',
    kind: 'dark',
    anchor: 'drive',
    cls: 'ri-drive fx-pass',
    air: NO_AIR,
    rows: [
      full([pic('car-road.webp', 'Dark sports car on an empty road at sunset', 'k-par fx-pass ri-road')]),
      wide([col('4_4', [h(2, 'Drive it for seven days or 500 km, then decide', H2, calm)])]),
      wide([col('4_4', [t('<p aria-hidden="true"><span>500</span> <small>km</small></p>', { cls: 'ri-odo' }), t('If it isn’t right, bring it back and we return what you paid.', LEAD)])]),
    ],
  },
  {
    id: 'rida-check',
    label: 'The workshop check: one picture, three parts',
    kind: 'light',
    anchor: 'check',
    cls: 'ri-check',
    air: AIR,
    rows: [
      wide([col('4_4', [h(2, 'Two days in the workshop before it gets a price', H2, calm)])]),
      wide([col('4_4', [pic('car-corner.webp', 'Front corner of a dark saloon, close up', 'k-par fx-pass ri-corner', 2.3)])]),
      wide([check('Paint, panel by panel', 'We measure the thickness on every door and wing, so you see what was repaired.'), check('The real mileage', 'We compare the clock with inspections, service stamps and foreign registers.'), check('Forty minutes on the road', 'Cold start, motorway, cobbles. Whatever rattles goes on the list.')], { gap: 'clamp(2rem, 5vw, 6rem)' }),
    ],
  },
  {
    id: 'rida-book',
    label: 'Test drive request beside a tall picture',
    kind: 'surface',
    anchor: 'book',
    cls: 'ri-book',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cols: [
          col('1_2', [pic('car-row.webp', 'A row of older cars in a bright showroom', 'k-par fx-pass ri-row', 0.8)]),
          col(
            '1_2',
            [
              h(2, 'Ask for a test drive', H2, calm),
              t('Tell us which car and when. We’ll call back the same working day to agree a time.', LEAD),
              form('Ask for a test drive', 'Thank you, we have your request. We’ll call you today, or on the next working day, to agree a time.', [
                { id: 'car', label: 'Which car?', kind: 'select', options: CARS },
                { id: 'time', label: 'Best time', kind: 'select', width: '1_2', options: ['Any time', 'Weekday morning', 'Weekday after 16:00', 'Saturday'] },
                { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
                { id: 'name', label: 'Your name', kind: 'input' },
              ]),
            ],
            { cls: 'ri-ask' },
          ),
        ],
      },
    ],
  },
  {
    id: 'footer-rida',
    label: 'Footer: showroom, contact and a very large thin name',
    kind: 'dark',
    part: 'footer',
    kit: 'rida',
    cls: 'k-foot ri-foot',
    air: [AIR[0], '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Rida means mileage. Ours is always the real one.', 'clamp(1.4rem, 2.1vw, 2rem)', { lineHeight: '1.35em' })]),
        col('1_4', [t('<p><strong>Showroom</strong></p><p>Pramonės g. 00, Panevėžys<br>Weekdays 9 to 18<br>Saturday 10 to 15</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">RIDA</p>', { cls: 'k-word ri-name' })]),
    ],
  },
]

const css = `
.ri-head{background:#0a0a0b;--h:#fff}
.ri-head a,.ri-head .mobile_menu_bar::before{color:#fff}
.ri-head .et_mobile_menu a{color:var(--text)}
.ri-head .d5-wordmark a{font:300 1.5rem/44px var(--font-heading);letter-spacing:.22em}
body:has(.ri-hero) .ri-head{position:absolute;left:0;right:0;background:none}
.ri-hero{position:relative;background:#000;row-gap:0}
.ri-hero>.et_pb_row{margin:0;height:100vh;height:max(100svh,34rem)}
.ri-hero>.et_pb_row:first-child{overflow:hidden}
.ri-hero>.et_pb_row:first-child>.et_pb_column{height:100%;position:relative}
.ri-hero>.et_pb_row+.et_pb_row{align-self:center;margin:-100vh auto 0;margin-top:calc(max(100svh,34rem)*-1);padding-top:clamp(6.5rem,17vh,11rem);align-items:end;align-content:start;z-index:2}
.ri-hero>.et_pb_row+.et_pb_row>.et_pb_column{align-self:flex-start}
.ri-hero :is(h1,p){color:#fff}
.ri-hero h1{text-wrap:balance}
.ri-hero .et_pb_button{margin-top:.75rem;width:fit-content}
.ri-night{position:absolute;left:0;bottom:-4vw;width:100%;max-width:none;margin:0;filter:brightness(1.7)}
.ri-night img{width:100%;height:auto;max-width:none}
.d5fx .ri-hero{height:230vh}
.d5fx .ri-hero>.et_pb_row{position:sticky;top:0}
.d5fx .ri-night{filter:brightness(.75)}
.d5fx .ri-lit{filter:brightness(2.6) contrast(1.05);-webkit-mask-image:radial-gradient(ellipse 24% 62% at var(--x,-20%) 62%,#000 15%,transparent 100%);mask-image:radial-gradient(ellipse 24% 62% at var(--x,-20%) 62%,#000 15%,transparent 100%)}
.ri-check h2,.ri-ask h2,.ri-foot h3{text-wrap:balance}
.ri-stock{row-gap:0}
.ri-stock>.et_pb_row+.et_pb_row{margin-top:clamp(4rem,8vw,8rem)}
.ri-stock>.et_pb_row:nth-child(2){margin-top:clamp(3rem,6vw,6rem)}
.ri-wide{aspect-ratio:2.1}.ri-tall{aspect-ratio:.86}.ri-low{aspect-ratio:1}.ri-mid{aspect-ratio:1.35}.ri-corner{aspect-ratio:2.3}
.ri-at-low{margin-top:clamp(0rem,10vw,10rem)}
.ri-car h3{display:flex;justify-content:space-between;gap:1.5rem;font-size:clamp(1.25rem,1.6vw,1.6rem);line-height:1.3;letter-spacing:-.015em;font-weight:400;padding:.4rem 0 0;margin:0}
.ri-car h3 strong{font-weight:inherit;white-space:nowrap}
.ri-car p{padding:0 0 .75rem;margin:0;max-width:38rem}
.ri-car h3+p{color:var(--text-muted)}
.ri-car b{font-weight:600;color:var(--text)}
.ri-car a{display:inline-block;line-height:44px;text-decoration:underline;text-underline-offset:.25em;color:var(--text)}
.ri-drive{position:relative;overflow:hidden;background:#101214;min-height:min(100vh,62rem);display:flex;flex-direction:column;justify-content:space-between;row-gap:clamp(4rem,10vw,10rem);padding-block:clamp(4rem,8vw,8rem)}
.ri-drive>.et_pb_row{position:relative;margin-block:0;z-index:1}
.ri-drive>.et_pb_row:first-child{position:absolute;inset:0;z-index:0;height:100%}
.ri-drive>.et_pb_row:first-child>.et_pb_column{height:100%}
.ri-road{height:100%}
.ri-road::after{content:"";position:absolute;inset:0;background:linear-gradient(#0a0c10b8,#0a0c1033 45%,#0a0c10a8)}
.ri-drive :is(h2,p){color:#fff}
.ri-drive h2{max-width:17ch}
.ri-odo p{font:200 clamp(5rem,17vw,17rem)/.9 var(--font-heading);letter-spacing:-.06em;font-variant-numeric:tabular-nums;white-space:nowrap;padding:0;margin:0}
.ri-odo small{font-size:.22em;letter-spacing:0;font-weight:300}
.ri-check{row-gap:0}
.ri-check>.et_pb_row+.et_pb_row{margin-top:clamp(3rem,6vw,6rem)}
.ri-book .et_pb_row{align-items:stretch}
.ri-row{height:100%;min-height:46rem}
.ri-ask{padding:clamp(4rem,8vw,8rem) var(--pad);justify-content:center}
.ri-ask :is(.et_pb_contact_form_container,.pv-form){margin-top:2rem}
.ri-ask :is(input,select){border-width:0 0 1px;background-color:transparent;padding-inline:0;color:var(--text)}
.ri-ask select option{background:var(--surface);color:var(--text)}
.ri-foot{background:#0a0a0b;overflow:clip}
.ri-foot :is(h3,p,a,strong){color:#fff}
.ri-name p{font-size:37vw;font-weight:200;line-height:.84;letter-spacing:-.045em;text-align:center;padding:0;margin:clamp(1rem,4vw,5rem) 0 0}
@media(max-width:980px){
.ri-hero>.et_pb_row+.et_pb_row{row-gap:1.25rem}
.ri-at-low{margin-top:0}
.ri-tall,.ri-low{aspect-ratio:1.35}
.ri-night{bottom:12vh}
.ri-stock .et_pb_row{row-gap:clamp(4rem,8vw,8rem)}
.ri-stock>.et_pb_row:first-child{row-gap:1.5rem}
.ri-row{min-height:0;height:auto;aspect-ratio:1.3}
}
@media(max-width:700px){
.ri-wide,.ri-tall,.ri-low,.ri-mid,.ri-corner{aspect-ratio:1.25}
.ri-night{width:178%;left:-39%;bottom:16vh}
.d5fx .ri-hero{height:190vh}
}
`
// A light passes along the car while you scroll (a brighter copy of the same picture); the counter runs to the number in the text module.
const js = `
var H=document.querySelector('.ri-hero');
if(H&&!calm){var N=H.querySelector('.ri-night'),L=N.cloneNode(true);L.classList.add('ri-lit');L.setAttribute('aria-hidden','true');L.querySelector('img').alt='';N.after(L);on(H,function(p){H.style.setProperty('--x',(-22+p*144).toFixed(1)+'%')})}
var D=document.querySelector('.ri-drive'),O=D&&D.querySelector('.ri-odo span'),max=O&&parseInt(O.textContent.replace(/\\D/g,''),10);
if(max&&!calm){O.style.display='inline-block';on(D,function(p){O.textContent=Math.round(Math.min(1,Math.max(0,(p-.12)/.42))*max)})}
`

export const rida: Kit = {
  id: 'rida',
  group: 'cars',
  page: { id: 'rida-home', label: 'Car dealer home', sections: ['rida-hero', 'rida-stock', 'rida-drive', 'rida-check', 'rida-book'] },
  sections,
  css,
  js,
}
