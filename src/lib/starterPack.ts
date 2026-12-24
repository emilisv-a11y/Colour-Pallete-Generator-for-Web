/* ============================================================================
   Divi starter pack: one ZIP with everything to set up a Divi 5 site from the
   design system, in the order it should be imported, plus a numbered guide.
   Text files are built synchronously (testable); placeholder pictures for the
   pages are drawn in the browser and passed in.
   ========================================================================== */

import { zipSync } from 'fflate'
import { FULL_PAGES } from '../data/diviSections'
import { buildDiviImport, diviCss, findBrokenRefs, type DiviExport, type DiviOptions } from './divi'
import { darkBodyScript, darkHeadScript, darkModeCss, DEFAULT_DARK, type DarkOptions } from './diviDark'
import { buildLayoutFile, buildThemeBuilderFile, LAYOUTS, placeholdersFor } from './diviLayouts'
import type { PlaceholderImages } from './diviLayouts'
import type { DesignSystem } from './system'

export type PackLang = 'en' | 'lt'

export type StarterPackOptions = {
  pages: string[] // FULL_PAGES ids
  headerId: string | null // null = no Theme Builder file
  footerId: string | null
  dark: DarkOptions | null // null = no dark mode
  lang: PackLang
}

export const DEFAULT_PACK: StarterPackOptions = { pages: ['home', 'about', 'contact-page'], headerId: 'header', footerId: 'footer', dark: null, lang: 'en' }

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site'
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

type Step = { title: string; body: string; files?: string[] }

const TEXT = {
  en: {
    title: 'Divi 5 starter pack',
    intro: 'Everything to set up {name} on a Divi 5 site, numbered in the order to import it. Work on a staging site first.',
    files: 'Files',
    backup: ['Back up the site', 'Take a full backup and export your current Divi presets, so you can roll back.'],
    variables: [
      'Import the colours, sizes and fonts',
      'Open any page in the Visual Builder → Variable Manager (the database icon on the left) → Import & Export Variables → Import, and choose this file. It sets the global colours, the sizes, and the global fonts ({heading} for headings, {body} for text). Import it here first: the page importer in the next steps keeps colours the site already has.',
    ],
    importFile: [
      'Import the presets',
      'Import the same file once more: Visual Builder → page menu (the cog, top left) → Import, with “Import Presets” ticked. It adds the heading, text, button and section presets. Import presets once only: when a preset has changed since, Divi keeps the old one and adds a copy called “… imported”.',
    ],
    css: ['Add the CSS', 'Paste it into Divi → Theme Options → General → Custom CSS (or your child theme’s style.css). It adds the helper classes the layouts use: cards, tiles, hover and focus states.'],
    tb: ['Import the header and footer', 'Divi → Theme Builder → ⇅ → Import. Untick “Import Presets” (they are already on the site, and Divi would add a second copy of each one). It adds a template for all pages and posts; replace the text links with a Menu module and the name with your logo.'],
    tbMenu: 'Divi → Theme Builder → ⇅ → Import. Untick “Import Presets” (they are already on the site, and Divi would add a second copy of each one). It adds a template for all pages and posts; replace the name with your logo. The header shows the site’s own menu: create one in Appearance → Menus and tick “Primary Menu”.',
    pages: ['Import the pages', 'Create each page, open it in the Visual Builder → page menu (the cog, top left) → Import. Or import them into Divi → Divi Library. Placeholder pictures go into the Media Library; replace them and the text.'],
    dark: [
      'Turn on dark mode',
      'Paste dark-mode.css under the other CSS. In Divi → Theme Options → Integration put head-script.html in “Add code to the <head>” and body-script.html in “Add code to the <body>”.',
    ],
    test: ['Test', 'Check phone, tablet and desktop, keyboard focus, and the contrast of any text you placed on pictures.'],
    checks: 'Checked before packing',
    broken: 'All references in the files are valid.',
    madeWith: 'Made with D5 WebTool',
    lang: 'en',
  },
  lt: {
    title: 'Divi 5 pradinis paketas',
    intro: 'Viskas, ko reikia {name} įdiegti Divi 5 svetainėje, sunumeruota importavimo tvarka. Pirmiausia išbandykite bandomojoje (staging) svetainėje.',
    files: 'Failai',
    backup: ['Pasidarykite atsarginę kopiją', 'Padarykite pilną svetainės kopiją ir eksportuokite dabartinius Divi presetus, kad galėtumėte grįžti atgal.'],
    variables: [
      'Importuokite spalvas, dydžius ir šriftus',
      'Atidarykite bet kurį puslapį Visual Builder → Variable Manager (duomenų bazės piktograma kairėje) → Import & Export Variables → Import ir pasirinkite šį failą. Bus nustatytos globalios spalvos, dydžiai ir pagrindiniai šriftai ({heading} antraštėms, {body} tekstui). Pradėkite nuo šio žingsnio: toliau naudojamas puslapių importas palieka svetainėje jau esančias spalvas.',
    ],
    importFile: [
      'Importuokite presetus',
      'Importuokite tą patį failą dar kartą: Visual Builder → puslapio meniu (krumpliaratis viršuje kairėje) → Import, pažymėkite „Import Presets“. Bus pridėti antraščių, teksto, mygtukų ir sekcijų presetai. Presetus importuokite tik vieną kartą: jei presetas pasikeitė, Divi palieka senąjį ir prideda kopiją „… imported“.',
    ],
    css: ['Pridėkite CSS', 'Įklijuokite į Divi → Theme Options → General → Custom CSS (arba vaikinės temos style.css). Jame yra maketų naudojamos klasės: kortelės, plytelės, hover ir fokusavimo būsenos.'],
    tb: ['Importuokite antraštę ir poraštę', 'Divi → Theme Builder → ⇅ → Import. Nuimkite „Import Presets“ varnelę (presetai jau yra svetainėje, Divi pridėtų antrą kiekvieno kopiją). Bus pridėtas šablonas visiems puslapiams ir įrašams; tekstines nuorodas pakeiskite Menu moduliu, pavadinimą – logotipu.'],
    tbMenu: 'Divi → Theme Builder → ⇅ → Import. Nuimkite „Import Presets“ varnelę (presetai jau yra svetainėje, Divi pridėtų antrą kiekvieno kopiją). Bus pridėtas šablonas visiems puslapiams ir įrašams; pavadinimą pakeiskite logotipu. Antraštėje rodomas svetainės meniu: sukurkite jį Appearance → Menus ir pažymėkite „Primary Menu“.',
    pages: ['Importuokite puslapius', 'Sukurkite puslapį, atidarykite jį Visual Builder → puslapio meniu (krumpliaratis viršuje kairėje) → Import. Arba importuokite į Divi → Divi Library. Paveikslėliai-pakaitalai įkeliami į Media Library; pakeiskite juos ir tekstą.'],
    dark: [
      'Įjunkite tamsųjį režimą',
      'Įklijuokite dark-mode.css po kitu CSS. Divi → Theme Options → Integration: head-script.html į „Add code to the <head>“, body-script.html į „Add code to the <body>“.',
    ],
    test: ['Patikrinkite', 'Peržiūrėkite telefone, planšetėje ir kompiuteryje, patikrinkite klaviatūros fokusą ir teksto ant paveikslėlių kontrastą.'],
    checks: 'Patikrinta prieš pakuojant',
    broken: 'Visos nuorodos failuose galioja.',
    madeWith: 'Sukurta su D5 WebTool',
    lang: 'lt',
  },
}

