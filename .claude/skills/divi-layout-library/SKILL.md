---
name: divi-layout-library
description: How D5 WebTool's Divi 5 layout library works and how to add or change sections, full pages, headers/footers, placeholder pictures and coloured tiles, with the tests every section must pass. Use when the owner asks for new Divi layouts/sections/pages or reports a layout importing wrongly.
---

# Divi layout library

## Where things live

- `src/lib/diviLayouts.ts`: types, the 8 core sections (`CORE`: hero, features, pricing, testimonials, faq, cta, header, footer), `LAYOUTS` (= core + extras), `LAYOUT_GROUPS`, `sectionBlocks` (spec → Divi block markup), `buildLayoutFile`, `buildThemeBuilderFile(sys, opts, source, headerId, footerId)`, `placeholdersFor`, `parseBlocks`.
- `src/data/diviSections.ts`: `MORE_SECTIONS` (landing, shop, blog, components, extra header/footer) and `FULL_PAGES`. Imports only **types** from the lib (avoids a runtime import cycle).
- `src/lib/placeholders.ts`: brand-tinted placeholder pictures drawn on a canvas (browser only); `placeholderCss` for previews.
- `src/components/divi/LayoutsDark.tsx`: `SectionPreview` (HTML preview from the same spec) and `LayoutsTab` (group filter, tick-to-combine, full pages, header/footer radios, downloads with pictures).
- CSS helpers the sections rely on are in `diviCss()` in `src/lib/divi.ts` (`d5-card`, `d5-lift`, `d5-tile-*`, `d5-img`, `d5-avatar`, `d5-logo`, `d5-table`, `d5-swatch`, `d5-section-*`). New classes go there **and** get preview styles in `index.css` under `.lp-section`.

## Large preview

`src/lib/layoutHtml.ts` renders specs as HTML for an iframe (`LayoutPreview`): `diviCss(sys)` + preview CSS (sections `.pv-sec-<kind>` use token variables so dark mode works; buttons `.d5-btn-<variant>` with hover; columns stack at ≤980px). New item types need a case there **and** in `sectionBlocks` **and** in the small `SectionPreview`.

## Hover, focus and units

- Link colour + hover live in the text presets (`content.decoration.bodyFont.link.font.desktop.{value,hover}`); on brand/dark backgrounds links keep the text colour.
- Button lift, link underline, card/image hover, `.d5-nav` menu links and focus rings are CSS in `diviCss()`, timed by `--duration-*`/`--ease-*` (0 with reduced motion). Add new hover effects there and mirror them in the preview CSS in `layoutHtml.ts`.
- Sizes: `rem` via `rem()` from `effects.ts` (radius, button padding, input height, widths); `clamp()` for type/space; borders stay `px`.
- Gradient stops use global-colour references when the colour exists in the file (Divi resolves them; confirmed in the dev docs).

## Writing a section

A section is `{ id, group, label, kind, rows, part? }`. `kind` is the section background (light, surface, subtle, brand, secondary, dark). Rows hold columns `{ width, items, card?, tone? }`; items are `heading`, `text` (HTML, optional `cls` such as `d5-nav`), `button` (primary/secondary/outline/light), `accordion`, `image` (`kind`: photo/avatar/product/logo, `ratio`), `video` (thumbnail placeholder) and `shop` (Divi Shop module).

Rules:
- Only Divi's column structures: `4_4`, `1_2,1_2`, `1_3×3`, `1_4×4`, `2_3,1_3`, `1_3,2_3`, `1_4,3_4`, `3_4,1_4`, `1_4,1_2,1_4`, `1_5×5`, `2_5,3_5`, `3_5,2_5` (the test lists them; add to it only if Divi offers it).
- Headings, text, buttons and sections always use the design system's presets (found by name, with the user's prefix). Never put raw colours in modules; on coloured backgrounds the code adds the readable heading colour as a global-colour reference.
- `tone` makes a coloured tile (bento); text presets and heading colours switch per column. `card` = light raised card.
- A light button on a brand background becomes the secondary button when the brand colour is light (`brandButtonVariant`).
- Forms, sign-ups and posts are real Divi modules: item types `form` (`divi/contact-form` with `divi/contact-field` children), `signup` (`divi/signup`) and `blog` (`divi/blog`). They use `modulePreset: ["default"]` plus the "Form Fields" and "Form Button" group presets, so `layoutOptions` forces `presetForms`.
- Sections, rows and columns carry Divi 5's flex settings: row `flexColumnStructure`, column `sizing.flexType` in 24ths, with tablet widths from `tabletFlexType` (4 columns → 2-up, 5 → 3-up, others stack).
- **Set every colour a Divi module paints itself** (accordion, blog, shop, form): Divi's own stylesheet has fixed greys that dark mode can't switch.
- Copy is short, plain, British spelling; names/addresses look Lithuanian-friendly but are clearly placeholders.
- Design originally: references the owner gives are for patterns, never copy a template's exact layout or text.

