/* ============================================================================
   Divi 5 layout library: ready-made sections built from the design system's
   presets, exported in the same format as a Divi 5 layout / Theme Builder export.

   Layout file (learned from a real export):
     { context: 'et_builder', data: { "<postId>": "<!-- wp:divi/placeholder -->…" },
       presets, global_colors, global_variables, page_settings_meta: null,
       canvases: { local: [], global: [] }, components: { items: [], order: [] }, images: {}, thumbnails: [] }
   Blocks are WordPress block comments with JSON attributes:
     <!-- wp:divi/section {"module":{…},"builderVersion":"5.x","modulePreset":["<presetId>"]} --> … <!-- /wp:divi/section -->
     <!-- wp:divi/heading {"title":{"innerContent":{"desktop":{"value":"Text"}}},…} /-->
   ========================================================================== */

import { buildDiviImport, colorRef, contentRef, DIVI_BODY_FONT, DIVI_HEADING_FONT, sectionStyles, latestVersion, stableId, type DiviBuild, type DiviExport, type DiviOptions, type DiviPreset } from './divi'
import { buildScales, buildTokens, typeOf, type DesignSystem } from './system'
import { headingWeightOf, spaceScale, typeScale } from './typography'
import { MORE_SECTIONS } from '../data/diviSections'
import { kitCode, type KitId } from '../data/kitEffects'

/* ---------- a small description of a section, used for both the file and the preview ---------- */

export type HeadingItem = { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; text: string; tone?: 'muted'; /** show it in the size of another heading level (the level itself stays, for search engines and screen readers) */ look?: 1 | 2 | 3 | 4 | 5 | 6; /** own size, set on the module itself so it stays editable in Divi */ size?: string; lineHeight?: string; tracking?: string; cls?: string }
export type TextItem = { type: 'text'; html: string; tone?: 'muted'; cls?: string; size?: string; lineHeight?: string }
export type ButtonItem = { type: 'button'; text: string; variant: 'primary' | 'secondary' | 'outline' | 'light'; url?: string; cls?: string }
export type AccordionItem = { type: 'accordion'; items: { title: string; html: string }[] }
/** A picture: the file carries a brand-tinted placeholder that Divi imports into the Media Library. */
export type ImageItem = { type: 'image'; kind: PlaceholderKind; ratio: number; label?: string; /** a picture from public/kit-photos (name, or name.webp) instead of a drawn placeholder */ photo?: string; cls?: string; /** fill the column (full-width rows) */ cover?: boolean }
/** Divi's Shop module: real WooCommerce products, styled with the design system. */
export type ShopItem = { type: 'shop' }
/** Divi's Video module (thumbnail is a placeholder picture; add the video link in Divi). */
export type VideoItem = { type: 'video'; label?: string }
/** Divi's Contact Form module. */
export type FormField = {
  id: string
  label: string
  kind: 'input' | 'email' | 'text' | 'select' | 'checkbox'
  options?: string[]
  optional?: boolean
  /** part of the row on computers, e.g. "1_3" (tablets and phones: full width) */
  width?: string
  /** shortest answer accepted; `numbers` also allows spaces, + is not possible in Divi's own check */
  min?: number
}
export type FormItem = { type: 'form'; button: string; fields: FormField[]; success?: string }
/** Divi's Menu module: shows the site's primary menu, with a hamburger button on tablets and phones. */
export type MenuItem = { type: 'menu'; sample: string[]; /** the opened phone menu lines up with the right edge */ right?: boolean }
/** Divi's Email Optin module (connect an email provider in Divi). */
export type SignupItem = { type: 'signup'; title: string; html: string; button: string }
/** Divi's Blog module: the site's latest posts. */
export type BlogItem = { type: 'blog'; count: number }
/** Divi's Code module: the parts Divi has no module for (a demo, a slider, a drawing). `label` names it in Divi's layers list. */
export type CodeItem = { type: 'code'; html: string; label: string }
export type Item = CodeItem | HeadingItem | TextItem | ButtonItem | AccordionItem | ImageItem | ShopItem | VideoItem | FormItem | SignupItem | BlogItem | MenuItem

export type PlaceholderKind = 'photo' | 'avatar' | 'product' | 'logo' | 'portrait'
/** tone = a coloured tile (bento grids); card = a raised surface card */
export type Col = { width: string; card?: boolean; tone?: 'surface' | 'subtle' | 'brand' | 'dark'; items: Item[]; /** line above the column (steps) */ rule?: boolean; /** width on phones, e.g. "1_2" (default: full) */ phone?: string; /** not shown on tablets and phones */ hidePhone?: boolean; cls?: string }
export type Row = {
  cols: Col[]
  align?: 'center'
  /** edge to edge, no gaps: a photo column (`cover`) next to a text column that lines up with the other rows */
  bleed?: boolean
  /** line above the row (price lists) */
  rule?: boolean
  /** centre the columns vertically */
  middle?: boolean
  /** line the columns up at the bottom */
  end?: boolean
  /** 'wide' = nearly the whole screen with a margin, 'full' = edge to edge */
  span?: 'wide' | 'full'
  /** space between the columns */
  gap?: string
  cls?: string
  /** id for links that jump here (#id) */
  anchor?: string
}
export type SectionKind = 'light' | 'surface' | 'subtle' | 'brand' | 'secondary' | 'accent' | 'dark'
export type LayoutGroup = 'cars' | 'education' | 'tech' | 'sport' | 'basics' | 'landing' | 'shop' | 'restaurant' | 'advice' | 'trust' | 'media' | 'blog' | 'utility' | 'components'
export type SectionSpec = { id: string; label: string; kind: SectionKind; rows: Row[]; part?: 'header' | 'footer'; group?: LayoutGroup; /** less or no space above and below */ pad?: 'tight' | 'none'; /** photo behind the whole section */ backdrop?: { photo: string; label: string }; anchor?: string; /** own space above and below (top, bottom) */ air?: [string, string]; cls?: string; /** needs this starter kit's styles and scroll effects (kitEffects.ts) */ kit?: KitId }

