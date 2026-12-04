import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { HandoffModal, ProjectModal, statusLabel, useSwitchProject } from '../components/projects/ProjectsUI'
import { ClientReviewModal } from '../components/projects/ClientReview'
import { useSync } from '../state/SyncContext'
import { EmptyState, PageHeader, PageTabs } from '../components/shell/Page'
import { Badge } from '../components/tremor/Badge'
import { Button } from '../components/tremor/Button'
import { Card } from '../components/tremor/Card'
import { useToast } from '../components/ui'
import { deleteProject, duplicateProject, getActiveProjectId, getProjectList, projectGenerator, projectSystem, STATUSES, updateProject, type Project, type ProjectStatus } from '../lib/projects'
import { getPalettes, getSessions, useStorageVersion } from '../lib/storage'
import { ROLE_KEYS } from '../lib/system'
import { useGenerator } from '../state/GeneratorContext'

function colorsOf(p: Project, gen: ReturnType<typeof useGenerator>) {
  const sys = projectSystem(p, gen.snapshot())
  if (sys) return ROLE_KEYS.slice(0, 4).map((r) => sys.roles[r].hex)
  return projectGenerator(p, gen.snapshot())?.present.map((s) => s.hex) ?? []
}

export default function ProjectsPage() {
  useStorageVersion()
  const gen = useGenerator()
  const toast = useToast()
  const navigate = useNavigate()
  const switchTo = useSwitchProject()
  const [view, setView] = useState<'active' | 'archived'>('active')
  const [params, setParams] = useSearchParams()
  const [editing, setEditingState] = useState<Project | null | 'new'>(() => (params.get('new') ? 'new' : null))
  const setEditing = (p: Project | null | 'new') => {
    setEditingState(p)
    if (!p && params.get('new')) setParams({}, { replace: true })
  }
  const [handoff, setHandoff] = useState<Project | null>(null)
  const [review, setReview] = useState<Project | null>(null)
  const sync = useSync()
  const activeId = getActiveProjectId()
  const all = getProjectList()
  const list = all.filter((p) => (view === 'archived' ? p.archived : !p.archived)).sort((a, b) => (a.id === activeId ? -1 : b.id === activeId ? 1 : b.updatedAt - a.updatedAt))
  const palettes = getPalettes()
  const sessions = getSessions()

  return (
    <div className="page projects-page">
      <PageHeader
        title="Projects"
        description="One project per client: its own design system, palettes, sessions and Divi settings. Switch projects at the top of the sidebar."
        actions={
          <Button className="gap-1.5" onClick={() => setEditing('new')}>
            <Icon name="plus" size={16} /> New project
          </Button>
        }
      />

      <PageTabs
        label="Show"
        value={view}
        onChange={setView}
        items={[
          { id: 'active', label: 'Current', count: all.filter((p) => !p.archived).length },
          { id: 'archived', label: 'Archived', count: all.filter((p) => p.archived).length },
        ]}
      />

      {list.length === 0 && (
        <EmptyState icon={<Icon name={view === 'archived' ? 'archive' : 'folder'} />} title={view === 'archived' ? 'No archived projects' : 'No projects yet'}>
          {view === 'archived' ? 'Archived projects are kept here until you restore or delete them.' : 'Create a project for each client.'}
        </EmptyState>
      )}

      <div className="card-grid project-grid">
        {list.map((p) => {
          const colors = colorsOf(p, gen)
          const isActive = p.id === activeId
          const hasSystem = !!projectSystem(p, gen.snapshot())
          return (
            <Card key={p.id} className={`project-card flex flex-col overflow-hidden p-0 ${isActive ? 'active ring-2 ring-brand-500' : ''}`}>
              <div className="palette-card-swatches">{colors.length ? colors.map((h, i) => <span key={i} style={{ background: h }} />) : <span className="no-colours">No colours yet</span>}</div>
              <div className="project-body">
                <div className="row space-between">
                  <h3 className="m-0 text-base font-semibold text-gray-900 dark:text-gray-50">{p.name}</h3>
                  {isActive && <Badge>Open</Badge>}
                </div>
                <div className="muted small">
                  {p.client || 'No client set'}
                  {p.website && <> · {p.website.replace(/^https?:\/\//, '')}</>}
                </div>
                <div className="row wrap small">
                  <select
                    value={p.status}
                    onChange={(e) => updateProject(p.id, { status: e.target.value as ProjectStatus })}
                    aria-label={`Status of ${p.name}`}
                    className={`status-select s-${p.status}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <span className="muted">
                    {palettes.filter((x) => x.projectId === p.id).length} palettes · {sessions.filter((x) => x.projectId === p.id).length} sessions ·{' '}
                    {hasSystem ? 'design system ✓' : 'no design system'}
                  </span>
                </div>
                <div className="muted small">Updated {new Date(p.updatedAt).toLocaleDateString()}</div>
                <div className="row wrap project-actions">
                  {!isActive && (
                    <Button className="py-1" onClick={() => switchTo(p.id)}>
                      Open
                    </Button>
                  )}
                  {isActive && (
                    <Button className="py-1" onClick={() => navigate('/system')}>
                      Design system
                    </Button>
                  )}
                  <Button variant="secondary" className="gap-1.5 py-1" onClick={() => setHandoff(p)} title="Download the client handoff package">
                    <Icon name="download" size={14} /> Handoff ZIP
                  </Button>
                  {sync.available && (
                    <Button variant="secondary" className="gap-1.5 py-1" onClick={() => setReview(p)} title="Private link for client comments and approval">
                      <Icon name="share" size={14} /> Client review
                    </Button>
                  )}
                  <button className="icon-btn" onClick={() => setEditing(p)} title="Edit details" aria-label={`Edit ${p.name}`}>
                    <Icon name="edit" size={16} />
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      const c = duplicateProject(p.id, gen.snapshot())
                      if (c) toast(`Created “${c.name}”`)
                    }}
                    title="Duplicate"
                    aria-label={`Duplicate ${p.name}`}
                  >
                    <Icon name="copy" size={16} />
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      if (isActive && !p.archived) return toast('Open another project before archiving this one')
                      updateProject(p.id, { archived: !p.archived })
                    }}
                    title={p.archived ? 'Restore' : 'Archive'}
                    aria-label={p.archived ? `Restore ${p.name}` : `Archive ${p.name}`}
                  >
                    <Icon name={p.archived ? 'upload' : 'archive'} size={16} />
                  </button>
                  <button
                    className="icon-btn danger"
                    disabled={isActive}
                    onClick={() => {
                      if (!confirm(`Delete “${p.name}”? Its palettes and sessions stay in the Library without a project.`)) return
                      deleteProject(p.id)
                      toast('Project deleted')
                    }}
                    title={isActive ? 'Open another project before deleting this one' : 'Delete'}
                    aria-label={`Delete ${p.name}`}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {editing && <ProjectModal project={editing === 'new' ? undefined : editing} onClose={() => setEditing(null)} />}
      {handoff && <HandoffModal project={handoff} onClose={() => setHandoff(null)} />}
      {review && <ClientReviewModal project={review} onClose={() => setReview(null)} />}
      <p className="m-0 text-xs text-gray-500 dark:text-gray-400">
        Status: {STATUSES.map((s) => statusLabel(s.id)).join(' → ')}. Downloading a handoff package moves Draft and In progress projects to “Ready for handoff”.
      </p>
    </div>
  )
}
