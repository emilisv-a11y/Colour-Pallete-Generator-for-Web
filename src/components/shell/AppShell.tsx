/* ============================================================================
   App frame (Tremor dashboard layout): a sidebar with the project switcher on
   top, the pages in groups, and search / theme / account at the bottom.
   Below 1024px the sidebar becomes a drawer opened from a slim top bar.
   ========================================================================== */
import {
  RiAddLine,
  RiArrowDownSLine,
  RiCheckLine,
  RiComputerLine,
  RiExpandUpDownLine,
  RiFolderSettingsLine,
  RiLogoutBoxRLine,
  RiMenuLine,
  RiMoonLine,
  RiRefreshLine,
  RiSearchLine,
  RiSunLine,
  RiUserLine,
} from '@remixicon/react'
import { useState, type ReactNode } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { getActiveProjectId, getProjectList, type ProjectStatus } from '../../lib/projects'
import { getTheme, setTheme, useStorageVersion, type ThemePref } from '../../lib/storage'
import { useSync } from '../../state/SyncContext'
import { timeAgo } from '../account/AccountButton'
import { ProjectModal, useSwitchProject } from '../projects/ProjectsUI'
import { Button } from '../tremor/Button'
import { Drawer, DrawerContent, DrawerTitle } from '../tremor/Drawer'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../tremor/DropdownMenu'
import { cx, focusRing } from '../tremor/utils'
import { isOn, NAV_GROUPS, TOOLS } from './nav'

const openSearch = () => window.dispatchEvent(new Event('d5wt:command-palette'))

const STATUS_DOT: Record<ProjectStatus, string> = {
  draft: 'bg-gray-400',
  progress: 'bg-amber-500',
  handoff: 'bg-sky-500',
  done: 'bg-emerald-500',
}

function initials(name: string) {
  const w = name.trim().split(/\s+/)
  return ((w[0]?.[0] ?? '?') + (w[1]?.[0] ?? '')).toUpperCase()
}

function Brand() {
  return (
    <NavLink to="/generate" className={cx('flex items-center gap-2.5 rounded-md px-1 text-gray-900 dark:text-gray-50', focusRing)} aria-label="D5 WebTool home">
      <span className="brand-mark" aria-hidden="true">
        <i /> <i /> <i />
      </span>
      <span className="text-[15px] font-semibold tracking-tight">
        D5 <span className="text-brand-600 dark:text-brand-400">WebTool</span>
      </span>
    </NavLink>
  )
}

/* ---------- project switcher (top of the sidebar) ---------- */

function ProjectSwitcher({ onNavigate }: { onNavigate?: () => void }) {
  useStorageVersion()
  const navigate = useNavigate()
  const switchTo = useSwitchProject()
  const [creating, setCreating] = useState(false)
  const activeId = getActiveProjectId()
  const list = getProjectList()
  const active = list.find((p) => p.id === activeId)
  const visible = list.filter((p) => !p.archived).sort((a, b) => b.updatedAt - a.updatedAt)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cx(
              'sb-project flex w-full items-center gap-x-2.5 rounded-md border border-gray-300 bg-white p-2 text-sm shadow-xs transition-all hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900',
              focusRing,
            )}
            title="Switch client project"
          >
            <span className="flex aspect-square size-8 items-center justify-center rounded-sm bg-brand-600 p-2 text-xs font-medium text-white" aria-hidden="true">
              {initials(active?.name ?? 'P')}
            </span>
            <span className="flex min-w-0 flex-1 flex-col text-left">
              <span className="sb-project-name truncate font-semibold text-gray-900 dark:text-gray-50">{active?.name ?? 'Projects'}</span>
              <span className="truncate text-xs text-gray-500 dark:text-gray-400">{active?.client || 'Client project'}</span>
            </span>
            <RiExpandUpDownLine className="size-5 shrink-0 text-gray-500" aria-hidden="true" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width) min-w-60">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Projects ({visible.length})</DropdownMenuLabel>
            {visible.map((p) => (
              <DropdownMenuItem
                key={p.id}
                onSelect={() => {
                  switchTo(p.id)
                  onNavigate?.()
                }}
              >
                <span className="flex w-full items-center gap-x-2.5">
                  <span className={cx('size-2 shrink-0 rounded-full', STATUS_DOT[p.status])} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">
                    {p.name}
                    {p.client && <span className="text-gray-500 dark:text-gray-400"> · {p.client}</span>}
                  </span>
                  {p.id === activeId && <RiCheckLine className="size-4 shrink-0 text-brand-600 dark:text-brand-400" aria-label="Current project" />}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setCreating(true)}>
            <RiAddLine className="mr-2 size-4 text-gray-500" aria-hidden="true" /> New project
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => {
              navigate('/projects')
              onNavigate?.()
            }}
          >
            <RiFolderSettingsLine className="mr-2 size-4 text-gray-500" aria-hidden="true" /> Manage projects
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {creating && <ProjectModal onClose={() => setCreating(false)} />}
    </>
  )
}