export const pageLabel = (id: string) => FULL_PAGES.find((p) => p.id === id)?.label ?? id

/** Folder + file names in the ZIP, in import order. */
export function packPaths(sys: DesignSystem, sp: StarterPackOptions) {
  const slug = slugify(sys.name)
  let n = 1
  const num = () => String(n++).padStart(2, '0')
  const importFile = `${num()}-import-file/${slug}-divi5-import.json`
  const css = `${num()}-custom-css/${slug}-divi.css`
  const tb = sp.headerId || sp.footerId ? `${num()}-theme-builder/${slug}-header-footer.json` : null
  const pagesDir = sp.pages.length ? `${num()}-pages/` : null
  const pages = sp.pages.map((id, i) => `${pagesDir}${String(i + 1).padStart(2, '0')}-${slugify(pageLabel(id))}.json`)
  const darkDir = sp.dark ? `${num()}-dark-mode/` : null
  return { root: `${slug}-divi-starter-pack/`, slug, importFile, css, tb, pages, darkDir }
}

/** The header has Divi's Menu module, so the site needs a primary menu. */
const usesMenu = (id: string | null) => !!LAYOUTS.find((l) => l.id === id)?.rows.some((r) => r.cols.some((c) => c.items.some((i) => i.type === 'menu')))

function guideSteps(sys: DesignSystem, sp: StarterPackOptions, p: ReturnType<typeof packPaths>): Step[] {
  const t = TEXT[sp.lang]
  const fill = (s: string) => s.replace('{heading}', sys.fonts.heading).replace('{body}', sys.fonts.body)
  const steps: Step[] = [
    { title: t.backup[0], body: t.backup[1] },
    { title: t.variables[0], body: fill(t.variables[1]), files: [p.importFile] },
    { title: t.importFile[0], body: t.importFile[1], files: [p.importFile] },
    { title: t.css[0], body: t.css[1], files: [p.css] },
  ]
  if (p.tb) steps.push({ title: t.tb[0], body: usesMenu(sp.headerId) ? t.tbMenu : t.tb[1], files: [p.tb] })
  if (p.pages.length) steps.push({ title: t.pages[0], body: t.pages[1], files: p.pages })
  if (p.darkDir) steps.push({ title: t.dark[0], body: t.dark[1], files: ['dark-mode.css', 'head-script.html', 'body-script.html'].map((f) => p.darkDir + f) })
  steps.push({ title: t.test[0], body: t.test[1] })
  return steps
}

