import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ToastProvider } from './components/ui'
import { getTheme, useStorageVersion } from './lib/storage'
import ColorPage from './pages/ColorPage'
import ContrastPage from './pages/ContrastPage'
import GeneratorPage from './pages/GeneratorPage'
import LibraryPage from './pages/LibraryPage'
import HomePage from './pages/HomePage'
const ExplorePage = lazy(() => import('./pages/ExplorePage'))
const ImagePage = lazy(() => import('./pages/ImagePage'))
const GradientPage = lazy(() => import('./pages/GradientPage'))
const MeshPage = lazy(() => import('./pages/MeshPage'))
const ImageTextPage = lazy(() => import('./pages/ImageTextPage'))
const LogoPage = lazy(() => import('./pages/LogoPage'))
const BrandAssetsPage = lazy(() => import('./pages/BrandAssetsPage'))
const StarterKitsPage = lazy(() => import('./pages/StarterKitsPage'))
const VisualizerPage = lazy(() => import('./pages/VisualizerPage'))
const TailwindPage = lazy(() => import('./pages/TailwindPage'))
const CollagePage = lazy(() => import('./pages/CollagePage'))
const SystemPage = lazy(() => import('./pages/SystemPage'))
const BrandKitPage = lazy(() => import('./pages/BrandKitPage'))
const DiviPage = lazy(() => import('./pages/DiviPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))
const ReviewPage = lazy(() => import('./pages/ReviewPage'))
import { AppShell } from './components/shell/AppShell'
import { LoginGate } from './components/account/LoginGate'
import { CommandPalette } from './components/CommandPalette'
import { SyncProvider } from './state/SyncContext'
import { GeneratorProvider } from './state/GeneratorContext'
import { getActiveProjectId } from './lib/projects'

/** Applies the saved theme choice to <html data-theme>. */
function ThemeEffect() {
  useStorageVersion()
  const theme = getTheme()
  useEffect(() => {
    if (theme === 'system') document.documentElement.removeAttribute('data-theme')
    else document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  return null
}

/** Main area, re-mounted when the active project changes so every page reloads its data. */
function ProjectMain({ children }: { children: React.ReactNode }) {
  useStorageVersion()
  return (
    <main className="app-main" key={getActiveProjectId() ?? 'none'}>
      {children}
    </main>
  )
}

/** Client review links render on their own, without the app's navigation. */
function Shell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  if (pathname.startsWith('/review/'))
    return (
      <Suspense fallback={<div className="page muted">Loading…</div>}>
        <Routes>
          <Route path="/review/:token" element={<ReviewPage />} />
        </Routes>
      </Suspense>
    )
  return <LoginGate>{children}</LoginGate>
}

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <GeneratorProvider>
          <SyncProvider>
          <Shell>
          <AppShell>
            <ThemeEffect />
            <CommandPalette />
            <ProjectMain>
              <Suspense fallback={<div className="page muted">Loading…</div>}>
              <Routes>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/generate/:colors?" element={<GeneratorPage />} />
                <Route path="/color/:hex?" element={<ColorPage />} />
                <Route path="/contrast/:fg?/:bg?" element={<ContrastPage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/image" element={<ImagePage />} />
                <Route path="/gradient" element={<GradientPage />} />
                <Route path="/mesh" element={<MeshPage />} />
                <Route path="/text-on-image" element={<ImageTextPage />} />
                <Route path="/logo" element={<LogoPage />} />
                <Route path="/brand-assets" element={<BrandAssetsPage />} />
                <Route path="/starters" element={<StarterKitsPage />} />
                <Route path="/visualize" element={<VisualizerPage />} />
                <Route path="/tailwind" element={<TailwindPage />} />
                <Route path="/collage" element={<CollagePage />} />
                <Route path="/system" element={<SystemPage />} />
                <Route path="/brand-kit" element={<BrandKitPage />} />
                <Route path="/divi" element={<DiviPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="*" element={<Navigate to="/home" replace />} />
              </Routes>
              </Suspense>
            </ProjectMain>
          </AppShell>
          </Shell>
          </SyncProvider>
        </GeneratorProvider>
      </ToastProvider>
    </HashRouter>
  )
}
