/* Pikselis (LED screen installer): from single dots to a picture while you scroll. Names, prices and promises are examples to replace. */

import { AIR, btn, col, form, full, h, header, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2.25rem, 5vw, 4.75rem)'
const tight = { lineHeight: '1.02em', tracking: '-0.035em' }
const small = { lineHeight: '1.15em', tracking: '-0.02em' }
const pitch = (n: number, metres: string, text: string, pick: string) => col('1_3', [h(3, metres, 'clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1em', tracking: '-0.035em' }), t(`<p>${text}</p><p><a href="#quote" data-pick="${pick}">Ask about this one</a></p>`)], { cls: `le-dots le-dots-${n}` })
const step = (title: string, text: string) => col('1_3', [h(3, title, '1.5rem', small), t(text)])

const sections: Kit['sections'] = [
  header('header-led', 'Header: name, Divi menu and quote link', 'Pikselis', ['Which screen', 'Our work', 'Price'], '<p><a href="#quote">Ask for a quote</a></p>', 'light', 'led'),
  {
    id: 'led-hero',
    label: 'Hero: short headline, then a picture that grows',
    kind: 'light',
    cls: 'le-hero',
    air: ['clamp(3rem, 8vw, 7.5rem)', 'clamp(5rem, 11vw, 11rem)'],
    rows: [
      wide([col('2_3', [h(1, 'We turn walls into screens', 'clamp(3.25rem, 9.2vw, 9.25rem)', { lineHeight: '0.94em', tracking: '-0.05em' })]), col('1_3', [t('Pikselis measures, hangs, wires and looks after LED screens for halls, shops and streets.', LEAD), btn('Ask for a quote', '#quote')])], { end: true, gap: 'clamp(2rem, 5vw, 5rem)' }),
      full([pic('led-hall.webp', 'A curved LED wall glowing in a white concert hall foyer', 'le-wide fx-pass', 1.78)]),
      wide([col('4_4', [t('<p><strong>Concert hall foyer</strong> 19 by 6 metres, curved, 2.5 mm pitch</p>', { tone: 'muted' })])]),
    ],
  },
  {
    id: 'led-zoom',
    label: 'From dots to a word (as you scroll)',
    kind: 'dark',
    cls: 'le-zoom fx-pin',
    air: NO_AIR,
    rows: [
      full([
        pic('led-art.webp', '', 'le-art', 1.6),
        t('<p aria-hidden="true">Labas</p>', { cls: 'le-word' }),
        h(2, 'Up close, it’s only dots.', 'clamp(1.375rem, 2.6vw, 2.25rem)', { ...small, cls: 'le-near' }),
        t('Step back, and it says hello.', { cls: 'le-far', size: 'clamp(1.375rem, 2.6vw, 2.25rem)', lineHeight: '1.15em' }),
      ]),
    ],
  },
  {
    id: 'led-pitch',
    label: 'Which screen: three viewing distances',
    kind: 'light',
    anchor: 'which',
    cls: 'le-pitch',
    air: AIR,
    rows: [
      wide([col('3_5', [h(2, 'How close will people stand?', H2, tight)]), col('2_5', [t('The gap between dots is called the pitch. The closer people stand, the smaller it should be, and the more the screen costs.', LEAD)])], { end: true }),
      wide([pitch(1, '3 metres', 'Shops and receptions. Look for about 2.5 mm.', 'About 3 metres'), pitch(2, '8 metres', 'Stages and sports halls. Look for about 6 mm.', 'About 8 metres'), pitch(3, '20 metres', 'Streets and stadiums. Look for about 10 mm.', '20 metres or more')], { gap: 'clamp(1.25rem, 2.5vw, 2.5rem)' }),
    ],
  },
  {
    id: 'led-work',
    label: 'Two finished jobs, large pictures',
    kind: 'light',
    anchor: 'work',
    cls: 'le-work',
    air: ['0px', AIR[1]],
    rows: [
      wide([col('3_5', [pic('led-shop.webp', 'Three tall LED panels behind display plinths in a white shop', 'le-shop fx-pass', 0.87)]), col('2_5', [h(2, 'Posters that change with the season', H2, tight), t('Three free-standing panels for a clothes shop. Nothing is fixed to the wall, so they move when the shop does.', LEAD), t('Each 1.9 by 4.1 metres, 2.5 mm pitch', { tone: 'muted' })])], { end: true, gap: 'clamp(2rem, 6vw, 7rem)' }),
      full([pic('led-street.webp', 'A large LED screen on a building at dusk, reflected in the wet street', 'k-view fx-pass', 1.6)], { cls: 'le-street' }),
      wide([col('3_5', [h(2, 'Bright at noon, gentle at night', H2, tight)]), col('2_5', [t('A light sensor dims this theatre front after sunset, so the neighbours can sleep.', LEAD), t('18 by 9 metres, 10 mm pitch', { tone: 'muted' })])]),
    ],
  },
  {
    id: 'led-cost',
    label: 'One honest price and three steps',
    kind: 'light',
    anchor: 'price',
    cls: 'le-cost',
    air: ['0px', AIR[1]],
    rows: [
      wide([col('4_4', [h(2, 'A 3 by 2 metre screen in a church hall costs €14,000 to €19,000, fitted', H2, tight)])]),
      wide([step('We visit and measure', 'The wall, the power supply and where people will stand.'), step('You get one price', 'It covers the frame, panels, cabling and an engineer’s load calculation.'), step('We hang it and stay close', 'Your team learns to use it in two hours. Repairs on site are included for two years.')], { gap: 'clamp(1.5rem, 4vw, 4rem)' }),
    ],
  },
  {
    id: 'led-quote',
    label: 'Quote request with rough numbers',
    kind: 'surface',
    anchor: 'quote',
    cls: 'le-quote',
    air: AIR,
    rows: [
      wide(
        [
          col('1_2', [h(2, 'Tell us about your wall', H2, tight), t('Rough numbers are fine. We reply within two working days with a price range. Rather talk? <a href="tel:+37060000000">+370 600 00000</a>', LEAD)]),
          col('1_2', [
            form('Ask for a quote', 'Thank you, we have your request. You will hear from us within two working days.', [
              { id: 'where', label: 'Where will it hang?', kind: 'select', width: '1_2', options: ['Indoors', 'In a window', 'Outdoors'] },
              { id: 'distance', label: 'Nearest person', kind: 'select', width: '1_2', options: ['About 3 metres', 'About 8 metres', '20 metres or more', 'Not sure'] },
              { id: 'size', label: 'Rough size, like 4 by 2 metres', kind: 'input' },
              { id: 'name', label: 'Name', kind: 'input', width: '1_2' },
              { id: 'email', label: 'Email', kind: 'email', width: '1_2' },
            ]),
          ]),
        ],
        { gap: 'clamp(2.5rem, 7vw, 8rem)' },
      ),
    ],
  },
  {
    id: 'footer-led',
    label: 'Footer: showroom, contact and a name made of dots',
    kind: 'dark',
    part: 'footer',
    kit: 'led',
    cls: 'k-foot le-foot',
    air: ['clamp(4rem, 8vw, 8rem)', '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Come and stand in front of one. Our showroom is open on weekdays.', 'clamp(1.5rem, 2.4vw, 2.25rem)', { lineHeight: '1.15em', tracking: '-0.025em' })]),
        col('1_4', [t('<p><strong>Showroom</strong></p><p>Tilžės g. 00, Šiauliai<br>Weekdays, 9 to 17</p>')]),
        col('1_4', [t('<p><strong>Contact</strong></p><p><a href="tel:+37060000000">+370 600 00000</a><br><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">Pikselis</p>', { cls: 'k-word le-name' })]),
    ],
  },
]

