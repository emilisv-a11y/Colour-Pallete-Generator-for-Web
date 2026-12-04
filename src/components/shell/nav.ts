import {
  RiBookmark3Line,
  RiBox3Line,
  RiBubbleChartLine,
  RiCompass3Line,
  RiDashboardLine,
  RiContrast2Line,
  RiDropLine,
  RiFolder3Line,
  RiGalleryLine,
  RiImageLine,
  RiInformationLine,
  RiLayoutGridLine,
  RiLayoutMasonryLine,
  RiPaletteLine,
  RiShapesLine,
  RiShareBoxLine,
  RiStackLine,
  RiText,
  RiWindyLine,
  type RemixiconComponentType,
} from '@remixicon/react'

export type NavItem = { to: string; label: string; icon: RemixiconComponentType }

/** Sidebar groups. Add new pages here (the command palette has its own list in lib/commands.ts). */
export const NAV_GROUPS: { label: string | null; items: NavItem[] }[] = [
  {
    label: null,
    items: [
      { to: '/home', label: 'Overview', icon: RiDashboardLine },
      { to: '/generate', label: 'Generator', icon: RiPaletteLine },
      { to: '/explore', label: 'Explore', icon: RiCompass3Line },
      { to: '/visualize', label: 'Visualizer', icon: RiLayoutMasonryLine },
    ],
  },
  {
    label: 'Build',
    items: [
      { to: '/system', label: 'Design system', icon: RiStackLine },
      { to: '/divi', label: 'Divi 5', icon: RiLayoutGridLine },
      { to: '/contrast', label: 'Contrast', icon: RiContrast2Line },
    ],
  },
  {
    label: 'Manage',
    items: [
      { to: '/library', label: 'Library', icon: RiBookmark3Line },
      { to: '/projects', label: 'Projects', icon: RiFolder3Line },
    ],
  },
]

export const TOOLS: NavItem[] = [
  { to: '/image', label: 'Image picker', icon: RiImageLine },
  { to: '/gradient', label: 'Gradient maker', icon: RiDropLine },
  { to: '/mesh', label: 'Mesh gradient', icon: RiBubbleChartLine },
  { to: '/text-on-image', label: 'Text on image', icon: RiText },
  { to: '/logo', label: 'Logo checker', icon: RiShapesLine },
  { to: '/brand-assets', label: 'Favicon & social', icon: RiShareBoxLine },
  { to: '/starters', label: 'Starter kits', icon: RiBox3Line },
  { to: '/collage', label: 'Collage & moodboard', icon: RiGalleryLine },
  { to: '/tailwind', label: 'Tailwind colours', icon: RiWindyLine },
  { to: '/color', label: 'Colour details', icon: RiInformationLine },
]

export const isOn = (pathname: string, to: string) => pathname.startsWith(to) || (to === '/system' && pathname.startsWith('/brand-kit'))
