/* ============================================================================
   Variables-only files for Divi 5's Variable Manager: colours, typography and
   layout, together or one file each, sorted into Variable Groups and with
   Light / Dark Variable Modes for the colours.

   Two colour structures:
   - 'scales': the same names and ids as the import file (50–950 scales + semantic
     colours), so the app's presets and layouts connect to these variables.
   - 'family': tints, shades, tones and transparent versions calculated from
     Primary, Secondary and Accent, so changing one colour changes its family.

   Every mode defines every colour, also the ones that stay the same.
   ========================================================================== */

import { converter } from 'culori'
import {
  buildDiviImport,
  colorRef,
  DEFAULT_DIVI_OPTIONS,
  normLabel,
  refsIn,
  stableId,
  type DiviColor,
  type DiviExport,
  type DiviOptions,
  type DiviVariable,
  type DiviVariableConfig,
} from './divi'
import { BRAND_ROLES, buildScales, buildTokens, ROLE_INFO, ROLE_KEYS, typeOf, type DesignSystem } from './system'
import { typeScale } from './typography'

export type VarPart = 'colors' | 'type' | 'layout'
export const VAR_PARTS: VarPart[] = ['colors', 'type', 'layout']

export type VarOptions = {
  structure: 'family' | 'scales'
  /** add a Dark mode next to Light */
  dark: boolean
  parts: Record<VarPart, boolean>
}
export const DEFAULT_VAR_OPTIONS: VarOptions = { structure: 'scales', dark: true, parts: { colors: true, type: true, layout: true } }

export type VarColor = { id: string; label: string; group: string; light: string; dark: string }
export type VarNumber = { variable: DiviVariable; part: 'type' | 'layout' }
export type DiviVariables = {
  colors: VarColor[]
  numbers: VarNumber[]
  dark: boolean
  source: DiviExport | null
}

const toHsl = converter('hsl')

/**
 * Relative settings for a colour's family. The full steps are ±7/47 and −10/60 lightness; they are
 * shortened when the colour is already light or dark, so no tint turns white and no shade turns black.
 */
export function familySettings(hex: string) {
  const c = toHsl(hex)
  const l = (c?.l ?? 0) * 100
  const s = (c?.s ?? 0) * 100
  const up = Math.max(0, Math.round(Math.min(47, 96 - l)))
  const down = Math.max(0, Math.round(Math.min(60, l - 8)))
  return {
    'tint-1': { lightness: Math.min(7, Math.round(up / 3)) },
    'tint-2': { lightness: up },
    'shade-1': { lightness: -Math.min(10, Math.round(down / 3)) },
    'shade-2': { lightness: -down },
    'tone-1': { saturation: -Math.round(s * 0.2) },
    'tone-2': { saturation: -Math.round(s * 0.8) },
  }
}

/** A colour or variable of the uploaded site with the same name keeps its id, so it is updated in place. */
const idOf = (kind: 'color' | 'var', label: string, source?: DiviExport | null) => {
  const n = normLabel(label)
  if (kind === 'color') return source?.global_colors.find(([, c]) => normLabel(c.label) === n)?.[0] ?? `gcid-${stableId('c:' + n)}`
  return source?.global_variables.find((v) => normLabel(v.label) === n)?.id ?? `gvid-${stableId('v:' + n)}`
}

/** "-0" and 0 settings are left out: an empty settings object is a plain link. */
const rel = (id: string, settings: Record<string, number>) => colorRef(id, Object.fromEntries(Object.entries(settings).filter(([, v]) => v !== 0)))

function familyColors(sys: DesignSystem, prefix: string, source?: DiviExport | null): VarColor[] {
  const light = buildTokens(sys, 'light')
  const dark = buildTokens(sys, 'dark')
  const out: VarColor[] = []
  const add = (group: string, label: string, l: string, d: string, id?: string) => {
    const x = { id: id ?? idOf('color', prefix + label, source), label: id ? label : prefix + label, group, light: l, dark: d }
    out.push(x)
    return x.id
  }
  const token = (group: string, label: string, name: string, id?: string) => add(group, label, light[name].hex, dark[name].hex, id)

  for (const role of BRAND_ROLES) {
    const name = ROLE_INFO[role].label
    const fixed = role === 'primary' ? 'gcid-primary-color' : role === 'secondary' ? 'gcid-secondary-color' : undefined
    const main = token(name, `${name} Color`, role, fixed)
    const l = familySettings(light[role].hex)
    const d = familySettings(dark[role].hex)
    let shade = main
    for (const k of Object.keys(l) as (keyof typeof l)[]) {
      const id = add(name, `${role}-${k}`, rel(main, l[k] as Record<string, number>), rel(main, d[k] as Record<string, number>))
      if (k === 'shade-2') shade = id
    }
    add(name, `${role}-alpha-glow`, colorRef(main, { opacity: 25 }), colorRef(main, { opacity: 25 }))
    add(name, `${role}-alpha-shadow`, colorRef(shade, { opacity: 30 }), colorRef(shade, { opacity: 30 }))
    token(name, `Text on ${name}`, `on-${role}`)
  }
  const heading = token('Text', 'Heading Text Color', 'text', 'gcid-heading-color')
  add('Text', 'Body Text Color', colorRef(heading), colorRef(heading), 'gcid-body-color')
  token('Text', 'Link Color', 'primary-text', 'gcid-link-color')
  token('Text', 'Muted Text Color', 'text-muted')
  add('Text', 'Heading Text Color Light', '#ffffff', '#ffffff')
  add('Text', 'Body Text Color Light', '#ffffff', '#ffffff')
  token('Backgrounds', 'Background Color', 'bg')
  token('Backgrounds', 'Surface Color', 'surface')
  token('Backgrounds', 'Raised Surface Color', 'surface-raised')
  token('Backgrounds', 'Border Color', 'border')
  return out
}

