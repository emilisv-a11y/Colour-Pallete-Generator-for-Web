/* Kregždė (sports club): next match first, then a ball that rolls along the results. Names, results and prices are examples to replace. */

import { BALL } from './art'
import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(1.875rem, 4vw, 3.75rem)'
const snug = { lineHeight: '1.1em', tracking: '-0.045em' }
const TEAMS = [
  ['Under 10, girls and boys', 'Tuesday and Thursday, 16:00', 'Asta', 'Under 10'],
  ['Under 12, girls and boys', 'Tuesday and Thursday, 17:15', 'Asta', 'Under 12'],
  ['Under 16 girls', 'Monday, Wednesday and Friday, 17:00', 'Rasa', 'Under 16 girls'],
  ['Under 16 boys', 'Monday, Wednesday and Friday, 18:30', 'Mindaugas', 'Under 16 boys'],
  ['Women', 'Tuesday and Thursday, 19:00', 'Rasa', 'Women'],
  ['Men', 'Tuesday and Thursday, 20:30', 'Mindaugas', 'Men'],
]
const score = (result: string, text: string) => col('1_3', [h(3, result, 'clamp(1.5rem, 2.3vw, 2.25rem)', { lineHeight: '1em', tracking: '-0.05em' }), t(text)])
const job = (title: string, when: string, subject: string) => col('1_4', [h(3, title, '1.1875rem', { lineHeight: '1.25em', tracking: '-0.04em' }), t(`<p>${when}</p><p><a href="mailto:klubas@example.com?subject=${subject}">I can do this</a></p>`)])

const sections: Kit['sections'] = [
  header('header-club', 'Header: name, Divi menu and trial link', 'Kregždė', ['Teams and times', 'First training', 'Help the club'], '<p><a href="#join">Try a training</a></p>', 'secondary', 'club'),
  {
    id: 'club-hero',
    label: 'Next match over the whole court',
    kind: 'secondary',
    cls: 'cl-hero fx-pass',
    air: ['0px', 'clamp(2.5rem, 5.5vw, 6rem)'],
    rows: [
      full([pic('club-court.webp', 'A basketball court from above, painted orange and lilac', 'cl-court', 1.6)]),
      wide([
        col('1_2', [
          t('Saturday 9 January, 18:00', { size: '1.25rem', lineHeight: '1.4em' }),
          h(1, 'Kregždė against Varpas', 'clamp(2.5rem, 6.4vw, 6.75rem)', { lineHeight: '1em', tracking: '-0.06em' }),
          t('Women’s team, at home. Free entry, and the café is open.', LEAD),
          btn('Find the hall on a map', '#'),
        ]),
        col('1_2', []),
      ]),
    ],
  },
  {
    id: 'club-results',
    label: 'Last weekend’s results and a rolling ball',
    kind: 'light',
    cls: 'cl-results',
    air: [AIR[0], '0px'],
    rows: [
      wide([col('1_2', [h(2, 'Last weekend', H2, snug), h(3, '71 : 68', 'clamp(4rem, 12vw, 12rem)', { lineHeight: '0.86em', tracking: '-0.08em', cls: 'cl-score' }), t('Women beat Šaltinis in the last eleven seconds. Thank you to everyone who shouted.', LEAD)]), col('1_2', [])]),
      wide([score('54 : 80', 'Men lost away to Bangos'), score('46 : 31', 'Under 16 girls beat Ąžuolas'), score('31 : 28', 'Under 12 beat Pienė')], { cls: 'cl-scores' }),
      full([{ type: 'code', label: 'Rolling ball', html: '<div class="cl-lane fx-pass" aria-hidden="true"><i class="cl-ball"></i></div>' }]),
    ],
  },
  {
    id: 'club-teams',
    label: 'Teams, training times and coaches',
    kind: 'light',
    anchor: 'teams',
    cls: 'cl-teams',
    air: AIR,
    rows: [
      wide([col('3_5', [h(2, 'Find your team', H2, snug)]), col('2_5', [t('Beginners can join any week, in every group.', LEAD)])], { end: true }),
      wide([col('4_4', [t(`<table><thead><tr><th>Team</th><th>Training</th><th>Coach</th><th>Join</th></tr></thead><tbody>${TEAMS.map(([a, b, c, d]) => `<tr><th>${a}</th><td>${b}</td><td>${c}</td><td><a href="#join" data-pick="${d}">Come and try</a></td></tr>`).join('')}</tbody></table>`, { cls: 'cl-table' })])]),
    ],
  },
  {
    id: 'club-first',
    label: 'What to expect at the first training',
    kind: 'surface',
    anchor: 'first',
    cls: 'cl-first',
    air: NO_AIR,
    rows: [
      {
        span: 'full',
        gap: '0px',
        middle: true,
        cols: [
          col('1_2', [pic('club-hoop.webp', 'Looking up at a basketball hoop against a blue sky', 'cl-hoop fx-pass', 0.8)]),
          col('1_2', [h(2, 'Your first training is just a visit', H2, snug), t('<ul><li>Bring indoor shoes and water. We have balls.</li><li>Come ten minutes early and ask for the coach by name.</li><li>Parents can stay and watch.</li></ul><p>The first two trainings are free. After that it’s €35 a month, or €50 for two children.</p>', LEAD)], { cls: 'cl-say' }),
        ],
      },
    ],
  },
  {
    id: 'club-join',
    label: 'Trial training request',
    kind: 'light',
    anchor: 'join',
    air: AIR,
    rows: [
      wide(
        [
          col('1_2', [h(2, 'Try a training', H2, snug), t('Tell us who is coming. The coach replies by text message, usually the same evening.', LEAD), t('We use these details to answer you, and delete them if you don’t join.', { tone: 'muted' })]),
          col('1_2', [
            form('Try a training', 'Thank you. The coach will text you with the next training, usually this evening. See you at the hall!', [
              { id: 'name', label: 'Player’s first name', kind: 'input', width: '1_2' },
              { id: 'born', label: 'Year of birth', kind: 'input', width: '1_2', min: 4 },
              { id: 'team', label: 'Team', kind: 'select', width: '1_2', options: [...TEAMS.map((x) => x[3]), 'Not sure'] },
              { id: 'phone', label: 'Your phone, or a parent’s', kind: 'input', width: '1_2', min: 8 },
            ]),
          ]),
        ],
        { gap: 'clamp(2.5rem, 7vw, 8rem)' },
      ),
    ],
  },
  {
    id: 'club-help',
    label: 'Small jobs for volunteers, as notes',
    kind: 'accent',
    anchor: 'help',
    cls: 'cl-help',
    air: AIR,
    rows: [
      wide([col('4_4', [h(2, 'The club runs on lifts and laundry', 'clamp(2.5rem, 7vw, 7rem)', { lineHeight: '0.98em', tracking: '-0.065em' }), t('Nobody here is paid except the coaches. One evening a month makes a difference.', LEAD)])]),
      wide([job('Drive four players to Šiauliai and back', '16 January', 'I can drive'), job('Wash twelve shirts', 'Every other week', 'I can wash shirts'), job('Keep the clock at home games', 'Saturdays. We’ll teach you.', 'I can keep the clock'), job('Buy new balls for the under 10s', '€180', 'I can buy balls')], { cls: 'cl-notes fx-in', gap: 'clamp(0.75rem, 1.4vw, 1.25rem)' }),
    ],
  },
  {
    id: 'footer-club',
    label: 'Footer: hall, contact and the ball on the name',
    kind: 'dark',
    part: 'footer',
    kit: 'club',
    cls: 'k-foot cl-foot',
    air: ['clamp(4.5rem, 8vw, 8rem)', '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Home games on Saturdays. Bring your voice.', 'clamp(1.25rem, 2vw, 1.875rem)', { lineHeight: '1.3em', tracking: '-0.04em' })]),
        col('1_4', [t('<p><strong>The hall</strong></p><p>School hall<br>Beržų g. 00, Panevėžys</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:klubas@example.com">klubas@example.com</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">Kregždė<i></i></p>', { cls: 'k-word cl-name' })]),
    ],
  },
]

