'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function AdminInitPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [secret, setSecret] = useState('')
  const [loading, setLoading] = useState(false)
  const [initialized, setInitialized] = useState(false)

  const handleInitialize = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim() || !password || !secret.trim()) {
      toast.error('Enter an email, password, and setup secret.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/auth/setup', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-setup-secret': secret,
        },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()

      if (!response.ok) {
        toast.error(data.error || 'Admin setup failed.')
        return
      }

      setInitialized(true)
      setPassword('')
      setSecret('')
      toast.success('Admin account created.')
      window.setTimeout(() => router.replace('/admin'), 900)
    } catch {
      toast.error('Unable to complete setup. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (initialized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground">Admin account created</h1>
          <p className="text-foreground/60">Opening the admin dashboard…</p>
        </div>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-serif font-bold text-foreground">Admin Setup</h1>
          <p className="text-foreground/60">Create the first admin account using the server setup secret.</p>
        </div>

        <form onSubmit={handleInitialize} className="space-y-6 rounded-lg border border-border bg-card p-8 shadow-md">
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-foreground">Admin email</label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-foreground">Admin password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="admin-setup-secret" className="mb-2 block text-sm font-medium text-foreground">Setup secret</label>
            <input
              id="admin-setup-secret"
              name="setupSecret"
              type="password"
              autoComplete="off"
              required
              value={secret}
              onChange={(event) => setSecret(event.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={loading}
            />
            <p className="mt-1 text-xs text-foreground/60">The server checks this against the ADMIN_SECRET environment variable.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Creating account…' : 'Create admin account'}
          </button>
        </form>
      </div>
    </main>
  )
}
