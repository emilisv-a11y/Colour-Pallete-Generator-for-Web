/* Svoris (strength gym): plates slide onto a barbell while you scroll. Names, prices, times and weights are examples to replace. */

import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(3.4rem, 8.6vw, 9rem)'
const tight = { lineHeight: '0.88em', tracking: '-0.02em' }
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const WEEK: [string, string, number[]][] = [
  ['07:00', 'Strength', [0, 2, 4]],
  ['10:00', 'Beginners', [1, 3, 5]],
  ['17:30', 'Beginners', [0, 2, 4]],
  ['18:45', 'Strength', [0, 1, 2, 3]],
  ['20:00', 'Open gym', [1, 3]],
]
const SLOTS = DAYS.flatMap((d, i) => WEEK.filter((w) => w[2].includes(i)).map(([time, name]) => `${d} ${time}, ${name}`))
const TABLE = `<table><thead><tr><th>Time</th>${DAYS.map((d) => `<th>${d}</th>`).join('')}</tr></thead><tbody>${WEEK.map(([time, name, on]) => `<tr><th>${time}</th>${DAYS.map((d, i) => `<td>${on.includes(i) ? `<a href="#book" data-pick="${d} ${time}, ${name}"><span>${d.slice(0, 3)} </span>${name}</a>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`
const price = (sum: string, title: string, text: string) => col('1_3', [t(`<h3><strong>${sum}</strong> ${title}</h3><p>${text}</p>`, { cls: 'sv-price' })])

const sections: Kit['sections'] = [
  { ...header('header-svoris', 'Header: name, Divi menu and phone, over the first picture', 'Svoris', ['What to expect', 'This week', 'First time', 'Prices'], '<p><a href="tel:+37060000000">+370 600 00000</a></p>', 'dark', 'svoris'), cls: 'k-head sv-head' },
  {
    id: 'svoris-hero',
    label: 'Hero: very large title over an empty gym',
    kind: 'dark',
    cls: 'sv-hero',
    air: NO_AIR,
    rows: [
      full([pic('gym-hall.webp', 'Empty gym with tall windows', 'k-par fx-pass sv-hall')]),
      wide([col('2_3', [h(1, 'Pick up something heavy', 'clamp(5rem, 17vw, 19rem)', { lineHeight: '0.8em', tracking: '-0.03em' })]), col('1_3', [t('Strength training in groups of six in Klaipėda. Most people start with an empty bar.', LEAD), btn('Book a first session', '#book', 'light')])], { end: true, gap: '4vw' }),
    ],
  },
  {
    id: 'svoris-bar',
    label: 'What to expect: a barbell gets loaded (as you scroll)',
    kind: 'surface',
    anchor: 'bar',
    cls: 'sv-bar fx-pin',
    air: NO_AIR,
    rows: [
      full([
        pic('gym-barbell.webp', 'The end of a barbell with three plates: 20, 15 and 10 kg', 'sv-all', 1.714),
        pic('gym-bar.webp', 'Empty barbell', 'sv-part sv-rod', 1.714),
        pic('gym-plate-20.webp', '20 kg plate', 'sv-part sv-plate', 1.714),
        pic('gym-plate-15.webp', '15 kg plate', 'sv-part sv-plate', 1.714),
        pic('gym-plate-10.webp', '10 kg plate', 'sv-part sv-plate', 1.714),
      ]),
      wide([
        col('4_4', [
          h(2, 'It gets heavier slowly', H2, tight),
          t('<ol><li><strong>20 kg</strong> <b>First day</b> Only the bar</li><li><strong>60 kg</strong> <b>Week 8</b> Your first big plates</li><li><strong>90 kg</strong> <b>Month 6</b> More than a washing machine</li><li><strong>110 kg</strong> <b>After a year</b> Someone asks you to help them move</li></ol>', { cls: 'sv-weeks' }),
        ]),
      ]),
    ],
  },
  {
    id: 'svoris-six',
    label: 'Small groups: picture and one short text',
    kind: 'light',
    cls: 'sv-six',
    air: AIR,
    rows: [wide([col('3_5', [pic('gym-back.webp', 'A person with a barbell on their shoulders, seen from behind', 'k-par fx-pass sv-back')]), col('2_5', [h(2, 'Six people, one coach', 'clamp(3.2rem, 7vw, 7.5rem)', tight), t('The coach sees every lift you do. You write your numbers in the same notebook each time, so you know what to put on the bar.', LEAD)])], { end: true, gap: 'clamp(2rem, 4vw, 4rem)' })],
  },
  {
    id: 'svoris-week',
    label: 'This week’s timetable (a click fills in the form)',
    kind: 'light',
    anchor: 'week',
    cls: 'sv-week',
    air: ['0px', AIR[1]],
    rows: [
      wide([col('2_3', [h(2, 'This week', H2, tight)]), col('1_3', [t('Pick a time and it goes into the form. Beginners have their own hours, and you can move up when you like.')])], { end: true, gap: '4vw' }),
      wide([col('4_4', [t(TABLE, { cls: 'sv-table' })])]),
    ],
  },
  {
    id: 'svoris-first',
    label: 'For people who have never been: three worries answered',
    kind: 'light',
    anchor: 'first',
    cls: 'sv-first',
    air: NO_AIR,
    rows: [
      full([pic('gym-grip.webp', 'Two hands gripping a barbell', 'k-view fx-pass sv-grip')]),
      wide([col('1_2', [h(2, 'If it’s your first time', H2, tight)]), col('1_2', [t('<h3>Wear what you have</h3><p>A T-shirt, shorts and flat shoes. Socks are fine too.</p><h3>You won’t be the weakest</h3><p>Everyone in the beginners’ hours started in the last three months.</p><h3>Tell us about your back</h3><p>Or knees, or shoulders. We change the exercise. If it needs a doctor first, we’ll say so.</p>', { cls: 'sv-worry' })])], { gap: 'clamp(2rem, 4vw, 4rem)' }),
    ],
  },
  {
    id: 'svoris-pay',
    label: 'Three prices in very large numbers',
    kind: 'dark',
    anchor: 'pay',
    cls: 'sv-pay',
    air: AIR,
    rows: [wide([price('€10', 'First session', 'You leave knowing three lifts.'), price('€69', 'A month', 'Two sessions a week and the open gym. Stop whenever you want.'), price('€89', 'A month, no limit', 'Come to everything on the timetable.')], { gap: 'clamp(1.5rem, 3vw, 3rem)' })],
  },
  {
    id: 'svoris-book',
    label: 'First session form beside a picture',
    kind: 'light',
    anchor: 'book',
    cls: 'sv-book',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cols: [
          col('1_2', [pic('gym-kettlebells.webp', 'Rows of black kettlebells', 'k-par fx-pass sv-bells', 1.2)]),
          col(
            '1_2',
            [
              h(2, 'Book a first session', 'clamp(3.2rem, 7vw, 7.5rem)', tight),
              t('We’ll write back the same day to say yes, or offer the next free place.', LEAD),
              form('Book a first session', 'Thank you. We’ll write to you today. Bring water, we have the rest.', [
                { id: 'when', label: 'When?', kind: 'select', options: SLOTS },
                { id: 'name', label: 'Your name', kind: 'input', width: '1_2' },
                { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
              ]),
            ],
            { cls: 'sv-form' },
          ),
        ],
      },
    ],
  },
  {
    id: 'footer-svoris',
    label: 'Footer: gym, contact and a heavy name that drops in',
    kind: 'surface',
    part: 'footer',
    kit: 'svoris',
    cls: 'k-foot sv-foot fx-in',
    air: [AIR[0], '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Svoris means weight. Put it back when you’re done.', 'clamp(2rem, 3.2vw, 3.4rem)', { lineHeight: '1em', tracking: '-0.015em' })]),
        col('1_4', [t('<p><strong>Gym</strong></p><p>Minijos g. 00<br>Klaipėda</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/#week">This week</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t(`<p aria-hidden="true">${[...'Svoris'].map((c) => `<span>${c}</span>`).join('')}</p>`, { cls: 'k-word sv-name' })]),
    ],
  },
]

// Outline of the bar's sleeve where a plate ends, in % of the picture; every unit of --o moves it along the bar.
const CUT = [[61.38, 46.47], [60.9, 46.91], [60.49, 47.8], [60.22, 49.01], [60.13, 50.34], [60.22, 51.59], [60.49, 52.58], [60.9, 53.15], [61.38, 53.22]]
const css = `
.sv-head{background:#1b1d1e;--h:#fff}
.sv-head a,.sv-head .mobile_menu_bar::before{color:#fff}
.sv-head .et_mobile_menu a{color:var(--text)}
.sv-head .d5-wordmark a{font:700 2.4rem/44px var(--font-heading);letter-spacing:-.02em}
.sv-head .k-cta a{font-weight:500;line-height:44px}
body:has(.sv-hero) .sv-head{position:absolute;left:0;right:0;background:none}
.sv-hero{position:relative;background:#1b1d1e;row-gap:0;overflow:hidden}
.sv-hero>.et_pb_row{margin:0;height:100vh;height:max(100svh,42rem)}
.sv-hero>.et_pb_row:first-child>.et_pb_column{height:100%}
.sv-hall{height:100%}
.sv-hall::after{content:"";position:absolute;inset:0;background:linear-gradient(#0e0f1066,#0e0f1026 45%,#0e0f10d9)}
.sv-hero>.et_pb_row+.et_pb_row{align-self:center;margin:-100vh auto 0;margin-top:calc(max(100svh,42rem)*-1);padding-bottom:clamp(2rem,5vw,4.5rem);align-items:flex-end;align-content:flex-end;position:relative;z-index:2}
.sv-hero :is(h1,p){color:#fff}
.sv-hero .et_pb_button{width:fit-content;margin-top:.75rem}
.sv-bar{background:#e4e7e7;row-gap:0}
.sv-bar>.et_pb_row{margin-block:0}
.sv-bar :is(h2,li,b,strong){color:#1b1d1e}
.sv-bar>.et_pb_row+.et_pb_row>.et_pb_column{padding:0 0 clamp(4rem,8vw,8rem)}
.sv-all{width:100%;max-width:none;margin:0}
.sv-all img{display:block;width:100%;height:auto}
.sv-part{display:none}
.sv-weeks ol{list-style:none;padding:0;margin:0;font-size:clamp(1.25rem,1.9vw,1.9rem);line-height:1.3}
.sv-weeks li{padding:.35rem 0;margin:0}
.sv-weeks b{font-weight:600;margin-right:.5em}
.sv-weeks strong{display:inline-block;min-width:4.5em;font-weight:600}
.d5fx .sv-bar{height:460vh}
.d5fx .sv-bar>.et_pb_row{position:sticky;top:0;height:100vh;height:max(100svh,34rem);overflow:hidden}
.d5fx .sv-bar>.et_pb_row:first-child>.et_pb_column{position:absolute;right:0;left:auto;top:50%;width:max(100vw,150vh);max-width:none;aspect-ratio:2400/1400;transform:translateY(-46%)}
.d5fx .sv-all{display:none}
.d5fx .sv-part{display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;margin:0}
.d5fx .sv-part :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;max-width:none;object-fit:contain}
.d5fx .sv-plate{transform:translate(calc((1 - var(--in,1))*50%),calc((1 - var(--in,1))*12.6%))}
.d5fx .sv-tip{--o:calc(var(--f) + (1 - var(--in,1))*8);clip-path:polygon(${CUT.map(([x, y]) => `calc(${x}% + var(--o)*6.24%) calc(${y}% + var(--o)*1.58%)`).join(',')},110% 110%,110% 0%)}
.d5fx .sv-bar>.et_pb_row+.et_pb_row{align-self:center;margin:-100vh auto 0;margin-top:calc(max(100svh,34rem)*-1);z-index:2}
.d5fx .sv-bar>.et_pb_row+.et_pb_row>.et_pb_column{height:100%;justify-content:space-between;padding:clamp(4rem,11vh,8rem) 0 clamp(2rem,6vh,4rem)}
.d5fx .sv-weeks .et_pb_text_inner{display:flex;align-items:flex-end;gap:clamp(1.25rem,3vw,3rem)}
.sv-kg{font:600 clamp(7rem,21vw,23rem)/.75 var(--font-heading);letter-spacing:-.04em;font-variant-numeric:tabular-nums;white-space:nowrap;min-width:2.05em;color:#1b1d1e;padding:0;margin:0}
.sv-kg small{font-size:.3em;letter-spacing:-.01em}
.d5fx .sv-weeks li{display:none;padding:0}
.d5fx .sv-weeks li.now{display:block}
.d5fx .sv-weeks b{display:block}
.d5fx .sv-weeks strong{position:absolute;width:1px;height:1px;min-width:0;overflow:hidden;clip-path:inset(50%)}
.sv-back{aspect-ratio:1.1}
.sv-week{row-gap:0}
.sv-week>.et_pb_row+.et_pb_row{margin-top:clamp(2.5rem,5vw,5rem)}
.sv-table table{width:100%;table-layout:fixed;border:0;margin:0;border-collapse:collapse}
.sv-table :is(th,td){text-align:left;border:0;border-top:1px solid var(--border);padding:.55rem .5rem .55rem 0;vertical-align:middle;height:4.75rem;color:var(--text)}
.sv-table thead th{border:0;height:auto;font:500 1.125rem/1.5 var(--font-body)}
.sv-table tbody th{font:600 clamp(1.8rem,2.6vw,2.6rem)/1 var(--font-heading);font-variant-numeric:tabular-nums}
.sv-table a{display:flex;align-items:center;min-height:3.5rem;padding-inline:.9rem;font-weight:500;text-decoration:none;color:var(--text);background:var(--surface);transition:background-color .2s,color .2s}
.sv-table a:hover{background:var(--text);color:var(--bg)}
.sv-table a span{display:none}
.sv-first{row-gap:0}
.sv-first>.et_pb_row+.et_pb_row{padding-block:clamp(5.5rem,12vw,12rem)}
.sv-first h2,.sv-form h2,.sv-six h2,.sv-foot h3{text-wrap:balance}
.sv-worry h3{font-size:clamp(1.9rem,2.8vw,2.9rem);line-height:1;letter-spacing:-.02em;padding:0 0 .6rem;margin:0}
.sv-worry p{max-width:32rem;color:var(--text-muted);padding:0 0 clamp(2.25rem,4vw,4rem);margin:0}
.sv-worry p:last-child{padding-bottom:0}
.sv-pay{background:#1b1d1e}
.sv-price h3{font-size:clamp(1.9rem,2.8vw,2.9rem);line-height:1;letter-spacing:-.02em;color:#fff;padding:0 0 .6rem;margin:0}
.sv-price strong{display:block;font:600 clamp(6rem,14vw,15rem)/.8 var(--font-heading);letter-spacing:-.04em;color:#fff;margin-bottom:1.75rem}
.sv-price p{max-width:20rem;color:#c3c8c9}
.sv-book .et_pb_row{align-items:stretch}
.sv-bells{height:100%;min-height:46rem}
.sv-form{padding:clamp(4rem,8vw,8rem) var(--pad);justify-content:center}
.sv-form :is(.et_pb_contact_form_container,.pv-form){margin-top:2rem}
.sv-form :is(input,select){border-width:0 0 1px;background-color:transparent;padding-inline:0;color:var(--text)}
.sv-form select option{background:var(--surface);color:var(--text)}
.sv-foot{overflow:clip}
.sv-foot :is(h3,p,a,strong){color:var(--text)}
.sv-name p{font-size:46vw;font-weight:700;line-height:.78;letter-spacing:-.04em;text-align:center;padding:.06em 0 1.5vw;margin:clamp(1rem,4vw,5rem) 0 0}
.sv-name span{display:inline-block;transform:translateY(calc((1 - clamp(0,(var(--p,1) - var(--d,.42))*3.2,1))*-38%))}
.sv-name span:nth-child(2){--d:.465}.sv-name span:nth-child(3){--d:.51}.sv-name span:nth-child(4){--d:.555}.sv-name span:nth-child(5){--d:.6}.sv-name span:nth-child(6){--d:.645}
@media(max-width:980px){
.d5fx .sv-bar>.et_pb_row:first-child>.et_pb_column{width:150vw;right:-12vw;top:43%}
.d5fx .sv-weeks .et_pb_text_inner{flex-direction:column-reverse;align-items:flex-start;gap:1.5rem}
.sv-hero>.et_pb_row+.et_pb_row{row-gap:1.5rem}
.sv-kg{font-size:30vw}
.sv-six .et_pb_row,.sv-first .et_pb_row,.sv-week .et_pb_row,.sv-pay .et_pb_row{row-gap:2.5rem}
.sv-bells{min-height:0;height:auto;aspect-ratio:1.2}
.sv-table :is(table,tbody){display:block}
.sv-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.sv-table tr{display:block;border-top:1px solid var(--border);padding-block:1.25rem}
.sv-table tbody th{display:block;border:0;height:auto;padding:0 0 .75rem}
.sv-table td{display:none;border:0;height:auto;padding:0}
.sv-table td:has(a){display:inline-block;margin:0 .5rem .5rem 0}
.sv-table a{min-height:44px}
.sv-table a span{display:inline;margin-right:.45em}
}
@media(max-width:700px){
.d5fx .sv-bar>.et_pb_row:first-child>.et_pb_column{width:215vw;right:-28vw;top:41%}
.sv-kg{font-size:42vw}
.sv-pay strong{font-size:36vw}
.sv-grip{height:auto;aspect-ratio:1.15}
}
`
// Each plate slides along the bar, with a second copy of the bar's end in front of it. The weights come from the list in the text module.
const js = `
var R=document.querySelector('.sv-bar'),rod=R&&R.querySelector('.sv-rod');
if(rod&&!calm){var P=[].slice.call(R.querySelectorAll('.sv-plate')),F=[.63,1.15,1.59],E=P.map(function(e,i){var c=rod.cloneNode(true);c.classList.remove('sv-rod');c.classList.add('sv-tip');c.setAttribute('aria-hidden','true');c.querySelector('img').alt='';c.style.setProperty('--f',F[i]||1.59);e.after(c);return[e,c]}),
ol=R.querySelector('.sv-weeks ol'),li=[].slice.call(ol.children),W=li.map(function(x){return parseInt((x.querySelector('strong')||x).textContent,10)||0}),K=document.createElement('p'),n=li.length-1;K.className='sv-kg';K.setAttribute('aria-hidden','true');K.innerHTML='<span></span><small> kg</small>';ol.before(K);var N=K.firstChild,cl=function(x){return Math.min(1,Math.max(0,x))};
on(R,function(p){var k=W[0],now=0;for(var i=0;i<Math.max(n,E.length);i++){var q=cl((p-.12-i*.25)/.17),e=1-Math.pow(1-q,3);if(E[i])E[i].forEach(function(x){x.style.setProperty('--in',e.toFixed(4))});if(i<n){if(q>.55)now=i+1;k+=(W[i+1]-W[i])*cl((q-.35)/.4)}}N.textContent=Math.round(k);li.forEach(function(x,j){x.classList.toggle('now',j==now)})})}
`

export const svoris: Kit = {
  id: 'svoris',
  group: 'sport',
  page: { id: 'svoris-home', label: 'Strength gym home', sections: ['svoris-hero', 'svoris-bar', 'svoris-six', 'svoris-week', 'svoris-first', 'svoris-pay', 'svoris-book'] },
  sections,
  css,
  js,
}
