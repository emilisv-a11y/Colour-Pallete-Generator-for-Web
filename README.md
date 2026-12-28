# D5 WebTool

A colour palette generator and design-system toolkit for web design, with extra tools for building sites in **Divi 5**.
The full feature roadmap is in [PLAN.md](./PLAN.md).

## Phase 1 features

- **Generator:** press Space to generate. Lock, copy, remove, insert, drag to reorder, view shades, and edit with a colour picker. Palettes hold 2–10 colours.
  - Generation methods: auto, monochromatic, analogous, complementary, split complementary, triadic, tetradic, square. All built in OKLCH so lightness steps look even.
  - Adjust the whole palette: hue, saturation, brightness, temperature.
  - Colour-blindness simulation (8 types).
  - Undo/redo plus a visual history list, fullscreen, keyboard shortcuts (press `?`).
  - Values shown as HEX, RGB, HSL, HSB, CMYK, LAB or OKLCH, with about 4,500 colour names.
- **Export:** CSS variables, SCSS, LESS, Tailwind v4 `@theme`, Tailwind v3 config, JSON, JS array, XML, GIMP/Inkscape `.gpl`, PNG, SVG, share link, HTML snippet.
- **Colour details page:** every notation, tints and shades, harmonies, contrast on white/black, colour-blindness views, similar named colours.
- **Contrast checker:** WCAG 2.2 AA/AAA for text and UI components, a live preview, and one-click fixes that keep hue and saturation.
- **Overview:** the project's home page (opens first): next steps from palette to design system to Divi and handoff, with one button for the next one, plus cards for brand colours, fonts, accessibility (score and contrast by area), Divi status, recent saves and notes.
- **Library:** a **Timeline** of everything saved in the project (sessions, palettes, design-system versions, by day, with a 14-day activity bar; open or restore from there), saved palettes (grouped), saved colours and sessions.
- **Sessions:** save or load your whole working state (palette, locks, full undo history, settings).
  - The working state is also autosaved in the browser.
  - Back up or restore everything as a JSON file.

## Phase 2 features

- **Explore:** 215 curated palettes. Filter by colour family, style and number of colours; search by name, tag or hex.
- **Image picker:** extract 2–10 colours from an uploaded, pasted or dropped image (balanced, vibrant or muted), then drag the pickers to fine-tune.
- **Gradient maker:** linear, radial and conic gradients with draggable stops and OKLab/OKLCH/sRGB blending. Outputs CSS with a fallback and a Tailwind class, and can turn a gradient into a palette.
- **Mesh gradient:** drag up to 8 colour points over a base colour. Two styles: pure CSS layers (tiny, scalable, ready for a Divi section) or a smooth perceptual blend exported as WebP/PNG/JPG up to 4K. Optional grain and a text preview.
- **Visualizer:** the current palette on a landing page, dashboard, mobile app, poster and brand card, with automatic or manual colour roles and light/dark modes.
- **More exports:** PDF palette sheet and Adobe Swatch Exchange (`.ase`).
- **Saved colours:** heart a colour in the generator or on its details page.
- **Collage & moodboard:** images plus a palette band, in several layouts and sizes, exported as PNG.
- **Tailwind colours:** the default palette, copyable as HEX, class, CSS variable or OKLCH, plus a nearest-Tailwind-colour finder.

## Phase 3 features (Design system)

- **Roles:** primary, secondary, accent, neutral and four status colours, assigned automatically from the generator palette and editable.
- **Scales:** each role becomes an 11-step 50–950 scale in OKLCH. You choose which step your exact brand colour sits on.
- **Tokens:** light and dark semantic tokens (`bg`, `surface`, `text`, `primary`, `on-primary`, `primary-hover`, `primary-subtle`, `focus-ring`…), picked so text pairs pass WCAG 2.2 AA. Any token can be overridden.
- **Accessibility:** 43 promised pairs checked with WCAG 2.2 or APCA, one-click fixes, and a full contrast matrix.
- **Preview:** a realistic website with working hover/active/focus/disabled states, light and dark mode, and a measured 60-30-10 colour balance.
- **Export:** CSS variables (light + dark), SCSS, Tailwind v4/v3, W3C Design Tokens, Tokens Studio for Figma, Bootstrap 5.3, JSON.
- **Brand kit:** a printable brand-guidelines page (print or save as PDF).
- **Responsive typography (Type tab):** a fluid type scale and spacing scale written as `clamp()` values (rem + vw, so browser zoom keeps working). Set the small/large screen sizes, body size and scale ratio, then preview at any screen width with a size chart. Warns about text that may not scale properly when zoomed (WCAG 1.4.4) and about very small text. Exports CSS, Tailwind v4, SCSS and JSON.
- **Google Fonts library:** browse every Google Fonts family (1,908) from the Type tab: search, filter by category, language support (e.g. Latin Extended for Lithuanian) and variable fonts, sort by popularity, name, last update or number of weights, with live previews in your own text. Twelve one-click pairing ideas. Optionally add your own Google Fonts API key to fetch the newest list with Google's popularity ranking (the key stays in your browser). Rebuild the built-in catalogue with `npm run fonts:update`.
- **Shape & motion:** shadows sm–xl tinted with the brand colour (black and stronger in dark mode), border widths, button sizes S/M/L (padding worked out from the type scale to reach each height), input height, motion durations and easing curves with a live demo (instant for visitors who ask their device for less motion), and narrow/container/wide content widths. Included in every token export, the brand kit, the live preview and Divi (number variables, *Button Size S/M/L* option-group presets and helper classes such as `d5-shadow-md`, `d5-lift`, `d5-narrow`).
- **Version history:** Design system → History. Save named versions (e.g. "Sent to client"); one is also kept automatically before you start editing (at most every 15 minutes). See exactly what changed since a version (colours with swatches, fonts, type, shape, sizes) and restore it; the current state is saved first. Versions belong to the project and sync with it.
- **Colour-blindness view:** "See as" in the live website preview and the Divi section planner (protanopia, deuteranopia, tritanopia, achromatopsia and milder forms).
- **Fonts & radius:** heading/body Google Fonts pairing and corner radius, carried into the preview, brand kit and exports.

