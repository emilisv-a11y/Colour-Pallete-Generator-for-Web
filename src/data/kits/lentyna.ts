/* Lentyna (homeware shop in town): new things pass sideways like a long shelf while you scroll. Names, prices, hours and promises are examples to replace. */

import { AIR, btn, col, form, full, h, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2.6rem, 5.6vw, 5.75rem)'
const tight = { lineHeight: '1em', tracking: '-0.045em' }
const item = (n: number, photo: string, name: string, price: string, note: string) => col('1_3', [pic(photo, name, 'ln-pic'), t(`<h3>${name} <strong>${price}</strong></h3><p>${note}</p>`, { cls: 'ln-cap' })], { cls: `ln-item ln-${n}` })
const day = (name: string, hours: string) => `<tr><th>${name}</th><td>${hours}</td></tr>`

const sections: Kit['sections'] = [
  {
    id: 'header-lentyna',
    label: 'Header: name and Divi menu, over the first section',
    kind: 'light',
    kit: 'lentyna',
    part: 'header',
    cls: 'k-head ln-head',
    air: ['1rem', '1rem'],
    rows: [wide([col('1_4', [t('<p><a href="/">Lentyna</a></p>', { cls: 'd5-wordmark' })], { phone: '3_4' }), col('3_4', [{ type: 'menu', sample: ['New this month', 'In the shop', 'Hours'], right: true }], { phone: '1_4' })], { middle: true })],
  },
  {
    id: 'lentyna-hero',
    label: 'Shop hero: very large words, opening hours and one picture',
    kind: 'secondary',
    cls: 'ln-hero',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cols: [
          col('3_5', [h(1, 'Come in and pick it up', 'clamp(3.75rem, 9.6vw, 10.5rem)', { lineHeight: '0.9em', tracking: '-0.065em' }), t('<p><strong>Open today</strong> <span>Vilniaus g. 00, Kaunas old town</span> <a href="#visit">All opening hours</a></p>', { cls: 'ln-open', size: '1.25rem', lineHeight: '1.5em' })], { cls: 'ln-say' }),
          col('2_5', [pic('home-blossom.webp', 'Two white vases with cherry blossom on a wooden board', 'ln-fill', 1)]),
        ],
      },
    ],
  },
  {
    id: 'lentyna-new',
    label: 'New this month: a shelf that moves sideways (as you scroll)',
    kind: 'light',
    anchor: 'new',
    cls: 'ln-new fx-pin',
    air: AIR,
    rows: [
      wide([col('4_4', [h(2, 'New on the shelf', H2, tight), t('Six things came in this month. Most of them we only have once.', LEAD)], { cls: 'ln-intro' })]),
      wide([item(1, 'home-vase.webp', 'Shoulder vase', '€140', 'Unglazed, holds water'), item(2, 'home-cups.webp', 'Four cups and a jar', '€96', 'Stoneware, dishwasher safe'), item(3, 'home-lamps.webp', 'Brass pendant', '€220', 'One lamp, two metres of cable')], { end: true }),
      wide([item(4, 'home-bottles.webp', 'Bottle vases', '€48 each', 'Three sizes on the shelf'), item(5, 'home-chair.webp', 'Shell chair', '€690', 'To order, five weeks'), item(6, 'home-stool.webp', 'Ash stool', '€125', 'Made in Alytus')], { end: true }),
    ],
  },
  {
    id: 'lentyna-help',
    label: 'Three services beside a large headline',
    kind: 'light',
    anchor: 'help',
    cls: 'ln-help',
    air: ['0px', AIR[1]],
    rows: [
      full([pic('home-shelf.webp', 'Bowls, plates and wooden boards on a shelf', 'k-par fx-pass ln-ware', 1.5)]),
      wide(
        [
          col('1_2', [h(2, 'We don’t mind if you only look', H2, tight)]),
          col('1_2', [t('<h3>Wrapping is free</h3><p>Tell us the colour. It takes about five minutes at the till.</p><h3>Take a lamp home first</h3><p>Leave a deposit, try it in the room for two days, and bring it back if it’s wrong.</p><h3>Too heavy to carry?</h3><p>We deliver in Kaunas on Thursdays for €8.</p>', { cls: 'ln-services' })]),
        ],
        { gap: 'clamp(2rem, 6vw, 7rem)' },
      ),
    ],
  },
  {
    id: 'lentyna-visit',
    label: 'Address and opening hours beside the room',
    kind: 'dark',
    anchor: 'visit',
    cls: 'ln-visit',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cols: [
          col('1_2', [pic('home-room.webp', 'Dark dining table and rose velvet chairs against a wood wall', 'k-par fx-pass ln-room', 1)]),
          col(
            '1_2',
            [
              h(2, 'Between the town hall and the river', H2, tight),
              t('Vilniaus g. 00, Kaunas. There’s one step at the door, so ring and we’ll bring the ramp.', LEAD),
              btn('Call the shop', 'tel:+37060000000', 'light'),
              t(`<table><caption>Opening hours</caption><tbody>${day('Monday', '10 to 18')}${day('Tuesday', '10 to 18')}${day('Wednesday', '10 to 18')}${day('Thursday', '10 to 20')}${day('Friday', '10 to 19')}${day('Saturday', '10 to 16')}${day('Sunday', 'Closed')}</tbody></table>`, { cls: 'ln-hours' }),
            ],
            { cls: 'ln-side' },
          ),
        ],
      },
    ],
  },
  {
    id: 'lentyna-keep',
    label: 'Ask the shop to keep something',
    kind: 'light',
    anchor: 'keep',
    cls: 'ln-keep',
    air: AIR,
    rows: [
      wide(
        [
          col('1_2', [h(2, 'Seen something? We’ll keep it', H2, tight), t('Ask us to put it behind the till for two days. We’ll write back to say yes, or that it’s gone.', LEAD)]),
          col('1_2', [
            form('Ask us to keep it', 'Thank you. We’ll look on the shelf and write back today, or on the next day we’re open.', [
              { id: 'thing', label: 'What would you like us to keep?', kind: 'input' },
              { id: 'name', label: 'Your name', kind: 'input', width: '1_2' },
              { id: 'email', label: 'Email', kind: 'email', width: '1_2' },
            ]),
          ]),
        ],
        { gap: 'clamp(2rem, 6vw, 7rem)' },
      ),
    ],
  },
  {
    id: 'footer-lentyna',
    label: 'Footer: address, contact and a very large name',
    kind: 'secondary',
    part: 'footer',
    kit: 'lentyna',
    cls: 'k-foot ln-foot fx-in',
    air: [AIR[0], '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Lentyna means shelf. We change ours every month.', 'clamp(1.6rem, 2.4vw, 2.4rem)', { lineHeight: '1.15em', tracking: '-0.03em' })]),
        col('1_4', [t('<p><strong>Shop</strong></p><p>Vilniaus g. 00<br>Kaunas old town<br><a href="/#visit">Opening hours</a></p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">Lentyna</p>', { cls: 'k-word ln-name' })]),
    ],
  },
]

