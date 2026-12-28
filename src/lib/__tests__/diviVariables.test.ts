import { describe, expect, it } from 'vitest'
import { STARTER_KITS } from '../../data/starterKits'
import { buildDiviImport, DEFAULT_DIVI_OPTIONS, parseDiviExport, parseRef, type DiviExport } from '../divi'
import { evalLength, resolveHex } from '../diviRead'
import { brokenVariableRefs, buildDiviVariables, DEFAULT_VAR_OPTIONS, diviVariablesFile, VAR_PARTS, type VarOptions, type VarPart } from '../diviVariables'
import { kitSystem } from '../starterKits'
import { buildTokens, systemFromPalette } from '../system'

const sys = systemFromPalette(['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'], 'Test')
const systems = [sys, ...STARTER_KITS.map((k) => kitSystem(k, k.name))]
const make = (o: Partial<VarOptions> = {}, parts: VarPart[] = VAR_PARTS, source: DiviExport | null = null, s = sys) =>
  diviVariablesFile(buildDiviVariables(s, { ...DEFAULT_VAR_OPTIONS, ...o }, {}, source, 1790000000000), parts)
/** the same file as seen in one mode */
const inMode = (f: DiviExport, i: number): DiviExport => ({
  ...f,
  global_colors: f.global_colors.map(([id, c]) => [id, { ...c, color: f.variable_configuration!.colors!.modes[i].definitions[id] }]),
})
const idOf = (f: DiviExport, label: string) => f.global_colors.find(([, c]) => c.label === label)![0]

