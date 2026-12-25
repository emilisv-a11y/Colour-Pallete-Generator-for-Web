/* Putos (online shop, solid soap): one bar wears down week by week while you scroll. The shop itself is WooCommerce:
   the links open its product and basket pages. Names, prices and promises are examples to replace. */

import { AIR, btn, col, full, h, type Kit, LEAD, NO_AIR, pic, t, wide } from './base'

const H2 = 'clamp(2.4rem, 5vw, 5rem)'
const soft = { lineHeight: '1.06em', tracking: '-0.02em' }
const soap = (name: string, photo: string, skin: string) =>
  col('1_3', [pic(photo, `${name} soap bar on a stone block`, 'pu-bar', 0.8), t(`<h3>${name} <strong>€16</strong></h3><p>${skin}</p><p><a href="/product/${name.toLowerCase().replace(/ /g, '-')}/">Buy ${name.toLowerCase()}</a></p>`, { cls: 'pu-soap' })], { phone: '1_3' })

const sections: Kit['sections'] = [
  {
    id: 'header-putos',
    label: 'Header: name, Divi menu and basket link, over the first picture',
    kind: 'light',
    kit: 'putos',
    part: 'header',
    cls: 'k-head pu-head',
    air: ['1rem', '1rem'],
    rows: [
      wide(
        [
          col('1_4', [t('<p><a href="/">PUTOS</a></p>', { cls: 'd5-wordmark' })], { phone: '1_2' }),
          col('1_2', [{ type: 'menu', sample: ['Soaps', 'How long it lasts', 'Gift box', 'Delivery'], right: true }], { phone: '1_4' }),
          col('1_4', [t('<p><a href="/cart/">Basket</a></p>', { cls: 'd5-end d5-menu-end k-cta pu-cart' })], { phone: '1_4' }),
        ],
        { middle: true },
      ),
    ],
  },
  {
    id: 'putos-hero',
    label: 'Shop hero: one large still life',
    kind: 'secondary',
    cls: 'pu-hero',
    air: NO_AIR,
    rows: [
      full([pic('soap-shelf.webp', 'Five bars of soap on stone blocks, with leaf shadows on the wall', 'pu-view', 1.78)]),
      wide([col('4_4', [h(1, 'Six soaps. No bottles.', 'clamp(3.4rem, 8.3vw, 8.75rem)', { lineHeight: '0.98em', tracking: '-0.035em' }), t('Solid soap, boiled in small batches in Klaipėda. €16 a bar, about six weeks in the shower.', LEAD), btn('Choose a soap', '#soaps')])]),
    ],
  },
  {
    id: 'putos-made',
    label: 'One statement in large type, one picture',
    kind: 'light',
    cls: 'pu-made',
    air: AIR,
    rows: [
      wide([col('2_3', [t('Each bar is cut by hand and left to dry for five weeks. It comes out hard, plain and slow to melt, so it lasts as long as two bottles.', { cls: 'pu-say', size: 'clamp(1.75rem, 3.1vw, 3.1rem)', lineHeight: '1.25em' })]), col('1_3', [pic('soap-hands.webp', 'Hands holding three bars of soap', 'k-par fx-pass pu-tall', 0.72)])], { gap: '8vw' }),
    ],
  },
  {
    id: 'putos-soaps',
    label: 'Six products with prices',
    kind: 'light',
    anchor: 'soaps',
    cls: 'pu-soaps',
    air: ['0px', AIR[1]],
    rows: [
      wide([col('4_4', [h(2, 'Pick by skin, or by colour', H2, soft)])]),
      wide([soap('Oat', 'soap-oat.webp', 'For dry, easily upset skin. No scent at all.'), soap('Rose clay', 'soap-rose.webp', 'For normal skin. Smells of earth after rain.'), soap('Nettle', 'soap-nettle.webp', 'For oily skin. Green, a little sharp.')], { gap: 'clamp(1rem, 2vw, 2rem)' }),
      wide([soap('Birch charcoal', 'soap-charcoal.webp', 'For hands that work. Smells of smoke.'), soap('Sea buckthorn', 'soap-buckthorn.webp', 'For winter. Leaves a little oil behind.'), soap('Blue clay', 'soap-blue.webp', 'For the face. Rinses completely clean.')], { gap: 'clamp(1rem, 2vw, 2rem)' }),
    ],
  },
  {
    id: 'putos-wear',
    label: 'One bar, week by week (as you scroll)',
    kind: 'accent',
    anchor: 'wear',
    cls: 'pu-wear fx-pin',
    air: NO_AIR,
    rows: [
      full([pic('soap-bath.webp', 'Stone bathtub beside a palm in a quiet bathroom', 'k-par fx-pass pu-bath', 1.5)]),
      full([
        h(2, 'It goes down to the last sliver', H2, soft),
        pic('soap-weeks.webp', 'A rose clay bar getting smaller week by week', 'pu-weeks', 1.606),
        t('<ol><li>New bar</li><li>Week 1</li><li>Week 2</li><li>Week 3</li><li>Week 4</li><li>Week 5</li><li>Week 6, about €2.70 a week</li></ol>', { cls: 'pu-count' }),
      ]),
    ],
  },
  {
    id: 'putos-box',
    label: 'Gift box: wide picture, one price',
    kind: 'surface',
    anchor: 'box',
    cls: 'pu-box',
    air: NO_AIR,
    rows: [
      { span: 'full', gap: '0px', middle: true, cols: [col('3_5', [pic('soap-box.webp', 'Dark gift box with six bars of soap', 'k-par fx-pass pu-gift', 1.38)]), col('2_5', [h(2, 'All six in a box, €90', H2, soft), t('One of each. We write the card by hand and leave the price off the parcel.', LEAD), btn('Buy the gift box', '/product/gift-box/')], { cls: 'pu-side' })] },
    ],
  },
  {
    id: 'putos-post',
    label: 'Delivery and returns in plain words',
    kind: 'light',
    anchor: 'post',
    cls: 'pu-post',
    air: AIR,
    rows: [
      wide(
        [
          col('2_5', [pic('soap-towel.webp', 'Soap, a brush and a rolled towel seen from above', 'k-par fx-pass pu-tall', 0.72)]),
          col('3_5', [h(2, 'Posted the next working day', H2, soft), t('<h3>€2.50 to a parcel locker</h3><p>Anywhere in Lithuania, Latvia and Estonia. Free when you spend €60.</p><h3>14 days to send it back</h3><p>Unused bars, in their paper. We refund the soap, and you pay the return post.</p><h3>Skin didn’t like it?</h3><p>Stop using it and write to us. We’ll swap it for another bar, even if it’s half used.</p>', { cls: 'pu-terms' })]),
        ],
        { middle: true, gap: '8vw' },
      ),
    ],
  },
  {
    id: 'footer-putos',
    label: 'Footer: workshop, help and a name that rises',
    kind: 'dark',
    part: 'footer',
    kit: 'putos',
    cls: 'k-foot pu-foot fx-in',
    air: [AIR[0], '0px'],
    rows: [
      wide([
        col('1_2', [h(3, 'Bring your own paper bag to the workshop and take the broken bars for half price.', 'clamp(1.5rem, 2.3vw, 2.25rem)', { lineHeight: '1.3em' })]),
        col('1_4', [t('<p><strong>Workshop</strong></p><p>Liepų g. 00, Klaipėda<br>Fridays, 12 to 18</p>')]),
        col('1_4', [t('<p><strong>Help</strong></p><p><a href="mailto:labas@example.com">labas@example.com</a><br><a href="/#post">Delivery and returns</a><br><a href="/privacy-policy/">Privacy policy</a></p>')]),
      ]),
      full([t('<p aria-hidden="true">PUTOS</p>', { cls: 'k-word pu-name' })]),
    ],
  },
]

