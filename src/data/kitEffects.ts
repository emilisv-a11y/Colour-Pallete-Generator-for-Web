/* ============================================================================
   Starter kits with scroll effects: collects their sections, and builds the one Code module
   (styles + script) that travels with them. Everything still reads without the script, in the
   Visual Builder and for visitors who ask for less motion.
   ========================================================================== */

import type { SectionSpec } from '../lib/diviLayouts'
import type { DesignSystem } from '../lib/system'
import type { Kit, KitId } from './kits/base'
import { bistro } from './kits/bistro'
import { budi } from './kits/budi'
import { club } from './kits/club'
import { desimt } from './kits/desimt'
import { law } from './kits/law'
import { led } from './kits/led'
import { lentyna } from './kits/lentyna'
import { putos } from './kits/putos'
import { rida } from './kits/rida'
import { saas } from './kits/saas'
import { svoris } from './kits/svoris'
import { LENIS } from './lenis'

export type { KitId }
export const KITS: Kit[] = [bistro, law, saas, led, club, putos, lentyna, rida, budi, desimt, svoris]
export const KIT_SECTIONS: SectionSpec[] = KITS.flatMap((k) => k.sections.map((s) => ({ ...s, group: k.group, kit: k.id })))
export const KIT_PAGES = KITS.map((k) => k.page)

const SHARED = `
:root{--pad:clamp(1.25rem,5.5vw,6rem)}
#page-container,#main-content{background-color:var(--bg)}
.k-code{padding:0;height:0;min-height:0;overflow:hidden}
.k-head{position:relative;z-index:9}
.k-head>.et_pb_row{padding-block:0}
.k-head .k-cta a{display:inline-block;font-weight:600;white-space:nowrap}
.k-view{width:100%;max-width:none;margin:0;overflow:hidden;height:max(88vh,30rem);height:max(88svh,30rem)}
.k-view .et_pb_image_wrap{display:block;width:100%;height:100%}
.k-view img{width:100%;height:112%;max-width:none;object-fit:cover;transform:translateY(calc(var(--p,.5)*-10.7%))}
.k-par{width:100%;max-width:none;margin:0;overflow:hidden;position:relative}
.k-par .et_pb_image_wrap{display:block;width:100%;height:100%}
.k-par img{display:block;width:100%;height:112%;max-width:none;object-fit:cover;transform:translateY(calc(var(--p,.5)*-10.7%))}
.k-foot a{text-decoration:none;line-height:2.1}
.k-foot a:hover{text-decoration:underline}
.et_pb_contact_field_checkbox label{color:var(--text)}
.k-head .et_pb_column:first-child :is(a,p){white-space:nowrap}
@media(min-width:981px){.k-head .et_pb_column:first-child{min-width:max-content}.k-head .et_pb_column{flex-shrink:1}}
.k-word{user-select:none;pointer-events:none}
.k-word p{font-family:var(--font-heading);margin:0;overflow-wrap:normal;white-space:nowrap}
.d5fx body{overflow-x:clip}
@media(max-width:980px){.k-head .et_pb_menu__wrap{margin-left:auto}.k-view{height:70vh;height:70svh}}
`

/** Divi prints its own settings with long selectors and !important, so ours need more weight of the same kind. */
const WEIGHT = ':root:not(#k#k)'
const weigh = (sel: string): string => {
  const parts: string[] = []
  let depth = 0
  let from = 0
  for (let i = 0; i <= sel.length; i++) {
    if (sel[i] === '(') depth++
    else if (sel[i] === ')') depth--
    else if (i === sel.length || (sel[i] === ',' && !depth)) {
      parts.push(sel.slice(from, i).trim())
      from = i + 1
    }
  }
  return parts.map((s) => (s.startsWith(':root') ? s : s.startsWith('.d5fx') ? WEIGHT + s : `${WEIGHT} ${s}`)).join(',')
}
const important = (body: string) => {
  const out: string[] = []
  let depth = 0
  let from = 0
  for (let i = 0; i <= body.length; i++) {
    if (body[i] === '(') depth++
    else if (body[i] === ')') depth--
    else if (i === body.length || (body[i] === ';' && !depth)) {
      const d = body.slice(from, i).trim()
      if (d) out.push(d.startsWith('--') ? d : `${d}!important`)
      from = i + 1
    }
  }
  return out.join(';')
}
export function force(css: string): string {
  let out = ''
  for (let i = 0; i < css.length; ) {
    const open = css.indexOf('{', i)
    if (open < 0) break
    const head = css.slice(i, open).trim()
    let end = open + 1
    for (let depth = 1; depth; end++) depth += css[end] === '{' ? 1 : css[end] === '}' ? -1 : 0
    const body = css.slice(open + 1, end - 1)
    out += `${head.startsWith('@media') ? `${head}{\n${force(body)}}` : head.startsWith('@') ? `${head}{${body}}` : `${weigh(head)}{${important(body)}}`}\n`
    i = end
  }
  return out
}

