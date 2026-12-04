/* Project home (Overview): guided first steps and summary numbers for the active project. */

import { read, write } from './storage'
import { buildTokens, checkPairs, type DesignSystem, type PairResult } from './system'

/** Downloads worth remembering per project (a working key, so it follows the project). */
export const PROGRESS_KEY = 'd5wt:projectProgress'
export type ProgressFlags = { diviImport?: number; starterPack?: number; handoff?: number; brandKit?: number }
export const getProgress = () => read<ProgressFlags>(PROGRESS_KEY, {})
export function markProgress(k: keyof ProgressFlags, at = Date.now()) {
  write(PROGRESS_KEY, { ...getProgress(), [k]: at })
}

export type StepId = 'palette' | 'system' | 'a11y' | 'divi' | 'handoff'
export type Step = { id: StepId; title: string; body: string; done: boolean; to: string; action: string }

export type HomeInput = {
  system: DesignSystem | null
  saves: number // sessions + palettes in this project
  progress: ProgressFlags
  status: string
}

export function a11yResults(sys: DesignSystem | null): { light: PairResult[]; dark: PairResult[]; fails: number; total: number } {
  if (!sys) return { light: [], dark: [], fails: 0, total: 0 }
  const light = checkPairs(buildTokens(sys, 'light')).filter((r) => r.min > 1)
  const dark = checkPairs(buildTokens(sys, 'dark')).filter((r) => r.min > 1)
  const all = [...light, ...dark]
  return { light, dark, fails: all.filter((r) => !r.pass).length, total: all.length }
}

export function firstSteps(input: HomeInput): Step[] {
  const { system, saves, progress, status } = input
  const fails = a11yResults(system).fails
  return [
    {
      id: 'palette',
      title: 'Choose the colours',
      body: 'Generate or explore palettes, lock the colours you like and save the one for this client.',
      done: saves > 0 || !!system,
      to: '/generate',
      action: 'Open the generator',
    },
    {
      id: 'system',
      title: 'Build the design system',
      body: 'Turn the palette into roles, 50–950 scales, light and dark tokens, fonts and type sizes.',
      done: !!system,
      to: '/system',
      action: 'Create the design system',
    },
    {
      id: 'a11y',
      title: 'Fix contrast issues',
      body: system ? (fails ? `${fails} text and background pair${fails > 1 ? 's' : ''} don't reach WCAG AA yet. One click fixes each.` : 'All text and button colours meet WCAG AA in light and dark mode.') : 'Checked once the design system exists.',
      done: !!system && fails === 0,
      to: '/system',
      action: 'Review accessibility',
    },
    {
      id: 'divi',
      title: 'Set up Divi 5',
      body: 'Download the starter pack (or the import file) and import it on the site, following the numbered guide.',
      done: !!(progress.starterPack || progress.diviImport),
      to: '/divi',
      action: 'Open Divi 5',
    },
    {
      id: 'handoff',
      title: 'Hand it over',
      body: 'Send the client a handoff ZIP with the brand guidelines, colours, fonts and Divi files.',
      done: !!progress.handoff || status === 'done',
      to: '/projects',
      action: 'Prepare the handoff',
    },
  ]
}

/** Pass rate per area, for the "Contrast by area" chart (light + dark together). */
export function contrastByArea(sys: DesignSystem | null): { name: string; value: number; pass: number; total: number }[] {
  const { light, dark } = a11yResults(sys)
  const areaOf = (r: PairResult) =>
    /button text/.test(r.label) ? 'Buttons' : /badge|alert/.test(r.label) ? 'Badges & alerts' : /links/.test(r.label) ? 'Brand text & links' : /border|Focus/i.test(r.label) ? 'Borders & focus' : 'Body text'
  const map = new Map<string, { pass: number; total: number }>()
  for (const r of [...light, ...dark]) {
    const a = areaOf(r)
    const m = map.get(a) ?? { pass: 0, total: 0 }
    m.total++
    if (r.pass) m.pass++
    map.set(a, m)
  }
  return [...map].map(([name, m]) => ({ name, value: Math.round((m.pass / m.total) * 100), ...m }))
}