const css = `
.pu-head .d5-wordmark a{font:400 1.6rem/44px var(--font-heading);letter-spacing:.2em}
.pu-head .k-cta a{line-height:44px;font-weight:400}
body:has(.pu-hero) .pu-head{position:absolute;left:0;right:0;background:none;--h:#23261f}
body:has(.pu-hero) .pu-head a,body:has(.pu-hero) .pu-head .mobile_menu_bar::before{color:#23261f}
body:has(.pu-hero) .pu-head .et_mobile_menu a{color:var(--text)}
.pu-hero{position:relative;background:#c9beb0;row-gap:0;overflow:hidden}
.pu-hero>.et_pb_row{margin:0;height:100vh;height:max(100svh,40rem)}
.pu-hero>.et_pb_row:first-child>.et_pb_column{height:100%}
.pu-hero>.et_pb_row+.et_pb_row{align-self:center;margin:-100vh auto 0;margin-top:calc(max(100svh,40rem)*-1);padding-top:clamp(7rem,19vh,12rem);z-index:2}
.pu-hero :is(h1,p){color:#23261f}
.pu-hero h1{max-width:5.2em}
.pu-hero .et_pb_text{max-width:25rem}
.pu-hero .et_pb_button{width:fit-content;background-color:#23261f;border-color:#23261f;color:#fff}
.pu-hero .et_pb_button:hover{background-color:#555a4b;border-color:#555a4b}
.pu-view{width:100%;max-width:none;height:100%;margin:0}
.pu-view :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:0 100%}
.pu-say p{font-family:var(--font-heading);letter-spacing:-.015em;color:var(--text)}
.pu-tall{aspect-ratio:.72}
.pu-soaps{row-gap:0}
.pu-soaps>.et_pb_row+.et_pb_row{margin-top:clamp(3rem,5vw,5.5rem)}
.pu-soaps h2,.pu-post h2{text-wrap:balance}
.pu-soaps h2{max-width:8em}
.pu-bar{aspect-ratio:.8;overflow:hidden;width:100%;max-width:none;margin:0}
.pu-bar :is(.et_pb_image_wrap,img){display:block;width:100%;height:100%;object-fit:cover}
.pu-bar img{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
.pu-soaps .et_pb_column:hover .pu-bar img{transform:scale(1.035)}
.pu-soap h3{display:flex;justify-content:space-between;align-items:baseline;gap:1rem;font-size:1.5rem;line-height:1.25;padding:.35rem 0 .25rem;margin:0;color:var(--text)}
.pu-soap h3 strong{font:400 1.125rem/1.25 var(--font-body);white-space:nowrap}
.pu-soap p{padding:0;margin:0;color:var(--text-muted)}
.pu-soap a{display:inline-block;line-height:44px;color:var(--text);text-decoration:underline;text-underline-offset:.35em;font-weight:500}
.pu-wear{background:#cdbab2;row-gap:0}
.pu-wear>.et_pb_row{margin:0}
.pu-bath{height:min(92vh,58rem)}
.pu-wear :is(h2,li){color:#23261f}
.pu-wear>.et_pb_row+.et_pb_row>.et_pb_column{padding:clamp(4rem,8vw,8rem) var(--pad);position:relative}
.pu-wear h2{max-width:12ch;position:relative;z-index:1}
.pu-weeks{width:min(84vw,60rem);max-width:none;aspect-ratio:853/531;overflow:hidden;margin:0 auto;position:relative}
.pu-weeks .et_pb_image_wrap{display:block;position:absolute;left:0;top:0;width:300%;height:auto;max-width:none}
.pu-weeks img{display:block;width:100%;height:auto;max-width:none}
.pu-count ol{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.25rem 2rem;justify-content:center;font:400 1.25rem/1.4 var(--font-heading)}
.d5fx .pu-wear>.et_pb_row+.et_pb_row{height:320vh}
.d5fx .pu-wear>.et_pb_row+.et_pb_row>.et_pb_column{position:sticky;top:0;height:100vh;height:100svh;padding:0;justify-content:center;overflow:hidden}
.d5fx .pu-wear h2{position:absolute;left:var(--pad);top:clamp(4rem,11vh,8rem)}
.d5fx .pu-wear :is(.et_pb_heading,.et_pb_heading_container,.pu-count,.pu-count .et_pb_text_inner){position:static}
.d5fx .pu-count ol{position:absolute;left:var(--pad);bottom:clamp(3rem,8vh,6rem);display:block;font-size:clamp(1.5rem,2.4vw,2.4rem);line-height:1.2}
.d5fx .pu-count li{display:none}
.d5fx .pu-count li.now{display:block}
.pu-gift{aspect-ratio:1.38}
.pu-side{padding:clamp(3.5rem,7vw,7rem) var(--pad)}
.pu-side .et_pb_button{width:fit-content;margin-top:1rem}
.pu-terms h3{font-size:1.5rem;line-height:1.3;padding:1.75rem 0 .35rem;margin:0;color:var(--text)}
.pu-terms p{max-width:34rem;padding:0;margin:0;color:var(--text-muted)}
.woocommerce :is(.price,.price .amount,.product_meta a),.wc-block-components-product-name{color:var(--text)}
.woocommerce :is(.button,button.button.alt),.wc-block-cart__submit-button{padding:.9em 1.8em;border:0;border-radius:0;background:var(--text);color:var(--bg);font:500 1rem/1.4 var(--font-body)}
.woocommerce :is(.button,button.button.alt)::after{display:none}
.pu-foot{background:#23261f;overflow:clip}
.pu-foot :is(h3,p,a,strong){color:#efece4}
.pu-name p{font-size:32vw;line-height:.8;letter-spacing:-.03em;text-align:center;padding:0;margin:clamp(1rem,4vw,5rem) 0 -2.2vw;transform:translateY(calc((1 - var(--p,1))*22%))}
@media(min-width:981px){.d5fx .pu-weeks{width:min(66vw,64rem);margin:0 3vw 0 auto}.pu-head .et_pb_column:last-child{min-width:max-content}}
@media(max-width:980px){
.pu-view :is(.et_pb_image_wrap,img){object-position:62% 100%}
.pu-made .et_pb_column:last-child{width:62%;margin-left:auto;grid-column:1}
.pu-post .pu-tall{aspect-ratio:1.1}
.pu-gift{aspect-ratio:1.38}
}
@media(max-width:600px){
.pu-soaps .et_pb_row{grid-template-columns:minmax(0,1fr);row-gap:3rem}
.pu-soaps .et_pb_column{width:100%;flex:0 0 100%}
.pu-hero>.et_pb_row{height:auto}
.pu-hero>.et_pb_row+.et_pb_row{order:-1;margin-top:0;padding-top:7.5rem}
.pu-hero{display:flex;flex-direction:column}
.pu-view{aspect-ratio:.92;height:auto;-webkit-mask-image:linear-gradient(transparent,#000 22%);mask-image:linear-gradient(transparent,#000 22%)}
.pu-weeks{width:118vw;margin-left:calc(50% - 59vw)}
.pu-head .d5-wordmark a{font-size:1.3rem}
.pu-bath{height:70vh}
}
`
// The picture holds nine moments of one bar (three by three). Neighbours fade into each other, and the list says which week it is.
const js = `
var K=document.querySelector('.pu-wear');
if(K&&!calm){var W=K.querySelector('.pu-weeks'),A=W.querySelector('.et_pb_image_wrap'),B=A.cloneNode(true),li=[].slice.call(K.querySelectorAll('.pu-count li')),R=K.querySelectorAll('.et_pb_row')[1]||W.closest('.et_pb_row');B.setAttribute('aria-hidden','true');B.querySelector('img').alt='';A.after(B);
var put=function(e,i){e.style.transform='translate('+(-(i%3)*100/3)+'%,'+(-Math.floor(i/3)*100/3)+'%)'};
on(R,function(){var r=R.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),t=Math.min(1,Math.max(0,(p-.06)/.84)),f=t*8,i=Math.min(7,Math.floor(f)),k=Math.round(t*(li.length-1));put(A,i);put(B,i+1);var q=f-i;A.style.opacity=Math.min(1,2-2*q);B.style.opacity=Math.min(1,2*q);li.forEach(function(x,n){x.classList.toggle('now',n==k)})})}
`

export const putos: Kit = {
  id: 'putos',
  group: 'shop',
  page: { id: 'putos-home', label: 'Soap shop home', sections: ['putos-hero', 'putos-made', 'putos-soaps', 'putos-wear', 'putos-box', 'putos-post'] },
  sections,
  css,
  js,
}