describe('Divi variables file', () => {
  it.each(['scales', 'family'] as const)('%s: every file stands on its own, for every kit', (structure) => {
    for (const s of systems)
      for (const parts of [VAR_PARTS, ...VAR_PARTS.map((p) => [p])]) {
        const f = make({ structure }, parts, null, s)
        expect(brokenVariableRefs(f)).toEqual([])
        const ids = [...f.global_colors.map(([id]) => id), ...f.global_variables.map((v) => v.id)]
        expect(new Set(ids).size).toBe(ids.length)
        expect(Object.keys(f.presets.module)).toEqual([])
        expect(() => parseDiviExport(JSON.stringify(f))).not.toThrow()
      }
  })

  it('separate files add up to the combined file', () => {
    const all = make()
    const split = VAR_PARTS.map((p) => make({}, [p]))
    expect(split.flatMap((f) => f.global_colors)).toEqual(all.global_colors)
    expect(split.flatMap((f) => f.global_variables).map((v) => v.id).sort()).toEqual(all.global_variables.map((v) => v.id).sort())
    expect(split[0].global_variables).toEqual([])
    expect(split[1].global_colors).toEqual([])
    expect(split[1].variable_configuration!.colors).toBeUndefined()
  })

  it('puts every colour and number in exactly one group', () => {
    for (const structure of ['scales', 'family'] as const) {
      const f = make({ structure })
      const c = f.variable_configuration!
      expect(c.colors!.groups.flatMap((g) => g.variableIds).sort()).toEqual(f.global_colors.map(([id]) => id).sort())
      expect(c.numbers!.groups.map((g) => g.label)).toEqual(['Typography', 'Layout'])
      expect(c.numbers!.groups.flatMap((g) => g.variableIds).sort()).toEqual(f.global_variables.filter((v) => v.type === 'numbers').map((v) => v.id).sort())
    }
  })

  it.each(['scales', 'family'] as const)('%s: both modes give the design system colours', (structure) => {
    for (const s of systems) {
      const f = make({ structure }, VAR_PARTS, null, s)
      const modes = f.variable_configuration!.colors!.modes
      expect(f.variable_configuration!.colors!.defaultModeId).toBe(modes[0].id)
      ;(['light', 'dark'] as const).forEach((mode, i) => {
        const t = buildTokens(s, mode)
        const m = inMode(f, i)
        expect(Object.keys(modes[i].definitions)).toHaveLength(f.global_colors.length)
        expect(resolveHex('gcid-primary-color', m).hex).toBe(t.primary.hex)
        expect(resolveHex('gcid-secondary-color', m).hex).toBe(t.secondary.hex)
        expect(resolveHex('gcid-body-color', m).hex).toBe(t.text.hex)
        expect(resolveHex('gcid-link-color', m).hex).toBe(t['primary-text'].hex)
      })
    }
  })

  it('can leave the modes out', () => {
    expect(make({ dark: false }).variable_configuration!.colors).toMatchObject({ modes: [] })
    expect(make({ dark: false }).variable_configuration!.colors).not.toHaveProperty('defaultModeId')
  })

  it('scales use the ids of the import file, so its presets connect', () => {
    const imp = buildDiviImport(sys, DEFAULT_DIVI_OPTIONS).file
    const f = make()
    const ids = new Set([...f.global_colors.map(([id]) => id), ...f.global_variables.map((v) => v.id)])
    expect([...imp.global_colors.map(([id]) => id), ...imp.global_variables.map((v) => v.id)].filter((id) => !ids.has(id))).toEqual([])
  })

  it('family colours follow the main colour and never end up white or black', () => {
    for (const s of systems) {
      const f = make({ structure: 'family' }, ['colors'], null, s)
      for (const i of [0, 1])
        for (const role of ['primary', 'secondary', 'accent']) {
          const tint = idOf(f, `${role}-tint-2`)
          expect(parseRef(inMode(f, i).global_colors.find(([id]) => id === tint)![1].color)!.name).toBe(idOf(f, `${role[0].toUpperCase()}${role.slice(1)} Color`))
          for (const k of ['tint-2', 'shade-2']) expect(['#ffffff', '#000000']).not.toContain(resolveHex(idOf(f, `${role}-${k}`), inMode(f, i)).hex)
        }
    }
  })

  it('family names text sizes after their use and keeps their links', () => {
    const f = make({ structure: 'family' }, ['type'])
    const labels = f.global_variables.map((v) => v.label)
    expect(labels).toEqual(expect.arrayContaining(['h1-text-5xl', 'h6-text-l', 'body-text-m', 'text-s', 'text-xs', 'H1 Line Height', 'Heading', 'Body']))
    expect(f.global_variables.some((v) => v.value.includes('$variable'))).toBe(true)
    expect(evalLength(f.global_variables.find((v) => v.label === 'body-text-m')!.value, 360)).toBeCloseTo(16, 1)
  })

  it('reuses ids of variables, groups and modes already on the site', () => {
    const site: DiviExport = {
      ...make(),
      global_colors: [['gcid-siteprimary', { color: '#111111', status: 'active', label: 'primary tint 1' }]],
      global_variables: [{ id: 'gvid-sitespaces', label: 'Space S', value: '1rem', order: '1', status: 'active', lastUpdated: '', variableType: 'numbers', type: 'numbers' }],
      variable_configuration: {
        colors: { groups: [], modes: [{ id: 'vm-site', label: 'Light Mode', enabled: true, definitions: {} }], defaultModeId: 'vm-site' },
        numbers: { groups: [{ id: 'vg-site', label: 'Layout', variableIds: [] }], modes: [] },
      },
    }
    const f = make({ structure: 'family' }, VAR_PARTS, site)
    expect(idOf(f, 'primary-tint-1')).toBe('gcid-siteprimary')
    expect(f.global_variables.find((v) => v.label === 'space-s')!.id).toBe('gvid-sitespaces')
    expect(f.variable_configuration!.colors!.defaultModeId).toBe('vm-site')
    expect(f.variable_configuration!.numbers!.groups.find((g) => g.label === 'Layout')!.id).toBe('vg-site')
    expect(brokenVariableRefs(f)).toEqual([])
  })
})
