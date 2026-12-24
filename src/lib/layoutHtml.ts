/* ============================================================================
   Realistic preview of layout sections as a small web page (shown in an iframe):
   the design system's CSS (tokens, fluid type, shape & motion, Divi helper
   classes) + the same section specs as the Divi files. Because it runs in its own
   frame, clamp()/vw sizes, hover states, dark mode and phone stacking behave
   like the real site.
   ========================================================================== */

import { diviCss } from './divi'
import { kitCode } from '../data/kitEffects'
import { brandButtonVariant, colFraction, imageClass, kitsOf, LAYOUTS, tabletFlexType, WIDE, type ButtonItem, type Col, type FormField, type Item, type SectionKind, type SectionSpec } from './diviLayouts'
import { googleFontsUrl } from './fonts'
import { contrastRatio } from './color'
import { kitPhotoUrl } from './placeholders'
import { buildScales, typeOf, type DesignSystem, type Mode } from './system'
import { headingWeightOf } from './typography'

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/** style="…" from the values that are set. */
const style = (o: Record<string, string | undefined>) => {
  const css = Object.entries(o)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}:${v}`)
    .join(';')
  return css ? ` style="${css}"` : ''
}

/** Section backgrounds and text as CSS variables, so dark mode switches them too. */
const SECTION_VARS: Record<SectionKind, string> = {
  light: 'background: var(--bg); --h: var(--text); --t: var(--text-muted); --a: var(--primary-text);',
  surface: 'background: var(--surface); --h: var(--text); --t: var(--text-muted); --a: var(--primary-text);',
  subtle: 'background: var(--primary-subtle); --h: var(--on-primary-subtle); --t: var(--on-primary-subtle); --a: var(--on-primary-subtle);',
  brand: 'background: var(--primary); --h: var(--on-primary); --t: var(--on-primary); --a: var(--on-primary);',
  secondary: 'background: var(--secondary); --h: var(--on-secondary); --t: var(--on-secondary); --a: var(--on-secondary);',
  accent: 'background: var(--accent); --h: var(--on-accent); --t: var(--on-accent); --a: var(--on-accent);',
  dark: 'background: var(--neutral-900); --h: var(--neutral-50); --t: var(--neutral-200); --a: var(--neutral-50);',
}

function previewCss(sys: DesignSystem): string {
  const sc = buildScales(sys)
  // stays light in dark mode, like the Divi preset, so its text stays dark too
  const lightInk = sc.primary.find((hex, i) => i >= 5 && contrastRatio(hex, sc.neutral[1]) >= 4.5) ?? sc.primary[10]
  return `${diviCss(sys)}
