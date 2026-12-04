/* Project home (Overview): guided first steps + summary cards for the active project. */

import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { ActivityBar } from '../components/library/Timeline'
import { HandoffModal, ProjectModal, statusLabel } from '../components/projects/ProjectsUI'
import { PageHeader } from '../components/shell/Page'
import { Badge } from '../components/tremor/Badge'
import { Button } from '../components/tremor/Button'
import { Card } from '../components/tremor/Card'
import { ProgressBar } from '../components/tremor/ProgressBar'
import { ProgressCircle } from '../components/tremor/ProgressCircle'
import { cx } from '../components/tremor/utils'
import { fontStack, loadFonts } from '../lib/fonts'
import { a11yResults, contrastByArea, firstSteps, getProgress, type Step } from '../lib/projectHome'
import { getActiveProject } from '../lib/projects'
import { getPalettes, getSessions, getSystem, read, useStorageVersion } from '../lib/storage'
import { ROLE_INFO, ROLE_KEYS } from '../lib/system'
import { projectTimeline } from '../lib/timeline'
import { useGenerator } from '../state/GeneratorContext'

const date = (t?: number) => (t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : null)
const DIVI_STEPS = 8 // items in the Divi page checklist

function CardTitle({ children, to, link }: { children: React.ReactNode; to?: string; link?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="m-0 text-sm font-semibold text-gray-900 dark:text-gray-50">{children}</h2>
      {to && (
        <Link to={to} className="text-sm font-medium text-brand-700 no-underline hover:underline dark:text-brand-400">
          {link ?? 'Open'} →
        </Link>
      )}
    </div>
  )
}

function StepRow({ step, n, current, onAction }: { step: Step; n: number; current: boolean; onAction: (s: Step) => void }) {
  return (
    <li className={cx('home-step flex flex-wrap items-start gap-x-4 gap-y-2 py-3', current && '-mx-3 rounded-lg bg-brand-50 px-3 dark:bg-brand-950/60')} data-done={step.done}>
      <span
        className={cx(
          'grid size-7 flex-none place-items-center rounded-full text-sm font-semibold',
          step.done ? 'bg-emerald-600 text-white' : current ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
        )}
        aria-hidden="true"
      >
        {step.done ? <Icon name="check" size={15} /> : n}
      </span>
      <div className="min-w-0 flex-1 basis-56">
        <div className={cx('text-sm font-medium', step.done ? 'text-gray-500 line-through decoration-gray-300 dark:text-gray-400' : 'text-gray-900 dark:text-gray-50')}>
          {step.title}
          <span className="sr-only">{step.done ? ' (done)' : ''}</span>
        </div>
        <p className="m-0 text-sm text-gray-500 dark:text-gray-400">{step.body}</p>
      </div>
      {!step.done && (
        <Button variant={current ? 'primary' : 'secondary'} className="flex-none py-1.5" onClick={() => onAction(step)}>
          {step.action}
        </Button>
      )}
    </li>
  )
}