/** One progress value (--p, 0 to 1) per element with a fx-pass, fx-in or fx-pin class, plus link jumps and form choices. */
const ENGINE = `
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,F=window.d5fx,root=document.documentElement;
if(!F){F=window.d5fx={list:[],tick:function(){var v=innerHeight;F.list.forEach(function(x){var r=x.e.getBoundingClientRect();if(r.bottom<-v||r.top>2*v)return;var p=x.k=='pin'?-r.top/(r.height-v):x.k=='in'?(v-r.top)/r.height:(v-r.top)/(v+r.height);p=Math.min(1,Math.max(0,p));if(x.k!='call')x.e.style.setProperty('--p',p.toFixed(4));x.f&&x.f(p)})}};
if(!calm){root.classList.add('d5fx');var q=0,go=function(){q=q||requestAnimationFrame(function(){q=0;F.tick()})};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);F.go=go}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="#"]');if(!a)return;var h=a.getAttribute('href'),u=h[0]=='#'?null:new URL(a.href,location.href);if(u&&(u.origin!=location.origin||u.pathname!=location.pathname))return;var id=decodeURIComponent((u?u.hash:h).slice(1));if(!id){if(h=='#')e.preventDefault();return}var t=document.getElementById(id);if(!t)return;
var pick=a.dataset.pick;if(pick)t.querySelectorAll('select').forEach(function(s){[].forEach.call(s.options,function(o){if(o.text.trim()==pick||o.value==pick){s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}))}})});
e.preventDefault();e.stopImmediatePropagation();try{history.replaceState(null,'','#'+id)}catch(x){}
var done=function(){if(!t.hasAttribute('tabindex'))t.tabIndex=-1;t.style.outline='none';t.focus({preventScroll:true})};
requestAnimationFrame(function(){requestAnimationFrame(function(){if(window.d5lenis)window.d5lenis.scrollTo(t,{duration:1.1,lock:true,force:true});else t.scrollIntoView();done()})})},true);
/* Divi writes form errors above the form: bring them into view on phones */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.et_pb_contact_submit'),m=b&&b.closest('.et_pb_contact_form_container');m=m&&m.querySelector('.et-pb-contact-message');if(m)setTimeout(function(){var r=m.getBoundingClientRect();if(m.textContent.trim()&&(r.top<70||r.bottom>innerHeight)){if(window.d5lenis)window.d5lenis.scrollTo(m,{offset:-90});else scrollBy(0,r.top-90)}},400)})}
var on=function(e,f){F.list.push({e:e,k:e.classList.contains('fx-pin')?'pin':'call',f:f});F.go&&F.go()};
if(!calm)['pass','in','pin'].forEach(function(k){document.querySelectorAll('.fx-'+k+':not([data-fx])').forEach(function(e){e.dataset.fx=k;F.list.push({e:e,k:k})})});
if(!calm&&!window.d5lenis&&window.Lenis){root.style.scrollBehavior='auto';window.d5lenis=new window.Lenis({autoRaf:true,lerp:.11,anchors:false})}
F.go&&F.go();
`

/** Contents of the Code module: styles and script of these kits. Smooth scrolling comes with the page file only. */
export function kitCode(ids: KitId[], _sys: DesignSystem, page: boolean): string {
  const kits = KITS.filter((k) => ids.includes(k.id))
  const css = force(SHARED + kits.map((k) => k.css).join(''))
  const js = kits.map((k) => (page && k.js ? `(function(){${k.js}})();` : '')).join('')
  return `<style>\n${css}\n</style>\n${page ? `<script>${LENIS}</script>\n` : ''}<script>
(function(){function start(){if(/[?&]et_fb=1/.test(location.search)||document.body.classList.contains('et-fb'))return;${ENGINE}${js}}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',start);else start()})();
</script>`
}
