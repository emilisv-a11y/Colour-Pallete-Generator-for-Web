/* One timeline of saves for the active project: sessions, saved palettes and
   design-system versions (manual and automatic), newest first, grouped by day. */

import { getPalettes, getSessions } from './storage'
import { getVersions } from './versions'

export type TimelineKind = 'session' | 'palette' | 'version'

export type TimelineItem = {
  key: string
  kind: TimelineKind
  id: string
  at: number
  title: string
  detail: string
  colors: string[]
  auto?: boolean
}

export function projectTimeline(projectId: string | null, kinds: TimelineKind[] = ['session', 'palette', 'version']): TimelineItem[] {
  const mine = (x: { projectId?: string }) => !projectId || x.projectId === projectId
  const items: TimelineItem[] = []
  if (kinds.includes('session'))
    for (const s of getSessions().filter(mine))
      items.push({
        key: 's' + s.id,
        kind: 'session',
        id: s.id,
        at: s.updatedAt,
        title: s.name,
        detail: [s.extra?.system ? 'Palette + design system' : 'Palette', s.notes].filter(Boolean).join(' · '),
        colors: s.generator.present.map((x) => x.hex),
      })
  if (kinds.includes('palette'))
    for (const p of getPalettes().filter(mine))
      items.push({ key: 'p' + p.id, kind: 'palette', id: p.id, at: p.updatedAt, title: p.name, detail: [`${p.colors.length} colours`, p.project].filter(Boolean).join(' · '), colors: p.colors })
  // versions are a per-project working key, so they always belong to the active project
  if (kinds.includes('version'))
    for (const v of getVersions())
      items.push({
        key: 'v' + v.id,
        kind: 'version',
        id: v.id,
        at: v.at,
        title: v.label,
        detail: v.auto ? 'Automatic design-system version' : 'Design-system version',
        colors: Object.values(v.system.roles).map((r) => r.hex),
        auto: v.auto,
      })
  return items.sort((a, b) => b.at - a.at)
}

const DAY = 86400000
const startOfDay = (t: number) => {
  const d = new Date(t)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

export function dayLabel(at: number, now = Date.now()): string {
  const diff = Math.round((startOfDay(now) - startOfDay(at)) / DAY)
  if (diff <= 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  const d = new Date(at)
  return d.toLocaleDateString('en-GB', { weekday: diff < 7 ? 'long' : undefined, day: 'numeric', month: 'long', year: d.getFullYear() === new Date(now).getFullYear() ? undefined : 'numeric' })
}

export function groupByDay(items: TimelineItem[], now = Date.now()): { label: string; items: TimelineItem[] }[] {
  const out: { label: string; items: TimelineItem[] }[] = []
  for (const it of items) {
    const label = dayLabel(it.at, now)
    const last = out[out.length - 1]
    if (last?.label === label) last.items.push(it)
    else out.push({ label, items: [it] })
  }
  return out
}

/** Saves per day for the last `days` days, oldest first (for the activity bar). */
export function activity(items: TimelineItem[], days = 14, now = Date.now()): { day: number; count: number }[] {
  const today = startOfDay(now)
  return Array.from({ length: days }, (_, i) => {
    const day = today - (days - 1 - i) * DAY
    return { day, count: items.filter((x) => startOfDay(x.at) === day).length }
  })
}