const css = `
.ln-head .d5-wordmark a{font:500 1.75rem/44px var(--font-heading);letter-spacing:-.05em}
body:has(.ln-hero) .ln-head{position:absolute;left:0;right:0;background:none;--h:var(--on-secondary)}
body:has(.ln-hero) .ln-head :is(.d5-wordmark a,.et-menu>li>a),body:has(.ln-hero) .ln-head .mobile_menu_bar::before{color:var(--on-secondary)}
.ln-hero .et_pb_row{align-items:stretch;margin:0;min-height:100vh;min-height:100svh}
.ln-say{justify-content:space-between;gap:4rem;padding:clamp(8rem,20vh,13rem) var(--pad) clamp(2rem,4vw,3.5rem)}
.ln-fill{height:100%;width:100%;max-width:none;margin:0;position:relative}
.ln-fill :is(.et_pb_image_wrap,img){position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;object-fit:cover}
.ln-open p{display:flex;flex-wrap:wrap;gap:.25rem 2.5rem;align-items:baseline;padding:0;margin:0}
.ln-open strong{font-weight:600}
.ln-open a{line-height:44px;text-decoration:underline;text-underline-offset:.25em}
.ln-side h2,.ln-foot h3{text-wrap:balance}
.ln-1{--h:100;--a:.72}.ln-2{--h:70;--a:1.45}.ln-3{--h:98;--a:.68}.ln-4{--h:74;--a:1.45}.ln-5{--h:100;--a:.68}.ln-6{--h:78;--a:.68}
.ln-pic{aspect-ratio:var(--a);overflow:hidden;width:100%;max-width:none;margin:0}
.ln-pic :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;max-width:none;object-fit:cover}
.ln-cap h3{display:flex;justify-content:space-between;gap:1rem;font-size:1.5rem;line-height:1.25;letter-spacing:-.025em;padding:.25rem 0 0;margin:0;color:var(--text)}
.ln-cap h3 strong{font-weight:400;white-space:nowrap}
.ln-cap p{padding:0;margin:0;color:var(--text-muted)}
.d5fx .ln-new.on{height:440vh;padding:0;display:block}
.ln-hold{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;display:flex;align-items:center}
.ln-rail{--hh:min(84vh,54rem);--k:.0082;display:flex;align-items:flex-end;gap:clamp(3rem,7vw,8rem);padding-inline:var(--pad);height:var(--hh);width:max-content;will-change:transform}
.ln-rail .et_pb_row{display:contents}
.ln-rail .et_pb_column{flex:none;width:calc(var(--hh)*var(--h)*var(--k)*var(--a));max-width:none;margin:0}
.ln-rail .ln-intro{width:min(80vw,31rem);align-self:center}
.ln-help{row-gap:clamp(5rem,12vw,12rem)}
.ln-help>.et_pb_row{margin-block:0}
.ln-ware{height:min(94vh,60rem)}
.ln-help h2{max-width:9ch}
.ln-services h3{font-size:clamp(1.6rem,2.4vw,2.4rem);line-height:1.15;letter-spacing:-.03em;padding:0 0 .6rem;margin:0;color:var(--text)}
.ln-services p{padding:0 0 clamp(2.25rem,4vw,3.75rem);margin:0;max-width:34rem;color:var(--text-muted)}
.ln-services p:last-child{padding:0}
.ln-visit{background:#33161a}
.ln-visit .et_pb_row{align-items:stretch}
.ln-visit :is(h2,p,th,td,caption){color:#f6ebe5}
.ln-room{height:100%;min-height:48rem}
.ln-side{padding:clamp(4rem,8vw,8rem) var(--pad)}
.ln-side .et_pb_button{width:fit-content;margin:1rem 0 clamp(2rem,4vw,4rem)}
.ln-hours table{width:100%;border:0;margin:0;border-collapse:collapse}
.ln-hours caption{text-align:left;padding-bottom:.5rem;opacity:.8}
.ln-hours :is(th,td){border:0;font-weight:400;font-size:1.25rem;line-height:1.4;padding:.42rem 0;text-align:left;background:none}
.ln-hours td{text-align:right}
.ln-hours tr.on :is(th,td){color:#f0b79c;font-weight:600}
.ln-keep :is(input,select){border-width:0 0 1px;background-color:transparent;padding-inline:0}
.ln-foot{overflow:clip}
.ln-name p{font-size:31.5vw;font-weight:500;line-height:.86;letter-spacing:-.075em;text-align:center;padding:0 0 2vw;margin:clamp(0rem,3vw,3rem) 0 0;color:var(--on-secondary);transform:translateY(calc((1 - var(--p,1))*18%))}
@media(min-width:981px){body:has(.ln-hero) .ln-head .et_pb_row{width:calc(58.33vw - var(--pad) - 2rem);align-self:flex-start;margin:0 0 0 var(--pad)}}
@media(max-width:980px){
.ln-hero .et_pb_row{min-height:0}
.ln-fill{aspect-ratio:1;height:auto}
.ln-say{gap:2.5rem}
.ln-room{height:auto;min-height:0;aspect-ratio:1.2}
}
@media(max-width:700px){
.ln-hero h1{font-size:19vw}
.d5fx .ln-new.on{height:380vh}
.ln-rail{--hh:76vh;--k:.0066}
.ln-ware{height:64vh}
}
`
// The rows move into one long shelf that slides sideways. "Open today until…" is read from the opening hours table, in Lithuanian time.
const js = `
var N=document.querySelector('.ln-new');
if(N&&!calm){var hold=document.createElement('div'),rail=document.createElement('div');hold.className='ln-hold';rail.className='ln-rail';[].slice.call(N.querySelectorAll('.et_pb_row')).forEach(function(r){rail.append(r)});hold.append(rail);N.append(hold);N.classList.add('on');on(N,function(p){rail.style.transform='translateX('+(-p*(rail.scrollWidth-innerWidth)).toFixed(1)+'px)'})}
var T=document.querySelectorAll('.ln-hours tr'),S=document.querySelector('.ln-open strong');
if(T.length==7){var f={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Vilnius',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){f[x.type]=x.value});
var d=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(f.weekday),h=+f.hour+f.minute/60,read=function(k){var m=T[k%7].cells[1].textContent.match(/(\\d+)(?::(\\d+))?\\D+(\\d+)(?::(\\d+))?/);return m&&{a:+m[1]+(m[2]||0)/60,b:+m[3]+(m[4]||0)/60,from:m[1]+':'+(m[2]||'00'),to:m[3]+':'+(m[4]||'00')}};
T[d].classList.add('on');
if(S){var o=read(d),k=d+1,n;if(o&&h<o.b)S.textContent=h<o.a?'Opens today at '+o.from:'Open today until '+o.to;else{while(k<d+8&&!(n=read(k)))k++;if(n)S.textContent='Closed now, opens '+(k==d+1?'tomorrow':'on '+T[k%7].cells[0].textContent.trim())+' at '+n.from}}}
`

export const lentyna: Kit = {
  id: 'lentyna',
  group: 'shop',
  page: { id: 'lentyna-home', label: 'Homeware shop home', sections: ['lentyna-hero', 'lentyna-new', 'lentyna-help', 'lentyna-visit', 'lentyna-keep'] },
  sections,
  css,
  js,
}
