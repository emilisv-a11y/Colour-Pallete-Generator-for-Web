/* Pamaina (staff rota app): fill a gap in the rota, then a phone that changes while you scroll. Names and prices are examples to replace. */

import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2.25rem, 5vw, 4.75rem)'
const tight = { lineHeight: '1.02em', tracking: '-0.025em' }
const code = (label: string, html: string) => ({ type: 'code' as const, label, html })
const shift = (text: string, cls: string) => `<span class="sa-s sa-${cls}">${text}</span>`
const M = shift('8–16', 'm')
const E = shift('14–22', 'e')
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const row = (name: string, cells: string[]) => `<tr data-p="${name}"><th>${name}</th>${cells.map((c, i) => `<td${i < 3 ? ' class="wk"' : ''}>${c}</td>`).join('')}</tr>`
const ROTA = `<div class="sa-app"><div><table class="sa-rota"><thead><tr><th>Week 2</th>${DAYS.map((d, i) => `<th${i < 3 ? ' class="wk"' : ''}>${d}</th>`).join('')}</tr></thead><tbody>${row('Jonas', [M, '', M, '', '', shift('8–16', 'gap')])}${row('Ieva', ['', M, '', M, M, ''])}${row('Lukas', [E, E, '', E, '', ''])}${row('Ugnė', ['', '', E, '', E, E])}</tbody></table><p class="sa-key">Blue is morning, pink is evening, a dashed box needs someone, green is just covered.</p></div><div class="sa-ask"><p class="sa-q" tabindex="-1">Who should take Jonas’s shift?</p><ul><li><span>Ieva<small>24 hours so far</small></span><button type="button" data-n="Ieva">Ask Ieva</button></li><li><span>Lukas<small>Late shift on Thursday</small></span><button type="button" data-n="Lukas">Ask Lukas</button></li></ul><div class="sa-res" role="status"></div></div></div>`

const line = (a: string, b: string, c = 'none') => `<p class="r r-${c}"><span>${a}</span><span>${b}</span></p>`
const phone = (label: string, inner: string) => code(label, `<div class="sa-phone"><div class="sa-glass"><div class="scr">${inner}</div></div></div>`)
const month = (title: string, text: string, screen: ReturnType<typeof code>) => wide([col('1_2', [h(2, title, H2, tight), t(text, LEAD)]), col('1_2', [screen])], { middle: true, cls: 'sa-step' })
const no = (title: string, text: string) => col('1_3', [h(3, title, '1.625rem', { lineHeight: '1.15em' }), t(text)])

