import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Timeline } from '../components/library/Timeline'
import { EmptyState, PageHeader, PageTabs } from '../components/shell/Page'
import { Button } from '../components/tremor/Button'
import { Input } from '../components/tremor/Input'
import { SelectNative } from '../components/tremor/SelectNative'
import { MiniPalette } from '../components/generator/Panels'
import { useCopy, useToast } from '../components/ui'
import { downloadText, paletteSlug } from '../lib/exports'
import { readableOn } from '../lib/color'
import { useColorNames } from '../lib/names'
import {
  deletePalette,
  deleteSession,
  getActiveSessionId,
  getPalettes,
  getPaletteGroups,
  getSavedColors,
  getSessions,
  toggleSavedColor,
  importBackup,
  makeBackup,
  savePalette,
  saveSession,
  setSystem,
  useStorageVersion,
  type SavedPalette,
  type Session,
} from '../lib/storage'
import { useGenerator } from '../state/GeneratorContext'
import { getActiveProject, getActiveProjectId, getProjectList, syncActive } from '../lib/projects'
import { useSwitchProject } from '../components/projects/ProjectsUI'

export default function LibraryPage() {
  useStorageVersion()
  const navigate = useNavigate()
  const toast = useToast()
  const copy = useCopy()
  const gen = useGenerator()
  const switchTo = useSwitchProject()
  const [tab, setTab] = useState<'timeline' | 'palettes' | 'colors' | 'sessions'>('timeline')
  const [project, setProject] = useState('')
  const [scope, setScope] = useState<'project' | 'all'>('project')
  const currentProject = getActiveProject()
  const inScope = (x: { projectId?: string }) => scope === 'all' || x.projectId === getActiveProjectId()
  const [q, setQ] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const palettes = getPalettes().filter((p) => inScope(p) && (!project || p.project === project) && (!q || `${p.name} ${p.project} ${p.colors.join(' ')}`.toLowerCase().includes(q.toLowerCase())))
  const sessions = getSessions().filter((s) => inScope(s) && (!q || `${s.name} ${s.notes}`.toLowerCase().includes(q.toLowerCase())))
  const projects = getPaletteGroups()
  const activeId = getActiveSessionId()
  const { name: colorName } = useColorNames()
  const savedColors = getSavedColors().filter((c) => !q || `${c.hex} ${colorName(c.hex)}`.toLowerCase().includes(q.toLowerCase()))

  const loadSession = (s: Session) => {
    // a session from another project opens in that project, so each project keeps its own work
    const owner = s.projectId && s.projectId !== getActiveProjectId() ? getProjectList().find((p) => p.id === s.projectId) : undefined
    if (owner) {
      if (!confirm(`“${s.name}” belongs to the project “${owner.name}”. Switch to that project and load it? Your current project's work is kept.`)) return
      switchTo(owner.id, true)
    } else if (s.id !== activeId && !confirm(`Load “${s.name}”? Your current working palette and history will be replaced.`)) return
    gen.loadSnapshot(s.generator)
    if (s.extra?.system) setSystem(s.extra.system as never)
    saveSession({ ...s })
    navigate(`/generate/${paletteSlug(s.generator.present.map((x) => x.hex))}`)
  }

  const rename = (p: SavedPalette) => {
    const name = prompt('Palette name', p.name)
    if (name === null) return
    const proj = prompt('Group (leave empty for none)', p.project)
    savePalette({ ...p, name: name.trim() || p.name, project: (proj ?? p.project).trim() })
  }

  return (
    <div className="page library-page">
      <PageHeader
        title="Library"
        description={
          currentProject
            ? `Saves for ${currentProject.name}. Everything is stored in this browser (and synced when you're signed in); download a backup to move it.`
            : 'Everything is stored in this browser. Download a backup to move it to another computer.'
        }
        actions={
          <>
            <Button
              variant="secondary"
              className="gap-1.5"
              onClick={() => (syncActive(gen.snapshot()), downloadText(JSON.stringify(makeBackup(), null, 2), `d5-webtool-backup-${new Date().toISOString().slice(0, 10)}.json`, 'application/json'))}
            >
              <Icon name="download" size={16} /> Download backup
            </Button>
            <Button variant="secondary" className="gap-1.5" onClick={() => fileRef.current?.click()}>
              <Icon name="upload" size={16} /> Import backup
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0]
                if (!f) return
                try {
                  const r = importBackup(await f.text())
                  toast(`Imported ${r.palettes} palette(s), ${r.sessions} session(s) and saved colours`)
                } catch (err) {
                  alert((err as Error).message)
                }
                e.target.value = ''
              }}
            />
          </>
        }
      />

      <div className="flex flex-col gap-4">
        <PageTabs
          label="Library section"
          value={tab}
          onChange={setTab}
          items={[
            { id: 'timeline', label: 'Timeline' },
            { id: 'palettes', label: 'Palettes', count: getPalettes().filter(inScope).length },
            { id: 'colors', label: 'Colours', count: getSavedColors().length },
            { id: 'sessions', label: 'Sessions', count: getSessions().filter(inScope).length },
          ]}
        />
        <div className="library-controls flex flex-wrap items-center gap-2">
          <Input type="search" className="min-w-0 flex-1 basis-60" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, group or hex" aria-label="Search library" />
          {tab !== 'colors' && tab !== 'timeline' && (
            <SelectNative className="w-auto" value={scope} onChange={(e) => setScope(e.target.value as 'project' | 'all')} aria-label="Which project">
              <option value="project">{currentProject ? `Project: ${currentProject.name}` : 'This project'}</option>
              <option value="all">All projects</option>
            </SelectNative>
          )}
          {tab === 'palettes' && projects.length > 0 && (
            <SelectNative className="w-auto" value={project} onChange={(e) => setProject(e.target.value)} aria-label="Filter by group">
              <option value="">All groups</option>
              {projects.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </SelectNative>
          )}
        </div>
      </div>

      {tab === 'timeline' && <Timeline projectId={getActiveProjectId()} onLoadSession={loadSession} query={q} />}

      {tab === 'palettes' && (
        <>
          {palettes.length === 0 && (
            <EmptyState
              icon={<Icon name="save" />}
              title="No saved palettes yet"
              action={
                <Button asChild>
                  <Link to="/generate">Open the generator</Link>
                </Button>
              }
            />
          )}
          <div className="card-grid">
            {palettes.map((p) => (
              <article key={p.id} className="palette-card">
                <Link to={`/generate/${paletteSlug(p.colors)}`} className="palette-card-swatches" title="Open in generator">
                  {p.colors.map((h, i) => (
                    <span key={i} style={{ background: h }} />
                  ))}
                </Link>
                <div className="palette-card-body">
                  <div className="grow">
                    <strong>{p.name}</strong>
                    <div className="muted small">
                      {p.project && <span className="tag">{p.project}</span>} {p.colors.length} colours
                    </div>
                  </div>
                  <button className="icon-btn" title="Copy hex codes" aria-label="Copy hex codes" onClick={() => copy(p.colors.join(', ').toUpperCase(), 'hex codes')}>
                    <Icon name="copy" size={16} />
                  </button>
                  <button className="icon-btn" title="Rename / move to project" aria-label="Rename" onClick={() => rename(p)}>
                    <Icon name="edit" size={16} />
                  </button>
                  <button className="icon-btn danger" title="Delete" aria-label="Delete palette" onClick={() => confirm(`Delete “${p.name}”?`) && deletePalette(p.id)}>
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === 'colors' && (
        <>
          {savedColors.length === 0 && (
            <EmptyState icon={<Icon name="heart" />} title="No saved colours yet">
              Use the heart on a generator swatch or on a colour's detail page.
            </EmptyState>
          )}
          {savedColors.length >= 2 && (
            <div className="row">
              <Button asChild variant="secondary" className="gap-1.5">
                <Link to={`/generate/${paletteSlug(savedColors.slice(0, 10).map((c) => c.hex))}`}>
                  <Icon name="wand" size={16} /> Open {Math.min(10, savedColors.length)} in generator
                </Link>
              </Button>
            </div>
          )}
          <div className="color-grid">
            {savedColors.map((c) => (
              <article key={c.hex} className="color-tile">
                <Link to={`/color/${c.hex.slice(1)}`} className="color-tile-swatch" style={{ background: c.hex, color: readableOn(c.hex) }}>
                  {c.hex.slice(1).toUpperCase()}
                </Link>
                <div className="row">
                  <span className="grow small">{colorName(c.hex)}</span>
                  <button className="icon-btn" onClick={() => copy(c.hex.toUpperCase())} aria-label={`Copy ${c.hex}`} title="Copy">
                    <Icon name="copy" size={14} />
                  </button>
                  <button className="icon-btn danger" onClick={() => toggleSavedColor(c.hex)} aria-label={`Remove ${c.hex}`} title="Remove">
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === 'sessions' && (
        <>
          {sessions.length === 0 && (
            <EmptyState icon={<Icon name="folder" />} title="No sessions yet">
              In the generator, use the Sessions button to save your whole working state.
            </EmptyState>
          )}
          <ul className="session-list">
            {sessions.map((s) => (
              <li key={s.id} className={s.id === activeId ? 'active' : ''}>
                <MiniPalette hexes={s.generator.present.map((x) => x.hex)} />
                <div className="grow">
                  <strong>{s.name}</strong> {s.id === activeId && <span className="tag">active</span>}
                  <div className="muted small">
                    Updated {new Date(s.updatedAt).toLocaleString()} · {s.generator.past.length} history steps
                    {s.notes && <> · {s.notes}</>}
                  </div>
                </div>
                <div className="row">
                  <Button className="gap-1.5 py-1" onClick={() => loadSession(s)}>
                    Load
                  </Button>
                  <button
                    className="icon-btn"
                    title="Rename"
                    aria-label={`Rename ${s.name}`}
                    onClick={() => {
                      const name = prompt('Session name', s.name)
                      if (name?.trim()) saveSession({ ...s, name: name.trim() }, { activate: false })
                    }}
                  >
                    <Icon name="edit" size={16} />
                  </button>
                  <button className="icon-btn danger" title="Delete" aria-label={`Delete ${s.name}`} onClick={() => confirm(`Delete session “${s.name}”?`) && deleteSession(s.id)}>
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
