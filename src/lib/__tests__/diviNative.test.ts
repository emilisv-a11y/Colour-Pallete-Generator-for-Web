import { describe, expect, it } from 'vitest'
import { buildDiviImport, contentRef, DEFAULT_DIVI_OPTIONS, findBrokenRefs, parseRef, stableId, type DiviExport, type DiviPreset } from '../divi'
import { selectiveImport } from '../diviDiff'
import { buildLayoutFile, flexType, LAYOUTS, parseBlocks } from '../diviLayouts'
import { layoutDocument } from '../layoutHtml'
import { evalLength, readDiviSite, resolveValue } from '../diviRead'
import { systemFromPalette, typeOf, type DesignSystem } from '../system'
import { sizeAt, spacePairs, spaceScale, typeScale } from '../typography'

const base = systemFromPalette(['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'], 'Test')
const sys: DesignSystem = { ...base, fonts: { heading: 'Lora', body: 'Inter' } }
type Node = { name: string; attrs: Record<string, unknown> | null; children: Node[] }
const treeOf = (id: string) => {
  const { file } = buildLayoutFile(sys, DEFAULT_DIVI_OPTIONS, [id])
  return { file, nodes: flat((parseBlocks(Object.values(file.data as unknown as Record<string, string>)[0]) as Node[]).map((n) => ({ ...n, children: n.children.filter((c) => !JSON.stringify(c.attrs).includes('"k-code"')) }))) }
}
const flat = (n: Node[]): Node[] => n.flatMap((x) => [x, ...flat(x.children)])
const at = (o: unknown, path: string) => path.split('.').reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], o)
const vars = (f: DiviExport) => Object.fromEntries(f.global_variables.map((v) => [v.label, v.value]))
const site = (variables: [id: string, label: string, value: string, type?: string][]): DiviExport => ({
  ...buildDiviImport(sys, DEFAULT_DIVI_OPTIONS).file,
  presets: { module: {}, group: {} },
  global_variables: variables.map(([id, label, value, type = 'numbers']) => ({ id, label, value, order: '1', status: 'active', lastUpdated: '', variableType: type, type })),
})

describe('Divi 5 flex columns', () => {
  it('converts column widths to the 24-part grid', () => {
    expect(['4_4', '1_2', '1_3', '2_3', '1_4', '3_4', '1_5', '2_5', '3_5'].map(flexType)).toEqual(['24_24', '12_24', '8_24', '16_24', '6_24', '18_24', '1_5', '10_24', '14_24'])
  })
  it('every row and column in every section carries the flex settings, and full rows add up to 24', () => {
    for (const spec of LAYOUTS) {
      let rowIndex = 0
      for (const n of treeOf(spec.id).nodes) {
        if (n.name !== 'divi/row') continue
        expect(at(n.attrs, 'module.decoration.layout.desktop.value.display'), spec.id).toBe('flex')
        expect(at(n.attrs, 'module.advanced.flexColumnStructure.desktop.value')).toBe(`equal-columns_${n.children.length}`)
        const widths = n.children.map((c) => at(c.attrs, 'module.decoration.sizing.desktop.value.flexType') as string)
        const total = widths.reduce((sum, w) => sum + (Number(w.split('_')[0]) / Number(w.split('_')[1])) * 24, 0)
        expect(total, `${spec.id}: ${widths}`).toBeCloseTo(24, 5)
        // full width on phones, except where the section asks for something else (portraits two by two, logo next to the menu button)
        const row = spec.rows[rowIndex++]
        n.children.forEach((c, i) => expect(at(c.attrs, 'module.decoration.sizing.phone.value.flexType')).toBe(flexType(row.cols[i].phone ?? '4_4')))
      }
    }
  })
})