const sections: Kit['sections'] = [
  header('header-saas', 'Header: name, Divi menu and trial link', 'Pamaina', ['How it works', 'Price', 'Is it for you?'], '<p><a href="#go">Start a free trial</a></p>', 'secondary', 'saas'),
  {
    id: 'saas-hero',
    label: 'App hero: the problem in one line, phone beside it',
    kind: 'secondary',
    cls: 'sa-hero',
    air: ['1rem', 'clamp(2rem, 5vw, 5rem)'],
    rows: [
      wide(
        [
          col('1_2', [h(1, 'Jonas is ill on Saturday. Who can cover?', 'clamp(3rem, 5.9vw, 6.75rem)', { lineHeight: '0.96em', tracking: '-0.035em' }), t('Pamaina finds who is free, asks them, and updates the rota. For cafés, shops and salons with 5 to 50 people.', LEAD), btn('Start a free trial', '#go')]),
          col('1_2', [pic('saas-phone.webp', 'A phone asking Ieva if she can take Saturday, 8 to 16, surrounded by coloured shift blocks', 'sa-pic fx-pass', 1.15)]),
        ],
        { middle: true, gap: '0px' },
      ),
    ],
  },
  {
    id: 'saas-try',
    label: 'Rota you can try: ask someone to cover',
    kind: 'light',
    anchor: 'try',
    air: AIR,
    rows: [wide([col('4_4', [h(2, 'Fill the gap in one tap', H2, tight), t('Here is a week with a hole in it. Ask someone and see what happens.', LEAD)])]), wide([col('4_4', [code('Rota demo', ROTA)])])],
  },
  {
    id: 'saas-month',
    label: 'Three moments of the month on one phone (changes as you scroll)',
    kind: 'light',
    cls: 'sa-story',
    air: NO_AIR,
    rows: [
      month('On Sunday, copy last week', 'Move what changed and press send. Everyone gets their own shifts by text message.', phone('Phone: your week', `<p class="h">Your week</p>${line('Monday', 'Free')}${line('Tuesday', 'Free')}${line('Wednesday', '14–22', 'mint')}${line('Thursday', 'Free')}${line('Friday', '14–22', 'mint')}${line('Saturday', '14–22', 'mint')}${line('Sunday', 'Free')}<p class="s2">24 hours, Ugnė.</p>`)),
      month('Someone’s ill? Stay in bed too', 'Pamaina asks everyone who is free and rested. The first yes gets the shift, and the rota updates itself.', phone('Phone: can you cover?', `<p class="h">Hi Ieva</p><div class="c">Jonas is ill. Can you take<b>Saturday, 8 to 16?</b><p class="y">Yes, I can</p></div><p class="ok">Thank you! It’s in your week.</p><p class="s2">Your week</p>${line('Tuesday', '8–16', 'sky')}${line('Thursday', '8–16', 'sky')}${line('Saturday', '8–16', 'mint')}`)),
      month('On the first, send the hours', 'They’re already added up, with evenings and Sundays apart. One file for your accountant.', phone('Phone: hours', `<p class="h">December</p>${line('Ieva', '142 h', 'sun')}${line('Jonas', '128 h', 'sun')}${line('Lukas', '151 h', 'sun')}${line('Ugnė', '136 h', 'sun')}<p class="s2">557 hours together. Everyone has checked theirs.</p><p class="y">Send to the accountant</p>`)),
    ],
  },
  {
    id: 'saas-price',
    label: 'One price with a team size slider',
    kind: 'light',
    anchor: 'price',
    air: AIR,
    rows: [
      wide(
        [
          col('1_2', [h(2, '€2 a person, and that’s the whole price list', H2, tight), t('Everything is included. No set-up fee, and you can stop at the end of any month.', LEAD)]),
          col('1_2', [code('Price slider (€2 a person)', '<div class="sa-calc" data-price="2"><output>€28</output><p>a month for <span>14</span> people</p><label>How many people are on your rota?<input type="range" min="5" max="50" value="14"></label></div>')]),
        ],
        { middle: true, gap: 'clamp(2rem, 8vw, 9rem)' },
      ),
    ],
  },
  {
    id: 'saas-fit',
    label: 'Honest list: when it is the wrong tool',
    kind: 'light',
    anchor: 'fit',
    air: ['0px', AIR[1]],
    rows: [
      wide([col('4_4', [h(2, 'When it’s the wrong tool', H2, tight)])]),
      wide([no('You need payroll', 'Pamaina counts hours. It doesn’t work out wages or tax.'), no('You have more than 50 people', 'Big teams need approval steps we don’t have.'), no('Your team has no phones at work', 'They can still print the rota, but swaps need a message.')], { gap: 'clamp(1.5rem, 5vw, 5rem)' }),
    ],
  },
  {
    id: 'saas-go',
    label: 'Free trial with one field',
    kind: 'dark',
    anchor: 'go',
    cls: 'sa-go',
    air: AIR,
    rows: [
      wide(
        [
          col('4_4', [
            h(2, 'Try it on next week’s rota', 'clamp(2.75rem, 7vw, 7.25rem)', { lineHeight: '0.98em', tracking: '-0.035em' }),
            t('Free for 14 days, then €2 a person. We don’t ask for a card.', LEAD),
            form('Start a free trial', 'Thank you. We will email your login link within one working day. Nothing by then? Look in spam, or write to labas@example.com.', [{ id: 'email', label: 'Work email', kind: 'email' }]),
          ]),
        ],
        { align: 'center' },
      ),
    ],
  },
  {
    id: 'footer-saas',
    label: 'Footer: links and the name as seven days',
    kind: 'dark',
    part: 'footer',
    kit: 'saas',
    cls: 'k-foot sa-foot',
    air: ['clamp(4rem, 8vw, 8rem)', '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Send us a photo of your paper rota and we’ll type in the first week for you.', 'clamp(1.5rem, 2.2vw, 2.125rem)', { lineHeight: '1.2em' })]),
        col('1_4', [t('<p><strong>Product</strong></p><p><a href="/#try">How it works</a><br><a href="/#price">Price</a><br><a href="/#fit">Is it for you?</a></p>')]),
        col('1_4', [t('<p><strong>Help</strong></p><p><a href="mailto:labas@example.com">labas@example.com</a><br>Pamaina, Kaunas<br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([code('Name as a week (one letter a day)', `<div class="sa-week fx-in" aria-hidden="true">${[...'Pamaina'].map((c, i) => `<span>${[...DAYS, 'Sun'][i]}<i>${c}</i></span>`).join('')}</div>`)]),
    ],
  },
]

