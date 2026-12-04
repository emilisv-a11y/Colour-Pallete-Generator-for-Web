import type { ReactNode } from 'react'
import { useSync } from '../../state/SyncContext'
import { Button } from '../tremor/Button'
import { Card } from '../tremor/Card'
import { ChangePassword, SignIn } from './SignInForms'

function Brand() {
  return (
    <div className="login-brand flex items-center gap-2.5 text-gray-900 dark:text-gray-50">
      <span className="brand-mark" aria-hidden="true">
        <i /> <i /> <i />
      </span>
      <span className="text-lg font-semibold tracking-tight">
        D5 <span className="text-brand-600 dark:text-brand-400">WebTool</span>
      </span>
    </div>
  )
}

const SCREEN = 'login-screen flex min-h-dvh flex-col items-center justify-center gap-6 bg-gray-50 p-4 dark:bg-gray-950'

/**
 * On a domain with the D5 WebTool server, the app opens only after signing in.
 * Without a server (GitHub Pages, or the server can't be reached) the app opens as before.
 */
export function LoginGate({ children }: { children: ReactNode }) {
  const sync = useSync()
  if (sync.available === false) return <>{children}</>
  if (!sync.checked) return <div className={SCREEN} aria-busy="true" />
  if (!sync.ready)
    return (
      <div className={SCREEN}>
        <Brand />
        <Card className="login-card max-w-sm text-sm text-gray-700 dark:text-gray-300">
          The server is installed but not set up yet. Open <a className="font-medium text-brand-700 underline dark:text-brand-400" href="api/setup.php">api/setup.php</a> to create the database tables and your owner account.
        </Card>
      </div>
    )
  if (!sync.user)
    return (
      <div className={SCREEN}>
        <Brand />
        <SignIn intro="Sign in to open the tool. Ask the owner for an account if you don't have one." />
      </div>
    )
  if (sync.user.mustChangePassword)
    return (
      <div className={SCREEN}>
        <Brand />
        <ChangePassword forced />
        <Button variant="ghost" className="login-out" type="button" onClick={() => sync.logout()}>
          Sign out
        </Button>
      </div>
    )
  return <>{children}</>
}
