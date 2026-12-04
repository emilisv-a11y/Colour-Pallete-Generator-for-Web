import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { PageHeader, PageTabs } from '../components/shell/Page'
import { Button } from '../components/tremor/Button'
import { SelectNative } from '../components/tremor/SelectNative'
import { Card } from '../components/tremor/Card'
import { MiniPalette } from '../components/generator/Panels'
import { AccessibilityTab } from '../components/system/AccessibilityTab'
import { PreviewTab } from '../components/system/PreviewTab'
import { RolesTab } from '../components/system/RolesTab'
import { ScalesTab, TokensTab } from '../components/system/ScalesTokensTabs'
import { TypeTab } from '../components/system/TypeTab'
import { EffectsTab } from '../components/system/EffectsTab'
import { VersionHistory } from '../components/system/VersionHistory'
import { useDesignSystem } from '../components/system/useDesignSystem'
import { CodeBlock, Segmented, useToast } from '../components/ui'
import { downloadText } from '../lib/exports'
import { loadFonts } from '../lib/fonts'
import { setSystem } from '../lib/storage'
import { buildTokens, checkPairs, systemFromPalette, type DesignSystem, type Mode } from '../lib/system'
import { exportTokens, TOKEN_FORMATS, type TokenFormat } from '../lib/tokens'
import { useGenerator } from '../state/GeneratorContext'

type Tab = 'roles' | 'scales' | 'tokens' | 'type' | 'effects' | 'a11y' | 'preview' | 'export'
const TAB_KEY = 'd5wt:systemTab'

