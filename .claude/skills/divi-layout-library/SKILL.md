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

## Kit sections (`src/data/kitSections.ts`)

Bistro and Counsel have their own sections, header, footer and page (`KIT_SECTIONS`, `KIT_PAGES`), pulled into `MORE_SECTIONS`/`FULL_PAGES`. A kit points at them with `site: { page, header, footer }` in `starterKits.ts`, which preselects them in the starter pack (`d5wt:starterPack`, a working key). Kits must not share sections (tested), or they look like recolours.

Extra spec options: heading `look` (size of another level), `pad: 'tight' | 'none'`, `backdrop` (photo behind the section; above the text under 980px via `.d5-backdrop`), `anchor` on sections and rows, row `bleed` (edge to edge; the photo column uses `cover`), row `rule` (line above, price lists), `middle`; column `rule`, `phone` (width on tablets and phones), `hidePhone` (hidden on both). Items: `menu` (Divi's Menu module = the site's primary menu), `photo` on images, `portrait`, form fields `select`/`checkbox`, `optional`, `width`, `min`, `success`.

- Section kind `accent` and the presets "Text on Secondary" / "Text on Accent" exist because secondary or accent can be light or dark. Token `overrides` per kit fix what the automatic values can't.
- `public/kit-photos/` holds the photos (public domain/CC0, sources in `CREDITS.md`); `photoData` embeds them on download and falls back to a drawn placeholder.
- Divi facts learned on the test site: background `size` per breakpoint is unreliable (use the CSS class); `.et_pb_image_wrap` needs `width: 100%` to fill a column; the opened phone menu is as wide as its column unless CSS widens it; the contact form's "numbers" check refuses "+", so phone fields only get a minimum length.

## Pictures

`placeholdersFor(ids)` numbers images per section (`<sectionId>-<n>`), sizes them (photos 1200 long side, avatars 480, logos 360 wide PNG) and gives each a URL `https://example.com/d5-placeholders/<key>.jpg|png`. The UI draws them (`placeholderImages`) and passes base64 to `buildLayoutFile(..., images)`, which writes Divi's `images: { "<url>": { encoded, url } }` while the Image module's `src` is that same URL. Divi imports them into the Media Library.

## Full pages and Theme Builder

- `FULL_PAGES` = `{ id, label, sections: [ids] }`: only non-`part` section ids.
- Headers/footers have `part: 'header' | 'footer'`; the Theme Builder file takes one of each (post_type `et_header_layout` / `et_footer_layout`).

## Checks (src/lib/__tests__/sections.test.ts, phaseB.test.ts)

Every section must: parse with `parseBlocks`, use allowed column structures that add up to 1, point every heading/text/button/section at a real preset id, have no broken references, and keep image srcs equal to the embedded placeholder URLs. Full pages must reference existing sections. Then check the Layouts tab in the browser on desktop and at 390px (`verify-in-browser` skill) and download a full page to confirm valid JPEG/PNG data.