/* ---------- navigation ---------- */

const linkCls = (on: boolean) =>
  cx(
    'flex items-center gap-x-2.5 rounded-md px-2 py-1.5 text-sm font-medium transition',
    on
      ? 'bg-gray-100 text-brand-700 dark:bg-gray-900 dark:text-brand-400'
      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-50',
    focusRing,
  )

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const toolActive = TOOLS.some((t) => isOn(pathname, t.to))
  const [toolsOpen, setToolsOpen] = useState(true)
  const showTools = toolsOpen || toolActive
  return (
    <nav aria-label="Main" className="flex flex-col gap-y-5">
      {NAV_GROUPS.map((g, i) => (
        <div key={i}>
          {g.label && <p className="mb-1 px-2 text-xs font-medium text-gray-500 dark:text-gray-500">{g.label}</p>}
          <ul role="list" className="space-y-0.5">
            {g.items.map((item) => {
              const on = isOn(pathname, item.to)
              return (
                <li key={item.to}>
                  <NavLink to={item.to} className={linkCls(on)} aria-current={on ? 'page' : undefined} onClick={onNavigate}>
                    <item.icon className="size-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <div>
        <button
          type="button"
          className={cx('mb-1 flex w-full items-center justify-between rounded-md px-2 text-xs font-medium text-gray-500 hover:text-gray-900 dark:hover:text-gray-50', focusRing)}
          aria-expanded={showTools}
          onClick={() => setToolsOpen((o) => !o)}
        >
          Tools
          <RiArrowDownSLine className={cx('size-4 transition-transform', showTools ? '' : '-rotate-90')} aria-hidden="true" />
        </button>
        {showTools && (
          <ul role="list" className="space-y-0.5">
            {TOOLS.map((item) => {
              const on = isOn(pathname, item.to)
              return (
                <li key={item.to}>
                  <NavLink to={item.to} className={linkCls(on)} aria-current={on ? 'page' : undefined} onClick={onNavigate}>
                    <item.icon className="size-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </nav>
  )
}

/* ---------- bottom: theme + account ---------- */

const THEMES: { id: ThemePref; icon: typeof RiSunLine; label: string }[] = [
  { id: 'system', icon: RiComputerLine, label: 'System' },
  { id: 'light', icon: RiSunLine, label: 'Light' },
  { id: 'dark', icon: RiMoonLine, label: 'Dark' },
]

function ThemeSwitch() {
  useStorageVersion()
  const theme = getTheme()
  return (
    <div className="flex rounded-md bg-gray-100 p-0.5 dark:bg-gray-900" role="radiogroup" aria-label="Colour theme">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          role="radio"
          aria-checked={theme === t.id}
          title={`${t.label} theme`}
          aria-label={`${t.label} theme`}
          onClick={() => setTheme(t.id)}
          className={cx(
            'flex flex-1 items-center justify-center rounded-[5px] py-1 text-gray-500 transition',
            theme === t.id ? 'bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-gray-50' : 'hover:text-gray-900 dark:hover:text-gray-50',
            focusRing,
          )}
        >
          <t.icon className="size-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}

const SYNC_DOT = { idle: 'bg-emerald-500', ok: 'bg-emerald-500', syncing: 'bg-amber-500', error: 'bg-red-500', offline: 'bg-gray-400' } as Record<string, string>

function UserMenu({ onNavigate }: { onNavigate?: () => void }) {
  const sync = useSync()
  const navigate = useNavigate()
  if (!sync.available) return null
  if (!sync.user)
    return (
      <Button variant="secondary" className="w-full" onClick={() => navigate('/account')}>
        <RiUserLine className="mr-2 size-4" aria-hidden="true" /> Sign in
      </Button>
    )
  const u = sync.user
  const line =
    sync.status === 'syncing' ? 'Syncing…' : sync.status === 'error' ? `Sync problem: ${sync.error}` : sync.status === 'offline' ? 'Offline: changes sync later' : `Synced ${timeAgo(sync.lastSync)}`
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cx('sb-account flex w-full items-center gap-x-2.5 rounded-md px-1 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-900', focusRing)}
          title={`Signed in as ${u.email} · ${line.toLowerCase()}`}
        >
          <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">
            {(u.name || u.email)[0].toUpperCase()}
            <span className={cx('absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full ring-2 ring-white dark:ring-gray-950', SYNC_DOT[sync.status] ?? 'bg-gray-400')} aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col text-left">
            <span className="truncate font-medium text-gray-900 dark:text-gray-50">{u.name || u.email}</span>
            <span className="truncate text-xs text-gray-500 dark:text-gray-400">{line}</span>
          </span>
          <RiExpandUpDownLine className="size-4 shrink-0 text-gray-500" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="w-(--radix-dropdown-menu-trigger-width) min-w-56">
        <DropdownMenuLabel>
          {u.email} · {u.role === 'owner' ? 'Owner' : 'Member'}
        </DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => sync.syncNow()}>
          <RiRefreshLine className="mr-2 size-4 text-gray-500" aria-hidden="true" /> Sync now
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            navigate('/account')
            onNavigate?.()
          }}
        >
          <RiUserLine className="mr-2 size-4 text-gray-500" aria-hidden="true" /> Account &amp; team
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => sync.logout()}>
          <RiLogoutBoxRLine className="mr-2 size-4 text-gray-500" aria-hidden="true" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function SearchButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.()
        openSearch()
      }}
      className={cx(
        'sb-search flex w-full items-center gap-x-2 rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm text-gray-500 shadow-xs hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900',
        focusRing,
      )}
      aria-label="Search tools and actions"
    >
      <RiSearchLine className="size-4" aria-hidden="true" />
      <span className="flex-1 text-left">Search…</span>
      <kbd className="rounded border border-gray-200 px-1.5 font-sans text-[11px] text-gray-500 dark:border-gray-800">Ctrl K</kbd>
    </button>
  )
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="flex flex-col gap-y-3">
        <ProjectSwitcher onNavigate={onNavigate} />
        <SearchButton onClick={onNavigate} />
      </div>
      <div className="-mx-2 mt-5 flex-1 overflow-y-auto px-2">
        <Nav onNavigate={onNavigate} />
      </div>
      <div className="mt-4 flex flex-col gap-y-3 border-t border-gray-200 pt-4 dark:border-gray-800">
        <ThemeSwitch />
        <UserMenu onNavigate={onNavigate} />
      </div>
    </>
  )
}

/* ---------- layout ---------- */

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const current = [...NAV_GROUPS.flatMap((g) => g.items), ...TOOLS].find((m) => isOn(pathname, m.to))?.label
  const close = () => setMenuOpen(false)
  return (
    <div className="app">
      {/* desktop sidebar */}
      <aside className="app-sidebar hidden w-64 shrink-0 flex-col border-r border-gray-200 bg-white p-4 lg:flex dark:border-gray-800 dark:bg-gray-950" aria-label="Sidebar">
        <div className="mb-4 px-1">
          <Brand />
        </div>
        <SidebarBody />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* phone / tablet top bar */}
        <header className="app-topbar flex h-14 shrink-0 items-center gap-x-2 border-b border-gray-200 bg-white px-3 lg:hidden dark:border-gray-800 dark:bg-gray-950">
          <Brand />
          {current && <span className="ml-1 truncate text-sm text-gray-500 dark:text-gray-400">/ {current}</span>}
          <span className="flex-1" />
          <Button variant="ghost" className="p-2" onClick={openSearch} aria-label="Search tools and actions">
            <RiSearchLine className="size-5" aria-hidden="true" />
          </Button>
          <Button variant="secondary" className="sb-menu-btn p-2" onClick={() => setMenuOpen(true)} aria-label={`Menu, current page: ${current ?? 'none'}`} aria-expanded={menuOpen}>
            <RiMenuLine className="size-5" aria-hidden="true" />
          </Button>
        </header>
        <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
          <DrawerContent className="flex flex-col sm:max-w-xs" aria-describedby={undefined}>
            <DrawerTitle className="mb-4 px-1">
              <Brand />
            </DrawerTitle>
            <SidebarBody onNavigate={close} />
          </DrawerContent>
        </Drawer>
        {children}
      </div>
    </div>
  )
}
