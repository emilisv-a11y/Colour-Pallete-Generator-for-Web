import { describe, expect, it } from 'vitest'
import { KIT_PAGES, KIT_SECTIONS } from '../../data/kitSections'
import { DEFAULT_DIVI_OPTIONS, findBrokenRefs } from '../divi'
import { buildLayoutFile, LAYOUTS, placeholdersFor, type SectionSpec } from '../diviLayouts'
import { layoutDocument } from '../layoutHtml'
import { kitProjectData, kitSystem, STARTER_KITS } from '../starterKits'
import { starterPackFiles, type StarterPackOptions } from '../starterPack'

const kits = STARTER_KITS.filter((k) => k.site)
const specs = (ids: string[]) => ids.map((id) => LAYOUTS.find((l) => l.id === id) as SectionSpec)
const html = (list: SectionSpec[]) => JSON.stringify(list)

describe('kits with their own design', () => {
  it('Bistro and Counsel come with a page, header and footer that exist', () => {
    expect(kits.map((k) => k.id)).toEqual(['restaurant', 'law'])
    for (const k of kits) {
      const page = KIT_PAGES.find((p) => p.id === k.site!.page)!
      expect(page.sections).toEqual(k.layouts)
      expect(specs([k.site!.header])[0].part).toBe('header')
      expect(specs([k.site!.footer])[0].part).toBe('footer')
      expect(specs(k.layouts).every(Boolean)).toBe(true)
    }
  })
  it('share no section, so they never look like recolours of each other', () => {
    expect(kits[0].layouts.filter((id) => kits[1].layouts.includes(id))).toEqual([])
  })
  it('links that jump down the page have a target on the same page', () => {
    for (const k of kits) {
      const list = specs(k.layouts)
      const ids = new Set(list.flatMap((s) => [s.anchor, ...s.rows.map((r) => r.anchor)]).filter(Boolean))
      const links = [...html(list).matchAll(/(?:href=\\"|"url":")#([\w-]+)/g)].map((m) => m[1])
      expect(links.length).toBeGreaterThan(1)
      for (const l of links) expect(ids.has(l), `${k.id}: #${l}`).toBe(true)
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
  it('photos are embedded with the page, the wide one as a section background', () => {
    const ids = kits[0].layouts
    const phs = placeholdersFor(ids)
    expect(phs.map((p) => p.photo)).toEqual(['bistro-plate', 'bistro-bread', 'bistro-table'])
    const { file } = buildLayoutFile(kitSystem(kits[0]), DEFAULT_DIVI_OPTIONS, ids, null, Object.fromEntries(phs.map((p) => [p.key, 'QUJD'])))
    const markup = Object.values(file.data as unknown as Record<string, string>)[0]
    for (const p of phs) expect(markup).toContain(p.url)
    expect(findBrokenRefs(file, null)).toEqual([])
  })
  it('form choices reach Divi, and optional fields stay optional', () => {
    const markup = JSON.stringify(buildLayoutFile(kitSystem(kits[1]), DEFAULT_DIVI_OPTIONS, ['law-contact']).file.data)
    expect(markup).toContain('selectOptions')
    expect(markup).toContain('My employer let me go (Mantas)')
    expect(markup).toContain('successMessage')
    expect(markup.match(/required[^}]*?off/g)?.length).toBe(1)
  })
  it('the large preview renders every kit section in both modes', () => {
    for (const k of kits) for (const mode of ['light', 'dark'] as const) expect(layoutDocument(kitSystem(k), k.layouts, mode).match(/<section /g)?.length).toBe(k.layouts.length)
    expect(KIT_SECTIONS.length).toBe(LAYOUTS.filter((l) => KIT_SECTIONS.some((s) => s.id === l.id)).length)
  })
})
