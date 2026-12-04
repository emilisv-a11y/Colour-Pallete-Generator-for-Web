import { useState } from 'react'
import { useToast } from '../ui'
import { authPassword } from '../../lib/api'
import { useSync } from '../../state/SyncContext'
import { Button } from '../tremor/Button'
import { Card } from '../tremor/Card'
import { Input } from '../tremor/Input'
import { Label } from '../tremor/Label'

function FormError({ children }: { children: string }) {
  return (
    <div className="form-error rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400" role="alert">
      {children}
    </div>
  )
}

export function SignIn({ intro }: { intro?: string }) {
  const sync = useSync()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <Card className="account-card w-full max-w-sm">
      <form
        className="flex flex-col gap-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setBusy(true)
          setError('')
          try {
            await sync.login(email, password)
          } catch (err) {
            setError((err as Error).message)
          } finally {
            setBusy(false)
          }
        }}
      >
        <div>
          <h2 className="m-0 text-lg font-semibold text-gray-900 dark:text-gray-50">Sign in</h2>
          <p className="mt-1 mb-0 text-sm text-gray-500 dark:text-gray-400">
            {intro ?? 'Signing in syncs your projects, palettes and sessions across computers and lets you create client review links. Everything still works offline.'}
          </p>
        </div>
        {error && <FormError>{error}</FormError>}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="signin-email">Email</Label>
          <Input id="signin-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="signin-password">Password</Label>
          <Input id="signin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button type="submit" isLoading={busy} loadingText="Signing in…" className="w-full">
          Sign in
        </Button>
      </form>
    </Card>
  )
}

export function ChangePassword({ forced }: { forced?: boolean }) {
  const sync = useSync()
  const toast = useToast()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [error, setError] = useState('')
  return (
    <Card className="account-card w-full max-w-sm">
      <form
        className="flex flex-col gap-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setError('')
          try {
            await authPassword(current, next)
            setCurrent('')
            setNext('')
            await sync.refreshUser()
            toast('Password changed. Other devices were signed out.')
          } catch (err) {
            setError((err as Error).message)
          }
        }}
      >
        <div>
          <h2 className="m-0 text-lg font-semibold text-gray-900 dark:text-gray-50">{forced ? 'Choose your own password' : 'Change password'}</h2>
          {forced && <p className="mt-1 mb-0 text-sm text-gray-500 dark:text-gray-400">You signed in with a temporary password. Choose your own to continue; syncing starts afterwards.</p>}
        </div>
        {error && <FormError>{error}</FormError>}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="pw-current">{forced ? 'Temporary password' : 'Current password'}</Label>
          <Input id="pw-current" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="pw-new">New password (at least 10 characters)</Label>
          <Input id="pw-new" type="password" autoComplete="new-password" minLength={10} value={next} onChange={(e) => setNext(e.target.value)} required />
        </div>
        <Button type="submit" className="w-full">
          Save password
        </Button>
      </form>
    </Card>
  )
}
