/* Divi page → Starter pack: one ZIP with everything for a new Divi 5 site. */

import { useMemo, useState } from 'react'
import { FULL_PAGES } from '../../data/diviSections'
import { DEFAULT_DIVI_OPTIONS, type DiviExport, type DiviOptions } from '../../lib/divi'
import { downloadBlob } from '../../lib/exports'
import { placeholderImages } from '../../lib/placeholders'
import { markProgress } from '../../lib/projectHome'
import { DEFAULT_DARK, DEFAULT_PACK, FOOTERS, HEADERS, packPaths, pagePlaceholders, starterPackFiles, zipPack, type PackLang, type StarterPackOptions } from '../../lib/starterPack'
import type { DesignSystem } from '../../lib/system'
import { Icon } from '../Icon'
import { Button } from '../tremor/Button'
import { Card } from '../tremor/Card'
import { SelectNative } from '../tremor/SelectNative'
import { Segmented, useToast } from '../ui'

const PACK_KEY = 'd5wt:starterPack'
const OPT_KEY = 'd5wt:diviOpts'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...(JSON.parse(raw) as Partial<T>) } : fallback
  } catch {
    return fallback
  }
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="field-label">{label}</span>
      {children}
    </div>
  )
}

export function StarterPackTab({ sys, source }: { sys: DesignSystem; source: DiviExport | null }) {
  const toast = useToast()
  const opts = useMemo<DiviOptions>(() => readJson(OPT_KEY, DEFAULT_DIVI_OPTIONS), [])
  const [sp, setSpState] = useState<StarterPackOptions>(() => readJson(PACK_KEY, DEFAULT_PACK))
  const [busy, setBusy] = useState('')
  const set = (p: Partial<StarterPackOptions>) =>
    setSpState((o) => {
      const n = { ...o, ...p }
      try {
        localStorage.setItem(PACK_KEY, JSON.stringify(n))
      } catch {
        /* ignore */
      }
      return n
    })
  const paths = packPaths(sys, sp)
  const togglePage = (id: string) => set({ pages: sp.pages.includes(id) ? sp.pages.filter((x) => x !== id) : FULL_PAGES.map((p) => p.id).filter((x) => x === id || sp.pages.includes(x)) })

  const download = async () => {
    setBusy('Drawing placeholder pictures…')
    try {
      const images: Record<string, Record<string, string>> = {}
      for (const id of sp.pages) images[id] = await placeholderImages(sys, pagePlaceholders(id))
      setBusy('Packing…')
      const { files, broken } = starterPackFiles(sys, opts, source, sp, images)
      if (broken.length) {
        alert(`Some references could not be resolved, so the pack was not created:\n${broken.slice(0, 8).join('\n')}`)
        return
      }
      const { blob, name } = zipPack(sys, files)
      downloadBlob(blob, name)
      markProgress('starterPack')
      toast('Starter pack downloaded')
    } finally {
      setBusy('')
    }
  }

  const tree: { path: string; note: string }[] = [
    { path: 'IMPORT-GUIDE.html', note: 'Numbered steps, open this first' },
    { path: paths.importFile, note: 'Colours, sizes, fonts and presets (import it twice, see the guide)' },
    { path: paths.css, note: 'Helper classes for Theme Options' },
    ...(paths.tb ? [{ path: paths.tb, note: 'Header + footer template' }] : []),
    ...paths.pages.map((p) => ({ path: p, note: 'Page layout' })),
    ...(paths.darkDir ? [{ path: paths.darkDir, note: 'CSS + 2 scripts' }] : []),
  ]

  return (
    <div className="starter-pack grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-6">
        <p className="m-0 text-sm text-gray-600 dark:text-gray-400">
          Everything for a new Divi 5 site in one ZIP, numbered in the order to import it, with a step-by-step guide. It uses your settings from the Import file tab
          {source ? ' and reuses the names from your uploaded site' : ''}.
        </p>

        <Card className="flex flex-col gap-3 p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="m-0 text-sm font-semibold text-gray-900 dark:text-gray-50">Pages</h2>
            <span className="text-xs text-gray-500 dark:text-gray-400">{sp.pages.length} chosen</span>
          </div>
          <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">
            {FULL_PAGES.map((p) => (
              <label key={p.id} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-900">
                <input type="checkbox" checked={sp.pages.includes(p.id)} onChange={() => togglePage(p.id)} />
                <span className="min-w-0 flex-1 text-gray-900 dark:text-gray-50">{p.label}</span>
                <span className="text-xs text-gray-500 tabular-nums">{p.sections.length} section{p.sections.length === 1 ? '' : 's'}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
          <Field label="Header (Theme Builder)">
            <SelectNative value={sp.headerId ?? ''} onChange={(e) => set({ headerId: e.target.value || null })}>
              <option value="">None</option>
              {HEADERS().map((h) => (
                <option key={h.id} value={h.id}>
                  {h.label}
                </option>
              ))}
            </SelectNative>
          </Field>
          <Field label="Footer (Theme Builder)">
            <SelectNative value={sp.footerId ?? ''} onChange={(e) => set({ footerId: e.target.value || null })}>
              <option value="">None</option>
              {FOOTERS().map((h) => (
                <option key={h.id} value={h.id}>
                  {h.label}
                </option>
              ))}
            </SelectNative>
          </Field>
          <Field label="Dark mode">
            <SelectNative
              value={sp.dark ? sp.dark.position : ''}
              onChange={(e) => set({ dark: e.target.value ? { ...DEFAULT_DARK, position: e.target.value as 'bottom-right' | 'bottom-left' } : null })}
            >
              <option value="">Not included</option>
              <option value="bottom-right">Included, toggle bottom right</option>
              <option value="bottom-left">Included, toggle bottom left</option>
            </SelectNative>
          </Field>
          <Field label="Guide language">
            <Segmented<PackLang>
              label="Guide language"
              value={sp.lang}
              onChange={(lang) => set({ lang })}
              options={[
                { id: 'en', label: 'English' },
                { id: 'lt', label: 'Lietuvių' },
              ]}
            />
          </Field>
        </Card>
      </div>

      <Card className="flex flex-col gap-4 p-4 sm:p-5 lg:sticky lg:top-4">
        <h2 className="m-0 text-sm font-semibold text-gray-900 dark:text-gray-50">What's inside</h2>
        <ol className="m-0 flex list-none flex-col gap-2 p-0">
          {tree.map((f) => (
            <li key={f.path} className="flex items-start gap-2 text-sm">
              <Icon name={f.path.endsWith('/') ? 'folder' : 'download'} size={15} />
              <span className="min-w-0">
                <code className="block text-xs break-all text-gray-900 dark:text-gray-50">{f.path}</code>
                <span className="text-xs text-gray-500 dark:text-gray-400">{f.note}</span>
              </span>
            </li>
          ))}
        </ol>
        <Button className="gap-1.5" onClick={download} isLoading={!!busy} loadingText={busy}>
          <Icon name="download" size={16} /> Download starter pack
        </Button>
        <p className="m-0 text-xs text-gray-500 dark:text-gray-400">Pages include brand-tinted placeholder pictures, so the ZIP can be a few MB. Test on a staging site first.</p>
      </Card>
    </div>
  )
}