const one = (items: Item[], card = false): Col => ({ width: '4_4', items, card })
const third = (items: Item[]): Col => ({ width: '1_3', items, card: true })

const CORE: SectionSpec[] = [
  {
    id: 'hero',
    label: 'Hero',
    kind: 'brand',
    rows: [
      {
        align: 'center',
        cols: [
          one([
            { type: 'heading', level: 1, text: 'A clear promise in one line' },
            { type: 'text', html: '<p>One or two sentences that explain who this is for and what they get. Keep it short and specific.</p>' },
            { type: 'button', text: 'Get started', variant: 'light' },
          ]),
        ],
      },
    ],
  },
  {
    id: 'features',
    label: 'Feature cards',
    kind: 'light',
    rows: [
      { align: 'center', cols: [one([{ type: 'heading', level: 2, text: 'Why choose us' }, { type: 'text', html: '<p>Three reasons, each with a short explanation.</p>', tone: 'muted' }])] },
      {
        cols: [1, 2, 3].map((n) =>
          third([
            { type: 'heading', level: 3, text: ['Fast and simple', 'Made for you', 'Here to help'][n - 1] },
            { type: 'text', html: '<p>A sentence or two about this benefit and why it matters to your visitor.</p>', tone: 'muted' },
            { type: 'button', text: 'Learn more', variant: 'outline' },
          ]),
        ),
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing table',
    kind: 'surface',
    rows: [
      { align: 'center', cols: [one([{ type: 'heading', level: 2, text: 'Simple pricing' }, { type: 'text', html: '<p>Pick the plan that fits. Change any time.</p>', tone: 'muted' }])] },
      {
        cols: [
          ['Starter', '€19', 'outline'],
          ['Business', '€49', 'primary'],
          ['Premium', '€99', 'outline'],
        ].map(([name, price, variant]) =>
          third([
            { type: 'heading', level: 4, text: name },
            { type: 'heading', level: 2, text: `${price} / month` },
            { type: 'text', html: '<ul><li>First feature</li><li>Second feature</li><li>Third feature</li></ul>', tone: 'muted' },
            { type: 'button', text: `Choose ${name}`, variant: variant as ButtonItem['variant'] },
          ]),
        ),
      },
    ],
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    kind: 'subtle',
    rows: [
      { align: 'center', cols: [one([{ type: 'heading', level: 2, text: 'What clients say' }])] },
      {
        cols: [
          ['“Clear, friendly and fast. Exactly what we needed.”', 'Laura K., café owner'],
          ['“Our new website brings in enquiries every week.”', 'Tomas P., law firm'],
          ['“Easy to work with from the first call to launch.”', 'Ieva M., wellness studio'],
        ].map(([quote, who]) =>
          third([
            { type: 'text', html: `<p>${quote}</p>` },
            { type: 'text', html: `<p><strong>${who}</strong></p>`, tone: 'muted' },
          ]),
        ),
      },
    ],
  },
  {
    id: 'faq',
    label: 'FAQ',
    kind: 'light',
    rows: [
      {
        cols: [
          { width: '1_3', items: [{ type: 'heading', level: 2, text: 'Questions & answers' }, { type: 'text', html: '<p>Can’t find your answer? Get in touch.</p>', tone: 'muted' }] },
          {
            width: '2_3',
            items: [
              {
                type: 'accordion',
                items: [
                  { title: 'How long does it take?', html: '<p>Most projects take four to six weeks from the first call to launch.</p>' },
                  { title: 'What do I need to prepare?', html: '<p>Your logo, a few photos and a rough idea of the pages you need.</p>' },
                  { title: 'Can I edit the site myself?', html: '<p>Yes. You get a short video guide for the most common changes.</p>' },
                  { title: 'Do you offer support?', html: '<p>Yes, with monthly care plans for updates, backups and small changes.</p>' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'cta',
    label: 'Call to action',
    kind: 'dark',
    rows: [
      {
        align: 'center',
        cols: [one([{ type: 'heading', level: 2, text: 'Ready to start?' }, { type: 'text', html: '<p>Book a free 20-minute call. No obligation.</p>' }, { type: 'button', text: 'Book a call', variant: 'light' }])],
      },
    ],
  },
  {
    id: 'header',
    label: 'Header',
    kind: 'light',
    part: 'header',
    rows: [
      {
        cols: [
          { width: '1_4', items: [{ type: 'heading', level: 5, text: 'Your brand' }] },
          { width: '1_2', items: [{ type: 'text', html: '<p><a href="/">Home</a> · <a href="/about/">About</a> · <a href="/services/">Services</a> · <a href="/contact/">Contact</a></p>', cls: 'd5-nav' }] },
          { width: '1_4', items: [{ type: 'button', text: 'Contact us', variant: 'primary' }] },
        ],
      },
    ],
  },
  {
    id: 'footer',
    label: 'Footer',
    kind: 'dark',
    part: 'footer',
    rows: [
      {
        cols: [
          { width: '1_3', items: [{ type: 'heading', level: 5, text: 'Your brand' }, { type: 'text', html: '<p>One line about what you do and where you are.</p>' }] },
          { width: '1_3', items: [{ type: 'heading', level: 6, text: 'Pages' }, { type: 'text', html: '<p><a href="/about/">About</a><br><a href="/services/">Services</a><br><a href="/contact/">Contact</a></p>' }] },
          { width: '1_3', items: [{ type: 'heading', level: 6, text: 'Contact' }, { type: 'text', html: '<p>hello@example.com<br>+370 600 00000</p>' }] },
        ],
      },
      { cols: [one([{ type: 'text', html: '<p>© Your brand · Privacy policy</p>', tone: 'muted' }])] },
    ],
  },
]

/** Every section: the originals plus the extra library (src/data/diviSections.ts). */
export const LAYOUTS: SectionSpec[] = [...CORE.map((l) => ({ ...l, group: l.group ?? ('basics' as const) })), ...MORE_SECTIONS]

export const LAYOUT_GROUPS: { id: LayoutGroup; label: string }[] = [
  { id: 'basics', label: 'Basics' },
  { id: 'landing', label: 'Landing page' },
  { id: 'shop', label: 'Shop' },
  { id: 'cars', label: 'Cars' },
  { id: 'restaurant', label: 'Restaurant & booking' },
  { id: 'advice', label: 'Law & advice' },
  { id: 'tech', label: 'Software, IT & LED screens' },
  { id: 'education', label: 'Lessons & courses' },
  { id: 'sport', label: 'Sports club & gym' },
  { id: 'trust', label: 'Services & trust' },
  { id: 'media', label: 'Media' },
  { id: 'blog', label: 'Blog & portfolio' },
  { id: 'utility', label: 'Utility pages' },
  { id: 'components', label: 'Components' },
]

/* ---------- placeholder pictures ---------- */

export type Placeholder = { key: string; kind: PlaceholderKind; w: number; h: number; url: string; label: string; photo?: string }

/** Size of the placeholder file for an image (long side 1200px, logos smaller). */
function phSize(kind: PlaceholderKind, ratio: number) {
  const long = kind === 'logo' ? 360 : kind === 'avatar' ? 480 : 1200
  return ratio >= 1 ? { w: long, h: Math.round(long / ratio) } : { w: Math.round(long * ratio), h: long }
}

export const placeholderUrl = (key: string, kind: PlaceholderKind, photo?: string) => `https://example.com/d5-placeholders/${key}.${photo?.split('.')[1] ?? (kind === 'logo' ? 'png' : 'jpg')}`

/** Side margins of 'wide' rows. */
export const WIDE = 'calc(100% - clamp(2.5rem, 11vw, 12rem))'

/** Placeholders a set of sections needs, in order (one per image, keyed by section and position). */
export function placeholdersFor(ids: string[]): Placeholder[] {
  const out: Placeholder[] = []
  for (const id of ids) {
    const spec = LAYOUTS.find((l) => l.id === id)
    if (!spec) continue
    let n = 0
    if (spec.backdrop) out.push({ key: `${id}-back`, kind: 'photo', ...phSize('photo', 3 / 2), url: placeholderUrl(`${id}-back`, 'photo', spec.backdrop.photo), label: spec.backdrop.label, photo: spec.backdrop.photo })
    for (const row of spec.rows)
      for (const col of row.cols)
        for (const it of col.items)
          if (it.type === 'image' || it.type === 'video') {
            const key = `${id}-${++n}`
            const kind = it.type === 'image' ? it.kind : 'photo'
            out.push({ key, kind, ...phSize(kind, it.type === 'image' ? it.ratio : 16 / 9), url: placeholderUrl(key, kind, it.type === 'image' ? it.photo : undefined), label: it.label ?? '', ...(it.type === 'image' && it.photo ? { photo: it.photo } : {}) })
          }
  }
  return out
}

/** Encoded placeholder files, keyed by placeholder key (base64 without the data: prefix). */
export type PlaceholderImages = Record<string, string>

/* ---------- serialising blocks the way WordPress does ---------- */

/** JSON for a block comment: quotes, <, >, & and -- are escaped so the comment can't break. */
export function blockAttrs(attrs: unknown): string {
  return JSON.stringify(attrs)
    .replace(/\\"/g, '\\u0022')
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/--/g, '\\u002d\\u002d')
}

const open = (name: string, attrs: unknown) => `<!-- wp:${name} ${blockAttrs(attrs)} -->`
const close = (name: string) => `<!-- /wp:${name} -->`
const leaf = (name: string, attrs: unknown) => `<!-- wp:${name} ${blockAttrs(attrs)} /-->`

/* ---------- presets used by the layouts ---------- */

const SECTION_PRESET: Record<SectionKind, string> = { light: 'Section Light', surface: 'Section Surface', subtle: 'Section Subtle', brand: 'Section Brand', secondary: 'Section Secondary', accent: 'Section Accent', dark: 'Section Dark' }
const ON_TEXT: Partial<Record<SectionKind, string>> = { dark: 'Text on Dark', secondary: 'Text on Secondary', accent: 'Text on Accent' }
const BUTTON_PRESET: Record<ButtonItem['variant'], string> = { primary: 'Primary Button', secondary: 'Secondary Button', outline: 'Outline Button', light: 'Light Button (on dark or brand)' }

/** Option group preset id by name (form fields, form button). */
const groupPresetId = (build: DiviBuild, group: string, name: string) => Object.values(build.file.presets.group[group]?.items ?? {}).find((p) => p.name === name)?.id

function presetFinder(build: DiviBuild, prefix: string) {
  const all = Object.entries(build.file.presets.module).flatMap(([module, g]) => Object.values(g.items).map((p) => ({ module, p })))
  return (module: string, name: string): string[] => {
    const hit = all.find((x) => x.module === module && (x.p as DiviPreset).name === `${prefix}${name}`)
    return [hit ? hit.p.id : 'default']
  }
}

/** Options the layouts need (all presets on), keeping the user's other choices. */
export const layoutOptions = (opts: DiviOptions): DiviOptions => ({ ...opts, presetHeadings: true, presetText: true, presetButtons: true, presetSections: true, presetForms: true, onConflict: 'update' })

/** Helper class for a picture (see diviCss). */
export const imageClass = (it: ImageItem) => (it.cls ? it.cls : it.cover ? 'd5-cover' : it.kind === 'avatar' ? 'd5-avatar' : it.kind === 'logo' ? 'd5-logo' : it.kind === 'portrait' ? 'd5-img d5-portrait' : 'd5-img')

/** Divi column width like "1_3" as a number (0.333…). */
export const colFraction = (w: string) => {
  const [a, b] = w.split('_').map(Number)
  return a && b ? a / b : 1
}

/**
 * Column width on Divi 5's 24-part flex grid. 2/5 and 3/5 don't divide evenly, so they use the nearest
 * pair (10 + 14); fifths have their own value.
 */
const FLEX: Record<string, string> = { '1_5': '1_5', '2_5': '10_24', '3_5': '14_24' }
export const flexType = (w: string) => FLEX[w] ?? `${Math.round(colFraction(w) * 24)}_24`

/** Tablets: four or more equal columns go side by side in twos or threes, everything else stacks. */
export const tabletFlexType = (widths: string[]) => (widths.length === 5 ? '8_24' : widths.length === 4 ? '12_24' : '24_24')

/** On a brand section a light button may vanish (light brand colours); the section planner then uses the secondary button. */
export const brandButtonVariant = (sys: DesignSystem): ButtonItem['variant'] => (sectionStyles(sys).brand.button.label === 'Secondary Button' ? 'secondary' : 'light')

/* ---------- block markup ---------- */

export function sectionBlocks(spec: SectionSpec, build: DiviBuild, prefix: string, version: string, sys: DesignSystem): string {
  const preset = presetFinder(build, prefix)
  const tokens = buildTokens(sys, 'light')
  const colour = (key: string, hex: string) => (build.ids.colors[key] ? colorRef(build.ids.colors[key]) : hex)
  // the background a module sits on: a coloured tile, a (light) card, or the section itself
  let surface: SectionKind = spec.kind
  const onColour = () => surface === 'brand' || surface === 'dark' || surface === 'secondary' || surface === 'accent'
  const onToken = () => (surface === 'secondary' ? 'on-secondary' : surface === 'accent' ? 'on-accent' : 'on-primary')
  // headings on coloured backgrounds need the matching readable colour (heading presets use the normal text colour)
  const headingColour = () =>
    !onColour() ? null : surface === 'dark' ? colour('neutral.50', buildScales(sys).neutral[0]) : colour(onToken(), tokens[onToken()].hex)
  const textPreset = (tone?: 'muted') => (onColour() ? preset('divi/text', ON_TEXT[surface] ?? 'Text on Brand') : preset('divi/text', tone === 'muted' ? 'Muted Text' : 'Body Text'))
  const base = { builderVersion: version }
  const space = spaceScale(typeOf(sys))
  const size = (key: string, css: string) => (build.ids.vars[key] ? contentRef(build.ids.vars[key]) : css)
  const gap = (name: string) => size(`space-${name}`, space.find((s) => s.name === name)!.css)
  const type = typeScale(typeOf(sys))
  const headWeight = String(headingWeightOf(typeOf(sys)))
  const textSize = (step: number) => {
    const s = type.find((x) => x.step === step) ?? type.find((x) => x.step === 0)!
    return size(`text-${s.name}`, s.css)
  }
  const font = (kind: 'heading' | 'body', step: number, token: string, weight: string) => ({
    font: { font: { desktop: { value: { family: contentRef(kind === 'heading' ? DIVI_HEADING_FONT : DIVI_BODY_FONT), size: textSize(step), weight, color: colour(token, tokens[token].hex) } } } },
  })
  const formPresets = () => {
    const use = (group: string, name: string) => ({ groupName: group, presetId: [groupPresetId(build, group, `${prefix}${name}`)!] })
    return { field: use('divi/form-field', 'Form Fields'), button: use('divi/button', 'Form Button') }
  }
  // text beside an edge-to-edge photo starts where Divi's normal rows start (80% of the screen, at most 1080px)
  const edge = 'max(10vw, calc(50vw - 540px))'
  const bleedPadding = (first: boolean) => ({ top: gap('xl'), bottom: gap('xl'), left: first ? edge : gap('xl'), right: first ? gap('xl') : edge, syncVertical: 'on', syncHorizontal: 'off' })
  const sized = (it: { size?: string; lineHeight?: string }) => ({ ...(it.size ? { size: it.size } : {}), ...(it.lineHeight ? { lineHeight: it.lineHeight } : {}) })
  let imageN = 0
  const item = (it: Item, center: boolean): string => {
    const align = center ? { module: { advanced: { text: { text: { desktop: { value: { orientation: 'center' } } } } } } } : {}
    switch (it.type) {
      case 'heading':
        return leaf('divi/heading', {
          ...(it.cls ? { module: { advanced: { ...(center ? align.module?.advanced : {}), htmlAttributes: { desktop: { value: { class: it.cls } } } } } } : align),
          title: { innerContent: { desktop: { value: it.text } }, decoration: { font: { font: { desktop: { value: { headingLevel: `h${it.level}`, ...sized(it), ...(it.tracking ? { letterSpacing: it.tracking } : {}), ...(headingColour() ? { color: headingColour() } : {}) } } } } } },
          ...base,
          modulePreset: preset('divi/heading', `H${it.look ?? it.level} Heading`),
        })
      case 'text':
        return leaf('divi/text', {
          ...(it.cls ? { module: { advanced: { htmlAttributes: { desktop: { value: { class: it.cls } } }, ...(center ? { text: { text: { desktop: { value: { orientation: 'center' } } } } } : {}) } } } : align),
          content: { innerContent: { desktop: { value: it.html } }, ...(it.size ? { decoration: { bodyFont: { body: { font: { desktop: { value: sized(it) } } } } } } : {}) },
          ...base,
          modulePreset: textPreset(it.tone),
        })
      case 'button':
        return leaf('divi/button', {
          module: { advanced: { alignment: { desktop: { value: center ? 'center' : 'left' } }, ...(it.cls ? { htmlAttributes: { desktop: { value: { class: it.cls } } } } : {}) } },
          button: { innerContent: { desktop: { value: { text: it.text, linkUrl: it.url ?? '#' } } } },
          ...base,
          modulePreset: preset('divi/button', BUTTON_PRESET[surface === 'brand' && it.variant === 'light' ? brandButtonVariant(sys) : it.variant]),
        })
      case 'code':
        return leaf('divi/code', { module: { meta: { adminLabel: { desktop: { value: it.label } } } }, content: { innerContent: { desktop: { value: it.html } } }, ...base, modulePreset: ['default'] })
      case 'video': {
        const key = `${spec.id}-${++imageN}`
        return leaf('divi/video', {
          module: { advanced: { htmlAttributes: { desktop: { value: { class: 'd5-video' } } } } },
          video: { innerContent: { desktop: { value: { src: '', id: 0 } } } },
          thumbnail: { innerContent: { desktop: { value: { src: placeholderUrl(key, 'photo'), width: '1200', height: '675' } } } },
          ...base,
          modulePreset: ['default'],
        })
      }
      case 'shop': {
        const C = (key: string, hex: string) => colour(key, hex)
        const heading = { family: `$variable(${JSON.stringify({ type: 'content', value: { name: '--et_global_heading_font', settings: {} } })})$` }
        return leaf('divi/shop', {
          module: { advanced: { htmlAttributes: { desktop: { value: { class: 'd5-shop' } } } } },
          title: { decoration: { font: { font: { desktop: { value: { ...heading, weight: '700', color: C('text', tokens.text.hex) }, hover: { color: C('primary-text', tokens['primary-text'].hex) } } } } } },
          price: { decoration: { font: { font: { desktop: { value: { weight: '700', color: C('text-muted', tokens['text-muted'].hex) } } } } } },
          rating: { decoration: { font: { font: { desktop: { value: { color: C('warning', tokens.warning.hex) } } } } } },
          saleBadge: { decoration: { background: { desktop: { value: { color: C('primary', tokens.primary.hex) } } }, font: { font: { desktop: { value: { weight: '700', color: C('on-primary', tokens['on-primary'].hex) } } } } } },
          overlayIcon: { decoration: { icon: { desktop: { value: { color: C('primary', tokens.primary.hex) } } } } },
          image: { decoration: { border: { desktop: { value: { radius: { sync: 'on', topLeft: `${sys.radius / 16}rem`, topRight: `${sys.radius / 16}rem`, bottomRight: `${sys.radius / 16}rem`, bottomLeft: `${sys.radius / 16}rem` } } } } } },
          elements: { advanced: { showPagination: { desktop: { value: 'off' } } } },
          ...base,
          modulePreset: ['default'],
        })
      }
      case 'form':
        return [
          open('divi/contact-form', {
            module: { ...(it.fields.some((f) => f.width) ? { decoration: { layout: { desktop: { value: { columnGap: gap('s'), rowGap: gap('s') } } } } } : {}), advanced: { ...(it.success ? { successMessage: { desktop: { value: it.success } } } : {}), showLabels: { desktop: { value: 'on' } }, spamProtection: { desktop: { value: { enabled: 'off', useBasicCaptcha: 'on' } } } } },
            button: { innerContent: { desktop: { value: { text: it.button } } } },
            ...base,
            modulePreset: ['default'],
            groupPreset: formPresets(),
          }),
          ...it.fields.map((f) =>
            leaf('divi/contact-field', {
              module: { meta: { adminLabel: { desktop: { value: f.label } } }, decoration: { ...(f.width ? { sizing: { desktop: { value: { flexType: flexType(f.width) } }, tablet: { value: { flexType: '24_24' } }, phone: { value: { flexType: '24_24' } } } } : {}), layout: { desktop: { value: { rowGap: gap('2xs') } } } } },
              fieldItem: { innerContent: { desktop: { value: f.label } }, advanced: { id: { desktop: { value: f.id } }, type: { desktop: { value: f.kind } }, required: { desktop: { value: f.optional ? 'off' : 'on' } }, ...(f.min ? { minLength: { desktop: { value: String(f.min) } } } : {}), ...(f.options ? { [f.kind === 'checkbox' ? 'checkboxOptions' : 'selectOptions']: { desktop: { value: f.options.map((value) => ({ value, checked: '0', dragID: '' })) } } } : {}) } },
              ...base,
              modulePreset: ['default'],
            }),
          ),
          close('divi/contact-form'),
        ].join('\n')
      case 'signup': {
        const off = { desktop: { value: 'off' } }
        return leaf('divi/signup', {
          module: {
            decoration: { background: { desktop: { value: { color: 'transparent' } } }, spacing: { desktop: { value: { padding: { top: '0px', right: '0px', bottom: '0px', left: '0px', syncVertical: 'on', syncHorizontal: 'on' } } } } },
            advanced: { showLabels: { desktop: { value: 'on' } }, layout: { desktop: { value: 'top_bottom' } } },
          },
          title: { innerContent: { desktop: { value: it.title } }, decoration: font('heading', 2, 'text', headWeight) },
          content: { innerContent: { desktop: { value: it.html } }, decoration: { bodyFont: { body: font('body', 0, 'text-muted', '400').font } } },
          button: { innerContent: { desktop: { value: { text: it.button, linkUrl: '#' } } } },
          field: { advanced: { nameFieldOnly: off, nameField: off, lastNameField: off, ipAddress: off, firstNameField: { desktop: { value: 'on' } } } },
          ...base,
          modulePreset: ['default'],
          groupPreset: formPresets(),
        })
      }
      case 'blog': {
        const show = (v: 'on' | 'off') => ({ desktop: { value: v } })
        const r = size('radius-m', `${sys.radius / 16}rem`)
        return leaf('divi/blog', {
          post: { advanced: { type: { desktop: { value: 'post' } }, number: { desktop: { value: String(it.count) } }, excerptContent: show('off'), excerptManual: show('on') }, decoration: { border: { desktop: { value: { styles: { all: { width: '0px' } } } } } } },
          title: { decoration: font('heading', 2, 'text', headWeight) },
          content: { decoration: { bodyFont: { body: font('body', 0, 'text-muted', '400').font } } },
          meta: { advanced: { showAuthor: show('off'), showCategories: show('on'), showComments: show('off'), showDate: show('on') }, decoration: font('body', -1, 'text-muted', '400') },
          readMore: { advanced: { enable: show('on') }, decoration: font('body', 0, 'primary-text', '600') },
          pagination: { advanced: { enable: show('off') } },
          image: { decoration: { border: { desktop: { value: { radius: { topLeft: r, topRight: r, bottomLeft: r, bottomRight: r } } } } } },
          blogGrid: {
            decoration: {
              layout: {
                desktop: { value: { display: 'grid', gridColumnCount: '3', columnGap: gap('l'), rowGap: gap('l'), alignItems: 'start' } },
                tablet: { value: { gridColumnCount: '2' } },
                phone: { value: { gridColumnCount: '1' } },
              },
            },
          },
          masonry: { decoration: { background: { desktop: { value: { color: 'transparent' } } } } },
          ...base,
          modulePreset: ['default'],
        })
      }
      case 'menu': {
        const [token, hex] = [onColour() ? onToken() : 'text', tokens[onColour() ? onToken() : 'text'].hex]
        const ink = colour(token, hex)
        const panel = { background: { desktop: { value: { color: colour('surface', tokens.surface.hex) } } }, font: { font: { desktop: { value: { color: colour('text', tokens.text.hex) } } } } }
        return leaf('divi/menu', {
          module: { advanced: { htmlAttributes: { desktop: { value: { class: it.right ? 'd5-menu d5-menu-right' : 'd5-menu' } } } }, decoration: { background: { desktop: { value: { color: 'transparent' } } } } },
          menu: { decoration: { font: { font: { desktop: { value: { family: contentRef(DIVI_BODY_FONT), size: textSize(0), weight: '600', color: ink } } } } } },
          menuDropdown: { decoration: panel },
          menuMobile: { decoration: panel },
          hamburgerMenuIcon: { decoration: { font: { font: { desktop: { value: { color: ink } } } } } },
          ...base,
          modulePreset: ['default'],
        })
      }
      case 'image': {
        const key = `${spec.id}-${++imageN}`
        const size = phSize(it.kind, it.ratio)
        return leaf('divi/image', {
          module: { advanced: { htmlAttributes: { desktop: { value: { class: imageClass(it) } } }, ...(center ? { align: { desktop: { value: 'center' } } } : {}) } },
          image: { innerContent: { desktop: { value: { src: placeholderUrl(key, it.kind, it.photo), width: String(size.w), height: String(size.h), alt: it.label ?? '' } } } },
          ...base,
          modulePreset: ['default'],
        })
      }
      case 'accordion': {
        // Divi's own stylesheet paints toggles light grey and white, which dark mode can't switch: set every colour to a global one
        const r = size('radius-m', `${sys.radius / 16}rem`)
        const box = { background: { desktop: { value: { color: colour('surface', tokens.surface.hex) } } }, ...font('heading', 0, 'text', headWeight) }
        return [
          open('divi/accordion', {
            module: { decoration: { border: { desktop: { value: { radius: { topLeft: r, topRight: r, bottomLeft: r, bottomRight: r }, styles: { all: { width: '1px', style: 'solid', color: colour('border', tokens.border.hex) } } } } } } },
            title: { decoration: font('heading', 0, 'text', headWeight) },
            openToggle: { decoration: box },
            closedToggle: { decoration: box },
            closedToggleIcon: { decoration: { icon: { desktop: { value: { color: colour('text-muted', tokens['text-muted'].hex) } } } } },
            content: { decoration: { bodyFont: { body: font('body', 0, 'text-muted', '400').font } } },
            ...base,
            modulePreset: ['default'],
          }),
          ...it.items.map((x, i) =>
            leaf('divi/accordion-item', {
              module: { advanced: { open: { desktop: { value: i === 0 ? 'on' : 'off' } } } },
              title: { innerContent: { desktop: { value: x.title } } },
              content: { innerContent: { desktop: { value: x.html } } },
              ...base,
              modulePreset: ['default'],
            }),
          ),
          close('divi/accordion'),
        ].join('\n')
      }
    }
  }
  const sectionPad = spec.part === 'header' ? gap('s') : spec.pad === 'none' ? '0px' : gap('xl')
  const line = (width: string) => ({ width, style: 'solid', color: onColour() ? (headingColour() as string) : colour('border', tokens.border.hex) })
  const out: string[] = [
    open('divi/section', {
      module: {
        meta: { adminLabel: { desktop: { value: spec.label } } },
        advanced: { htmlAttributes: { desktop: { value: { class: `d5-section-${spec.kind}${spec.backdrop ? ' d5-backdrop' : ''}${spec.cls ? ` ${spec.cls}` : ''}`, ...(spec.anchor ? { id: spec.anchor } : {}) } } } },
        decoration: {
          ...(spec.air ? { spacing: { desktop: { value: { padding: { top: spec.air[0], bottom: spec.air[1], syncVertical: 'off' } } } } } : spec.pad ? { spacing: { desktop: { value: { padding: { top: sectionPad, bottom: sectionPad, syncVertical: 'on' } } } } } : {}),
          ...(spec.backdrop ? { background: { desktop: { value: { image: { url: placeholderUrl(`${spec.id}-back`, 'photo', spec.backdrop.photo), size: 'cover', position: 'center', repeat: 'no-repeat' } } } } } : {}),
          layout: { desktop: { value: { display: 'flex', flexDirection: 'column', rowGap: spec.rows.some((r) => r.rule) ? '0px' : gap('l') } } } },
      },
      ...base,
      modulePreset: preset('divi/section', SECTION_PRESET[spec.kind]),
    }),
  ]
  for (const row of spec.rows) {
    const widths = row.cols.map((c) => c.width)
    const wrap = { value: { display: 'flex', flexWrap: 'wrap' } }
    out.push(
      open('divi/row', {
        module: {
          advanced: { ...(row.anchor || row.cls ? { htmlAttributes: { desktop: { value: { ...(row.anchor ? { id: row.anchor } : {}), ...(row.cls ? { class: row.cls } : {}) } } } } : {}), columnStructure: { desktop: { value: widths.join(',') } }, flexColumnStructure: { desktop: { value: `equal-columns_${widths.length}` } } },
          decoration: {
            layout: { desktop: { value: { display: 'flex', flexWrap: 'nowrap', columnGap: row.bleed ? '0px' : (row.gap ?? gap('l')), rowGap: row.bleed ? '0px' : gap(row.rule ? 'xs' : 'l'), ...(row.middle ? { alignItems: 'center' } : row.end ? { alignItems: 'flex-end' } : {}) } }, tablet: wrap, phone: wrap },
            sizing: { desktop: { value: { alignment: 'center', ...(row.bleed || row.span === 'full' ? { width: '100%', maxWidth: '100%' } : row.span ? { width: WIDE, maxWidth: '100%' } : {}) } } },
            ...(row.bleed || row.span ? { spacing: { desktop: { value: { padding: { top: '0px', bottom: '0px', syncVertical: 'on' } } } } } : {}),
            ...(!row.rule && spec.rows.some((r) => r.rule) ? { spacing: { desktop: { value: { padding: { bottom: gap('m') } } } } } : {}),
            ...(row.rule ? { border: { desktop: { value: { styles: { top: line('1px') } } } }, spacing: { desktop: { value: { padding: { top: gap('m'), bottom: gap('m'), syncVertical: 'on' } } } } } : {}),
          },
        },
        ...base,
        modulePreset: ['default'],
      }),
    )
    row.cols.forEach((col, ci) => {
      const photoCol = col.items.some((i) => i.type === 'image' && i.cover)
      const colClass = [col.tone ? `d5-card d5-tile d5-tile-${col.tone}` : col.card ? 'd5-card d5-lift' : '', col.cls ?? ''].filter(Boolean).join(' ')
      const flex = flexType(col.width)
      out.push(
        open('divi/column', {
          module: {
            advanced: { type: { desktop: { value: flex } }, ...(colClass ? { htmlAttributes: { desktop: { value: { class: colClass } } } } : {}) },
            decoration: {
              layout: { desktop: { value: { display: 'flex', flexDirection: 'column', alignItems: 'stretch', rowGap: gap('xs'), ...(row.bleed && !photoCol ? { justifyContent: 'center' } : {}) } } },
              sizing: { desktop: { value: { flexType: flex } }, tablet: { value: { flexType: col.phone ? flexType(col.phone) : tabletFlexType(widths) } }, phone: { value: { flexType: col.phone ? flexType(col.phone) : '24_24' } } },
              ...(row.bleed && !photoCol ? { spacing: { desktop: { value: { padding: bleedPadding(ci === 0) } }, tablet: { value: { padding: { left: '10vw', right: '10vw' } } } } } : {}),
              ...(col.rule ? { border: { desktop: { value: { styles: { top: line('3px') } } } }, spacing: { desktop: { value: { padding: { top: gap('s') } } } } } : {}),
              ...(col.hidePhone ? { disabledOn: { desktop: { value: 'off' }, tablet: { value: 'on' }, phone: { value: 'on' } } } : {}),
            },
          },
          ...base,
          modulePreset: ['default'],
        }),
      )
      surface = col.tone === 'brand' ? 'brand' : col.tone === 'dark' ? 'dark' : col.tone || col.card ? 'light' : spec.kind
      col.items.forEach((it) => out.push(item(it, row.align === 'center')))
      surface = spec.kind
      out.push(close('divi/column'))
    })
    out.push(close('divi/row'))
  }
  out.push(close('divi/section'))
  return out.join('\n')
}

/* ---------- files ---------- */

/** Starter kits these sections belong to. */
export const kitsOf = (specs: SectionSpec[]) => [...new Set(specs.map((s) => s.kit).filter((k): k is KitId => !!k))]

/** A section without height in front of kit sections: one Code module with their styles and scroll effects. */
function kitCodeBlocks(specs: SectionSpec[], sys: DesignSystem, version: string): string {
  const kits = kitsOf(specs)
  if (!kits.length) return ''
  const base = { builderVersion: version, modulePreset: ['default'] }
  const none = { desktop: { value: { padding: { top: '0px', bottom: '0px', syncVertical: 'on' } } } }
  const label = 'Styles and scroll effects (keep this)'
  return [
    open('divi/section', { module: { meta: { adminLabel: { desktop: { value: label } } }, advanced: { htmlAttributes: { desktop: { value: { class: 'k-code' } } } }, decoration: { spacing: none } }, ...base }),
    open('divi/row', { module: { advanced: { columnStructure: { desktop: { value: '4_4' } }, flexColumnStructure: { desktop: { value: 'equal-columns_1' } } }, decoration: { layout: { desktop: { value: { display: 'flex' } }, phone: { value: { display: 'flex', flexWrap: 'wrap' } } }, spacing: none } }, ...base }),
    open('divi/column', { module: { advanced: { type: { desktop: { value: '4_4' } } }, decoration: { sizing: { desktop: { value: { flexType: '24_24' } }, phone: { value: { flexType: '24_24' } } } } }, ...base }),
    leaf('divi/code', { module: { meta: { adminLabel: { desktop: { value: label } } } }, content: { innerContent: { desktop: { value: kitCode(kits, sys, specs.some((s) => !s.part)) } } }, ...base }),
    close('divi/column'),
    close('divi/row'),
    close('divi/section'),
  ].join('\n')
}


const postId = (seed: string) => String(100000 + (parseInt(stableId('layout:' + seed).slice(0, 6), 36) % 800000))

/** One Divi 5 layout file (import on a page or into the Divi Library) with the chosen sections, presets, colours and variables included. */
export function buildLayoutFile(sys: DesignSystem, opts: DiviOptions, ids: string[], source?: DiviExport | null, images: PlaceholderImages = {}): { file: DiviExport & Record<string, unknown>; build: DiviBuild } {
  const build = buildDiviImport(sys, layoutOptions(opts), source)
  const version = latestVersion(source)
  const specs = ids.map((id) => LAYOUTS.find((l) => l.id === id)!).filter(Boolean)
  const markup = `<!-- wp:divi/placeholder -->${kitCodeBlocks(specs, sys, version)}${specs.map((s) => sectionBlocks(s, build, opts.prefix, version, sys)).join('\n')}<!-- /wp:divi/placeholder -->`
  const file = {
    context: 'et_builder',
    data: { [postId(ids.join(','))]: markup },
    presets: build.file.presets,
    global_colors: build.file.global_colors,
    global_variables: build.file.global_variables,
    page_settings_meta: null,
    canvases: { local: [], global: [] },
    components: { items: [], order: [] },
    images: imagesFor(ids, images),
    thumbnails: [],
  }
  return { file: file as unknown as DiviExport & Record<string, unknown>, build }
}

/** The file's images list, in Divi's format: { "<url>": { encoded, url } } (Divi uploads them on import). */
function imagesFor(ids: string[], images: PlaceholderImages) {
  const out: Record<string, { encoded: string; url: string }> = {}
  for (const ph of placeholdersFor(ids)) if (images[ph.key]) out[ph.url] = { encoded: images[ph.key], url: ph.url }
  return out
}

/** Theme Builder export: one template with the header and footer as global layouts. */
export function buildThemeBuilderFile(sys: DesignSystem, opts: DiviOptions, source?: DiviExport | null, headerId = 'header', footerId = 'footer') {
  const build = buildDiviImport(sys, layoutOptions(opts), source)
  const version = latestVersion(source)
  const part = (id: string) => {
    const spec = LAYOUTS.find((l) => l.id === id)!
    const pid = Number(postId(id))
    const title = `${sys.name} ${spec.label}`
    return {
      pid,
      layout: {
        context: 'et_builder',
        data: { [pid]: `<!-- wp:divi/placeholder -->${kitCodeBlocks([spec], sys, version)}${sectionBlocks(spec, build, opts.prefix, version, sys)}<!-- /wp:divi/placeholder -->` },
        images: [],
        post_title: title,
        post_type: spec.part === 'header' ? 'et_header_layout' : 'et_footer_layout',
        theme_builder: { is_global: false }, // `true` makes Divi stop and ask whether to relink or duplicate global layouts
        global_colors: [],
        canvases: { local: [], global: [] },
        components: { items: [], order: [] },
        post_meta: [
          { key: '_et_pb_use_builder', value: 'on' },
          { key: '_et_pb_use_divi_5', value: 'on' },
          { key: '_et_pb_post_settings_title', value: title },
        ],
      },
    }
  }
  const header = part(headerId),
    footer = part(footerId)
  return {
    context: 'et_theme_builder',
    templates: [
      {
        title: `${sys.name} header & footer`,
        autogenerated_title: false,
        default: false,
        enabled: true,
        use_on: ['singular:post_type:page:all', 'singular:post_type:post:all'],
        exclude_from: [],
        layouts: { header: { id: header.pid, enabled: true }, body: { id: 0, enabled: true }, footer: { id: footer.pid, enabled: true } },
        description: 'Made with D5 WebTool',
      },
    ],
    layouts: { [header.pid]: header.layout, [footer.pid]: footer.layout },
    presets: build.file.presets,
    global_colors: build.file.global_colors,
    global_variables: build.file.global_variables,
    has_default_template: false,
    has_global_layouts: false,
  }
}

/** Parse block markup back into a simple tree (used by tests to prove the markup is well-formed). */
export function parseBlocks(markup: string): { name: string; attrs: Record<string, unknown> | null; children: unknown[] }[] {
  type Node = { name: string; attrs: Record<string, unknown> | null; children: Node[] }
  const root: Node = { name: 'root', attrs: null, children: [] }
  const stack: Node[] = [root]
  const re = /<!-- (\/?)wp:([a-z0-9/-]+)(?: (\{.*?\}))? (\/?)-->/g
  let m: RegExpExecArray | null
  while ((m = re.exec(markup))) {
    const [, isClose, name, json, self] = m
    if (isClose) {
      const top = stack.pop()
      if (!top || top.name !== name) throw new Error(`Unexpected closing ${name}`)
      continue
    }
    const node: Node = { name, attrs: json ? JSON.parse(json) : null, children: [] }
    stack[stack.length - 1].children.push(node)
    if (!self) stack.push(node)
  }
  if (stack.length !== 1) throw new Error('Unclosed block')
  return root.children
}
