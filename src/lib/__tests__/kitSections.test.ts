import { describe, expect, it } from 'vitest'
import { force, KIT_PAGES, KIT_SECTIONS, KITS, kitCode } from '../../data/kitEffects'
import { LENIS } from '../../data/lenis'
import { contrastRatio } from '../color'
import { DEFAULT_DIVI_OPTIONS, findBrokenRefs } from '../divi'
import { buildLayoutFile, buildThemeBuilderFile, LAYOUTS, parseBlocks, placeholdersFor, type SectionSpec } from '../diviLayouts'
import { layoutDocument } from '../layoutHtml'
import { kitProjectData, kitSystem, STARTER_KITS } from '../starterKits'
import { starterPackFiles, type StarterPackOptions } from '../starterPack'
import { buildTokens } from '../system'

type Node = { name: string; attrs: Record<string, unknown> | null; children: Node[] }
const kits = STARTER_KITS.filter((k) => k.site)
const specs = (ids: string[]) => ids.map((id) => LAYOUTS.find((l) => l.id === id) as SectionSpec)
const markupOf = (data: unknown) => Object.values(data as Record<string, string>)[0]

describe('kits with their own design', () => {
  it('come with a page, header and footer that exist', () => {
    expect(kits.map((k) => k.id).sort()).toEqual(['budi', 'club', 'desimt', 'law', 'led', 'lentyna', 'putos', 'restaurant', 'rida', 'saas', 'svoris'])
    for (const k of kits) {
      const page = KIT_PAGES.find((p) => p.id === k.site!.page)!
      expect(page.sections).toEqual(k.layouts)
      expect(specs([k.site!.header])[0].part).toBe('header')
      expect(specs([k.site!.footer])[0].part).toBe('footer')
      expect(specs(k.layouts).every(Boolean)).toBe(true)
    }
  })
  it('share no section, so they never look like recolours of each other', () => {
    const all = kits.flatMap((k) => k.layouts)
    expect(new Set(all).size).toBe(all.length)
  })
  it('links that jump down the page have a target on the same page', () => {
    for (const k of kits) {
      const list = specs(k.layouts)
      const ids = new Set(list.flatMap((s) => [s.anchor, ...s.rows.map((r) => r.anchor)]).filter(Boolean))
      const links = [...JSON.stringify([...list, ...specs([k.site!.header, k.site!.footer])]).matchAll(/(?:href=\\"\/?|"url":")#([\w-]+)/g)].map((m) => m[1])
      expect(links.length).toBeGreaterThan(1)
      for (const l of links) expect(ids.has(l), `${k.id}: #${l}`).toBe(true)
    }
  })
  it('links that prefill a form name an option that exists', () => {
    for (const k of kits) {
      const json = JSON.stringify(specs(k.layouts))
      const options = specs(k.layouts).flatMap((s) => s.rows.flatMap((r) => r.cols.flatMap((c) => c.items.flatMap((i) => (i.type === 'form' ? i.fields.flatMap((f) => f.options ?? []) : [])))))
      for (const m of json.matchAll(/data-pick=\\"(.*?)\\"/g)) expect(options, k.id).toContain(m[1])
    }
  })
  it('a new project starts with the kit’s page, header and footer in its starter pack', () => {
    for (const k of kits) {
      const sp = kitProjectData(k)['d5wt:starterPack'] as StarterPackOptions
      expect(sp).toMatchObject({ pages: [k.site!.page], headerId: k.site!.header, footerId: k.site!.footer })
      const { files, broken } = starterPackFiles(kitSystem(k), DEFAULT_DIVI_OPTIONS, null, sp)
      expect(broken).toEqual([])
      expect(files['IMPORT-GUIDE.txt']).toContain('Primary Menu')
      expect(Object.keys(files).some((f) => f.includes('theme-builder') || f.includes('header'))).toBe(true)
    }
  })
  it('pictures are embedded with the page and keep their file type', () => {
    for (const k of kits) {
      const phs = placeholdersFor(k.layouts)
      expect(phs.length, k.id).toBeGreaterThan(0)
      for (const p of phs) expect(p.url.endsWith('.webp'), p.url).toBe(true)
      const { file } = buildLayoutFile(kitSystem(k), DEFAULT_DIVI_OPTIONS, k.layouts, null, Object.fromEntries(phs.map((p) => [p.key, 'QUJD'])))
      const markup = markupOf(file.data)
      for (const p of phs) expect(markup).toContain(p.url)
      expect(findBrokenRefs(file, null)).toEqual([])
    }
  })
  it('form choices reach Divi, and optional fields stay optional', () => {
    const markup = JSON.stringify(buildLayoutFile(kitSystem(STARTER_KITS.find((k) => k.id === 'law')!), DEFAULT_DIVI_OPTIONS, ['law-contact']).file.data)
    expect(markup).toContain('selectOptions')
    expect(markup).toContain('My employer let me go (Mantas)')
    expect(markup).toContain('successMessage')
    expect(markup.match(/required[^}]*?off/g)?.length).toBe(1)
  })
  it('the large preview renders every kit section in both modes', () => {
    for (const k of kits) for (const mode of ['light', 'dark'] as const) expect(layoutDocument(kitSystem(k), k.layouts, mode).match(/<section /g)?.length).toBe(k.layouts.length)
    expect(KIT_SECTIONS.length).toBe(LAYOUTS.filter((l) => l.kit).length)
  })
  it('text stays readable on every section background, in both modes', () => {
    const pairs = [['text', 'bg'], ['text', 'surface'], ['text-muted', 'bg'], ['text-muted', 'surface'], ['on-primary', 'primary'], ['on-secondary', 'secondary'], ['on-accent', 'accent'], ['primary-text', 'bg'], ['primary-text', 'surface']]
    for (const k of kits)
      for (const mode of ['light', 'dark'] as const) {
        const t = buildTokens(kitSystem(k), mode)
        for (const [a, b] of pairs) expect(contrastRatio(t[a].hex, t[b].hex), `${k.id} ${mode} ${a} on ${b}`).toBeGreaterThanOrEqual(4.5)
      }
  })
})

describe('kit styles and scroll effects', () => {
  const sys = kitSystem(kits[0])
  it('travel once per file in a Code module, unchanged by Divi’s block format', () => {
    for (const k of KITS) {
      const markup = markupOf(buildLayoutFile(sys, DEFAULT_DIVI_OPTIONS, k.page.sections).file.data)
      const nodes: Node[] = []
      const walk = (list: Node[]) => list.forEach((n) => (nodes.push(n), walk(n.children)))
      walk(parseBlocks(markup) as Node[])
      const code = nodes.filter((n) => n.name === 'divi/code').map((n) => (n.attrs as never as { content: { innerContent: { desktop: { value: string } } } }).content.innerContent.desktop.value)
      expect(code.filter((c) => c.includes('<style>')).length, k.id).toBe(1)
      expect(code[0]).toBe(kitCode([k.id], sys, true))
      expect(code[0]).toContain(LENIS)
    }
  })
  it('come with the header and footer too, but without the scrolling library', () => {
    const tb = JSON.stringify(buildThemeBuilderFile(sys, DEFAULT_DIVI_OPTIONS, null, 'header-bistro', 'footer-bistro'))
    expect(tb).toContain('bi-word')
    expect(tb).not.toContain('darkroom')
  })
  it('stay out of files without kit sections', () => {
    expect(markupOf(buildLayoutFile(sys, DEFAULT_DIVI_OPTIONS, ['hero', 'faq']).file.data)).not.toContain('divi/code')
  })
  it('scripts parse, and end only where they should', () => {
    for (const k of KITS) {
      const html = kitCode([k.id], sys, true)
      const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
      expect(scripts.length).toBe(2)
      for (const s of scripts) expect(() => new Function(s)).not.toThrow()
    }
  })
  it('CSS outweighs Divi’s own, except custom properties and keyframes', () => {
    const css = force('.a:is(b,c),.d5fx .e{color:red;--x:1px;background:url(data:a;b,c)}\n@keyframes k{from{opacity:0}}\n@media(max-width:9px){.a{top:0}}')
    expect(css).toContain(':root:not(#k#k) .a:is(b,c),:root:not(#k#k).d5fx .e{color:red!important;--x:1px;background:url(data:a;b,c)!important}')
    expect(css).toContain('@keyframes k{from{opacity:0}}')
    expect(css).toContain('@media(max-width:9px){\n:root:not(#k#k) .a{top:0!important}')
  })
})