const css = `
.cl-hero{position:relative;overflow:clip;min-height:calc(100vh - 5.5rem);min-height:calc(100svh - 5.5rem);display:flex;flex-direction:column;justify-content:flex-end}
.cl-hero .et_pb_row:first-child{position:absolute;inset:0;margin:0;width:100%}
.cl-hero .et_pb_row:first-child .et_pb_column{height:100%}
.cl-court{position:absolute;inset:0;width:100%;max-width:none;margin:0;transform-origin:78% 40%;transform:scale(calc(1 + max(0,var(--p,.5) - .5)*.36))}
.cl-court :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;object-fit:cover;object-position:100% 50%}
.cl-court::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--secondary),transparent 16%)}
.cl-hero .et_pb_row:last-child{position:relative;z-index:3}
.cl-hero h1{max-width:6.2em}
.cl-hero .et_pb_text{max-width:25rem}
.cl-score{margin-top:clamp(1.5rem,3vw,3rem)}
.cl-results h3{white-space:nowrap}
.cl-scores{margin-top:clamp(.5rem,2vw,2rem)}
.cl-results .et_pb_row:last-child{margin-top:0}
.cl-lane{height:clamp(7rem,13vw,12rem);border-bottom:3px solid var(--accent);position:relative;overflow:hidden}
.cl-ball{position:absolute;left:0;bottom:0;height:78%;aspect-ratio:1;transform:translateX(calc(var(--x,12vw)))}
.cl-ball::before{content:"";position:absolute;inset:0;background:var(--ball) center/contain no-repeat;transform:rotate(var(--r,24deg))}
.cl-ball::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 34% 26%,rgba(255,240,220,.45),transparent 42%),radial-gradient(circle at 40% 34%,transparent 52%,rgba(60,14,0,.5))}
.cl-table table{width:100%;border:0;margin:0}
.cl-table thead th{color:var(--text)}
.cl-table thead{position:absolute;clip-path:inset(50%)}
.cl-table tr{transition:background-color .25s}
.cl-table :is(td,tbody th){padding:1.6rem 1rem 1.6rem 0;border:0;border-top:1px solid var(--border);vertical-align:middle;text-align:left;color:var(--text)}
.cl-table tbody th{font:600 clamp(1.125rem,1.7vw,1.625rem)/1.2 var(--font-heading);letter-spacing:-.045em}
.cl-table td:last-child{text-align:right;padding-right:0;white-space:nowrap;font-weight:600}
@media(hover:hover){.cl-table tbody tr:hover{background-color:var(--primary-subtle);box-shadow:-1.5rem 0 var(--primary-subtle),1.5rem 0 var(--primary-subtle)}}
.cl-hoop{width:100%;max-width:none;margin:0;overflow:hidden;height:max(100vh,34rem);height:max(100svh,34rem)}
.cl-hoop .et_pb_image_wrap{display:block;width:100%;height:100%}
.cl-hoop img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,.5)*-10.7%))}
.cl-say{padding:clamp(3.5rem,8vw,8rem) var(--pad) clamp(3.5rem,8vw,8rem) clamp(1.5rem,6vw,7rem)}
.cl-say ul{list-style:none;padding:0 0 1.5rem;margin:0}
.cl-say li{padding:0 0 .9rem;margin:0}
.cl-say h2{font-size:clamp(1.75rem,3.2vw,3rem);text-wrap:balance}
.cl-say :is(ul,p){max-width:27rem}
.cl-help{overflow:clip}
.cl-help h2{max-width:10em}
.cl-notes{margin-top:clamp(1.5rem,4vw,4rem);--q:clamp(0,calc(var(--p,1)*1.5 - .5),1)}
.cl-notes>.et_pb_column{background:#fff;padding:1.5rem;min-height:15rem;border-radius:4px;display:flex;flex-direction:column;transform:translateX(calc((1 - var(--q))*var(--x,0%))) rotate(var(--t))}
.cl-notes>.et_pb_column:nth-child(1){--t:-1.6deg;--x:150%}.cl-notes>.et_pb_column:nth-child(2){--t:1.4deg;--x:50%}.cl-notes>.et_pb_column:nth-child(3){--t:-.8deg;--x:-50%}.cl-notes>.et_pb_column:nth-child(4){--t:1.8deg;--x:-150%}
.cl-notes>.et_pb_column:nth-child(even){background:#cbbcf7}
.cl-notes :is(h3,p,a){color:#0b3d30}
.cl-notes a{font-weight:600}
.cl-foot{background:#08402f;overflow:clip}
.cl-name p{position:relative;font-size:19.6vw;font-weight:600;line-height:.8;letter-spacing:-.085em;white-space:nowrap;color:#cbbcf7;padding:.36em 0 .24em;margin:0 0 0 calc(var(--pad)*.55)}
.cl-name i{position:absolute;width:.5em;height:.5em;left:1.24em;top:.05em;background:var(--ball) center/contain no-repeat;transform:rotate(-18deg)}
.cl-kit{--ball:none}
@media(max-width:980px){
.cl-hero .et_pb_row:first-child{inset:0 0 auto;height:58svh}
.cl-hero .et_pb_row:last-child{padding-top:40svh}
.cl-court img{object-position:79% 50%}
.cl-court::after{background:linear-gradient(var(--secondary),transparent 16%,transparent 55%,var(--secondary) 99%)}
.cl-score h3{font-size:20vw}
.cl-hoop{height:80svh}
.cl-say{padding-inline:var(--pad)}
.cl-notes>.et_pb_column{--x:0%;min-height:12rem}
}
@media(max-width:767px){
.cl-table tr{display:grid;grid-template-columns:1fr auto;padding:1.4rem 0;border-top:1px solid var(--border)}
.cl-table :is(td,tbody th){border:0;padding:.15rem 0}
.cl-table :is(tbody th,td:nth-child(2)){grid-column:1/-1}
}
`
const js = `
var B=document.querySelector('.cl-ball');
if(B&&!calm)on(B.parentNode,function(p){var w=B.offsetWidth,d=(p*1.25-.12)*(innerWidth-w*.2);B.style.setProperty('--x',d+'px');B.style.setProperty('--r',d/(Math.PI*w)*360+'deg')});
`

export const club: Kit = {
  id: 'club',
  group: 'sport',
  page: { id: 'club-home', label: 'Sports club home', sections: ['club-hero', 'club-results', 'club-teams', 'club-first', 'club-join', 'club-help'] },
  sections,
  css: css.replace('.cl-kit{--ball:none}', `:root{--ball:url(${BALL})}`),
  js,
}
