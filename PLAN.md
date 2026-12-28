# D5 WebTool: plan

Single-user tool for now. No accounts and no AI features. Saving is local: browser storage, sessions and backup files.
A backend is planned for later.

Stack: Vite, React, TypeScript, `culori` (colour maths), hash routing, static hosting.

## Phase 1: core ✅
- [x] Generator: Space to generate; lock, copy, remove, insert, drag to reorder; shades view; picker editing; 2–10 colours
- [x] Generation methods: auto, monochromatic, analogous, complementary, split, triadic, tetradic, square
- [x] Adjust palette: hue, saturation, brightness, temperature
- [x] Colour-blindness simulation (8 types)
- [x] Undo/redo and visual history; fullscreen; keyboard shortcuts
- [x] Notations: HEX, RGB, HSL, HSB, CMYK, LAB, OKLCH; colour names
- [x] Exports: CSS, SCSS, LESS, Tailwind v3/v4, JSON, JS, XML, GPL, PNG, SVG, link, HTML snippet
- [x] Colour detail page
- [x] Contrast checker with WCAG 2.2 checks and auto-fix
- [x] Library: saved palettes and projects
- [x] Sessions: save/load the full working state; autosave; JSON backup and restore
- [x] GitHub Pages deploy workflow

## Phase 2: Coolors-style extras ✅
- [x] Image picker: k-means extraction in OKLab, balanced/vibrant/muted, draggable pickers, paste/drop/upload, sample image
- [x] Gradient maker: linear/radial/conic, draggable stops, OKLab/OKLCH/sRGB blending, CSS with fallback, Tailwind class, palette from gradient
- [x] Palette visualizer: landing page, dashboard, mobile app, poster, brand; auto roles, manual role picking, light/dark, shuffle
- [x] Explore: 215 curated palettes; filter by colour family, style, size; search; sort; save/open
- [x] PDF and Adobe ASE export (no dependencies)
- [x] Saved colours (heart on swatches and colour pages; Library tab; included in backups)
- [x] Collage/moodboard maker: layouts, sizes, palette band, palette from images, PNG export
- [x] Tailwind colour reference: copy as HEX/class/CSS var/OKLCH; nearest Tailwind colour (CIEDE2000)
- [x] Mesh gradient generator: draggable points, CSS layers (preview matches the CSS output) or smooth OKLab blend, grain, text preview, CSS and WebP/PNG/JPG export

## Phase 3: web design ✅
- [x] Semantic roles: primary, secondary, accent, neutral, success, warning, error, info (auto-assigned from the palette, all editable)
- [x] 50–950 OKLCH scales, with a choice of which step the exact brand colour sits on
- [x] Light and dark semantic tokens (67 per mode) chosen so promised text pairs pass WCAG 2.2 AA; manual overrides
- [x] Accessibility: 43 promised pairs (WCAG 2.2 and APCA) with one-click fixes, plus a full contrast matrix
- [x] Live website preview with real hover/active/focus/disabled states, light/dark, and a measured 60-30-10 check
- [x] UI state colours: hover, active, subtle, border, focus ring, disabled
- [x] Token exports: CSS (light/dark), SCSS, Tailwind v4 and v3, W3C DTCG, Tokens Studio, Bootstrap 5.3, JSON
- [x] Printable brand kit page (print or save as PDF)
- [x] Font pairing (18 Google Fonts) and corner radius, used in the preview, brand kit and exports
- [x] Design system saved in sessions and backups
- [x] Google Fonts library: all 1,908 families built in (search, category, language, variable, sort, live previews), pairing ideas, optional live refresh with a Google Fonts API key; `npm run fonts:update` rebuilds the catalogue
- [x] Responsive typography: fluid type and spacing scales with clamp() (rem + vw, zoom-safe), viewport preview and chart, WCAG 1.4.4 zoom check, CSS/Tailwind v4/SCSS/JSON export; used in the live preview, token exports and brand kit