/* ---------- preview page (mimics Divi's section / row / column structure) ---------- */
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; }
body { background: var(--bg); color: var(--text); font-family: var(--font-body); -webkit-font-smoothing: antialiased; }
h1, h2, h3, h4, h5, h6 { margin: 0 0 0.4em; font-weight: ${headingWeightOf(typeOf(sys))}; color: var(--h); }
${[1, 2, 3, 4, 5, 6].map((l) => `.pv-look-${l} { font-size: var(--step-${typeOf(sys).stepsUp + 1 - l}); }`).join('\n')}
p { margin: 0 0 0.8em; }
.pv-sec { padding: var(--space-xl-3xl) var(--space-m); color: var(--t); }
${(Object.keys(SECTION_VARS) as SectionKind[]).map((k) => `.pv-sec-${k} { ${SECTION_VARS[k]} }`).join('\n')}
.pv-sec a { color: var(--a); }
.pv-row { display: grid; gap: var(--space-l); max-width: var(--width-container); margin: 0 auto; align-items: start; }
.pv-tight { padding-block: var(--space-xl); }
.pv-flush { padding: 0; }
.pv-bar { padding-block: var(--space-s); }
.pv-bar .pv-row { align-items: center; }
.pv-row.pv-middle { align-items: center; }
.pv-row.pv-end { align-items: end; }
.pv-row.pv-wide { width: ${WIDE}; max-width: none; }
.pv-row.pv-full { max-width: none; }
.pv-row.pv-rule { border-top: 1px solid var(--border); padding-block: var(--space-m); }
.pv-row + .pv-row.pv-rule { margin-top: 0; }
.pv-row:not(.pv-rule):has(+ .pv-rule) { padding-bottom: var(--space-m); }
.pv-row.pv-bleed { max-width: none; gap: 0; align-items: stretch; }
.pv-bleed > .pv-col:not(.pv-photo) { justify-content: center; padding: var(--space-xl) var(--space-xl) var(--space-xl) max(var(--space-m), calc(50vw - var(--width-container) / 2)); }
.pv-bleed > .pv-photo + .pv-col { padding: var(--space-xl) max(var(--space-m), calc(50vw - var(--width-container) / 2)) var(--space-xl) var(--space-xl); }
.pv-col.pv-line { border-top: 3px solid var(--h); padding-top: var(--space-s); }
.pv-cover { background-size: cover !important; background-position: center !important; }
.d5-cover .ph { position: absolute; inset: 0; height: 100%; aspect-ratio: auto !important; }
.pv-backdrop { background: center / cover no-repeat; }
.pv-menu { display: flex; flex-wrap: wrap; gap: var(--space-m); font-weight: 600; }
.pv-menu a { color: var(--h); text-decoration: none; }
.pv-menu span { display: none; font-size: 1.75rem; line-height: 1; color: var(--h); }
.pv-row + .pv-row { margin-top: var(--space-l); }
.pv-row.center { text-align: center; }
.pv-row.center .pv-btns { justify-content: center; }
.pv-col { min-width: 0; display: flex; flex-direction: column; }
.pv-col > * + * { margin-top: var(--space-xs); }
.pv-col.d5-card { padding: var(--space-m); }
.pv-col.d5-card:not(.d5-tile) { background: var(--surface-raised); border: var(--border-thin) solid var(--border); border-radius: var(--radius); }
.pv-col.d5-tile { --h: inherit; --t: inherit; --a: inherit; }
.pv-col.d5-tile h1, .pv-col.d5-tile h2, .pv-col.d5-tile h3, .pv-col.d5-tile h4, .pv-col.d5-tile h5, .pv-col.d5-tile h6 { color: inherit; }
.pv-col.d5-card:not(.d5-tile) { --h: var(--text); --t: var(--text-muted); --a: var(--primary-text); color: var(--text-muted); }
.pv-muted { color: var(--t); opacity: 0.85; }
.pv-col.d5-card .pv-muted { color: var(--text-muted); opacity: 1; }
.pv-btns { display: flex; flex-wrap: wrap; gap: var(--space-xs); }
.pv-row.center .pv-col { align-items: center; }
.d5-btn { display: inline-flex; align-items: center; justify-content: center; min-height: var(--btn-m-height); padding: var(--btn-m-pad-y) var(--btn-m-pad-x); font: 600 var(--btn-m-font)/1.2 var(--font-body); border-radius: var(--radius); border: var(--border-base) solid transparent; text-decoration: none; cursor: pointer; }
.d5-btn-primary { background: var(--primary); color: var(--on-primary) !important; border-color: var(--primary); }
.d5-btn-primary:hover { background: var(--primary-hover); border-color: var(--primary-hover); }
.d5-btn-secondary { background: var(--secondary); color: var(--on-secondary) !important; border-color: var(--secondary); }
.d5-btn-secondary:hover { background: var(--secondary-hover); border-color: var(--secondary-hover); }
.d5-btn-outline { background: transparent; color: var(--primary-text) !important; border-color: var(--primary-text); }
.d5-btn-outline:hover { background: var(--primary-subtle); color: var(--on-primary-subtle) !important; }
.d5-btn-light { background: ${sc.neutral[0]}; color: ${lightInk} !important; border-color: ${sc.neutral[0]}; }
.d5-btn-light:hover { background: ${sc.neutral[1]}; }
.ph { width: 100%; display: block; }
.d5-img .ph { transition: transform var(--duration-slow) var(--ease-standard); }
.d5-card:hover .d5-img .ph, .d5-img:hover .ph, .pv-shop > div:hover .ph { transform: scale(1.04); }
.d5-avatar .ph { width: 96px; height: 96px; border-radius: 50%; overflow: hidden; }
.pv-row.center .d5-avatar { align-self: center; }
.d5-logo .ph { aspect-ratio: auto !important; height: 40px; border: 2px dashed currentColor; border-radius: 8px; opacity: 0.45; }
.pv-acc { display: grid; gap: var(--space-xs); }
.pv-acc details { background: var(--surface); color: var(--text-muted); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; text-align: left; }
.pv-acc summary { cursor: pointer; font-family: var(--font-heading); font-weight: 700; color: var(--text); }
.pv-video { position: relative; aspect-ratio: 16 / 9; border-radius: var(--radius); overflow: hidden; }
.pv-video::after { content: ''; position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform: translate(-30%, -50%); border-style: solid; border-width: 22px 0 22px 36px; border-color: transparent transparent transparent rgb(255 255 255 / 0.9); }
.pv-shop { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-m); text-align: left; }
.pv-shop .ph { aspect-ratio: 1; border-radius: var(--radius); }
.pv-shop h4 { margin: 0.6em 0 0.2em; font-size: var(--step-0); }
.pv-form { display: grid; gap: var(--space-s); text-align: left; }
.pv-form label { display: grid; gap: var(--space-2xs); font-size: var(--step--1); font-weight: 600; color: var(--text); }
.pv-fields { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--space-s); }
.pv-form label.pv-tick { display: flex; align-items: center; gap: var(--space-xs); font-size: var(--step-0); font-weight: 400; }
.pv-form label.pv-tick input { flex: none; width: 1.25rem; height: 1.25rem; }
.pv-form input, .pv-form textarea, .pv-form select { width: 100%; padding: var(--space-xs) var(--space-s); font: 400 var(--step-0)/1.5 var(--font-body); color: var(--text); background: var(--bg); border: var(--border-thin) solid var(--border-strong); border-radius: var(--radius); }
.pv-form input:focus, .pv-form textarea:focus { outline: none; border-color: var(--focus-ring); }
.pv-form .d5-btn { justify-self: start; }
.pv-blog { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-l); }
.pv-blog .ph { aspect-ratio: 16 / 9; border-radius: var(--radius); }
.pv-blog h3 { margin: 0.6em 0 0.2em; font-size: var(--step-2); }
.pv-blog small { font-size: var(--step--1); color: var(--text-muted); }
.pv-note { font-size: 0.8rem; opacity: 0.7; margin-top: var(--space-xs); }
.d5-table th, .d5-table td { color: inherit; }
@media (max-width: 980px) {
  .pv-fields { grid-template-columns: minmax(0, 1fr); }
  .pv-fields > * { grid-column: auto !important; }
  .pv-row.pv-own { grid-template-columns: var(--pv-phone) !important; }
  .pv-hide-phone { display: none !important; }
  .pv-bleed > .pv-col.pv-col:not(.pv-photo) { padding: var(--space-xl) var(--space-m); }
  .pv-backdrop .pv-row > :empty { display: none; }
  .pv-menu a { display: none; }
  .pv-menu span { display: block; }
  .pv-row { grid-template-columns: minmax(0, 1fr) !important; }
  .pv-row.pv-tab-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  .pv-row.pv-tab-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
  .pv-blog { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pv-shop { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 767px) {
  .pv-row.pv-tab-2, .pv-row.pv-tab-3, .pv-blog { grid-template-columns: minmax(0, 1fr) !important; }
}
`
}

const TABLET: Record<string, string> = { '12_24': 'pv-tab-2', '8_24': 'pv-tab-3' }

/** Gradient placeholder colours (same palette as the embedded pictures). */
function phBackground(sys: DesignSystem, i: number) {
  const sc = buildScales(sys)
  const pairs: [string, string][] = [
    [sc.primary[1], sc.secondary[2]],
    [sc.secondary[1], sc.accent[2]],
    [sc.accent[1], sc.primary[2]],
    [sc.neutral[1], sc.primary[1]],
  ]
  const [a, b] = pairs[i % pairs.length]
  return `linear-gradient(135deg, ${a}, ${b})`
}

/** Grid tracks of the first line on tablets and phones, e.g. two portraits next to each other. */
function phoneTracks(cols: Col[]): string {
  const out: number[] = []
  for (const c of cols.filter((c) => !c.hidePhone)) {
    if (out.reduce((a, b) => a + b, 0) > 0.99) break
    out.push(colFraction(c.phone ?? '4_4'))
  }
  return out.map((f) => `minmax(0, ${f}fr)`).join(' ')
}

function fieldHtml(f: FormField): string {
  const span = `style="grid-column: span ${Math.round(colFraction(f.width ?? '4_4') * 12)}"`
  if (f.kind === 'checkbox') return `<div ${span}>${(f.options ?? []).map((o) => `<label class="pv-tick"><input type="checkbox">${esc(o)}</label>`).join('')}</div>`
  const field = f.kind === 'text' ? '<textarea rows="4"></textarea>' : f.kind === 'select' ? `<select><option>Choose</option>${(f.options ?? []).map((o) => `<option>${esc(o)}</option>`).join('')}</select>` : `<input type="${f.kind === 'email' ? 'email' : 'text'}">`
  return `<label ${span}>${esc(f.label)}${field}</label>`
}

function sectionHtml(spec: SectionSpec, sys: DesignSystem): string {
  let img = 0
  const brandBtn = brandButtonVariant(sys)
  const item = (it: Item, onBrand: boolean): string => {
    switch (it.type) {
      case 'heading': {
        const h = `<h${it.level}${it.look ? ` class="pv-look-${it.look}"` : ''}${style({ 'font-size': it.size, 'line-height': it.lineHeight, 'letter-spacing': it.tracking })}>${esc(it.text)}</h${it.level}>`
        return it.cls ? `<div class="et_pb_module et_pb_heading ${it.cls}">${h}</div>` : h
      }
      case 'code':
        return `<div class="et_pb_module et_pb_code">${it.html}</div>`
      case 'text':
        return `<div class="et_pb_module et_pb_text ${it.tone === 'muted' ? 'pv-muted' : ''} ${it.cls ?? ''}"${style({ 'font-size': it.size, 'line-height': it.lineHeight })}>${it.html}</div>`
      case 'button': {
        const v: ButtonItem['variant'] = onBrand && it.variant === 'light' ? brandBtn : it.variant
        return `<a class="et_pb_button d5-btn d5-btn-${v} ${it.cls ?? ''}" href="${esc(it.url ?? '#')}">${esc(it.text)}</a>`
      }
      case 'image': {
        const bg = it.kind === 'logo' ? 'transparent' : it.photo ? `url('${kitPhotoUrl(it.photo)}') center / cover` : phBackground(sys, img++)
        if (it.photo && it.kind !== 'logo') return `<div class="et_pb_module et_pb_image ${imageClass(it)}"><span class="et_pb_image_wrap"><img class="ph" alt="${esc(it.label ?? '')}" src="${kitPhotoUrl(it.photo)}" style="${it.cls ? '' : `aspect-ratio:${it.ratio};object-fit:cover`}"></span></div>`
        return `<div class="${imageClass(it)}"><div class="ph" role="img" aria-label="${esc(it.label ?? '')}" style="aspect-ratio:${it.ratio};background:${bg}"></div></div>`
      }
      case 'video':
        return `<div class="pv-video d5-video" style="background:${phBackground(sys, img++)}" title="Video"></div>`
      case 'shop':
        return `<div class="pv-shop">${['Linen shirt', 'Canvas tote', 'Ceramic mug', 'Wool scarf']
          .map((n, i) => `<div class="d5-img-wrap"><div class="d5-img"><div class="ph" role="img" aria-label="Product photo" style="background:${phBackground(sys, i)}"></div></div><h4>${n}</h4><div class="pv-muted"><strong>€${[49, 29, 18, 39][i]}</strong></div></div>`)
          .join('')}</div><div class="pv-note">Divi's Shop module shows your real WooCommerce products here.</div>`
      case 'form':
        return `<div class="pv-form et_pb_contact"><div class="pv-fields">${it.fields.map(fieldHtml).join('')}</div><a class="et_pb_button d5-btn d5-btn-primary" href="#">${esc(it.button)}</a></div>`
      case 'signup':
        return `<div class="pv-form"><div><h3 style="font-size:var(--step-2)">${esc(it.title)}</h3><div class="pv-muted">${it.html}</div></div><label>First name<input type="text"></label><label>Email<input type="email"></label><a class="et_pb_button d5-btn d5-btn-primary" href="#">${esc(it.button)}</a></div><div class="pv-note">Choose your email provider in Divi's Email Optin module.</div>`
      case 'blog':
        return `<div class="pv-blog">${Array.from({ length: it.count }, (_, i) => `<div><div class="d5-img"><div class="ph" role="img" aria-label="Post picture" style="background:${phBackground(sys, i)}"></div></div><h3>Post title ${i + 1}</h3><small>Date | Category</small><p>The start of the post appears here.</p><a href="#">read more</a></div>`).join('')}</div><div class="pv-note">Divi's Blog module shows your latest posts here.</div>`
      case 'menu':
        return `<nav class="pv-menu" title="Divi's Menu module shows your site's own menu here">${it.sample.map((s) => `<a href="#">${esc(s)}</a>`).join('')}<span aria-hidden="true">≡</span></nav>`
      case 'accordion':
        return `<div class="pv-acc">${it.items.map((x, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(x.title)}</summary>${x.html}</details>`).join('')}</div>`
    }
  }
  const colHtml = (col: Col) => {
    const extra = `${col.items.some((i) => i.type === 'image' && i.cover) ? ' pv-photo' : ''}${col.rule ? ' pv-line' : ''}${col.hidePhone ? ' pv-hide-phone' : ''}`
    const cls = col.tone ? `d5-card d5-tile d5-tile-${col.tone}` : col.card ? 'd5-card d5-lift' : ''
    const onBrand = col.tone === 'brand' || (!col.tone && !col.card && spec.kind === 'brand')
    // keep consecutive buttons on one line
    const parts: string[] = []
    let btns: string[] = []
    const flush = () => {
      if (btns.length) parts.push(`<div class="pv-btns">${btns.join('')}</div>`)
      btns = []
    }
    for (const it of col.items) {
      if (it.type === 'button') btns.push(item(it, onBrand))
      else {
        flush()
        parts.push(item(it, onBrand))
      }
    }
    flush()
    return `<div class="et_pb_column pv-col ${cls}${extra} ${col.cls ?? ''}">${parts.join('')}</div>`
  }
  return `<section class="et_pb_section ${spec.cls ?? ''} pv-sec pv-sec-${spec.kind}${spec.part === 'header' && spec.pad ? ' pv-bar' : spec.pad === 'tight' ? ' pv-tight' : spec.pad === 'none' ? ' pv-flush' : ''}${spec.backdrop ? ' pv-backdrop d5-backdrop' : ''}"${spec.anchor ? ` id="${spec.anchor}"` : ''}${style({ 'background-image': spec.backdrop && `url('${kitPhotoUrl(spec.backdrop.photo)}')`, padding: spec.air && `${spec.air[0]} 0 ${spec.air[1]}` })} aria-label="${esc(spec.label)}">${spec.rows
    .map((r) => `<div${r.anchor ? ` id="${r.anchor}"` : ''} class="et_pb_row ${r.cls ?? ''} pv-row${r.span ? ` pv-${r.span}` : ''}${r.end ? ' pv-end' : ''}${r.bleed ? ' pv-bleed' : ''}${r.rule ? ' pv-rule' : ''}${r.middle ? ' pv-middle' : ''} ${r.align === 'center' ? 'center' : ''} ${r.cols.some((c) => c.phone) ? 'pv-own' : ''} ${TABLET[tabletFlexType(r.cols.map((c) => c.width))] ?? ''}" style="${r.gap ? `column-gap:${r.gap};` : ''}${r.cols.some((c) => c.phone) ? `--pv-phone:${phoneTracks(r.cols)};` : ''}grid-template-columns:${r.cols.map((c) => `minmax(0, ${colFraction(c.width)}fr)`).join(' ')}">${r.cols.map(colHtml).join('')}</div>`)
    .join('')}</section>`
}

/** A complete HTML document for the preview iframe. */
export function layoutDocument(sys: DesignSystem, ids: string[], mode: Mode): string {
  const specs = ids.map((id) => LAYOUTS.find((l) => l.id === id)).filter((s): s is SectionSpec => !!s)
  const kits = kitsOf(specs)
  return `<!doctype html><html lang="en" data-theme="${mode}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${googleFontsUrl([sys.fonts.heading, sys.fonts.body], sys.fonts.meta)}">
<style>${previewCss(sys)}</style></head><body>${kits.length ? kitCode(kits, sys, true) : ''}${specs.map((s) => sectionHtml(s, sys)).join('\n')}
<script>document.addEventListener('click',function(e){var a=e.target.closest('a');if(a){e.preventDefault();var h=a.getAttribute('href')||'';if(h.length>1&&h[0]=='#'&&!window.d5fx){var t=document.getElementById(h.slice(1));t&&t.scrollIntoView()}}})</script></body></html>`
}