export default function HomePage() {
  useStorageVersion()
  const navigate = useNavigate()
  const gen = useGenerator()
  const project = getActiveProject()
  const sys = getSystem()
  const [editing, setEditing] = useState(false)
  const [handoff, setHandoff] = useState(false)
  const [showDone, setShowDone] = useState(false)

  useEffect(() => {
    if (sys) loadFonts([sys.fonts.heading, sys.fonts.body], sys.fonts.meta)
  }, [sys?.fonts.heading, sys?.fonts.body]) // eslint-disable-line react-hooks/exhaustive-deps

  const pid = project?.id ?? null
  const saves = getSessions().filter((s) => s.projectId === pid).length + getPalettes().filter((p) => p.projectId === pid).length
  const progress = getProgress()
  const steps = firstSteps({ system: sys, saves, progress, status: project?.status ?? 'draft' })
  const done = steps.filter((s) => s.done).length
  const current = steps.find((s) => !s.done)
  const a11y = a11yResults(sys)
  const passPct = a11y.total ? Math.round(((a11y.total - a11y.fails) / a11y.total) * 100) : 0
  const timeline = projectTimeline(pid)
  const checklist = Object.values(read<Record<string, boolean>>('d5wt:diviChecklist', {})).filter(Boolean).length
  const diviSource = read<unknown>('d5wt:diviSource', null)
  const colours = sys ? ROLE_KEYS.map((k) => ({ name: ROLE_INFO[k].label, hex: sys.roles[k].hex })) : gen.state.present.map((s) => ({ name: '', hex: s.hex }))

  const act = (s: Step) => {
    if (s.id === 'handoff') return setHandoff(true)
    if (s.id === 'a11y') {
      try {
        localStorage.setItem('d5wt:systemTab', 'a11y')
      } catch {
        /* ignore */
      }
    }
    navigate(s.to)
  }

  return (
    <div className="page home-page">
      {editing && project && <ProjectModal project={project} onClose={() => setEditing(false)} />}
      {handoff && project && <HandoffModal project={project} onClose={() => setHandoff(false)} />}

      <PageHeader
        title={project?.name ?? 'Overview'}
        description={
          project && (
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Badge variant={project.status === 'done' ? 'success' : project.status === 'handoff' ? 'warning' : 'neutral'}>{statusLabel(project.status)}</Badge>
              {project.client && <span>{project.client}</span>}
              {project.website && (
                <a href={/^https?:/.test(project.website) ? project.website : `https://${project.website}`} target="_blank" rel="noreferrer" className="text-brand-700 dark:text-brand-400">
                  {project.website.replace(/^https?:\/\//, '')}
                </a>
              )}
              <span>Updated {date(project.updatedAt)}</span>
            </span>
          )
        }
        actions={
          project && (
            <>
              <Button variant="secondary" className="gap-1.5" onClick={() => setEditing(true)}>
                <Icon name="edit" size={16} /> Edit details
              </Button>
              <Button variant="secondary" className="gap-1.5" onClick={() => setHandoff(true)} disabled={!sys}>
                <Icon name="archive" size={16} /> Handoff ZIP
              </Button>
            </>
          )
        }
      />

      {/* Guided first steps */}
      <Card className="home-steps flex flex-col gap-3 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="min-w-0 flex-1 basis-64">
            <h2 className="m-0 text-base font-semibold text-gray-900 dark:text-gray-50">{current ? 'Next steps for this project' : 'All steps done'}</h2>
            <p className="m-0 text-sm text-gray-500 dark:text-gray-400">
              {current ? `Palette → design system → Divi. ${done} of ${steps.length} done.` : 'Nice work. Everything from palette to handoff is ticked off.'}
            </p>
          </div>
          <ProgressBar value={(done / steps.length) * 100} className="w-full max-w-60" />
        </div>
        {current || showDone ? (
          <ol className="m-0 list-none divide-y divide-gray-100 p-0 dark:divide-gray-800">
            {steps.map((s, i) => (
              <StepRow key={s.id} step={s} n={i + 1} current={s === current} onAction={act} />
            ))}
          </ol>
        ) : (
          <button type="button" className="self-start text-sm font-medium text-brand-700 dark:text-brand-400" onClick={() => setShowDone(true)}>
            Show the steps
          </button>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {/* Colours */}
        <Card className="home-colours flex flex-col gap-4 p-4 sm:p-5">
          <CardTitle to={sys ? '/system' : '/generate'} link={sys ? 'Design system' : 'Generator'}>
            {sys ? 'Brand colours' : 'Working palette'}
          </CardTitle>
          <div className="flex h-16 overflow-hidden rounded-md ring-1 ring-black/5">
            {colours.slice(0, 8).map((c, i) => (
              <span key={i} className="flex-1" style={{ background: c.hex }} title={`${c.name} ${c.hex.toUpperCase()}`} />
            ))}
          </div>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-1.5 p-0 text-sm">
            {colours.slice(0, 8).map((c, i) => (
              <li key={i} className="flex min-w-0 items-center gap-2">
                <span className="size-3.5 flex-none rounded-sm ring-1 ring-black/10" style={{ background: c.hex }} />
                <span className="truncate text-gray-700 dark:text-gray-300">{c.name || `Colour ${i + 1}`}</span>
                <code className="ml-auto text-xs text-gray-500">{c.hex.toUpperCase()}</code>
              </li>
            ))}
          </ul>
        </Card>

        {/* Fonts */}
        <Card className="home-fonts flex flex-col gap-4 p-4 sm:p-5">
          <CardTitle to="/system" link="Type">
            Fonts
          </CardTitle>
          {sys ? (
            <div className="flex flex-col gap-3">
              <div>
                <div className="text-3xl leading-tight font-semibold text-gray-900 dark:text-gray-50" style={{ fontFamily: fontStack(sys.fonts.heading, sys.fonts.meta) }}>
                  Ąžuolas Aa
                </div>
                <div className="text-xs text-gray-500">Headings · {sys.fonts.heading}</div>
              </div>
              <div>
                <p className="m-0 text-sm text-gray-700 dark:text-gray-300" style={{ fontFamily: fontStack(sys.fonts.body, sys.fonts.meta) }}>
                  Body text for paragraphs, buttons and forms: ąčęėįšųūž.
                </p>
                <div className="text-xs text-gray-500">Body · {sys.fonts.body}</div>
              </div>
            </div>
          ) : (
            <p className="m-0 text-sm text-gray-500">Fonts are chosen in the design system.</p>
          )}
        </Card>

        {/* Accessibility */}
        <Card className="home-a11y flex flex-col gap-4 p-4 sm:p-5">
          <CardTitle to={sys ? '/system' : undefined} link="Accessibility">
            Accessibility
          </CardTitle>
          {sys ? (
            <>
              <div className="flex items-center gap-4">
                <ProgressCircle value={passPct} radius={30} strokeWidth={6} variant={a11y.fails ? 'warning' : 'success'}>
                  <span className="text-sm font-semibold text-gray-900 tabular-nums dark:text-gray-50">{passPct}%</span>
                </ProgressCircle>
                <div className="text-sm">
                  <div className="font-medium text-gray-900 dark:text-gray-50">{a11y.fails ? `${a11y.fails} pair${a11y.fails > 1 ? 's' : ''} to fix` : 'All pairs pass WCAG AA'}</div>
                  <div className="text-gray-500 dark:text-gray-400">
                    {a11y.total - a11y.fails} of {a11y.total} checks, light + dark
                  </div>
                </div>
              </div>
              <ul className="home-areas m-0 flex list-none flex-col gap-2.5 p-0" aria-label="Contrast by area">
                {contrastByArea(sys).map((a) => (
                  <li key={a.name} className="flex flex-col gap-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700 dark:text-gray-300">{a.name}</span>
                      <span className="text-gray-500 tabular-nums">
                        {a.pass}/{a.total}
                      </span>
                    </div>
                    <ProgressBar value={a.value} variant={a.value === 100 ? 'success' : a.value >= 75 ? 'warning' : 'error'} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="m-0 text-sm text-gray-500">Contrast is checked once the design system exists.</p>
          )}
        </Card>

        {/* Divi */}
        <Card className="home-divi flex flex-col gap-4 p-4 sm:p-5">
          <CardTitle to="/divi" link="Divi 5">
            Divi 5
          </CardTitle>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm">
            {[
              { label: 'Site export uploaded', value: diviSource ? 'Yes' : 'No', ok: !!diviSource },
              { label: 'Starter pack', value: date(progress.starterPack) ?? 'Not downloaded', ok: !!progress.starterPack },
              { label: 'Import file', value: date(progress.diviImport) ?? 'Not downloaded', ok: !!progress.diviImport },
            ].map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-3">
                <span className="text-gray-700 dark:text-gray-300">{r.label}</span>
                <span className={cx('text-right', r.ok ? 'font-medium text-gray-900 dark:text-gray-50' : 'text-gray-500')}>{r.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700 dark:text-gray-300">Setup checklist</span>
              <span className="text-gray-500 tabular-nums">
                {checklist} / {DIVI_STEPS}
              </span>
            </div>
            <ProgressBar value={(checklist / DIVI_STEPS) * 100} />
          </div>
        </Card>

        {/* Saves */}
        <div className="home-saves flex flex-col gap-4 md:col-span-2 xl:col-span-2">
          <ActivityBar items={timeline} />
          <Card className="flex flex-col gap-3 p-4 sm:p-5">
            <CardTitle to="/library" link="Timeline">
              Latest saves
            </CardTitle>
            {timeline.length === 0 ? (
              <p className="m-0 text-sm text-gray-500">Nothing saved yet. Save a palette or a session in the generator.</p>
            ) : (
              <ul className="m-0 flex list-none flex-col divide-y divide-gray-100 p-0 dark:divide-gray-800">
                {timeline.slice(0, 4).map((it) => (
                  <li key={it.key} className="flex items-center gap-3 py-2">
                    <div className="flex h-5 w-20 flex-none overflow-hidden rounded ring-1 ring-black/5" aria-hidden="true">
                      {it.colors.slice(0, 8).map((h, i) => (
                        <span key={i} className="flex-1" style={{ background: h }} />
                      ))}
                    </div>
                    <span className="min-w-0 flex-1 truncate text-sm text-gray-900 dark:text-gray-50">{it.title}</span>
                    <span className="flex-none text-xs text-gray-500">{new Date(it.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {/* Notes */}
        {project?.notes && (
          <Card className="home-notes flex flex-col gap-2 p-4 sm:p-5 md:col-span-2 xl:col-span-3">
            <CardTitle>Notes</CardTitle>
            <p className="m-0 text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300">{project.notes}</p>
          </Card>
        )}
      </div>
    </div>
  )
}