## Phase 4 features (Divi 5)

- **Variables:** colours, typography and layout for Divi's Variable Manager without any presets, as one file or one file each. Sorted into Variable Groups, with Light and Dark Variable Modes. Choose the 50–950 scales (same names as the import file) or tints, shades and tones calculated from Primary, Secondary and Accent.
- **Your Divi site:** upload a presets export from Divi 5 to see its global colours (including linked and relative colours), variables and presets.
- **Import file:** a Divi 5 JSON file with global colours (scales and semantic colours, linked so editing a scale colour in Divi updates the rest), number variables (fluid `text-*`, `space-*`, `radius-*` as `clamp()`), and presets for headings H1–H6, text, buttons, sections, and radius/padding option groups.
  - Merges with your uploaded export by name: existing ids are reused, default presets are kept, and every existing item that would change is listed (old → new), with an option to keep your current values instead.
  - Re-importing updates items instead of duplicating them.
- **Section planner:** arrange section backgrounds down a page; each shows contrast-checked heading, text, link and button colours with the presets and CSS class to use.
- **Read a site back (round trip):** upload an existing site's presets export and click *Build design system from this site*. The tool works out the brand roles (from colour names, the main button and usage), fonts, the fluid type scale (it reads px, rem and `clamp()` values, including Divi-style `calc()` formulas), corner radius and the main button, shows where each value came from, and lets you correct anything before it creates a new client project. It also flags broken variables, such as a `clamp()` whose minimum is larger than its maximum.
- **Site differences:** compare the site with the design system item by item (changes, new, same, only on site) with colour swatches and sizes per screen width, tick what to apply, and download an update file with only those items. Anything a ticked preset needs is added automatically; nothing on the site is deleted.
- **Starter pack:** one ZIP for a new Divi 5 site: import file, CSS, header/footer (Theme Builder), the pages you tick and optional dark mode, in numbered folders with an import guide in English or Lithuanian.
- **Layouts:** 46 ready-made sections (also: restaurant & booking, services & trust, media, utility pages; a WooCommerce product grid using Divi's Shop module) and 13 full pages. Click any card for a **large preview**: a real mini web page at desktop, tablet or phone width, in light or dark mode, with working hover states. Previously: 27 ready-made sections built from your presets, with live previews, in five groups: basics (hero, features, pricing, testimonials, FAQ, call to action), landing page (split hero, hero with stats, logo cloud, bento grid, alternating features, how it works, stats band, comparison table, big quote, newsletter), shop (product grid, category tiles, sale banner, benefits bar), blog & portfolio (blog cards, portfolio grid, case study, team, timeline) and components (contact, style guide page). Six full pages (Home, About, Services, Contact, Shop home, Blog & work) download in one click; tick any sections to combine your own page. Files carry the presets, colours and variables they need plus brand-tinted placeholder pictures that Divi imports into the Media Library. Two headers and two footers download as a Theme Builder file.
- **Hover & focus states:** buttons lift with a shadow, links change colour and underline, cards lift and their images zoom gently, header menu links highlight; keyboard focus rings everywhere. Set in the presets (Divi hover settings) and the CSS, timed by your motion tokens.
- **Responsive units:** text and spacing use `clamp()`; radius, button padding, input height and content widths use `rem` (borders stay `px`). Gradient presets link their colour stops to your global colours.
- **Dark mode:** CSS and a small script that switch your Divi global colours to the dark tokens. It follows the visitor's device setting, and a toggle button (floating or placed by hand) overrides it and is remembered. Includes `d5-hide-dark` / `d5-show-dark` classes for swapping logos, and a live preview.
- **Gradient backgrounds:** brand, soft, dark and glow gradient section presets in the import file; any gradient from the Gradient maker can be downloaded as a Divi section preset (smooth OKLab blends are kept with in-between stops).
- **CSS & classes:** CSS for Theme Options with light/dark tokens, fluid type/spacing and helper classes.
- **Checklist:** step-by-step handoff with saved progress.

## Extras

- **Logo checker** (Tools): upload an SVG (or PNG with transparency) to see it on your brand's backgrounds with a contrast rating that warns when part of the logo fades, change its colours, and download versions in one colour, white, black, brand colour and for brand backgrounds (SVG and PNG).
- **Favicon & social images** (Tools, also linked from the Brand kit): a favicon and app icon set from your logo or initials in brand colours (favicon.ico 16/32/48, favicon.svg, iPhone and Android icons incl. adaptive, web manifest, HTML lines and install notes, as one ZIP), and social share images in four styles at 1200 × 630 and 1080 × 1080 (PNG/JPG), drawn with your fonts, Lithuanian letters included.
- **Starter kits** (Tools): sixteen hand-picked starting points (bistro, café, law firm, consultant, SaaS, LED screens, sports club, strength gym, IT support, private lessons, car dealer, spa, clinic, online soap shop, homeware shop, studio) with palette, Latin Extended font pairing, radius, type scale, shadows and section plan; each passes every contrast check. Eleven of them come with a complete designed home page, header, footer, pictures and scroll effects. Pick one to create a new client project.
- **Text on image checker** (Tools): upload a hero image, position the text, and see the worst-case contrast of every pixel behind it, with a heatmap of failing pixels and desktop/tablet/phone crops. One click finds the lightest solid overlay, edge scrim or text panel that passes WCAG AA for white or black text, with CSS and Divi steps.
- **Self-hosted fonts** (Design system → Type): download the chosen Google Fonts as a ZIP of WOFF2 files, with `@font-face` CSS and step-by-step Divi instructions, so visitors' browsers never contact Google (EU privacy). Pick weights, italics and languages (e.g. Latin Extended for Lithuanian); file sizes are shown first.

## Client projects & handoff

- **Projects:** one per client, each with its own design system, palettes, sessions and Divi settings, plus client name, website, notes and status. Switch projects at the top of the sidebar; manage them on the Projects page (duplicate, archive, delete).
- **Handoff ZIP:** one download per project for the client or developer, in English or Lithuanian: a README with Divi install steps, standalone brand guidelines (open in a browser, print to PDF), palette files (PDF, Adobe ASE, GIMP, PNG, SVG), design tokens, fluid typography, Divi 5 import file + CSS + section plan, and self-hosted fonts. Choose what to include and see the size first.

## Server features (your own domain on Hostinger)

When the app runs on your own domain with the included PHP server (setup guide: [docs/HOSTINGER.md](docs/HOSTINGER.md)):

- **Sign-in required:** the app opens on a sign-in screen; only people with an account (you and the teammates you add) can use it. Client review links stay public (protected by their own PIN/expiry).
- **Sign in & sync:** projects, palettes, sessions and saved colours sync between computers. The app still works offline; changes sync when you're back.
- **Team:** the owner adds teammates, who share the same projects.
- **Client review links:** a private link (optional PIN and expiry) where the client sees the brand guidelines, the website preview in light and dark mode and colour options, comments, picks a favourite and approves. In English or Lithuanian. You see the feedback and reply from the project.

Without the server (e.g. a static copy on Cloudflare Pages) these features are hidden, there is no sign-in screen and everything stays in the browser.

Data is stored in the browser's `localStorage`. The data shapes are plain JSON so a backend can be added later.

## Quality of life

- **Works on phones and tablets:** below laptop width a slim top bar shows the page name and a Menu button that slides in the sidebar with every page and tool; changes sync to your team as soon as you leave the tab.
- **Command palette:** press Ctrl + K (⌘ + K on a Mac) or the search box in the sidebar to jump to any tool, run an action (new palette, version history, backup, theme, new project, starter kits) or switch project.
- **Installable app:** the site can be installed from the browser (Chrome/Edge: install icon in the address bar; Safari: Share → Add to Dock / Home Screen) and opens offline after the first visit. The PHP API is never cached, so sign-in, sync and review links always use live data.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # static site in dist/
```

## Deploying

The build is a fully static site in `dist/`. Routing uses the URL hash (`#/generate/...`), so it needs no server rewrite rules and works from any folder.

### Live copy

The app runs on the owner's own domain on Hostinger, behind a sign-in (see [docs/HOSTINGER.md](docs/HOSTINGER.md)); every push to `main` uploads it with `.github/workflows/deploy-hostinger.yml`.
The earlier public GitHub Pages copy is retired: `.github/workflows/deploy.yml` now publishes only a short "no longer available" page.

### Cloudflare Pages (free, works with private repos)

Go to Workers & Pages → Create → Pages → Connect to Git and pick this repo, then set:

- Framework preset: *Vite*
- Build command: `npm run build`
- Output directory: `dist`

It redeploys on every push and gives a free `*.pages.dev` address, and you can add a custom domain.

### Hostinger (Business plan)

1. Run `npm run build` locally.
2. Upload the **contents** of `dist/` to `public_html/`, or to a subfolder such as `public_html/tools/`, using hPanel's File Manager or FTP.

No `.htaccess` is needed because routing uses the URL hash. This is also the natural home for the future backend: Hostinger Business includes PHP and MySQL.
