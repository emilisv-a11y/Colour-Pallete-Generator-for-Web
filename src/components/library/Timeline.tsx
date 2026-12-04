/* One timeline of saves for the active project (Library → Timeline). */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../Icon'
import { EmptyState } from '../shell/Page'
import { Badge } from '../tremor/Badge'
import { Button } from '../tremor/Button'
import { Card } from '../tremor/Card'
import { cx } from '../tremor/utils'
import { paletteSlug } from '../../lib/exports'
import { getSessions, getSystem, setSystem, type Session } from '../../lib/storage'
import { activity, groupByDay, projectTimeline, type TimelineItem, type TimelineKind } from '../../lib/timeline'
import { getVersions, saveVersion } from '../../lib/versions'
import { useToast } from '../ui'

const KIND: Record<TimelineKind, { label: string; icon: 'folder' | 'save' | 'history'; badge: 'default' | 'neutral' | 'warning' }> = {
  session: { label: 'Session', icon: 'folder', badge: 'default' },
  palette: { label: 'Palette', icon: 'save', badge: 'neutral' },
  version: { label: 'Design system', icon: 'history', badge: 'warning' },
}

const time = (at: number) => new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

export function ActivityBar({ items }: { items: TimelineItem[] }) {
  const days = activity(items, 14)
  const max = Math.max(1, ...days.map((d) => d.count))
  const total = days.reduce((n, d) => n + d.count, 0)
  return (
    <Card className="tl-activity flex flex-col gap-3 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-gray-900 dark:text-gray-50">Last 14 days</span>
        <span className="text-sm text-gray-500 tabular-nums dark:text-gray-400">
          {total} save{total === 1 ? '' : 's'}
        </span>
      </div>
      <div className="flex h-12 items-end gap-1" role="img" aria-label={`Saves per day over the last 14 days: ${days.map((d) => d.count).join(', ')}`}>
        {days.map((d) => (
          <div
            key={d.day}
            title={`${new Date(d.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}: ${d.count}`}
            className={cx('flex-1 rounded-sm', d.count ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-800')}
            style={{ height: d.count ? `${20 + (80 * d.count) / max}%` : '12%' }}
          />
        ))}
      </div>
    </Card>
  )
}

export function Timeline({ projectId, onLoadSession, query }: { projectId: string | null; onLoadSession: (s: Session) => void; query: string }) {
  const toast = useToast()
  const [kinds, setKinds] = useState<TimelineKind[]>(['session', 'palette', 'version'])
  const [showAuto, setShowAuto] = useState(true)
  const all = projectTimeline(projectId)
  const q = query.toLowerCase()
  const items = all.filter((x) => kinds.includes(x.kind) && (showAuto || !x.auto) && (!q || `${x.title} ${x.detail} ${x.colors.join(' ')}`.toLowerCase().includes(q)))
  const toggle = (k: TimelineKind) => setKinds((ks) => (ks.includes(k) ? (ks.length > 1 ? ks.filter((x) => x !== k) : ks) : [...ks, k]))

  const restore = (id: string) => {
    const v = getVersions().find((x) => x.id === id)
    const current = getSystem()
    if (!v) return
    if (!confirm(`Restore “${v.label}”? The current design system is saved as a version first, so you can switch back.`)) return
    if (current) saveVersion(current, `Before restoring “${v.label}”`)
    setSystem(structuredClone(v.system))
    toast(`Restored “${v.label}”`)
  }

  if (!all.length)
    return (
      <EmptyState icon={<Icon name="history" />} title="Nothing saved in this project yet">
        Saved palettes, sessions and design-system versions appear here, newest first. Versions are kept automatically while you edit the design system.
      </EmptyState>
    )

  return (
    <div className="timeline flex flex-col gap-5">
      <ActivityBar items={all} />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Show">
        {(Object.keys(KIND) as TimelineKind[]).map((k) => {
          const on = kinds.includes(k)
          return (
            <button
              key={k}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(k)}
              className={cx(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors',
                on ? 'border-brand-200 bg-brand-50 text-brand-800 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300' : 'border-gray-300 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-900',
              )}
            >
              <Icon name={KIND[k].icon} size={14} /> {KIND[k].label}s
              <span className="tabular-nums opacity-70">{all.filter((x) => x.kind === k).length}</span>
            </button>
          )
        })}
        <label className="ml-auto inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <input type="checkbox" checked={showAuto} onChange={(e) => setShowAuto(e.target.checked)} /> Automatic versions
        </label>
      </div>

      {items.length === 0 && <p className="m-0 text-sm text-gray-500">Nothing matches.</p>}

      {groupByDay(items).map((g) => (
        <section key={g.label} className="tl-day flex flex-col gap-2" aria-label={g.label}>
          <h2 className="m-0 text-xs font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">{g.label}</h2>
          <Card className="divide-y divide-gray-200 p-0 dark:divide-gray-800">
            {g.items.map((it) => {
              const k = KIND[it.kind]
              const session = it.kind === 'session' ? getSessions().find((s) => s.id === it.id) : undefined
              return (
                <div key={it.key} className="tl-item flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
                  <span className="grid size-8 flex-none place-items-center rounded-md bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    <Icon name={k.icon} size={16} />
                  </span>
                  <div className="min-w-0 flex-1 basis-48">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-medium text-gray-900 dark:text-gray-50">{it.title}</span>
                      <Badge variant={k.badge}>{it.auto ? 'Auto' : k.label}</Badge>
                    </div>
                    <div className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {time(it.at)} · {it.detail}
                    </div>
                  </div>
                  <div className="flex h-6 w-28 flex-none overflow-hidden rounded ring-1 ring-black/5 sm:w-36" aria-hidden="true">
                    {it.colors.slice(0, 10).map((h, i) => (
                      <span key={i} className="flex-1" style={{ background: h }} />
                    ))}
                  </div>
                  <div className="flex flex-none gap-2">
                    {it.kind === 'session' && session && (
                      <Button variant="secondary" className="py-1" onClick={() => onLoadSession(session)}>
                        Open
                      </Button>
                    )}
                    {it.kind === 'palette' && (
                      <Button asChild variant="secondary" className="py-1">
                        <Link to={`/generate/${paletteSlug(it.colors)}`}>Open</Link>
                      </Button>
                    )}
                    {it.kind === 'version' && (
                      <Button variant="secondary" className="py-1" onClick={() => restore(it.id)}>
                        Restore
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </Card>
        </section>
      ))}
    </div>
  )
}
