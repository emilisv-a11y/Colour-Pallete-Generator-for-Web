/* Dešimt (private lessons): a sum is solved by hand while you scroll. Names, prices and promises are examples to replace. */

import { HAND } from './art'
import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2.6rem, 5.6vw, 5.75rem)'
const book = { lineHeight: '1.02em', tracking: '-0.035em' }
const YEARS = ['Years 5–8', 'Years 9–10', 'Years 11–12']
const SUBJECTS = [['Maths', '€24', '€27', '€32'], ['Lithuanian', '€24', '€27', '€32'], ['English', '€22', '€25', '€30'], ['Physics', '€24', '€27', '€32']]

const sections: Kit['sections'] = [
  { ...header('header-desimt', 'Header: name, Divi menu and phone, over the first picture', 'Dešimt', ['How we teach', 'Subjects and prices', 'For parents'], '<p><a href="tel:+37060000000">+370 600 00000</a></p>', 'light', 'desimt'), cls: 'k-head de-head' },
  {
    id: 'desimt-hero',
    label: 'Hero: large serif title on a sunlit picture',
    kind: 'surface',
    cls: 'de-hero fx-pass',
    air: NO_AIR,
    rows: [
      full([pic('lesson-books.webp', 'Stacks of books in a band of sunlight', 'k-par fx-pass de-sun', 1.41)]),
      wide([col('4_4', [h(1, 'Start from the mark you have', 'clamp(3.3rem, 8.4vw, 9rem)', { lineHeight: '0.94em', tracking: '-0.05em' }), t('One teacher, one pupil, once a week. Maths, languages and physics for years 5 to 12, in Kaunas or online.', LEAD), btn('Book a trial lesson', '#try')])]),
    ],
  },
  {
    id: 'desimt-sum',
    label: 'How you teach: a sum on squared paper (writes itself as you scroll)',
    kind: 'light',
    anchor: 'sum',
    cls: 'de-sum fx-pin',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cols: [
          col('2_5', [h(2, 'We find the line where it went wrong', 'clamp(2.4rem, 4.5vw, 4.6rem)', book), t('<ol><li>Your child solves it their own way first. We keep quiet and watch.</li><li>Here it is. The 3 has to multiply the 2 as well. The rest was done correctly.</li><li>We fix that one line together, and they finish it alone.</li><li>Next week they get three more like it. When all three come out right, we move on.</li></ol>', { cls: 'de-steps' })], { cls: 'de-say' }),
          col('3_5', [t('<p>3(x − 2) = 2x + 5</p><p class="bad">3x − 2 = 2x + 5</p><p class="fix">3x − 6 = 2x + 5</p><p>3x − 2x = 5 + 6</p><p>x = 11</p><p class="ten">10</p>', { cls: 'de-lines' })], { cls: 'de-paper' }),
        ],
      },
    ],
  },
  {
    id: 'desimt-prices',
    label: 'Price table: subject by school year',
    kind: 'light',
    anchor: 'les',
    cls: 'de-prices',
    air: AIR,
    rows: [
      wide([
        col('4_4', [
          h(2, 'A lesson is 60 minutes', H2, book),
          t(`<table><thead><tr><th>Subject</th>${YEARS.map((y) => `<th>${y}</th>`).join('')}</tr></thead><tbody>${SUBJECTS.map(([a, ...p]) => `<tr><th>${a}</th>${p.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`, { cls: 'de-table' }),
          t('Years 11 and 12 include exam practice with past papers. You pay after each lesson, and moving one is free until the evening before.', LEAD),
        ]),
      ]),
    ],
  },
  {
    id: 'desimt-same',
    label: 'One promise beside a large picture',
    kind: 'light',
    cls: 'de-same',
    air: ['0px', AIR[1]],
    rows: [wide([col('3_5', [pic('lesson-writing.webp', 'Hand writing in a notebook', 'k-par fx-pass de-write', 1.47)]), col('2_5', [h(2, 'The same teacher every week', 'clamp(2.4rem, 4.4vw, 4.5rem)', book), t('So nobody has to explain from the beginning again. If the two of them don’t get on, tell us and we change it.', LEAD)])], { end: true, gap: 'clamp(2rem, 4vw, 4rem)' })],
  },
  {
    id: 'desimt-parents',
    label: 'What parents get: an example message',
    kind: 'surface',
    anchor: 'par',
    cls: 'de-parents',
    air: AIR,
    rows: [
      wide([col('1_2', [h(2, 'Parents get three lines after each lesson', H2, book), t('What went well, what didn’t, and what to practise. No long reports.', LEAD)]), col('1_2', [t('<p>Brackets are fine now.</p><p>Word problems still take too long.</p><p>Please do 14, 15 and 18 by Tuesday.</p><p><small>An example, sent after a maths lesson in year 8</small></p>', { cls: 'de-note' })])], { gap: 'clamp(2rem, 5vw, 6rem)' }),
    ],
  },
  {
    id: 'desimt-try',
    label: 'Classroom picture and a trial lesson form',
    kind: 'light',
    anchor: 'try',
    cls: 'de-try',
    air: NO_AIR,
    rows: [
      full([pic('lesson-room.webp', 'Bright, quiet classroom with desks', 'k-view fx-pass de-room', 1.78)]),
      wide(
        [
          col('1_2', [h(2, 'The first lesson is €10', H2, book), t('Bring the last test, with all its red marks. After the lesson we tell you honestly how many you need, or that you don’t need us.', LEAD)]),
          col('1_2', [
            form('Book a trial lesson', 'Thank you. We’ll call within one working day to agree the day and time.', [
              { id: 'subject', label: 'Subject', kind: 'select', width: '1_2', options: SUBJECTS.map((s) => s[0]) },
              { id: 'year', label: 'School year', kind: 'select', width: '1_2', options: YEARS },
              { id: 'name', label: 'Parent’s name', kind: 'input', width: '1_2' },
              { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
              { id: 'where', label: 'Where?', kind: 'select', options: ['In Kaunas', 'Online'] },
            ]),
          ]),
        ],
        { gap: 'clamp(2rem, 5vw, 6rem)' },
      ),
    ],
  },
  {
    id: 'footer-desimt',
    label: 'Footer: classroom, contact and an underlined name',
    kind: 'dark',
    part: 'footer',
    kit: 'desimt',
    cls: 'k-foot de-foot fx-in',
    air: [AIR[0], '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Dešimt means ten, the best mark in a Lithuanian school.', 'clamp(1.7rem, 2.6vw, 2.6rem)', { lineHeight: '1.2em', tracking: '-0.025em' })]),
        col('1_4', [t('<p><strong>Classroom</strong></p><p>Laisvės al. 00, Kaunas<br>Weekdays 14 to 20</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/#les">Subjects and prices</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">Dešimt</p>', { cls: 'k-word de-name' })]),
    ],
  },
]

const line = (path: string, box: string, width: number) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='${box}' preserveAspectRatio='none' fill='none' stroke='%23ff8178' stroke-width='${width}' stroke-linecap='round'%3E%3Cpath vector-effect='non-scaling-stroke' d='${path}'/%3E%3C/svg%3E")`
const css = `
@font-face{font-family:"Desimt hand";src:url(${HAND}) format("woff2");font-weight:500}
.de-head .d5-wordmark a{font:400 1.9rem/44px var(--font-heading);letter-spacing:-.03em}
.de-head .k-cta a{font-weight:500;line-height:44px}
body:has(.de-hero) .de-head{position:absolute;left:0;right:0;background:none;--h:#1c2a56}
body:has(.de-hero) .de-head a,body:has(.de-hero) .de-head .mobile_menu_bar::before{color:#1c2a56}
body:has(.de-hero) .de-head .et_mobile_menu a{color:var(--text)}
.de-hero{position:relative;background:#c9c8d2;row-gap:0;overflow:hidden}
.de-hero>.et_pb_row{margin:0;height:100vh;height:max(100svh,42rem)}
.de-hero>.et_pb_row:first-child>.et_pb_column{height:100%}
.de-sun{height:100%}
.de-hero>.et_pb_row+.et_pb_row{align-self:center;margin:-100vh auto 0;margin-top:calc(max(100svh,42rem)*-1);padding-top:clamp(7rem,18vh,11rem);position:relative;z-index:2}
.de-hero :is(h1,p){color:#1c2a56}
.de-hero h1{max-width:6.4em;text-wrap:balance}
.de-hero .et_pb_text{max-width:27rem}
.de-hero .et_pb_button{width:fit-content;margin-top:.75rem;background-color:#1c2a56;border-color:#1c2a56;color:#fff}
.de-hero .et_pb_button:hover{background-color:#40559b;border-color:#40559b}
.de-sum>.et_pb_row{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);margin:0;min-height:100vh;min-height:max(100svh,36rem);align-items:stretch}
.de-sum>.et_pb_row>.et_pb_column{width:100%;max-width:none;margin:0}
.de-say{padding:3rem var(--pad);justify-content:center;row-gap:2rem}
.de-say h2{text-wrap:balance}
.de-steps ol{list-style:none;padding:0;margin:0;font-size:clamp(1.125rem,1.4vw,1.35rem);line-height:1.5}
.de-steps li{padding:.4rem 0;margin:0;max-width:24em;color:var(--text)}
.de-paper{--q:clamp(1.5rem,2.6vw,2.6rem);position:relative;justify-content:center;padding:calc(var(--q)*2) var(--q) calc(var(--q)*2) calc(var(--q)*4);background:#fbfcfe linear-gradient(#c7d4ea 1px,transparent 1px) 0 0/var(--q) var(--q);background-image:linear-gradient(#c7d4ea 1px,transparent 1px),linear-gradient(90deg,#c7d4ea 1px,transparent 1px)}
.de-paper::before{content:"";position:absolute;inset:0 auto 0 calc(var(--q)*2);width:1.5px;background:#e2908c}
.de-paper .et_pb_text,.de-paper .et_pb_text_inner{position:static}
.de-lines p{position:relative;width:fit-content;white-space:nowrap;font:500 calc(var(--q)*1.9)/calc(var(--q)*2) "Desimt hand",cursive;color:#23408f;padding:0;margin:0;clip-path:inset(-20% calc(100% - var(--w,1)*106%) -20% -5%)}
.de-lines .bad{text-decoration:line-through #c22f2a 2px;clip-path:none}
.de-lines .fix{color:#c22f2a}
.de-lines .ten{position:absolute;right:calc(var(--q)*2);bottom:calc(var(--q)*2);font-size:calc(var(--q)*5);line-height:1;color:#c22f2a;transform:rotate(-7deg);clip-path:none;opacity:var(--t,1)}
.d5fx .de-sum{height:440vh}
.d5fx .de-sum>.et_pb_row{position:sticky;top:0;height:100vh;height:max(100svh,36rem);overflow:hidden}
.d5fx .de-steps ol{position:relative;min-height:6em}
.d5fx .de-steps li{position:absolute;inset:0 0 auto;padding:0;opacity:0}
.d5fx .de-steps li.now{opacity:1;transition:opacity .45s}
.d5fx .de-lines .bad{text-decoration:none}
.de-lines .bad span{display:block;clip-path:inset(-20% calc(100% - var(--w,1)*106%) -20% -5%);opacity:var(--o,1)}
.de-lines .bad svg{position:absolute;left:-.35em;top:0;width:3.4em;height:1.1em;overflow:visible;fill:none;stroke:#c22f2a;stroke-width:3;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--c,1))}
.de-table{margin-top:clamp(2rem,4vw,4.5rem)}
.de-table table{width:100%;border:0;margin:0;border-collapse:collapse}
.de-table :is(th,td){padding:clamp(1rem,1.9vw,1.9rem) 0 clamp(1rem,1.9vw,1.9rem) .75rem;border:0;border-bottom:1px solid var(--border);text-align:right;font:400 clamp(1.05rem,1.4vw,1.35rem)/1.3 var(--font-body);color:var(--text);vertical-align:middle}
.de-table tr>:first-child{text-align:left;padding-left:0}
.de-table thead th{font-size:1rem;color:var(--text-muted);padding-top:0}
.de-table tbody th{font:300 clamp(1.6rem,4.2vw,4.25rem)/1.05 var(--font-heading);letter-spacing:-.035em}
.de-prices .et_pb_text:last-child{margin-top:1.5rem;max-width:44rem}
.de-write{aspect-ratio:1.15}
.de-same h2,.de-parents h2,.de-foot h3,.de-try h2,.de-prices h2{text-wrap:balance}
.de-note{background:#fff;padding:clamp(2rem,4vw,4rem)}
.de-note p{font:300 clamp(1.4rem,2.2vw,2.2rem)/1.4 var(--font-heading);letter-spacing:-.015em;color:#1c2a56;padding:0 0 1.1rem;margin:0}
.de-note p:last-child{padding:.9rem 0 0;line-height:1.4}
.de-note small{font:400 1rem/1.5 var(--font-body);letter-spacing:0;color:#56618a}
.de-try{row-gap:0}
.de-try>.et_pb_row+.et_pb_row{padding-block:clamp(5.5rem,12vw,12rem)}
.de-try :is(input,select){border-width:0 0 1px;background-color:transparent;padding-inline:0;color:var(--text)}
.de-try select option{background:var(--surface);color:var(--text)}
.de-try .et_pb_row+.et_pb_row p{max-width:27rem}
.de-foot{background:#1c2a56;overflow:clip}
.de-foot :is(h3,p,a,strong){color:#fff}
.de-name p{position:relative;font-size:32vw;font-weight:300;line-height:.95;letter-spacing:-.06em;text-align:center;padding:0 0 .17em;margin:clamp(0rem,3vw,4rem) 0 0}
.de-name p::after{content:"";position:absolute;left:6%;bottom:.1em;width:88%;height:4vw;background:${line('M4 26C180 6 420 4 620 14S900 26 996 8', '0 -4 1000 40', 5)} center/100% 100% no-repeat;clip-path:inset(-20% calc(100% - clamp(0,(var(--p,1) - .5)*2.2,1)*100%) -20% 0)}
@media(max-width:980px){
.de-sum>.et_pb_row{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr}
.de-say{padding-block:clamp(3rem,8vh,5rem) 1.5rem;row-gap:1.25rem}
.d5fx .de-steps ol{min-height:4.8em}
.de-paper{--q:clamp(1.15rem,4.6vw,2.4rem);padding-left:calc(var(--q)*3)}
.de-paper::before{left:calc(var(--q)*1.5)}
.de-same .et_pb_row,.de-parents .et_pb_row,.de-try .et_pb_row{row-gap:2.5rem}
}
@media(max-width:560px){
.de-table thead th{font-size:.9375rem}
.de-room{height:auto;aspect-ratio:1.1}
}
`
// The sum writes itself line by line. The line with class "bad" gets a red ring, the line "fix" its correction, "ten" is the mark at the end.
const js = `
var S=document.querySelector('.de-sum');
if(S&&!calm){var P=[].slice.call(S.querySelectorAll('.de-lines p:not(.ten)')),B=S.querySelector('.bad'),X=S.querySelector('.fix'),M=S.querySelector('.ten'),li=[].slice.call(S.querySelectorAll('.de-steps li')),u=function(p,a,b){return Math.min(1,Math.max(0,(p-a)/(b-a)))};
if(B){var s=document.createElement('span');while(B.firstChild)s.appendChild(B.firstChild);B.appendChild(s);B.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 340 110" preserveAspectRatio="none"><path pathLength="1" d="M40 20C120-8 300-6 328 40 350 92 210 116 110 106 20 98-14 62 22 34 44 16 96 8 150 8"/></svg>')}
var f=Math.max(0,P.indexOf(X)),a=P.slice(0,f),z=P.slice(f+1),W=P.map(function(e){var i=a.indexOf(e),j=z.indexOf(e);return e==X?[.5,.6]:i>=0?[.02+i*.24/a.length,.12+i*.24/a.length]:[.64+j*.2/z.length,.64+(j+.8)*.2/z.length]});
on(S,function(p){P.forEach(function(e,i){e.style.setProperty('--w',u(p,W[i][0],W[i][1]).toFixed(3))});if(B){B.style.setProperty('--c',u(p,.28,.38).toFixed(3));B.style.setProperty('--o',(1-.55*u(p,.46,.52)).toFixed(3))}if(M)M.style.setProperty('--t',u(p,.86,.9).toFixed(3));var k=p<.27?0:p<.48?1:p<.84?2:3;li.forEach(function(x,n){x.classList.toggle('now',n==Math.min(k,li.length-1))})})}
`

export const desimt: Kit = {
  id: 'desimt',
  group: 'education',
  page: { id: 'desimt-home', label: 'Private lessons home', sections: ['desimt-hero', 'desimt-sum', 'desimt-prices', 'desimt-same', 'desimt-parents', 'desimt-try'] },
  sections,
  css,
  js,
}