function ExportTab({ sys }: { sys: DesignSystem }) {
  const [format, setFormat] = useState<TokenFormat>('css')
  const f = TOKEN_FORMATS.find((x) => x.id === format)!
  const code = exportTokens(sys, format)
  const slug =
    sys.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'design-system'
  return (
    <div className="stack">
      <div className="row wrap">
        <label className="field grow">
          <span className="field-label">Format</span>
          <SelectNative value={format} onChange={(e) => setFormat(e.target.value as TokenFormat)}>
            {TOKEN_FORMATS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </SelectNative>
        </label>
        <Button variant="secondary" className="gap-1.5" style={{ alignSelf: 'flex-end' }} onClick={() => downloadText(code, `${slug}-tokens.${f.ext}`)}>
          <Icon name="download" size={16} /> Download .{f.ext}
        </Button>
      </div>
      <p className="muted small" style={{ margin: 0 }}>
        {f.note}
      </p>
      <CodeBlock code={code} label={f.label} />
      <p className="muted small">
        Building with Divi 5? The <Link to="/divi">Divi 5 page</Link> turns this system into global colours, variables and presets.
      </p>
    </div>
  )
}

export default function SystemPage() {
  const { state } = useGenerator()
  const toast = useToast()
  const { sys, update } = useDesignSystem()
  const palette = state.present.map((s) => s.hex)
  // the command palette can open the history: via a flag (when navigating here) or an event (already here)
  const [history, setHistory] = useState(() => {
    try {
      const v = sessionStorage.getItem('d5wt:openHistory') === '1'
      sessionStorage.removeItem('d5wt:openHistory')
      return v
    } catch {
      return false
    }
  })
  useEffect(() => {
    const open = () => setHistory(true)
    window.addEventListener('d5wt:open-history', open)
    return () => window.removeEventListener('d5wt:open-history', open)
  }, [])
  const [tab, setTabState] = useState<Tab>(() => {
    try {
      return (localStorage.getItem(TAB_KEY) as Tab) || 'roles'
    } catch {
      return 'roles'
    }
  })
  const [mode, setMode] = useState<Mode>('light')
  const setTab = (t: Tab) => {
    setTabState(t)
    try {
      localStorage.setItem(TAB_KEY, t)
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    if (sys) loadFonts([sys.fonts.heading, sys.fonts.body], sys.fonts.meta)
  }, [sys?.fonts.heading, sys?.fonts.body]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!sys) {
    return (
      <div className="page system-page">
        <PageHeader
          title="Design system"
          description="Turn a palette into a complete, accessible colour system: roles, 50–950 scales, light and dark tokens, contrast checks, a live website preview and ready-to-use code."
        />
        <Card className="system-empty mx-auto flex w-full max-w-xl flex-col items-center gap-4 p-8 text-center">
          <MiniPalette hexes={palette} />
          <Button className="gap-1.5" onClick={() => setSystem(systemFromPalette(palette))}>
            <Icon name="wand" size={16} /> Create from current palette
          </Button>
          <p className="m-0 text-sm text-gray-500 dark:text-gray-400">
            Uses the palette that's open in the <Link to="/generate">generator</Link>. You can change every role afterwards.
          </p>
        </Card>
      </div>
    )
  }

  const fails = (['light', 'dark'] as Mode[]).reduce((n, m) => n + checkPairs(buildTokens(sys, m)).filter((r) => !r.pass).length, 0)
  const showMode = tab === 'a11y' || tab === 'preview' || tab === 'effects'

  return (
    <div className="page system-page">
      {history && <VersionHistory onClose={() => setHistory(false)} />}
      <PageHeader
        description="Saved automatically in this browser and included when you save a session."
        actions={
          <>
            <Button variant="secondary" className="gap-1.5" onClick={() => setHistory(true)}>
              <Icon name="history" size={16} /> History
            </Button>
            <Button
              variant="secondary"
              className="gap-1.5"
              onClick={() => {
                if (!confirm('Rebuild roles from the current generator palette? Fonts, typography and radius are kept; overrides are cleared.')) return
                const fresh = systemFromPalette(palette, sys.name)
                setSystem({ ...fresh, fonts: sys.fonts, radius: sys.radius, notes: sys.notes, type: sys.type })
                toast('Rebuilt from current palette')
              }}
            >
              <Icon name="wand" size={16} /> Rebuild from palette
            </Button>
            <Button asChild variant="primary" className="gap-1.5">
              <Link to="/brand-kit">
                <Icon name="layout" size={16} /> Brand kit
              </Link>
            </Button>
          </>
        }
      >
        <input
          className="system-name -ml-2 shadow-none w-full max-w-xl rounded-md border border-transparent bg-transparent px-2 py-0.5 text-xl font-semibold tracking-tight text-gray-900 hover:border-gray-300 focus:border-brand-500 sm:text-2xl dark:text-gray-50 dark:hover:border-gray-700"
          value={sys.name}
          onChange={(e) => update((s) => void (s.name = e.target.value))}
          aria-label="Design system name"
        />
      </PageHeader>

      <PageTabs
        label="Section"
        value={tab}
        onChange={setTab}
        className="system-tabs"
        items={[
          { id: 'roles', label: 'Roles' },
          { id: 'scales', label: 'Scales' },
          { id: 'tokens', label: 'Tokens' },
          { id: 'type', label: 'Type' },
          { id: 'effects', label: 'Shape & motion' },
          { id: 'a11y', label: 'Accessibility', count: fails ? fails : '✓', tone: fails ? 'warn' : 'ok' },
          { id: 'preview', label: 'Preview' },
          { id: 'export', label: 'Export' },
        ]}
        end={
          showMode ? (
            <Segmented
              label="Colour mode"
              value={mode}
              onChange={setMode}
              options={[
                { id: 'light', label: 'Light' },
                { id: 'dark', label: 'Dark' },
              ]}
            />
          ) : undefined
        }
      />

      {tab === 'roles' && <RolesTab sys={sys} palette={palette} update={update} />}
      {tab === 'scales' && <ScalesTab sys={sys} />}
      {tab === 'tokens' && <TokensTab sys={sys} update={update} />}
      {tab === 'type' && <TypeTab sys={sys} update={update} />}
      {tab === 'effects' && <EffectsTab sys={sys} mode={mode} update={update} />}
      {tab === 'a11y' && <AccessibilityTab sys={sys} mode={mode} update={update} />}
      {tab === 'preview' && <PreviewTab sys={sys} mode={mode} />}
      {tab === 'export' && <ExportTab sys={sys} />}
    </div>
  )
}
