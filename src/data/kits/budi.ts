/* Budi (IT support): a clock runs through one night while you scroll. Names, prices and answer times are examples to replace. */

import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2.5rem, 5.4vw, 5.5rem)'
const airy = { lineHeight: '1.04em', tracking: '-0.045em' }
const answer = (time: string, title: string, text: string) => wide([col('3_5', [t(`<p>${time}</p>`, { cls: 'bu-time' })]), col('2_5', [t(`<h3>${title}</h3><p>${text}</p>`, { cls: 'bu-what' })])], { end: true, gap: 'clamp(1.5rem, 4vw, 4rem)' })

const sections: Kit['sections'] = [
  { ...header('header-budi', 'Header: name, Divi menu and phone, over the first picture', 'budi', ['What we look after', 'How fast we answer', 'Price'], '<p><a href="tel:+37060000000">+370 600 00000</a></p>', 'dark', 'budi'), cls: 'k-head bu-head' },
  {
    id: 'budi-hero',
    label: 'Hero: a clock runs through the night (as you scroll)',
    kind: 'dark',
    cls: 'bu-hero fx-pin',
    air: NO_AIR,
    rows: [
      full([pic('it-night.webp', 'Dark office tower at night with two lit windows', 'bu-sky', 1.5), pic('it-dawn.webp', 'The same city at sunrise', 'bu-sky bu-dawn', 1.78)]),
      wide([
        col('4_4', [
          h(1, 'You slept through it', 'clamp(3rem, 8.6vw, 9.25rem)', { lineHeight: '0.96em', tracking: '-0.045em' }),
          t('<ol><li><strong>02:14</strong> The mail server stops answering.</li><li><strong>02:16</strong> Rasa gets the alarm and sits down.</li><li><strong>02:41</strong> Mail runs again. Nothing is lost.</li><li><strong>07:30</strong> You open your laptop. It just works.</li></ol>', { cls: 'bu-log' }),
        ]),
      ]),
    ],
  },
  {
    id: 'budi-say',
    label: 'What you do, in one large sentence',
    kind: 'light',
    cls: 'bu-say',
    air: AIR,
    rows: [wide([col('4_4', [t('Budi looks after computers for offices of 5 to 80 people. Somebody here is awake every night, so problems are usually gone before your first coffee.', { size: 'clamp(1.8rem, 3.5vw, 3.6rem)', lineHeight: '1.22em', cls: 'bu-big' }), btn('Ask for a visit', '#ask')])])],
  },
  {
    id: 'budi-care',
    label: 'What you look after: two pictures, four short texts',
    kind: 'light',
    anchor: 'care',
    cls: 'bu-care',
    air: ['0px', AIR[1]],
    rows: [
      wide([col('3_5', [pic('it-laptop.webp', 'Laptop and a cup on a wooden table', 'k-par fx-pass bu-desk')]), col('2_5', [pic('it-cable.webp', 'One network cable on a pale background', 'k-par fx-pass bu-cable', 0.96)])], { end: true, gap: '8vw' }),
      wide([
        col('1_2', [h(2, 'Four things you stop thinking about', 'clamp(2.1rem, 4vw, 4rem)', airy)]),
        col('1_4', [t('<h3>Computers</h3><p>Set up, updated and replaced before they get slow.</p><h3>Network and Wi-Fi</h3><p>It reaches the meeting room too.</p>', { cls: 'bu-list' })]),
        col('1_4', [t('<h3>Mail and files</h3><p>One place for everything, and the right people can open it.</p><h3>Backups</h3><p>A copy every night. Once a month we restore one to check it works.</p>', { cls: 'bu-list' })]),
      ]),
    ],
  },
  {
    id: 'budi-fast',
    label: 'Answer times: the most urgent is the largest',
    kind: 'surface',
    anchor: 'fast',
    cls: 'bu-fast',
    air: AIR,
    rows: [
      wide([col('4_4', [h(2, 'How fast a person answers', H2, airy)])]),
      answer('15 minutes', 'Nobody can work', 'Any hour, any day, including Christmas.'),
      answer('1 hour', 'One person is stuck', 'Working days, 7 to 19.'),
      answer('The same day', 'A question, or a new laptop', 'Write to us and carry on.'),
    ],
  },
  {
    id: 'budi-price',
    label: 'One very large price',
    kind: 'light',
    anchor: 'price',
    cls: 'bu-price',
    air: AIR,
    rows: [
      wide(
        [
          col('3_5', [h(2, '€39', 'clamp(7rem, 21vw, 22rem)', { lineHeight: '0.8em', tracking: '-0.07em' })]),
          col('2_5', [t('For each person, each month. Nights, visits and backups are included.', LEAD), t('New equipment is extra, and we show you the invoice we paid. You can leave with one month’s notice and take every password with you.', { tone: 'muted' })]),
        ],
        { end: true, gap: '6vw' },
      ),
    ],
  },
  {
    id: 'budi-ask',
    label: 'Visit request beside a picture',
    kind: 'dark',
    anchor: 'ask',
    cls: 'bu-ask',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        cols: [
          col('1_2', [pic('it-repair.webp', 'Hands repairing an open laptop', 'k-par fx-pass bu-hands', 0.75)]),
          col(
            '1_2',
            [
              h(2, 'Ask us to look around', H2, airy),
              t('We come for an hour, check what you have and write down what we would change. It’s free, and the list is yours.', LEAD),
              form('Ask for a visit', 'Thank you. We’ll call on the next working day to agree a time.', [
                { id: 'name', label: 'Your name', kind: 'input', width: '1_2' },
                { id: 'phone', label: 'Phone', kind: 'input', width: '1_2', min: 8 },
                { id: 'size', label: 'How many people work with you?', kind: 'select', options: ['5 to 15', '16 to 40', '41 to 80', 'More than 80'] },
              ]),
            ],
            { cls: 'bu-form' },
          ),
        ],
      },
    ],
  },
  {
    id: 'footer-budi',
    label: 'Footer: office, contact and a name with a light on',
    kind: 'dark',
    part: 'footer',
    kit: 'budi',
    cls: 'k-foot bu-foot fx-in',
    air: [AIR[0], '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'In Lithuanian, “budi” means somebody is awake and on duty.', 'clamp(1.5rem, 2.4vw, 2.4rem)', { lineHeight: '1.25em', tracking: '-0.025em' })]),
        col('1_4', [t('<p><strong>Office</strong></p><p>Savanorių pr. 00<br>Vilnius</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/#fast">How fast we answer</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">bud<i>ı</i></p>', { cls: 'k-word bu-name' })]),
    ],
  },
]