export function guideHtml(sys: DesignSystem, sp: StarterPackOptions, p = packPaths(sys, sp)): string {
  const t = TEXT[sp.lang]
  const steps = guideSteps(sys, sp, p)
  return `<!doctype html><html lang="${t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(sys.name)}: ${t.title}</title>
<style>
body{margin:0;font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;color:#111827;background:#f9fafb}
main{max-width:760px;margin:0 auto;padding:40px 20px}
h1{font-size:1.6rem;margin:0 0 6px}.lead{color:#4b5563;margin:0 0 28px}
ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}
li{display:grid;grid-template-columns:36px 1fr;gap:14px;background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:16px}
.n{width:32px;height:32px;border-radius:50%;background:#d4411f;color:#fff;display:grid;place-items:center;font-weight:600}
h2{font-size:1rem;margin:4px 0 4px}p{margin:0;color:#374151}
code{font:13px/1.4 ui-monospace,Menlo,monospace;background:#f3f4f6;border-radius:4px;padding:2px 6px;display:inline-block;margin:6px 6px 0 0;word-break:break-all}
.sw{display:flex;gap:6px;margin:0 0 24px}.sw span{width:28px;height:28px;border-radius:6px;border:1px solid rgb(0 0 0 / .08)}
footer{color:#6b7280;font-size:13px;margin-top:28px}
</style></head><body><main>
<h1>${esc(sys.name)}: ${t.title}</h1>
<p class="lead">${esc(t.intro.replace('{name}', sys.name))}</p>
<div class="sw">${Object.entries(sys.roles).map(([k, r]) => `<span style="background:${r.hex}" title="${esc(k)} ${r.hex}"></span>`).join('')}</div>
<ol>
${steps.map((s, i) => `<li><span class="n">${i + 1}</span><div><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>${(s.files ?? []).map((f) => `<code>${esc(f)}</code>`).join('')}</div></li>`).join('\n')}
</ol>
<footer>${t.checks}: ${t.broken} · ${t.madeWith}</footer>
</main></body></html>`
}

export function guideText(sys: DesignSystem, sp: StarterPackOptions, p = packPaths(sys, sp)): string {
  const t = TEXT[sp.lang]
  const steps = guideSteps(sys, sp, p)
  return [
    `${sys.name}: ${t.title}`,
    '',
    t.intro.replace('{name}', sys.name),
    '',
    ...steps.flatMap((s, i) => [`${i + 1}. ${s.title}`, `   ${s.body}`, ...(s.files ?? []).map((f) => `   - ${f}`), '']),
  ].join('\n')
}

/** All text files of the pack (paths relative to the pack root) + any broken references found. */
export function starterPackFiles(
  sys: DesignSystem,
  opts: DiviOptions,
  source: DiviExport | null,
  sp: StarterPackOptions,
  images: Record<string, PlaceholderImages> = {},
): { files: Record<string, string>; broken: string[] } {
  const p = packPaths(sys, sp)
  const files: Record<string, string> = {}
  const broken: string[] = []
  const imp = buildDiviImport(sys, opts, source).file
  broken.push(...findBrokenRefs(imp, source))
  files[p.importFile] = JSON.stringify(imp)
  files[p.css] = diviCss(sys)
  if (p.tb) {
    const tb = buildThemeBuilderFile(sys, opts, source, sp.headerId ?? 'header', sp.footerId ?? 'footer')
    files[p.tb] = JSON.stringify(tb)
  }
  sp.pages.forEach((id, i) => {
    const page = FULL_PAGES.find((x) => x.id === id)
    if (!page) return
    const file = buildLayoutFile(sys, opts, page.sections, source, images[id]).file
    broken.push(...findBrokenRefs(file, source))
    files[p.pages[i]] = JSON.stringify(file)
  })
  if (p.darkDir && sp.dark) {
    files[p.darkDir + 'dark-mode.css'] = darkModeCss(sys, opts, source, sp.dark)
    files[p.darkDir + 'head-script.html'] = darkHeadScript()
    files[p.darkDir + 'body-script.html'] = darkBodyScript(sp.dark)
  }
  files['IMPORT-GUIDE.html'] = guideHtml(sys, sp, p)
  files['IMPORT-GUIDE.txt'] = guideText(sys, sp, p)
  return { files, broken: [...new Set(broken)] }
}

/** Sections whose placeholder pictures a page needs (drawn in the browser before packing). */
export const pagePlaceholders = (id: string) => placeholdersFor(FULL_PAGES.find((x) => x.id === id)?.sections ?? [])

export function zipPack(sys: DesignSystem, files: Record<string, string>): { blob: Blob; name: string } {
  const p = packPaths(sys, DEFAULT_PACK)
  const enc = new TextEncoder()
  const zip = zipSync(Object.fromEntries(Object.entries(files).map(([k, v]) => [p.root + k, enc.encode(v)])))
  return { blob: new Blob([zip as BlobPart], { type: 'application/zip' }), name: `${p.slug}-divi-starter-pack.zip` }
}

export const HEADERS = () => LAYOUTS.filter((l) => l.part === 'header')
export const FOOTERS = () => LAYOUTS.filter((l) => l.part === 'footer')
export { DEFAULT_DARK }
