/* Divi page → Variables: colours, typography and layout for Divi's Variable Manager, without presets. */

import { useMemo, useState } from 'react'
import { parseRef, type DiviExport, type DiviOptions } from '../../lib/divi'
import { resolveHex } from '../../lib/diviRead'
import {
  brokenVariableRefs,
  buildDiviVariables,
  DEFAULT_VAR_OPTIONS,
  diviVariablesFile,
  PART_INFO,
  VAR_PARTS,
  type VarColor,
  type VarOptions,
  type VarPart,
} from '../../lib/diviVariables'
import { downloadText } from '../../lib/exports'
import { markProgress } from '../../lib/projectHome'
import type { DesignSystem } from '../../lib/system'
import { Icon } from '../Icon'
import { Button } from '../tremor/Button'
import { Card } from '../tremor/Card'
import { Segmented, useToast } from '../ui'

const KEY = 'd5wt:diviVarOpts'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...(JSON.parse(raw) as Partial<T>) } : fallback
  } catch {
    return fallback
  }
}

const HINTS: Record<VarPart, string> = {
  colors: 'Brand, text and background colours',
  type: 'Text sizes, line heights, heading and body fonts',
  layout: 'Spacing, radius, borders, button and input sizes, motion, content widths',
}

export function VariablesTab({ sys, source }: { sys: DesignSystem; source: DiviExport | null }) {
  const toast = useToast()
  const [divi] = useState(() => read<Partial<DiviOptions>>('d5wt:diviOpts', {}))
  const [opts, setOptsState] = useState<VarOptions>(() => read(KEY, DEFAULT_VAR_OPTIONS))
  const set = (p: Partial<VarOptions>) => {
    const n = { ...opts, ...p }
    setOptsState(n)
    try {
      localStorage.setItem(KEY, JSON.stringify(n))
    } catch {
      /* ignore */
    }
  }
  const vars = useMemo(() => buildDiviVariables(sys, opts, divi, source), [sys, opts, divi, source])
  const parts = VAR_PARTS.filter((p) => opts.parts[p])
  const count = (p: VarPart) => (p === 'colors' ? vars.colors.length : vars.numbers.filter((n) => n.part === p).length)
  const slug =
    sys.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'design-system'

  const download = (which: VarPart[], name: string) => {
    const file = diviVariablesFile(vars, which)
    const broken = brokenVariableRefs(file)
    if (broken.length) {
      toast(`Not downloaded: ${broken.length} broken references`)
      return
    }
    downloadText(JSON.stringify(file, null, 1), `${slug}-divi5-${name}.json`, 'application/json')
    markProgress('diviImport')
    toast('Variables downloaded')
  }

  return (
    <div className="stack">
      <div className="divi-options">
        <fieldset>
          <legend>What to export</legend>
          {VAR_PARTS.map((p) => (
            <label key={p} className="divi-check">
              <input type="checkbox" checked={opts.parts[p]} onChange={(e) => set({ parts: { ...opts.parts, [p]: e.target.checked } })} />
              <span>
                {PART_INFO[p].label} ({count(p)})<span className="muted small block">{HINTS[p]}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Structure and names</legend>
          <Segmented
            label="Colour structure"
            value={opts.structure}
            onChange={(structure) => set({ structure })}
            options={[
              { id: 'scales', label: '50–950 scales' },
              { id: 'family', label: 'Tints, shades, tones' },
            ]}
          />
          <p className="muted small m-0">
            {opts.structure === 'scales'
              ? 'The same names as this app’s import file, so its presets and layouts use these variables.'
              : 'Calculated from Primary, Secondary and Accent: change one in Divi and its whole family follows. Text sizes are named after their use, such as h1-text-5xl. The app’s own presets and layouts don’t use these names.'}
          </p>
          <label className="divi-check">
            <input type="checkbox" checked={opts.dark} disabled={!opts.parts.colors} onChange={(e) => set({ dark: e.target.checked })} />
            <span>
              Light and Dark modes
              <span className="muted small block">In Divi you pick the mode for a section or any other element. For a switch your visitors can use, see the Dark mode tab.</span>
            </span>
          </label>
        </fieldset>
      </div>

      <div className="row wrap">
        <Button className="gap-1.5" disabled={!parts.length} onClick={() => download(parts, parts.length === 3 ? 'variables' : `variables-${parts.map((p) => PART_INFO[p].file).join('-')}`)}>
          <Icon name="download" size={16} /> Download as one file
        </Button>
        {parts.length > 1 &&
          parts.map((p) => (
            <Button key={p} variant="secondary" className="gap-1.5" onClick={() => download([p], `variables-${PART_INFO[p].file}`)}>
              <Icon name="download" size={16} /> {PART_INFO[p].label} only
            </Button>
          ))}
      </div>

      <Card className="p-5">
        <h2 className="m-0 text-base font-semibold text-gray-900 dark:text-gray-50">Import into Divi 5</h2>
        <ol className="mt-2 mb-0 list-decimal space-y-1 pl-5 text-sm text-gray-600 dark:text-gray-400">
          <li>Open any page in the Visual Builder and open the Variable Manager.</li>
          <li>
            Choose <strong>Import &amp; Export → Import</strong> and pick the file. With separate files, repeat this for each one.
          </li>
          <li>
            Check the groups{opts.dark && opts.parts.colors ? ' and the Light and Dark modes' : ''}, then click <strong>Save Variables</strong>.
          </li>
        </ol>
        <p className="muted small mt-3 mb-0">On a site that already has variables, importing overwrites the ones this file also contains. Back up first.</p>
      </Card>

      {opts.parts.colors && <ColorPreview colors={vars.colors} dark={opts.dark} />}
      {(['type', 'layout'] as const)
        .filter((p) => opts.parts[p])
        .map((p) => (
          <Card key={p} className="p-5">
            <h2 className="m-0 text-base font-semibold text-gray-900 dark:text-gray-50">{PART_INFO[p].label}</h2>
            <ul className="mt-3 mb-0 grid list-none gap-x-6 gap-y-1.5 p-0 text-sm sm:grid-cols-2 xl:grid-cols-3">
              {vars.numbers
                .filter((n) => n.part === p)
                .map(({ variable: v }) => (
                  <li key={v.id} className="flex min-w-0 items-baseline gap-2" title={v.value}>
                    <code className="shrink-0">{v.type === 'fonts' ? `${v.label} font` : v.label}</code>
                    <span className="muted small truncate">{v.value.includes('$variable') ? 'calculated from a base size' : v.value}</span>
                  </li>
                ))}
            </ul>
          </Card>
        ))}
    </div>
  )
}

function ColorPreview({ colors, dark }: { colors: VarColor[]; dark: boolean }) {
  const hexes = useMemo(() => {
    const inMode = (mode: 'light' | 'dark') => {
      const src = { global_colors: colors.map((c) => [c.id, { color: c[mode], label: c.label, status: 'active' }]) } as unknown as DiviExport
      return new Map(
        colors.map((c) => {
          const opacity = Number(parseRef(c[mode])?.settings.opacity ?? 100)
          return [c.id, `color-mix(in srgb, ${resolveHex(c.id, src).hex ?? 'transparent'} ${opacity}%, transparent)`]
        }),
      )
    }
    return { light: inMode('light'), dark: inMode('dark') }
  }, [colors])
  return (
    <Card className="p-5">
      <h2 className="m-0 text-base font-semibold text-gray-900 dark:text-gray-50">Colours</h2>
      {dark && <p className="muted small mt-1 mb-0">Left half: Light Mode. Right half: Dark Mode.</p>}
      <div className="mt-3 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[...new Set(colors.map((c) => c.group))].map((g) => (
          <div key={g} className="min-w-0">
            <span className="field-label">{g}</span>
            <ul className="mt-2 mb-0 flex list-none flex-col gap-1.5 p-0 text-sm">
              {colors
                .filter((c) => c.group === g)
                .map((c) => (
                  <li key={c.id} className="flex min-w-0 items-center gap-2">
                    <span className="flex h-5 w-10 shrink-0 overflow-hidden rounded border border-gray-300 dark:border-gray-700" aria-hidden>
                      <span className="flex-1" style={{ background: hexes.light.get(c.id) }} />
                      {dark && <span className="flex-1" style={{ background: hexes.dark.get(c.id) }} />}
                    </span>
                    <span className="truncate">{c.label}</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  )
}