const css = `
body{font-weight:300}
.bu-form h2,.bu-foot h3,.bu-fast h2{text-wrap:balance}
.bu-form :is(.et_pb_contact_captcha_question,.et_pb_contact_right p){color:#fff}
.bu-form :is(input,select)::placeholder{color:#b3bfc8;opacity:1}
.bu-head{background:#0f1720;--h:#fff}
.bu-head a,.bu-head .mobile_menu_bar::before{color:#fff}
.bu-head .et_mobile_menu a{color:var(--text)}
.bu-head .d5-wordmark a{font:400 1.7rem/44px var(--font-heading);letter-spacing:-.04em}
.bu-head .k-cta a{font-weight:400;line-height:44px}
body:has(.bu-hero) .bu-head{position:absolute;left:0;right:0;background:none}
.bu-hero{position:relative;background:#0b121a;row-gap:0}
.bu-hero>.et_pb_row{margin:0;height:100vh;height:max(100svh,36rem)}
.bu-hero>.et_pb_row:first-child{overflow:hidden}
.bu-hero>.et_pb_row:first-child>.et_pb_column{height:100%;position:relative}
.bu-hero>.et_pb_row:first-child>.et_pb_column::after{content:"";position:absolute;inset:0;background:linear-gradient(#0b121a8c,#0b121a26 40%,#0b121acc)}
.bu-sky{position:absolute;inset:0;width:100%;height:100%;max-width:none;margin:0}
.bu-sky :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:62% 50%}
.bu-dawn{opacity:var(--day,0)}
.bu-hero>.et_pb_row+.et_pb_row{align-self:center;margin:-100vh auto 0;margin-top:calc(max(100svh,36rem)*-1);z-index:2}
.bu-hero>.et_pb_row+.et_pb_row>.et_pb_column{height:100%;justify-content:space-between;padding:clamp(6.5rem,16vh,10rem) 0 clamp(2rem,5vh,3.5rem)}
.bu-hero :is(h1,li,strong){color:#fff}
.bu-hero h1{max-width:8em;text-wrap:balance}
.bu-log ol{list-style:none;padding:0;margin:0;font-size:clamp(1.25rem,2vw,2rem);line-height:1.3}
.bu-log li{padding:.3rem 0;margin:0}
.bu-log strong{font-weight:300;display:inline-block;min-width:3.6em}
.d5fx .bu-hero{height:420vh}
.d5fx .bu-hero>.et_pb_row{position:sticky;top:0}
.d5fx .bu-log .et_pb_text_inner{display:grid;grid-template-columns:auto 1fr;gap:1.5rem clamp(2rem,6vw,7rem);align-items:end}
.bu-clock{font:200 clamp(4.5rem,13vw,13.5rem)/.8 var(--font-heading);letter-spacing:-.06em;font-variant-numeric:tabular-nums;color:#fff;padding:0;margin:0}
.d5fx .bu-log ol{position:relative;min-height:2.6em}
.d5fx .bu-log li{position:absolute;left:0;bottom:0;padding:0;opacity:0;max-width:22em}
.d5fx .bu-log li.now{opacity:1;transition:opacity .45s}
.d5fx .bu-log strong{position:absolute;width:1px;height:1px;min-width:0;overflow:hidden;clip-path:inset(50%)}
.bu-big p{font-family:var(--font-heading);font-weight:200;letter-spacing:-.03em;max-width:24em;color:var(--text)}
.bu-say .et_pb_button{width:fit-content;margin-top:1.5rem}
.bu-desk{aspect-ratio:1.3}
.bu-cable{aspect-ratio:.78}
.bu-care{row-gap:0}
.bu-care>.et_pb_row+.et_pb_row{margin-top:clamp(3rem,6vw,6rem)}
.bu-care h2{max-width:9em;text-wrap:balance}
.bu-list h3{font-size:clamp(1.3rem,1.6vw,1.6rem);line-height:1.3;letter-spacing:-.02em;font-weight:400;padding:0 0 .35rem;margin:0}
.bu-list p{padding:0 0 clamp(2rem,3.5vw,3.5rem);margin:0;color:var(--text-muted)}
.bu-list p:last-child{padding-bottom:0}
.bu-fast{row-gap:0}
.bu-fast>.et_pb_row+.et_pb_row{margin-top:clamp(2.25rem,4.5vw,4.5rem)}
.bu-fast>.et_pb_row:nth-child(2){margin-top:clamp(3rem,7vw,7rem)}
.bu-time p{font:200 clamp(2.1rem,4.2vw,4.5rem)/1 var(--font-heading);letter-spacing:-.05em;white-space:nowrap;color:var(--text);padding:0;margin:0}
.bu-fast>.et_pb_row:nth-child(2) .bu-time p{font-size:clamp(3.4rem,10.6vw,11.5rem)}
.bu-fast>.et_pb_row:nth-child(3) .bu-time p{font-size:clamp(2.75rem,7vw,7.5rem)}
.bu-what h3{font-size:clamp(1.3rem,1.7vw,1.7rem);line-height:1.3;letter-spacing:-.02em;font-weight:400;padding:0 0 .25rem;margin:0}
.bu-what p{color:var(--text-muted);padding:0;margin:0}
.bu-ask{background:#17222d}
.bu-ask .et_pb_row{align-items:stretch}
.bu-ask :is(h2,p,label){color:#fff}
.bu-hands{height:100%;min-height:44rem}
.bu-form{padding:clamp(4rem,8vw,8rem) var(--pad);justify-content:center}
.bu-form :is(.et_pb_contact_form_container,.pv-form){margin-top:2rem}
.bu-form :is(input,select){border-width:0 0 1px;border-color:#8c9aa6;background-color:transparent;padding-inline:0;color:#fff}
.bu-form [data-type=select]::after,.bu-form .et_pb_contact_field[data-type=select]::after{border-top-color:#fff}
.bu-form select option{background:#fff;color:#17222d}
.bu-form :is(.et_pb_contact_submit,button){background-color:#fff;border-color:#fff;color:#17222d}
.bu-form :is(.et_pb_contact_submit,button):hover{background-color:#d5dee4;border-color:#d5dee4}
.bu-foot{background:#17222d;overflow:clip}
.bu-foot :is(h3,p,a,strong){color:#fff}
.bu-name p{font-size:41vw;font-weight:300;line-height:.78;letter-spacing:-.07em;text-align:center;color:#2c3b49;padding:.12em 0 0;margin:clamp(1rem,4vw,5rem) 0 -1vw}
.bu-name i{font-style:normal;position:relative;color:inherit}
.bu-name i::before{content:"";position:absolute;left:50%;top:.13em;width:.125em;height:.125em;border-radius:50%;transform:translateX(-50%);background:#ffd98f;opacity:clamp(.12,calc((var(--p,1) - .55)*4),1);box-shadow:0 0 .22em #ffd98f80}
@media(max-width:980px){
.d5fx .bu-log li{right:3.5rem}
.bu-sky :is(.et_pb_image_wrap,img){object-position:54% 50%}
.d5fx .bu-log .et_pb_text_inner{grid-template-columns:1fr}
.bu-clock{font-size:26vw}
.bu-care .et_pb_row{row-gap:2.5rem}
.bu-care>.et_pb_row:first-child .et_pb_column:last-child{width:62%;margin-left:auto}
.bu-fast .et_pb_row{row-gap:.75rem}
.bu-hands{min-height:0;height:auto;aspect-ratio:1.3}
}
`
// The times come from the list in the text module: change them there. The clock runs from the first to the last, and the sky gets light at the end.
const js = `
var N=document.querySelector('.bu-hero');
if(N&&!calm){var L=N.querySelector('.bu-log ol'),li=[].slice.call(L.children),T=li.map(function(x){var m=/(\\d+):(\\d+)/.exec(x.textContent)||[0,0,0];return m[1]*60+ +m[2]}),C=document.createElement('p'),n=li.length;C.className='bu-clock';C.setAttribute('aria-hidden','true');L.before(C);
on(N,function(p){var g=Math.min(1,Math.max(0,(p-.06)/.82))*(n-1),i=Math.min(n-2,Math.floor(g)),m=n>1?Math.round(T[i]+(T[i+1]-T[i])*(g-i)):T[0],k=Math.min(n-1,Math.floor(p*n*1.02));C.textContent=('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2);li.forEach(function(x,j){x.classList.toggle('now',j==k)});N.style.setProperty('--day',Math.min(1,Math.max(0,(p-.58)/.27)).toFixed(3))})}
`

export const budi: Kit = {
  id: 'budi',
  group: 'tech',
  page: { id: 'budi-home', label: 'IT support home', sections: ['budi-hero', 'budi-say', 'budi-care', 'budi-fast', 'budi-price', 'budi-ask'] },
  sections,
  css,
  js,
}