const roleOfToken = (name: string) => ROLE_KEYS.find((r) => name.split('-').includes(r))

function scaleColors(sys: DesignSystem, build: ReturnType<typeof buildDiviImport>, linkTokens: boolean): VarColor[] {
  const scales = buildScales(sys)
  const light = buildTokens(sys, 'light', scales)
  const dark = buildTokens(sys, 'dark', scales)
  const ids = build.ids.colors
  const values = new Map(build.file.global_colors)
  const out = Object.entries(ids).map(([key, id]): VarColor => {
    const c = values.get(id)!
    if (key.includes('.')) return { id, label: c.label, group: ROLE_INFO[key.split('.')[0] as keyof typeof ROLE_INFO].label, light: c.color, dark: c.color }
    if (key.startsWith('@')) {
      const token = key === '@primary' ? 'primary' : 'text'
      const link = ids[token] ? colorRef(ids[token]) : null
      return { id, label: c.label, group: key === '@primary' ? ROLE_INFO.primary.label : 'Text', light: link ?? light[token].hex, dark: link ?? dark[token].hex }
    }
    const role = roleOfToken(key)
    const d = dark[key]
    return {
      id,
      label: c.label,
      group: role ? ROLE_INFO[role].label : key.includes('text') ? 'Text' : 'Backgrounds',
      light: c.color,
      dark: linkTokens && d.ref && ids[d.ref] ? colorRef(ids[d.ref]) : d.hex,
    }
  })
  // Divi's own Secondary and Link colours: a new site would keep Divi's defaults otherwise
  const builtin = (id: string, label: string, token: string, group: string) => {
    if (out.some((c) => c.id === id)) return
    const link = ids[token] ? colorRef(ids[token]) : null
    out.push({ id, label, group, light: link ?? light[token].hex, dark: link ?? dark[token].hex })
  }
  builtin('gcid-secondary-color', 'Secondary Color', 'secondary', ROLE_INFO.secondary.label)
  builtin('gcid-link-color', 'Link Color', 'primary-text', 'Text')
  return out
}

/** All colours and variables of a design system. `divi` holds the import file's settings (prefix, scales, linked sizes…). */
export function buildDiviVariables(sys: DesignSystem, opts: VarOptions, divi: Partial<DiviOptions> = {}, source: DiviExport | null = null, now = Date.now()): DiviVariables {
  const d: DiviOptions = { ...DEFAULT_DIVI_OPTIONS, ...divi }
  const build = buildDiviImport(
    sys,
    {
      ...d,
      // choices that would leave the file without colours or sizes only make sense in the import file
      scales: d.scales === 'none' ? 'brand' : d.scales,
      tokens: d.tokens === 'none' ? 'essential' : d.tokens,
      mapBuiltins: true,
      typeVars: true,
      spaceVars: true,
      radiusVars: true,
      effectVars: true,
      globalFonts: true,
      onConflict: 'update',
    },
    source,
    now,
  )
  const family = opts.structure === 'family'
  const steps = typeScale(typeOf(sys))
  const keyOf = new Map(Object.entries(build.ids.vars).map(([k, id]) => [id, k]))
  const isType = (key: string) => key.startsWith('text-') || key.startsWith('@')

  // 'family' names the sizes after what they are for: h1-text-5xl, body-text-m
  const rename = new Map<string, { id: string; label: string }>()
  if (family) {
    const SHORT: Record<string, string> = { sm: 's', base: 'm', lg: 'l' }
    for (const s of steps) {
      const size = `text-${SHORT[s.name] ?? s.name}`
      const label = d.prefix + (s.step === 0 ? `body-${size}` : /^h\d$/.test(s.el ?? '') ? `${s.el}-${size}` : size)
      rename.set(build.ids.vars[`text-${s.name}`], { id: idOf('var', label, source), label })
    }
  }
  const newIds = (value: string) => [...rename].reduce((v, [from, to]) => v.replaceAll(`"${from}"`, `"${to.id}"`), value)
  const numbers: VarNumber[] = build.file.global_variables.map((v) => ({
    variable: { ...v, id: rename.get(v.id)?.id ?? v.id, label: rename.get(v.id)?.label ?? v.label, value: newIds(v.value) },
    part: isType(keyOf.get(v.id)!) ? 'type' : 'layout',
  }))
  const lastType = numbers.findLastIndex((n) => n.part === 'type')
  const template = numbers[lastType].variable
  const lineHeights = steps
    .filter((s) => s.step === 0 || /^h\d$/.test(s.el ?? ''))
    .map((s): VarNumber => {
      const el = s.step === 0 ? 'body' : s.el!
      const label = d.prefix + (family ? `${el === 'body' ? 'Body' : el.toUpperCase()} Line Height` : `line-height-${el}`)
      return { variable: { ...template, id: idOf('var', label, source), label, value: `${s.lineHeight}em` }, part: 'type' }
    })
  numbers.splice(lastType + 1, 0, ...lineHeights)
  numbers.forEach((n, i) => (n.variable = { ...n.variable, order: String(i + 1) }))

  return { colors: family ? familyColors(sys, d.prefix, source) : scaleColors(sys, build, d.linkTokens), numbers, dark: opts.dark, source }
}

