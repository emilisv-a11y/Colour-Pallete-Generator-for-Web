/* Shared Tremor-style page pieces: header, underline tabs, empty state, stat card. */

import { useRef, type ReactNode } from 'react'
import { Card } from '../tremor/Card'
import { Tooltip } from '../tremor/Tooltip'
import { cx, focusRing } from '../tremor/utils'

export function PageHeader({ title, description, actions, children }: { title?: ReactNode; description?: ReactNode; actions?: ReactNode; children?: ReactNode }) {
  return (
    <header className="pg-head flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 flex-1">
        {title && <h1 className="m-0 text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl dark:text-gray-50">{title}</h1>}
        {children}
        {description && <p className="mt-1 mb-0 max-w-3xl text-sm text-gray-500 dark:text-gray-400">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  )
}

export type TabItem<T extends string> = { id: T; label: ReactNode; count?: number | string; tone?: 'default' | 'warn' | 'ok' }

/** Underline tabs (Tremor TabNavigation look) with arrow-key navigation; scrolls sideways on phones. */
export function PageTabs<T extends string>({ value, items, onChange, label, className, end }: { value: T; items: TabItem<T>[]; onChange: (v: T) => void; label: string; className?: string; end?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (dir: number) => {
    const i = items.findIndex((x) => x.id === value)
    const next = items[(i + dir + items.length) % items.length]
    onChange(next.id)
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>(`[data-tab="${next.id}"]`)?.focus())
  }
  return (
    <div className={cx('pg-tabs flex items-end gap-3 border-b border-gray-200 dark:border-gray-800', className)}>
      <div
        ref={ref}
        role="tablist"
        aria-label={label}
        className="-mb-px flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          e.preventDefault()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }}
      >
        {items.map((t) => {
          const on = t.id === value
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              data-tab={t.id}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(t.id)}
              className={cx(
                'flex shrink-0 items-center gap-1.5 border-b-2 px-3 pt-1 pb-2.5 text-sm font-medium whitespace-nowrap transition-colors',
                on
                  ? 'border-brand-600 text-brand-700 dark:border-brand-400 dark:text-brand-400'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-gray-600 dark:hover:text-gray-200',
                focusRing,
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span
                  className={cx(
                    'rounded-full px-1.5 py-px text-xs font-medium tabular-nums',
                    t.tone === 'warn'
                      ? 'bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                      : t.tone === 'ok'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400'
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300',
                  )}
                >
                  {t.count}
                </span>
              )}
            </button>
          )
        })}
      </div>
      {end && <div className="flex shrink-0 items-center pb-1.5">{end}</div>}
    </div>
  )
}

export function EmptyState({ icon, title, children, action }: { icon?: ReactNode; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="pg-empty flex flex-col items-center gap-3 rounded-lg border border-dashed border-gray-300 px-6 py-12 text-center dark:border-gray-700">
      {icon && <div className="grid size-10 place-items-center rounded-lg bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">{icon}</div>}
      <p className="m-0 text-sm font-medium text-gray-900 dark:text-gray-50">{title}</p>
      {children && <div className="max-w-md text-sm text-gray-500 dark:text-gray-400">{children}</div>}
      {action}
    </div>
  )
}

export function StatCard({ label, value, hint, tone, children }: { label: ReactNode; value: ReactNode; hint?: ReactNode; tone?: 'ok' | 'warn'; children?: ReactNode }) {
  return (
    <Card className="pg-stat flex flex-col gap-1 p-4">
      <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
      <span className={cx('text-2xl font-semibold tabular-nums', tone === 'warn' ? 'text-red-700 dark:text-red-400' : tone === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-900 dark:text-gray-50')}>{value}</span>
      {hint && <span className="text-xs text-gray-500 dark:text-gray-400">{hint}</span>}
      {children}
    </Card>
  )
}

/** Hover/focus label for an icon button (Tremor Tooltip). */
export function Tip({ label, children, side = 'bottom' }: { label: string; children: ReactNode; side?: 'top' | 'bottom' | 'left' | 'right' }) {
  return (
    <Tooltip content={label} side={side} showArrow={false} sideOffset={6} asChild className="z-50 text-xs">
      {children}
    </Tooltip>
  )
}