const css = `
.sa-hero{overflow:clip;color:#2a1a4a}
.sa-hero .et_pb_button{background-color:#2a1a4a;border-color:#2a1a4a;color:#fff}
.sa-hero .et_pb_button:hover{background-color:#47317a}
.sa-hero .et_pb_column:first-child{position:relative;z-index:1}
.sa-hero .et_pb_text{max-width:28rem}
.sa-pic{width:147%;max-width:none;margin:-6% -32% -10% -15%;transform:translateY(calc((var(--p,.5) - .5)*-14%))}
.sa-pic img{width:100%;height:auto;-webkit-mask:linear-gradient(90deg,transparent,#000 7%),linear-gradient(transparent,#000 6%,#000 94%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,transparent,#000 7%),linear-gradient(transparent,#000 6%,#000 94%,transparent);mask-composite:intersect}
.sa-app{--ink:#2a1a4a;--soft:#5d5178;color:var(--ink);background:#f5f2fb;border-radius:32px;padding:clamp(1rem,3.2vw,3rem);display:grid;grid-template-columns:minmax(0,1fr) 20rem;gap:clamp(1.5rem,3vw,3rem);align-items:start;text-align:left}
.sa-app :is(p,ul,li){margin:0;padding:0;list-style:none}
.sa-ask{background:#fff;border-radius:20px;padding:1.5rem}
.sa-ask .sa-q{font-weight:600;font-size:1.125rem;line-height:1.4;padding-bottom:.75rem}
.sa-q:focus{outline:none}
.sa-rota{table-layout:fixed;width:100%;border:0;margin:0;border-collapse:collapse;font-variant-numeric:tabular-nums}
.sa-rota :is(th,td){padding:.25rem;height:4rem;border:0;border-top:1px solid #e4dfee;text-align:left;font-weight:600;color:var(--ink);vertical-align:middle}
.sa-rota thead th{height:2.4rem;border:0}
.sa-rota th:first-child{width:5.5rem}
.sa-s{display:flex;align-items:center;height:3.4rem;border-radius:12px;padding:0 .6rem;font-weight:600;font-size:.9375rem;white-space:nowrap}
.sa-m{background:#a9d6ff}.sa-e{background:#ffb3c9}.sa-gap{border:2px dashed #a3123f;color:#a3123f}.sa-ill{color:var(--soft)}
.sa-in{background:#a5e8c5;animation:sa-land .5s cubic-bezier(.16,1,.3,1)}
@keyframes sa-land{from{transform:translateX(2.5rem) scale(.9)}}
.sa-app .sa-key{margin-top:.75rem;color:var(--soft);font-size:.9375rem}
.sa-ask li{border-top:1px solid #e4dfee;padding:.8rem 0;display:flex;justify-content:space-between;gap:.75rem;align-items:center;font-size:1rem}
.sa-ask small{display:block;color:var(--soft);font-size:.9375rem;line-height:1.35}
.sa-ask button{min-height:44px;padding:0 1rem;border:2px solid var(--ink);background:#fff;color:var(--ink);border-radius:10px;font:600 1rem var(--font-body);cursor:pointer;white-space:nowrap}
.sa-ask button:is(:hover,li:first-child button){background:var(--ink);color:#fff}
.sa-ask button:disabled{opacity:.55;cursor:default}
.sa-app :focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.sa-ask .sa-done{background:#a5e8c5;border-radius:12px;padding:1rem;margin-bottom:.75rem;font-size:1rem}
.sa-story{--c0:#a5e8c5;--c1:#ffb3c9;--c2:#ffd23f;color:#2a1a4a;background:none;position:relative;row-gap:0}
.sa-story>.et_pb_row{margin:0;width:100%;max-width:none;padding:clamp(4rem,8vw,8rem) var(--pad)}
.sa-story>.et_pb_row:nth-of-type(1){background:var(--c0)}.sa-story>.et_pb_row:nth-of-type(2){background:var(--c1)}.sa-story>.et_pb_row:nth-of-type(3){background:var(--c2)}
.sa-story :is(h2,.et_pb_text,.et_pb_text p){color:#2a1a4a}
.sa-story .et_pb_text{max-width:27rem}
.sa-phone{width:min(21rem,100%);aspect-ratio:9/18.6;background:#2a1a4a;border-radius:3.1rem;padding:.7rem;margin:0 auto;box-sizing:border-box}
.sa-glass{position:relative;height:100%;background:#fff;border-radius:2.5rem;overflow:hidden}
.sa-glass .scr{padding:3.25rem 1.35rem 1.5rem;font-size:1rem;line-height:1.4;color:#2a1a4a;text-align:left}
.scr p{padding:0;margin:0;color:#2a1a4a}
.scr .h{font:600 1.75rem/1.1 var(--font-heading);letter-spacing:-.02em;margin-bottom:1.25rem}
.scr .r{display:flex;justify-content:space-between;padding:.85rem 1rem;border-radius:13px;font-weight:600;margin-top:.5rem;background:#f5f2fb}
.scr .r-mint{background:#a5e8c5}.scr .r-sky{background:#a9d6ff}.scr .r-sun{background:#ffd23f}
.scr .c{background:#ffb3c9;border-radius:18px;padding:1.1rem}
.scr .c b{display:block;font:600 1.4rem/1.15 var(--font-heading);margin:.25rem 0 1rem}
.scr .y{background:#2a1a4a;color:#fff;border-radius:12px;text-align:center;padding:.8rem;font-weight:600}
.scr .ok{background:#a5e8c5;border-radius:13px;padding:.85rem 1rem;margin-top:.75rem;font-weight:600}
.scr .s2{color:#5d5178;margin:1.25rem 0 .75rem}
.sa-hold{display:none}
@media(min-width:981px){
.d5fx .sa-story.on{background:var(--c0);transition:background-color .7s}
.d5fx .sa-story.on[data-s="1"]{background:var(--c1)}
.d5fx .sa-story.on[data-s="2"]{background:var(--c2)}
.d5fx .sa-story.on>.et_pb_row{background:none;min-height:100vh}
.d5fx .sa-story.on .sa-step .sa-phone{visibility:hidden}
.d5fx .sa-story.on .sa-hold{display:block;position:absolute;inset:0 0 0 50%;pointer-events:none}
.sa-hold>div{position:sticky;top:0;height:100vh;display:grid;place-items:center}
.sa-story .sa-phone{width:min(21rem,42vh)}
.sa-hold .scr{position:absolute;inset:0;opacity:0;transform:translateY(2.5rem);transition:opacity .45s,transform .7s cubic-bezier(.16,1,.3,1)}
.sa-hold .scr.show{opacity:1;transform:none}
}
.sa-calc{background:#a9d6ff;color:#2a1a4a;border-radius:32px;padding:clamp(1.75rem,4vw,3.75rem);text-align:left}
.sa-calc output{display:block;font:700 clamp(4.5rem,11vw,10rem)/.9 var(--font-heading);letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.sa-calc p{font-size:1.25rem;margin:.5rem 0 0;padding:0;color:#2a1a4a}
.sa-calc label{display:block;margin-top:2.5rem;font-weight:600;font-size:1.0625rem}
.sa-calc input{display:block;width:100%;margin-top:.25rem;appearance:none;-webkit-appearance:none;min-height:44px;padding:0;border:0;background:linear-gradient(#2a1a4a,#2a1a4a) center/100% 4px no-repeat;border-radius:0;cursor:grab}
.sa-calc input::-webkit-slider-thumb{-webkit-appearance:none;width:36px;height:36px;border-radius:12px;background:#2a1a4a;border:5px solid #a9d6ff;box-sizing:content-box}
.sa-calc input::-moz-range-thumb{width:36px;height:36px;border-radius:12px;background:#2a1a4a;border:5px solid #a9d6ff}
.sa-calc input:focus-visible{outline:3px solid #2a1a4a;outline-offset:3px}
.sa-go{background:#2a1a4a;border-radius:40px 40px 0 0}
.sa-go .et_pb_button{background-color:#ffd23f;border-color:#ffd23f;color:#2a1a4a}
.sa-go .et_pb_button:hover{background-color:#ffe07a}
.sa-go :is(.et_pb_contact_form_container,.pv-form){width:100%;max-width:32rem;margin:2rem auto 0;text-align:left}
.sa-go :is(label,.et_pb_contact_captcha_question){color:#fff}
.sa-foot{background:#2a1a4a;overflow:clip}
.sa-week{display:grid;grid-template-columns:repeat(7,1fr);gap:clamp(.25rem,.8vw,.8rem);padding:clamp(2rem,4vw,4rem) clamp(.5rem,1.5vw,1.5rem) clamp(.5rem,1.5vw,1.5rem)}
.sa-week span{--q:clamp(0,calc(var(--p,1)*1.9 - .3 - var(--i)*.1),1);transform:translateY(calc((1 - var(--q))*60%)) rotate(calc((1 - var(--q))*var(--a)));font-size:clamp(.75rem,1.1vw,1rem);text-align:center;color:#d9d0ee}
.sa-week i{font:700 13.5vw/1 var(--font-heading);color:#2a1a4a;background:var(--c);border-radius:clamp(8px,1.8vw,28px);display:grid;place-items:center;height:17vw;margin-top:.5rem;padding-bottom:.06em}
.sa-week span:nth-child(1){--i:0;--a:-7deg;--c:#a9d6ff}.sa-week span:nth-child(2){--i:1;--a:5deg;--c:#ffb3c9}.sa-week span:nth-child(3){--i:2;--a:-4deg;--c:#ffd23f}.sa-week span:nth-child(4){--i:3;--a:8deg;--c:#a9d6ff}.sa-week span:nth-child(5){--i:4;--a:-6deg;--c:#a5e8c5}.sa-week span:nth-child(6){--i:5;--a:4deg;--c:#ffb3c9}.sa-week span:nth-child(7){--i:6;--a:-8deg;--c:#ffd23f}
@media(max-width:980px){
.sa-app{grid-template-columns:1fr;border-radius:24px}
.sa-pic{width:144%;margin:0 -22% -6%}
.sa-go{border-radius:28px 28px 0 0}
}
@media(max-width:700px){.sa-rota .wk{display:none}.sa-rota th:first-child{width:4.75rem}.sa-ask{padding:1.1rem}}
`
const js = `
var A=document.querySelector('.sa-app');
if(A){var A0=A.innerHTML,arm=function(){A.querySelectorAll('button[data-n]').forEach(function(b){b.onclick=function(){var n=b.dataset.n,q=A.querySelector('.sa-q');A.querySelectorAll('button').forEach(function(x){x.disabled=true});b.textContent='Asking '+n+'…';setTimeout(function(){A.querySelector('.sa-gap').parentNode.innerHTML='<span class="sa-s sa-ill">Ill</span>';A.querySelector('[data-p='+n+'] td:last-child').innerHTML='<span class="sa-s sa-in">8–16</span>';q.textContent='Saturday is covered';A.querySelector('.sa-ask ul').remove();A.querySelector('.sa-res').innerHTML='<p class="sa-done">'+n+' said yes. The rota is updated, and Jonas can stay in bed.</p><button type="button">Start again</button>';A.querySelector('.sa-res button').onclick=function(){A.innerHTML=A0;arm();A.querySelector('button').focus({preventScroll:true})};q.focus({preventScroll:true})},900)}})};arm()}
var C=document.querySelector('.sa-calc');
if(C){var R=C.querySelector('input');R.oninput=function(){C.querySelector('output').textContent='€'+Math.round(R.value*C.dataset.price*100)/100;C.querySelector('span').textContent=R.value}}
var Y=document.querySelector('.sa-story');
if(Y&&!calm){var H=document.createElement('div'),rows=[].slice.call(Y.querySelectorAll('.sa-step'));H.className='sa-hold';H.setAttribute('aria-hidden','true');H.innerHTML='<div><div class="sa-phone"><div class="sa-glass"></div></div></div>';rows.forEach(function(r){H.querySelector('.sa-glass').append(r.querySelector('.scr').cloneNode(true))});Y.append(H);Y.classList.add('on');
var set=function(k){if(Y.dataset.s==k)return;Y.dataset.s=k;[].forEach.call(H.querySelectorAll('.scr'),function(c,i){c.classList.toggle('show',i==k)})};set(0);
on(Y,function(){var k=0;rows.forEach(function(r,i){if(r.getBoundingClientRect().top<innerHeight*.5)k=i});set(k)})}
`

export const saas: Kit = {
  id: 'saas',
  group: 'tech',
  page: { id: 'saas-home', label: 'Rota app home', sections: ['saas-hero', 'saas-try', 'saas-month', 'saas-price', 'saas-fit', 'saas-go'] },
  sections,
  css,
  js,
}
