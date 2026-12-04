import { beforeEach, describe, expect, it } from 'vitest'
import fixture from './fixtures/divi-export.json'

const store = new Map<string, string>()
;(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
  setItem: (k: string, v: string) => void store.set(k, String(v)),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
  key: (i: number) => [...store.keys()][i] ?? null,
  get length() {
    return store.size
  },
} as Storage

const { projectTimeline, groupByDay, dayLabel, activity } = await import('../timeline')
const { savePalette, saveSession } = await import('../storage')
const { saveVersion } = await import('../versions')
const { systemFromPalette } = await import('../system')
const { starterPackFiles, packPaths, DEFAULT_PACK, guideText } = await import('../starterPack')
const { DEFAULT_DIVI_OPTIONS, parseDiviExport } = await import('../divi')
const { parseBlocks } = await import('../diviLayouts')

const sys = systemFromPalette(['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'], 'Žalia Studija')
const snap = (hexes: string[]) => ({ present: hexes.map((hex, i) => ({ id: String(i), hex, locked: false })), past: [], future: [] }) as never

beforeEach(() => store.clear())

describe('saves timeline', () => {
  it('merges sessions, palettes and versions of one project, newest first', () => {
    savePalette({ name: 'Mine', colors: ['#111111', '#222222'], project: '', projectId: 'a' })
    savePalette({ name: 'Other', colors: ['#333333'], project: '', projectId: 'b' })
    saveSession({ name: 'Session A', notes: '', generator: snap(['#ff0000']), projectId: 'a', extra: { system: sys } })
    saveVersion(sys, 'Before change', true, Date.now() + 1000)
    const t = projectTimeline('a')
    expect(t.map((x) => x.kind).sort()).toEqual(['palette', 'session', 'version'])
    expect(t[0].kind).toBe('version')
    expect(t.find((x) => x.title === 'Other')).toBeUndefined()
    expect(t.find((x) => x.kind === 'session')!.detail).toContain('design system')
    expect(t.find((x) => x.kind === 'version')!.colors.length).toBeGreaterThan(3)
    expect(projectTimeline('a', ['palette']).length).toBe(1)
  })

  it('groups by day with friendly labels and counts activity', () => {
    const now = new Date(2026, 11, 4, 15).getTime()
    expect(dayLabel(now - 3600e3, now)).toBe('Today')
    expect(dayLabel(now - 86400e3, now)).toBe('Yesterday')
    expect(dayLabel(new Date(2025, 0, 2).getTime(), now)).toContain('2025')
    const items = [now, now - 1000, now - 86400e3].map((at, i) => ({ key: String(i), kind: 'palette' as const, id: String(i), at, title: '', detail: '', colors: [] }))
    const g = groupByDay(items, now)
    expect(g.map((x) => [x.label, x.items.length])).toEqual([['Today', 2], ['Yesterday', 1]])
    const a = activity(items, 7, now)
    expect(a.length).toBe(7)
    expect(a[6].count).toBe(2)
    expect(a[5].count).toBe(1)
  })
})

describe('Divi starter pack', () => {
  it('numbers the folders in import order and builds valid files', () => {
    const sp = { ...DEFAULT_PACK, pages: ['home', 'contact-page'], dark: { button: 'floating' as const, position: 'bottom-right' as const } }
    const p = packPaths(sys, sp)
    expect(p.root).toBe('zalia-studija-divi-starter-pack/')
    expect(p.importFile.startsWith('01-import-file/')).toBe(true)
    expect(p.css.startsWith('02-')).toBe(true)
    expect(p.tb!.startsWith('03-theme-builder/')).toBe(true)
    expect(p.pages).toEqual(['04-pages/01-home.json', '04-pages/02-contact.json'])
    expect(p.darkDir).toBe('05-dark-mode/')
    const { files, broken } = starterPackFiles(sys, DEFAULT_DIVI_OPTIONS, null, sp)
    expect(broken).toEqual([])
    for (const f of [p.importFile, p.tb!, ...p.pages]) expect(() => JSON.parse(files[f])).not.toThrow()
    expect(Object.keys(JSON.parse(files[p.importFile]).global_colors).length).toBeGreaterThan(10)
    const page = JSON.parse(files[p.pages[0]])
    const markup = Object.values(page.data)[0] as string
    expect(parseBlocks(markup).length).toBeGreaterThan(0)
    expect(files['05-dark-mode/dark-mode.css']).toContain('--gcid-')
    expect(files['IMPORT-GUIDE.html']).toContain('01-import-file/')
    expect(files['IMPORT-GUIDE.html']).toContain('<meta charset="utf-8">')
  })

  it('skips optional parts and reuses names from an uploaded site', () => {
    const source = parseDiviExport(JSON.stringify(fixture))
    const sp = { ...DEFAULT_PACK, pages: [], headerId: null, footerId: null, dark: null, lang: 'lt' as const }
    const { files, broken } = starterPackFiles(sys, DEFAULT_DIVI_OPTIONS, source, sp)
    expect(broken).toEqual([])
    expect(Object.keys(files).sort()).toEqual(['01-import-file/zalia-studija-divi5-import.json', '02-custom-css/zalia-studija-divi.css', 'IMPORT-GUIDE.html', 'IMPORT-GUIDE.txt'])
    const txt = guideText(sys, sp)
    expect(txt).toContain('1. Pasidarykite atsarginę kopiją')
    expect(txt).toContain(sys.fonts.heading)
    expect(txt).not.toContain('Theme Builder → Portability')
  })
})

describe('project home', async () => {
  const { firstSteps, contrastByArea, a11yResults, markProgress, getProgress } = await import('../projectHome')
  const { WORKING_KEYS } = await import('../projects')
  it('walks palette → system → contrast → Divi → handoff', () => {
    const none = firstSteps({ system: null, saves: 0, progress: {}, status: 'draft' })
    expect(none.map((s) => s.done)).toEqual([false, false, false, false, false])
    const withSave = firstSteps({ system: null, saves: 1, progress: {}, status: 'draft' })
    expect(withSave[0].done).toBe(true)
    const fails = a11yResults(sys).fails
    const built = firstSteps({ system: sys, saves: 0, progress: { starterPack: 1 }, status: 'progress' })
    expect(built.slice(0, 2).every((s) => s.done)).toBe(true)
    expect(built[2].done).toBe(fails === 0)
    expect(built[3].done).toBe(true)
    expect(built[4].done).toBe(false)
    expect(firstSteps({ system: sys, saves: 0, progress: {}, status: 'done' })[4].done).toBe(true)
  })
  it('remembers downloads per project and charts contrast by area', () => {
    expect(WORKING_KEYS).toContain('d5wt:projectProgress')
    markProgress('diviImport', 123)
    expect(getProgress()).toEqual({ diviImport: 123 })
    const areas = contrastByArea(sys)
    expect(areas.map((a) => a.name)).toEqual(expect.arrayContaining(['Body text', 'Buttons', 'Badges & alerts', 'Brand text & links', 'Borders & focus']))
    const r = a11yResults(sys)
    expect(areas.reduce((n, a) => n + a.total, 0)).toBe(r.total)
    expect(areas.every((a) => a.value >= 0 && a.value <= 100)).toBe(true)
  })
})
