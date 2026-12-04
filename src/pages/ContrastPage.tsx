import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/shell/Page'
import { Badge } from '../components/tremor/Badge'
import { Button } from '../components/tremor/Button'
import { Card } from '../components/tremor/Card'
import { ColorField, useCopy } from '../components/ui'
import { contrastRatio, fixContrast, normalizeHex, ratingLabel, wcagLevels } from '../lib/color'
import { getContrastPair, setContrastPair } from '../lib/storage'
import { useGenerator } from '../state/GeneratorContext'

function Check({ ok, label, need }: { ok: boolean; label: string; need: string }) {
  return (
    <li data-pass={ok} className={`ct-check flex items-center gap-3 py-3`}>
      <span className={`grid size-7 flex-none place-items-center rounded-full ${ok ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400' : 'bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-400'}`}>
        <Icon name={ok ? 'check' : 'x'} size={15} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">{need}</div>
      </div>
      <Badge variant={ok ? "success" : "error"}>
        {ok ? 'Pass' : 'Fail'}
      </Badge>
    </li>
  )
}

export default function ContrastPage() {
  const params = useParams()
  const navigate = useNavigate()
  const copy = useCopy()
  const { state } = useGenerator()
  const saved = getContrastPair()
  const [fg, setFg] = useState(normalizeHex(params.fg ?? '') ?? saved.fg)
  const [bg, setBg] = useState(normalizeHex(params.bg ?? '') ?? saved.bg)

  useEffect(() => {
    setContrastPair({ fg, bg })
    const t = setTimeout(() => navigate(`/contrast/${fg.slice(1)}/${bg.slice(1)}`, { replace: true }), 200)
    return () => clearTimeout(t)
  }, [fg, bg, navigate])

  const ratio = contrastRatio(fg, bg)
  const lv = wcagLevels(ratio)
  const rating = ratingLabel(ratio)
  const fixAA = fixContrast(fg, bg, 4.5)
  const fixAAA = fixContrast(fg, bg, 7)
  const fixBgAA = fixContrast(bg, fg, 4.5)
  const paletteHexes = state.present.map((s) => s.hex)

  return (
    <div className="page contrast-page">
      <PageHeader
        title="Contrast checker"
        description="Check text and background colours against WCAG 2.2. Values stay in the link so you can share a pair."
        actions={
          <Button variant="secondary" className="gap-1.5" onClick={() => copy(`color: ${fg};\nbackground-color: ${bg};`, 'CSS')}>
            <Icon name="copy" size={16} /> Copy CSS
          </Button>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <Card className="flex flex-col gap-4 p-4">
          <ColorField label="Text colour" value={fg} onChange={setFg} />
          <Button
            variant="secondary"
            className="swap-btn gap-1.5 self-center"
            onClick={() => {
              setFg(bg)
              setBg(fg)
            }}
            aria-label="Swap colours"
          >
            <Icon name="swap" size={16} /> Swap
          </Button>
          <ColorField label="Background colour" value={bg} onChange={setBg} />
          <div className="flex flex-col gap-2 border-t border-gray-200 pt-4 dark:border-gray-800">
            <span className="field-label">From current palette</span>
            <span className="-mt-1 text-xs text-gray-500 dark:text-gray-400">Click for text, right-click for background</span>
            <div className="flex flex-wrap gap-2">
              {paletteHexes.map((h, i) => (
                <button
                  key={i}
                  className="chip-btn"
                  style={{ background: h }}
                  title={`${h.toUpperCase()}: click for text, right-click for background`}
                  aria-label={`Use ${h} as text colour`}
                  onClick={() => setFg(h)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    setBg(h)
                  }}
                />
              ))}
            </div>
          </div>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="overflow-hidden rounded-lg border border-gray-200 shadow-xs dark:border-gray-800" style={{ background: bg, color: fg }}>
            <div className="ratio-card flex flex-wrap items-center justify-between gap-3 border-0 px-6 pt-6 pb-2">
              <div className="ratio">
                {ratio.toFixed(2)}
                <span>:1</span>
              </div>
              <Badge variant={rating === 'Fail' ? 'error' : 'success'} className="px-3 py-1 text-sm">
                {rating}
              </Badge>
            </div>
            <div className="preview-card border-0 px-6 pt-2 pb-6">
              <h2 className="mt-0" style={{ color: fg }}>
                The quick brown fox
              </h2>
              <p>Body text at 16px. Good contrast helps everyone read comfortably, including people with low vision and anyone viewing a screen in bright sunlight.</p>
              <p className="small">Small print at 13px is the hardest to read.</p>
              <div className="row wrap">
                <span className="preview-btn" style={{ background: fg, color: bg }}>
                  Button
                </span>
                <span className="preview-btn outline" style={{ borderColor: fg, color: fg }}>
                  Outline
                </span>
                <a href="#" onClick={(e) => e.preventDefault()} style={{ color: fg }}>
                  A text link
                </a>
              </div>
            </div>
          </div>

          <Card className="p-4 sm:px-5">
            <h2 className="m-0 text-sm font-semibold text-gray-900 dark:text-gray-50">WCAG 2.2 results</h2>
            <ul className="ct-checks m-0 grid list-none gap-x-8 divide-y divide-gray-200 p-0 sm:grid-cols-2 sm:divide-y-0 dark:divide-gray-800">
              <Check ok={lv.aaNormal} label="AA, normal text" need="4.5:1 for text under 24px (19px bold)" />
              <Check ok={lv.aaLarge} label="AA, large text" need="3:1 for text 24px+ (19px+ bold)" />
              <Check ok={lv.aaaNormal} label="AAA, normal text" need="7:1" />
              <Check ok={lv.aaaLarge} label="AAA, large text" need="4.5:1" />
              <Check ok={lv.ui} label="UI components & graphics" need="3:1 for icons, borders, focus rings" />
            </ul>
          </Card>

          {(!lv.aaNormal || !lv.aaaNormal) && (
            <Card className="fixes flex flex-col gap-3 p-4 sm:px-5">
              <div>
                <h2 className="m-0 text-sm font-semibold text-gray-900 dark:text-gray-50">Suggested fixes</h2>
                <p className="m-0 text-xs text-gray-500 dark:text-gray-400">Same hue and saturation, with lightness changed only as much as needed.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {!lv.aaNormal && fixAA && (
                  <button className="fix" onClick={() => setFg(fixAA)}>
                    <span className="chip" style={{ background: fixAA }} /> Text {fixAA.toUpperCase()} <Badge variant="success">AA</Badge>
                  </button>
                )}
                {!lv.aaNormal && fixBgAA && (
                  <button className="fix" onClick={() => setBg(fixBgAA)}>
                    <span className="chip" style={{ background: fixBgAA }} /> Background {fixBgAA.toUpperCase()} <Badge variant="success">AA</Badge>
                  </button>
                )}
                {!lv.aaaNormal && fixAAA && (
                  <button className="fix" onClick={() => setFg(fixAAA)}>
                    <span className="chip" style={{ background: fixAAA }} /> Text {fixAAA.toUpperCase()} <Badge variant="success">AAA</Badge>
                  </button>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