describe('global fonts', () => {
  it('are exported with Divi’s own ids', () => {
    const f = buildDiviImport(sys, DEFAULT_DIVI_OPTIONS).file.global_variables.filter((v) => v.type === 'fonts')
    expect(f.map((v) => [v.id, v.value])).toEqual([['--et_global_heading_font', 'Lora'], ['--et_global_body_font', 'Inter']])
    expect(buildDiviImport(sys, { ...DEFAULT_DIVI_OPTIONS, globalFonts: false }).file.global_variables.some((v) => v.type === 'fonts')).toBe(false)
  })
  it('are read back from a site export', () => {
    const r = readDiviSite(buildDiviImport(sys, DEFAULT_DIVI_OPTIONS).file)
    expect([r.fonts.heading.family, r.fonts.body.family, r.fonts.heading.how]).toEqual(['Lora', 'Inter', 'global'])
  })
  it('are never added to a file with only chosen changes', () => {
    const build = buildDiviImport(sys, DEFAULT_DIVI_OPTIONS)
    const id = Object.values(build.file.presets.module['divi/heading'].items).find((p: DiviPreset) => p.name === 'H1 Heading')!.id
    const res = selectiveImport(build, site([]), new Set([`preset:${id}`]))
    expect(res.file.global_variables.some((v) => v.type === 'fonts')).toBe(false)
    expect(res.broken).toEqual([])
  })
})

describe('linked sizes', () => {
  const cases: [string, DesignSystem][] = [
    ['different ratios', sys],
    ['same ratio', { ...sys, type: { ...typeOf(sys), minRatio: 1.25, maxRatio: 1.25 } }],
    ['nearly the same ratio', { ...sys, type: { ...typeOf(sys), minRatio: 1.2, maxRatio: 1.21 } }],
    ['fixed body size', { ...sys, type: { ...typeOf(sys), minBase: 16, maxBase: 16 } }],
    ['no corner radius', { ...sys, radius: 0 }],
  ]
  it.each(cases)('give the same sizes as before at every screen width: %s', (_, s) => {
    const linked = buildDiviImport(s, DEFAULT_DIVI_OPTIONS).file
    const ts = typeOf(s)
    const v = vars(linked)
    const steps = [...typeScale(ts).map((x) => ({ ...x, name: `text-${x.name}` })), ...[...spaceScale(ts), ...spacePairs(ts)].map((x) => ({ ...x, name: `space-${x.name}` }))]
    for (const w of [320, 360, 600, 900, 1200, 1440, 1920]) for (const x of steps) expect(Math.abs(evalLength(resolveValue(v[x.name], linked), w)! - sizeAt(x, w, ts)), `${x.name} at ${w}px`).toBeLessThan(0.05)
    const plain = vars(buildDiviImport(s, { ...DEFAULT_DIVI_OPTIONS, linkVars: false }).file)
    for (const n of ['radius-s', 'radius-m', 'radius-l', 'section-padding', 'card-padding']) expect(evalLength(resolveValue(v[n], linked), 800)).toBeCloseTo(evalLength(plain[n], 800)!, 1)
    expect(findBrokenRefs(linked)).toEqual([])
  })
  it('really are linked, and the option turns it off', () => {
    const build = buildDiviImport(sys, DEFAULT_DIVI_OPTIONS)
    const v = vars(build.file)
    expect(v['space-m']).toBe(`calc(${contentRef(build.ids.vars['space-s'])} * 1.5)`)
    expect(v['section-padding']).toBe(contentRef(build.ids.vars['space-xl-3xl']))
    expect(v['text-3xl']).toMatch(/^calc\(.* \+ .*\)$/)
    expect(v['text-base']).toMatch(/^clamp/)
    expect(JSON.stringify(vars(buildDiviImport(sys, { ...DEFAULT_DIVI_OPTIONS, linkVars: false }).file))).not.toContain('$variable')
  })
  it('does not calculate from a base the site keeps', () => {
    const source = site([['gvid-sitebase01', 'space-s', '40px']])
    const kept = buildDiviImport(sys, { ...DEFAULT_DIVI_OPTIONS, onConflict: 'keep' }, source)
    expect(vars(kept.file)['space-m']).toMatch(/^clamp/)
  })
  it('writes a size out when only that size is chosen, so it cannot follow (or loop through) the site’s base', () => {
    const xs = `gvid-${stableId('v:spacexs')}`
    const source = site([['gvid-sitebase01', 'space-s', `calc(${contentRef(xs)} * 2)`], [xs, 'space-xs', '10px']])
    const build = buildDiviImport(sys, DEFAULT_DIVI_OPTIONS, source)
    const one = selectiveImport(build, source, new Set([`variable:${xs}`]))
    expect(one.file.global_variables.map((v) => v.value)).toEqual([expect.stringMatching(/^clamp/)])
    const both = selectiveImport(build, source, new Set([`variable:${xs}`, 'variable:gvid-sitebase01']))
    expect(vars(both.file)['space-xs']).toContain('gvid-sitebase01')
  })
  it('finds a missing variable inside calc()', () => {
    expect(findBrokenRefs({ ...site([['gvid-aaaaaaaaaa', 'x', `calc(${contentRef('gvid-missing000')} * 2)`]]) })).toContain('gvid-missing000')
  })
  it('looks inside gradient variables', () => {
    const g = `$variable(${JSON.stringify({ type: 'gradient', value: { name: 'gradient', settings: { stops: [{ color: '$variable({"type":"color","value":{"name":"gcid-missing000","settings":{}}})$', position: '0' }] } } })})$`
    expect(findBrokenRefs(site([['gvid-aaaaaaaaaa', 'g', g, 'gradients']]))).toEqual(['gcid-missing000'])
  })
  it('reads scales built with pow()', () => {
    expect(evalLength('calc(16px * pow(1.25, -2))', 400)).toBeCloseTo(10.24, 5)
  })
})