## More tokens (Phase A) ✅
- [x] Shadows sm/md/lg/xl tinted with brand or neutral (black + stronger in dark mode), strength
- [x] Border widths, button sizes S/M/L (padding from the type scale), input height
- [x] Motion: durations + 4 easing curves, reduced-motion handling, demo
- [x] Content widths: narrow / container / wide
- [x] In CSS, SCSS, Tailwind v3/v4, DTCG, JSON exports, brand kit (app + handoff), live preview
- [x] Divi: number variables, Button Size S/M/L group presets (groupId designButton), helper classes
- [ ] Verify the Button Size presets on a real Divi 5 import

## Divi extras (Phase B) ✅
- [x] Layout library: hero, features, pricing, testimonials, FAQ, CTA as Divi 5 layout files (block markup, presets referenced by id) + header/footer as a Theme Builder export; previews
- [x] Dark mode for Divi: --gcid-* overrides from dark tokens, head + body scripts (device setting + remembered toggle), floating or manual button, logo swap classes, live preview
- [x] Gradient section presets (brand, soft, dark, glow) + Gradient maker → Divi preset (OKLab kept with extra stops)
- [x] Logo checker: SVG colours (incl. implicit black), backgrounds with "part fades" warning, recolour, one-colour versions with white details kept, SVG/PNG downloads, file checks, PNG support
- [ ] Verify layouts, Theme Builder template, gradient presets and dark mode on a real Divi 5 site

## Brand assets (Phase C) ✅
- [x] Favicon/app icons from logo or initials: ICO (16/32/48 PNG), SVG, apple-touch 180, 192/512 + maskable, manifest, HTML tags, README, ZIP
- [x] Social share images: 4 styles × 1200×630 and 1080×1080, auto-fit text (Lithuanian letters), logo, PNG/JPG
- [x] Starter kits: 8 kits in 4 groups (Latin Extended fonts, all contrast checks pass) → new project with system, palette and section plan
- [x] Kits redesign: Bistro and Counsel rebuilt with more white space, own 3D pictures, smooth scroll effects and large footers (24/12/2026, second version)
- [x] New kits, round 1: Pamaina (SaaS), Pikselis (LED screens), Kregždė (sports club)
- [x] Round 2: Putos (online soap shop, replaces "Fresh shop"), Lentyna (homeware shop), Rida (used cars)
- [x] Round 3: Budi (IT support), Dešimt (private lessons), Svoris (strength gym)
- [ ] Round 4: media, portfolio (replaces "Studio"), personal
- [ ] Later: café, consultant, spa, clinic in the same style

## Quality of life (Phase D) ✅
- [x] Design system version history: named + automatic versions (15-minute gap, auto pruned to 20), diff, restore (saves current first); per project, synced
- [x] Command palette (Ctrl/⌘ + K, header search icon): pages, actions, projects, install prompt
- [x] PWA: manifest, icons, service worker (network-first pages, cached assets and Google Fonts, never /api)
- [x] Colour-blindness view in the live preview and section planner

