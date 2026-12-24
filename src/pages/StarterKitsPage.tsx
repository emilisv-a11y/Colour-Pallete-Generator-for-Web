import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutPreview } from '../components/divi/LayoutPreview'
import { SectionPreview } from '../components/divi/LayoutsDark'
import { Icon } from '../components/Icon'
import { useSwitchProject } from '../components/projects/ProjectsUI'
import { PageHeader, PageTabs } from '../components/shell/Page'
import { Button } from '../components/tremor/Button'
import { Card } from '../components/tremor/Card'
import { useToast } from '../components/ui'
import { KIT_GROUPS, type KitGroup, type StarterKit } from '../data/starterKits'
import { LAYOUTS, type SectionSpec } from '../lib/diviLayouts'
import { fontStack, loadFonts } from '../lib/fonts'
import { loadLibrary } from '../lib/googleFonts'
import { newProject } from '../lib/projects'
import { kitProjectData, kitSystem, STARTER_KITS } from '../lib/starterKits'
import { typeOf } from '../lib/system'
import { headingWeightOf } from '../lib/typography'

function KitCard({ kit, onUse }: { kit: StarterKit; onUse: (k: StarterKit) => void }) {
  const sys = useMemo(() => kitSystem(kit), [kit])
  const [open, setOpen] = useState(false)
  const hero = LAYOUTS.find((l) => l.id === (kit.site ? kit.layouts[0] : 'hero'))!
  const spec: SectionSpec = kit.site
    ? hero
    : { ...hero, rows: [{ ...hero.rows[0], cols: [{ ...hero.rows[0].cols[0], items: [{ type: 'heading', level: 1, text: kit.name }, { type: 'text', html: `<p>${kit.for}</p>` }, { type: 'button', text: 'Book now', variant: 'light' }] }] }] }
  return (
    <Card className="kit-card flex flex-col overflow-hidden p-0">
      <div className="lp-stage kit-stage">
        <SectionPreview spec={spec} sys={sys} />
      </div>
      <div className="kit-body">
        <div className="kit-swatches">
          {kit.palette.map((h) => (
            <span key={h} style={{ background: h }} title={h} />
          ))}
        </div>
        <strong>{kit.name}</strong>
        <span className="muted small">{kit.for}</span>
        <span className="small">
          <span style={{ fontFamily: fontStack(kit.fonts.heading, sys.fonts.meta), fontWeight: headingWeightOf(typeOf(sys)) }}>{kit.fonts.heading}</span> +{' '}
          <span style={{ fontFamily: fontStack(kit.fonts.body, sys.fonts.meta) }}>{kit.fonts.body}</span> · radius {kit.radius}px
        </span>
        <details>
          <summary className="small">Tips for this kit</summary>
          <ul className="small kit-tips">
            {kit.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
        <Button variant="secondary" className="mt-auto gap-1.5" onClick={() => setOpen(true)}>
          <Icon name="eye" size={16} /> Preview {kit.site ? 'the home page' : 'its sections'}
        </Button>
        <Button className="gap-1.5" onClick={() => onUse(kit)}>
          <Icon name="plus" size={16} /> Start a project with this kit
        </Button>
      </div>
      {open && <LayoutPreview sys={sys} ids={kit.site ? [kit.site.header, ...kit.layouts, kit.site.footer] : kit.layouts} title={`${kit.name} kit`} onClose={() => setOpen(false)} />}
    </Card>
  )
}

export default function StarterKitsPage() {
  const toast = useToast()
  const navigate = useNavigate()
  const switchTo = useSwitchProject()
  const [group, setGroup] = useState<KitGroup | 'all'>('all')
  const [, setReady] = useState(0)
  useEffect(() => {
    loadFonts([...new Set(STARTER_KITS.flatMap((k) => [k.fonts.heading, k.fonts.body]))])
    loadLibrary()
      .then(() => setReady((r) => r + 1))
      .catch(() => {})
  }, [])
  const kits = STARTER_KITS.filter((k) => group === 'all' || k.group === group)

  const use = (kit: StarterKit) => {
    const name = prompt('Name for the new project (e.g. the client’s name)', kit.name)
    if (name === null) return
    const p = newProject({ name: name.trim() || kit.name, notes: `Started from the “${kit.name}” starter kit.`, status: 'draft' }, kitProjectData(kit, name.trim() || kit.name))
    switchTo(p.id, true)
    toast(`Created “${p.name}” from the ${kit.name} kit`)
    navigate('/system')
  }

  return (
    <div className="page starter-page">
      <PageHeader
        title="Starter kits"
        description="A hand-picked palette, font pairing, shape and section plan for common client types. Pick one to start a new project, then make it your client's own in the Design system."
      />
      <PageTabs<KitGroup | 'all'>
        label="Industry"
        value={group}
        onChange={setGroup}
        items={[{ id: 'all', label: 'All', count: STARTER_KITS.length }, ...KIT_GROUPS.map((g) => ({ id: g.id, label: g.label, count: STARTER_KITS.filter((k) => k.group === g.id).length }))]}
      />
      <div className="kit-grid">
        {kits.map((k) => (
          <KitCard key={k.id} kit={k} onUse={use} />
        ))}
      </div>
      <p className="muted small">
        Every font supports Lithuanian letters (Latin Extended). Colours are checked for readable text in light and dark mode once the project is created (Design system → Accessibility).
      </p>
    </div>
  )
}