/** The file for Divi's Variable Manager with the chosen parts. */
export function diviVariablesFile(v: DiviVariables, parts: VarPart[]): DiviExport {
  const has = (p: VarPart) => parts.includes(p)
  const colors = has('colors') ? v.colors : []
  const numbers = v.numbers.filter((n) => has(n.part))
  const config: NonNullable<DiviExport['variable_configuration']> = {}
  const groupId = (type: 'colors' | 'numbers', label: string) =>
    v.source?.variable_configuration?.[type]?.groups?.find((g) => normLabel(g.label) === normLabel(label))?.id ?? `vg-${stableId(`g:${type}:${label}`)}`
  const modeId = (word: 'light' | 'dark') =>
    v.source?.variable_configuration?.colors?.modes?.find((m) => normLabel(m.label).replace('mode', '') === word)?.id ?? `vm-${stableId(`m:${word}`)}`

  if (colors.length) {
    const groups = [...new Set(colors.map((c) => c.group))]
    const define = (mode: 'light' | 'dark') => Object.fromEntries(colors.map((c) => [c.id, c[mode]]))
    config.colors = {
      groups: groups.map((label) => ({ id: groupId('colors', label), label, variableIds: colors.filter((c) => c.group === label).map((c) => c.id) })),
      modes: v.dark
        ? [
            { id: modeId('light'), label: 'Light Mode', enabled: true, definitions: define('light') },
            { id: modeId('dark'), label: 'Dark Mode', enabled: true, definitions: define('dark') },
          ]
        : [],
      ...(v.dark ? { defaultModeId: modeId('light') } : {}),
    } satisfies DiviVariableConfig
  }
  if (numbers.length) {
    // the two global fonts are Divi's own settings, not number variables, so they stay outside the groups
    const group = (part: 'type' | 'layout', label: string) => ({
      id: groupId('numbers', label),
      label,
      variableIds: numbers.filter((n) => n.part === part && n.variable.type === 'numbers').map((n) => n.variable.id),
    })
    config.numbers = { groups: [...(has('type') ? [group('type', 'Typography')] : []), ...(has('layout') ? [group('layout', 'Layout')] : [])], modes: [] }
  }
  return {
    context: 'et_builder',
    data: [],
    presets: { module: {}, group: {} },
    global_colors: colors.map((c): [string, DiviColor] => [c.id, { color: c.light, status: 'active', label: c.label }]),
    global_variables: numbers.map((n) => n.variable),
    variable_configuration: config,
    page_settings_meta: null,
    canvases: [],
    components: [],
    images: [],
    thumbnails: [],
  }
}

/** Problems in a file: references to, or groups and modes listing, something the file doesn't contain. */
export function brokenVariableRefs(file: DiviExport): string[] {
  const known = new Set([...file.global_colors.map(([id]) => id), ...file.global_variables.map((v) => v.id)])
  const used = refsIn([file.global_colors.map(([, c]) => c.color), file.global_variables.map((v) => v.value)])
  for (const c of Object.values(file.variable_configuration ?? {})) {
    c?.groups.forEach((g) => g.variableIds.forEach((id) => used.add(id)))
    c?.modes.forEach((m) => {
      Object.keys(m.definitions).forEach((id) => used.add(id))
      refsIn(m.definitions, used)
    })
  }
  return [...used].filter((id) => !known.has(id))
}

export const PART_INFO: Record<VarPart, { label: string; file: string }> = {
  colors: { label: 'Colours', file: 'colours' },
  type: { label: 'Typography', file: 'typography' },
  layout: { label: 'Layout', file: 'layout' },
}