## Layout library v2 ✅
- [x] 21 more sections (landing, shop, blog & portfolio, components incl. style guide page) + 2nd header/footer; original designs (v0.app galleries were requested as reference but are blocked from the sandbox)
- [x] Placeholder pictures embedded like a real export (`images: { url: { encoded, url } }` + Image module src), brand-tinted, JPG/PNG
- [x] Coloured bento tiles (per-column readable colours), CSS helpers (d5-tile-*, d5-img, d5-avatar, d5-logo, d5-table, d5-swatch)
- [x] Six full pages; group filter; tick-to-combine in click order; header/footer choice for the Theme Builder file
- [x] Dynamic Blog module, Contact Form and Email Optin (22/12/2026, from the owner's design system files)
- [ ] Verify on a real Divi 5 site (image import, tiles, tables)

## Layouts v3 ✅
- [x] Shop module (WooCommerce) section + Shop home page; Video module (format from testpage.json)
- [x] Restaurant & booking, Services & trust, Media, Utility page groups (19 sections) + 7 more full pages
- [x] Large preview: iframe mini site (real clamp/vw sizes, hover, dark mode, phone stacking at 980px), device widths, full pages
- [x] Hover/focus: text-preset link colour + hover, button/link/card/image/nav CSS; rem units for radius, button padding, input height, widths
- [x] Gradient stops linked to global colours (confirmed in Divi dev docs)
- [x] Nested variables + variable combinations: sizes linked to a few base sizes (22/12/2026)

## Phase 4: Divi 5 ✅
Built from a real Divi 5 presets export (same file structure, `$variable(...)$` references, option-group presets).
- [x] Upload the site's current Divi export: summary of global colours (resolving linked/relative colours), variables and presets; open its colours in the generator
- [x] Import file: global colours (scales + semantic colours, optionally linked to the scales; Divi's Primary/Heading/Body colours), number variables (fluid text sizes, spacing, radius as clamp()), presets (H1–H6, text, buttons, sections, radius/padding group presets)
- [x] Merges by name with the uploaded export: reuses existing ids, keeps the site's default presets, lists every existing item that changes (old → new), option to keep current values
- [x] Stable ids so re-importing updates instead of duplicating; reference checker (no broken links)
- [x] Section colour planner with contrast checks, preset and CSS class per section
- [x] CSS for Theme Options: tokens (light/dark), fluid type and spacing, helper classes (d5-section-*, d5-card…)
- [x] Handoff checklist (saved progress)
- [x] Round trip: read a site's export back into a design system (roles from names/button/usage, fonts, fluid type from clamp/calc, radius, button) with a review step that creates a new project
- [x] Site differences: changed / new / same / only on site, tick to apply, update file with only those items (dependencies added, nothing deleted)
- [ ] Verify an import on a real Divi 5 site and adjust anything Divi treats differently

## Extras ✅
- [x] Text on image checker: measures every pixel behind the text, failing-pixel heatmap, desktop/tablet/phone crops, finds the lightest solid overlay, edge scrim (with hold) or text panel for white or black text; CSS and Divi steps
- [x] Self-hosted fonts: choose weights, italics and languages; merges variable-font files; sizes; ZIP with WOFF2 files, @font-face CSS and Divi README (no requests to Google)

## Client projects + handoff ✅
- [x] Projects: one per client with its own design system, palettes, sessions, Divi export/options/section plan and checklist; client, website, notes, status (Draft → In progress → Ready for handoff → Done), archive, duplicate, delete
- [x] Header project switcher; existing work moved into "My first project" on first run; Library and Sessions scoped to the open project; projects in backups
- [x] Handoff ZIP (English or Lithuanian): README.html with install steps, standalone brand-kit.html (prints to PDF), palette PDF/ASE/GPL/PNG/SVG, design tokens, fluid typography, Divi 5 import + CSS + section plan, self-hosted WOFF2 fonts; size estimate; verified offline with zero requests to Google

## Backend on Hostinger ✅ (built; goes live after the one-time setup in docs/HOSTINGER.md)
- [x] PHP 8.1+ API + MySQL/MariaDB (`server/api`), one-time `setup.php`, `.htaccess` hardening
- [x] Sign-in screen: on the own domain the whole app needs a sign-in (review links stay public; GitHub Pages copy stays open)
- [x] Accounts: owner + teammates (temporary password → forced change), sign out everywhere, rate-limited sign-in
- [x] Local-first sync of projects, palettes, sessions and saved colours (newest edit wins per item, deletions sync, untouched placeholder project replaced on a new browser)
- [x] Client review links (EN/LT): brand guidelines, website preview light/dark, pick between options, comments, approval; PIN, expiry, switch off, "send latest version", owner replies
- [x] GitHub Action FTP deploy to Hostinger (skips until secrets are added); step-by-step guide
- [x] Tests: 45 API integration tests on MariaDB, sync unit tests, three-browser end-to-end test
- [x] Sync also runs as soon as the tab is hidden or closed (keepalive request), not only every 45 s

## Full test pass (23/11/2026) ✅
- [x] All 20 pages and every tab/option at desktop and 390px: no console errors, no phone overflow
- [x] Contrast promises hold for all starter kits + 500 random palettes (WCAG, light and dark)
- [x] Divi import + 63 layouts/pages: no broken references, re-import is stable
- [x] Fixed: reading back an export of a site set up with this app picked the first tint of each scale; now finds the brand colour (and its anchor) and drops the noisy "same colour" notes
- [x] Fixed: Design system tab bar slid under the header when scrolling (sticky top 0)
- [x] Phone/tablet header: one "Menu" button with every page and tool below 1260px (link row no longer cut off)

## Staging test checklist
Tested 24/12/2026 on a clean WordPress 6.8 + Divi 5.21 site (Bistro kit):
- [x] Import file: colours, variables, presets, global fonts (Variable Manager + page menu)
- [x] CSS & classes: tiles, cards, avatars, logo strip
- [x] Full page layout (Home, Contact): presets, pictures in the Media Library, phone/tablet/desktop
- [x] Theme Builder header + footer, `use_on` (through Divi's import endpoint; the button on the screen was not clicked)
- [x] Dark mode: Divi's global colours switch
- [x] Nested number variables and calc
- [ ] Text link hover, comparison table, gradient presets, Button Size presets by eye
- [ ] Shop module (needs WooCommerce) and Video module sections
- [ ] The other full pages
- [ ] On the owner's own site, with existing presets and content

## Divi opportunities (found in the Divi 5.21 source, not built)
1. Native Light/Dark **variable modes** and variable folders: built as the Variables tab (28/12/2026, `lib/diviVariables.ts`). Still to check on real Divi: filled groups and modes, and whether importing the Typography and Layout files one after another keeps both groups. Not added to the import file or starter pack.
2. Ready-made sections for the owner's own Divi modules. The modules themselves are built in the owner's local "Divi 5 Plugins" workspace, not here.

## Ideas not built yet
- Reusable Divi components in the export
- More starter kits; pricing-table / testimonial module variants; proofread Lithuanian copy

## Redesign with Tremor (agreed 04/12/2026)
Owner's answers: phases with a review after each; Tremor default look with the D5 accent; project dashboard as phase 3; also build one timeline of saves, a Divi starter pack ZIP and guided first steps.

Tech: Tremor's current components are copy-paste (`tremorlabs/tremor` on GitHub, Apache 2.0; the old `@tremor/react` npm package is React 18 only). They need Tailwind CSS v4 + Radix. Components live in `src/components/tremor/`, with Tremor's `blue-*` primary swapped for a `brand-*` scale. The old stylesheet is imported into a `legacy` cascade layer below Tailwind's utilities, so not-yet-converted pages keep working while their tokens follow the Tremor look.

- [x] **Phase 1 · foundation + app frame:** Tailwind v4, Inter (self-hosted), Tremor tokens for the old variables (all pages pick up the look), left sidebar with project switcher at the top (Tremor dashboard layout; drawer on phones), dialogs, toasts, menus, buttons, sign-in screen.
- [x] **Phase 2 · main tools:** Generator, Design system, Divi 5, Contrast, Library rebuilt with Tremor components; one timeline of saves per project (sessions + autosave + design-system versions); Divi starter pack ZIP (import file, CSS, Theme Builder, chosen pages + numbered import guide).
- [x] **Phase 3 · project dashboard:** project home with cards and charts (palette, fonts, accessibility, Divi files, checklist, handoff); guided first steps (Palette → Design system → Divi).
- [x] **Phase 4 · other tools + clean-up:** Explore, Image, Gradient, Mesh, Visualizer, Collage, Tailwind, Text on image, Logo, Brand assets, Starter kits, Brand kit, Projects, Account, Colour details on `PageHeader`/`PageTabs`/`EmptyState`, Tremor buttons, inputs and dropdowns; ~420 lines of unused legacy CSS removed. The rest of `index.css` styles the tool widgets themselves (already in the Tremor look), so it stays in the `legacy` layer rather than being rewritten.