const css = `
.le-hero .et_pb_row:nth-child(2){margin-top:clamp(1.5rem,4vw,4rem)}
.le-wide{width:100%;max-width:none;margin:0;overflow:hidden;height:min(100vh,62vw);height:min(100svh,62vw);--q:clamp(0,calc(var(--p,1)*2.4 - .5),1);clip-path:inset(0 calc((1 - var(--q))*var(--pad)) round calc((1 - var(--q))*28px))}
.le-wide .et_pb_image_wrap{display:block;width:100%;height:100%}
.le-wide img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.14 - var(--q)*.14))}
.le-hero strong{color:var(--text);margin-right:1.5rem;font-weight:500}
.le-zoom{background:#07051d}
.le-zoom .et_pb_column{position:relative;min-height:70vh;display:flex;justify-content:flex-end;padding:var(--pad);overflow:hidden}
.le-art{position:absolute;inset:0;width:100%;max-width:none;margin:0}
.le-art :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;object-fit:cover}
.le-word{position:absolute;inset:0;display:grid;place-items:center}
.le-word p{font:700 29vw/1 var(--font-heading);letter-spacing:-.035em;color:#fff;padding:0}
.le-zoom :is(.le-near,.le-far){position:relative;z-index:2;width:fit-content;margin:0;background:#07051d;color:#fff;padding:.55em .8em .6em;border-radius:14px}
.le-far p{padding:0;margin:0;color:#fff}.le-near h2{padding:0;color:#fff}
.d5fx .le-zoom{height:320vh}
.d5fx .le-zoom>.et_pb_row{position:sticky;top:0}
.d5fx .le-zoom .et_pb_column{height:100vh;height:100svh}
.d5fx .le-zoom:has(canvas) :is(.le-art,.le-word){visibility:hidden}
.d5fx .le-zoom canvas{position:absolute;inset:0;width:100%;height:100%}
.d5fx .le-zoom :is(.le-near,.le-far){position:absolute;left:var(--pad);bottom:clamp(1.5rem,5vw,4rem)}
.d5fx .le-near{opacity:clamp(0,calc(1 - (var(--p,0) - .3)*9),1)}
.d5fx .le-far{opacity:clamp(0,calc((var(--p,1) - .72)*9),1)}
.le-pitch .et_pb_row:nth-child(2){padding-top:clamp(1rem,3vw,3rem)}
.le-dots::before{content:"";display:block;width:100%;aspect-ratio:1;border-radius:20px;margin-bottom:1rem;background:radial-gradient(circle,transparent 57%,#07051d 61%) 0 0/var(--d) var(--d),var(--g);transition:background-size .7s cubic-bezier(.16,1,.3,1)}
.le-dots:hover::before{background-size:calc(var(--d)*1.18) calc(var(--d)*1.18),auto}
.le-dots-1{--g:linear-gradient(140deg,#e8379a,#ff9a5c);--d:9px}
.le-dots-2{--g:linear-gradient(140deg,#3f55ff,#e06bff);--d:21px}
.le-dots-3{--g:linear-gradient(140deg,#ff5b50,#ffd36b);--d:36px}
.le-dots .et_pb_text p{padding-bottom:.5em}
.le-shop{overflow:hidden;border-radius:0 28px 28px 0;margin:0 0 0 calc(var(--pad)*-1);width:calc(100% + var(--pad));max-width:none;aspect-ratio:4/4.4}
.le-shop .et_pb_image_wrap{display:block;width:100%;height:100%}
.le-shop img{width:100%;height:112%;object-fit:cover;transform:translateY(calc(var(--p,.5)*-10.7%))}
.le-street{margin-top:clamp(3rem,7vw,7rem)}
.le-work>.et_pb_row:last-child{padding-top:clamp(2rem,4.5vw,4.5rem)}
.le-cost h2{max-width:16em}
.le-cost .et_pb_row:nth-child(2){padding-top:clamp(1rem,2.5vw,2.5rem)}
.le-foot{background:#07051d;overflow:clip}
.le-name p{font-size:33.4vw;font-weight:700;line-height:.8;letter-spacing:-.06em;margin:0 0 -.045em;padding:.06em 0 .05em .06em;color:transparent;background:radial-gradient(circle,transparent 56%,#07051d 62%) 0 0/clamp(7px,1.05vw,20px) clamp(7px,1.05vw,20px),linear-gradient(100deg,#4b3dff,#ff37e0 38%,#ff5b50 66%,#ffd36b);background-clip:text;-webkit-background-clip:text}
@media(max-width:980px){
.le-shop{margin-right:0;aspect-ratio:1}
.le-wide{height:72svh}
.le-wide img{object-position:42% 50%}
.le-hero strong{display:block}
}
`
// Draws the picture as LED dots on a canvas and zooms out with the scroll. The word and the picture come from the modules, so both can be changed in Divi.
const js = `
var Z=document.querySelector('.le-zoom');
if(Z&&!calm){var src=Z.querySelector('.le-art img'),word=(Z.querySelector('.le-word')||{}).textContent||'';word=word.trim();var c=document.createElement('canvas'),x=c.getContext('2d'),im=new Image();im.src=src.currentSrc||src.src;
var fam=getComputedStyle(Z.querySelector('.le-word p')).fontFamily;
Promise.all([im.decode(),document.fonts.load('700 80px '+fam)]).then(function(){
src.closest('.et_pb_column').prepend(c);
var T=document.createElement('canvas');T.width=T.height=64;var g=T.getContext('2d');g.fillStyle='#07051d';g.fillRect(0,0,64,64);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,32,24,0,7);g.fill();var pt=x.createPattern(T,'repeat'),N,M,lo,hi;
function mk(k){var o=document.createElement('canvas');o.width=N*k;o.height=M*k;var g=o.getContext('2d'),r=Math.max(o.width/im.width,o.height/im.height),f=N*.3*k;g.drawImage(im,(o.width-im.width*r)/2,(o.height-im.height*r)/2,im.width*r,im.height*r);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='700 '+f+'px '+fam;var w=g.measureText(word).width;if(w>N*k*.84){f*=N*k*.84/w;g.font='700 '+f+'px '+fam}g.fillText(word,N/2*k,M*.5*k);return o}
function size(){var d=Math.min(devicePixelRatio,2),W=Math.round(c.clientWidth*d),H=Math.round(c.clientHeight*d);if(!W||!H||(lo&&c.width==W&&c.height==H))return;c.width=W;c.height=H;N=W<H?150:300;M=Math.ceil(N*H/W);lo=mk(1);hi=mk(W<H?8:6)}
function draw(p){size();if(!lo)return;var W=c.width,H=c.height,e=Math.min(1,Math.max(0,(p-.05)/.72)),z=e*e*(3-2*e),s=Math.pow(W/(W<H?14:34),1-z)*Math.pow(W/N,z),cx=W/2-s*N*(.34+.16*z),cy=H/2-s*M*.5;x.fillStyle='#07051d';x.fillRect(0,0,W,H);x.imageSmoothingEnabled=false;x.drawImage(lo,cx,cy,N*s,M*s);pt.setTransform(new DOMMatrix([s/64,0,0,s/64,cx,cy]));x.fillStyle=pt;x.fillRect(0,0,W,H);var f=Math.min(1,Math.max(0,(z-.72)/.22));if(f){x.globalAlpha=f;x.imageSmoothingEnabled=true;x.drawImage(hi,cx,cy,N*s,M*s);x.globalAlpha=1}}
on(Z,draw)}).catch(function(){})}
`

export const led: Kit = {
  id: 'led',
  group: 'tech',
  page: { id: 'led-home', label: 'LED installer home', sections: ['led-hero', 'led-zoom', 'led-pitch', 'led-work', 'led-cost', 'led-quote'] },
  sections,
  css,
  js,
}