## Kits with their own design (`src/data/kits/`, `src/data/kitEffects.ts`)

Bistro, Counsel, Pamaina (SaaS), Pikselis (LED screens), Kregždė (sports club), Putos (online soap shop), Lentyna (homeware shop), Rida (used cars), Budi (IT support), Dešimt (private lessons) and Svoris (strength gym) each have their own sections, page, header, footer, pictures, dark mode, CSS and scroll effects. In an overlay hero (picture row + text row pulled up with a negative margin) give the text row `position:relative;z-index:2`: Divi rows are positioned, rows in the app preview are not, and the text disappears behind the picture there. No section is shared between kits, and no two kits may show prices, contact or footer the same way.

- One file per kit: `sections`, `page`, `css`, optional `js`. Helpers (`wide`, `full`, `col`, `h`, `t`, `pic`, `btn`, `form`, `header`, `AIR`) are in `kits/base.ts`. `kitEffects.ts` collects them (`KIT_SECTIONS`, `KIT_PAGES`) and builds `kitCode(ids, sys, page)`. A starter kit points at its parts with `site: { page, header, footer }`.
- **The CSS and script travel in the file itself**: one Code module "Styles and scroll effects (keep this)" (`k-code` section, zero height) at the top of every page/header/footer file with kit sections. Only page files carry the smooth-scroll library (`data/lenis.ts`, MIT, keep its notice).
- **Specificity:** Divi prints ids and `!important`, so `force()` prefixes every selector with `:root:not(#k#k)` and adds `!important`. `.d5fx` must be the first part of a selector. Custom properties and keyframes stay untouched.
- **Engine:** classes `fx-pass` (while passing the screen), `fx-in` (while entering) and `fx-pin` (sticky section) get `--p` from 0 to 1; style with `.d5fx … var(--p)`. `on(el, fn)` gives kit scripts the same number. `data-pick="Option"` on a link pre-selects a form option. Without scripts, with reduced motion and in the Visual Builder nothing moves and everything must be readable: hide things only under `.d5fx`.
- Divi sections are flex columns with a row gap: set `row-gap:0` where rows must touch. `#page-container` gets the page background so gaps don't flash white in dark mode.
- Pictures in `public/kit-photos/*.webp` are own 3D renders or Unsplash photos. A photo only goes in after its own Unsplash page was opened and showed the free licence; add it to `CREDITS.md` with photographer and page, and cover number plates. Keep sprites within 2560px on both sides (WordPress shrinks bigger pictures). Divi imports pictures in batches of five; its own import screen pages through them, a script has to as well.
- The large preview scrolls inside a real screen size for these kits (`scrolls` in `LayoutPreview.tsx`), otherwise sticky effects can't be seen.
- `k-par` is the shared picture box that drifts while it passes. Absolutely placed text needs `position:static` on every Divi wrapper up to the pinned column (heading, heading container, text, text inner), or it lands in a zero-height box.
- `:is(a, x::before)` never matches the pseudo-element: write such selectors as a list.
- Putos is made for WooCommerce: links go to `/product/<slug>/` and `/cart/`, and its CSS (carried by the header template) colours WooCommerce's buttons and prices.
- Token `overrides` per kit fix what the generated tokens get wrong; `phaseC.test.ts` checks contrast, `kitSections.test.ts` checks links, form choices, the code module and pictures.
- Before shipping, import on real Divi and check 1440/820/390, light and dark, header and footer through the Theme Builder.

## Pictures

`placeholdersFor(ids)` numbers images per section (`<sectionId>-<n>`), sizes them (photos 1200 long side, avatars 480, logos 360 wide PNG) and gives each a URL `https://example.com/d5-placeholders/<key>.jpg|png`. The UI draws them (`placeholderImages`) and passes base64 to `buildLayoutFile(..., images)`, which writes Divi's `images: { "<url>": { encoded, url } }` while the Image module's `src` is that same URL. Divi imports them into the Media Library.

## Full pages and Theme Builder

- `FULL_PAGES` = `{ id, label, sections: [ids] }`: only non-`part` section ids.
- Headers/footers have `part: 'header' | 'footer'`; the Theme Builder file takes one of each (post_type `et_header_layout` / `et_footer_layout`).

## Checks (src/lib/__tests__/sections.test.ts, phaseB.test.ts)

Every section must: parse with `parseBlocks`, use allowed column structures that add up to 1, point every heading/text/button/section at a real preset id, have no broken references, and keep image srcs equal to the embedded placeholder URLs. Full pages must reference existing sections. Then check the Layouts tab in the browser on desktop and at 390px (`verify-in-browser` skill) and download a full page to confirm valid JPEG/PNG data.