describe('form, email and blog modules', () => {
  it('contact section has a real Contact Form with the design system’s field and button styles', () => {
    const { file, nodes } = treeOf('contact')
    const form = nodes.find((n) => n.name === 'divi/contact-form')!
    expect(form.children.map((c) => at(c.attrs, 'fieldItem.advanced.type.desktop.value'))).toEqual(['input', 'email', 'text'])
    const use = form.attrs!.groupPreset as Record<string, { groupName: string; presetId: string[] }>
    for (const k of ['field', 'button']) expect(file.presets.group[use[k].groupName].items[use[k].presetId[0]], k).toBeTruthy()
  })
  it('works with a name prefix', () => {
    const { file } = buildLayoutFile(sys, { ...DEFAULT_DIVI_OPTIONS, prefix: 'D5 ' }, ['newsletter'])
    const n = flat(parseBlocks(Object.values(file.data as unknown as Record<string, string>)[0]) as Node[]).find((x) => x.name === 'divi/signup')!
    const use = n.attrs!.groupPreset as Record<string, { groupName: string; presetId: string[] }>
    expect(file.presets.group['divi/form-field'].items[use.field.presetId[0]].name).toBe('D5 Form Fields')
  })
  it('colours the FAQ accordion with global colours, so it follows dark mode', () => {
    const acc = treeOf('faq').nodes.find((n) => n.name === 'divi/accordion')!.attrs as any
    for (const c of [
      acc.openToggle.decoration.background.desktop.value.color,
      acc.closedToggle.decoration.background.desktop.value.color,
      acc.module.decoration.border.desktop.value.styles.all.color,
      acc.title.decoration.font.font.desktop.value.color,
      acc.content.decoration.bodyFont.body.font.desktop.value.color,
      acc.closedToggleIcon.decoration.icon.desktop.value.color,
    ])
      expect(parseRef(c)?.type).toBe('color')
  })

  it('blog section shows the latest posts', () => {
    const blog = treeOf('blog-posts').nodes.find((n) => n.name === 'divi/blog')!
    expect(at(blog.attrs, 'post.advanced.number.desktop.value')).toBe('3')
  })
  it('no section asks the owner to swap in a form module any more', () => {
    expect(JSON.stringify(LAYOUTS)).not.toMatch(/Replace this (card|column)/)
    const html = layoutDocument(sys, ['contact', 'newsletter', 'blog-posts'], 'light')
    expect(html).toContain('<textarea')
    expect(html).toContain('pv-blog')
  })
})
