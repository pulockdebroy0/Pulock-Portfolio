'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => null)
        toast.error(result?.error ?? 'Login failed')
        return
      }

      setPassword('')
      toast.success('Login successful')
      router.replace('/admin')
      router.refresh()
    } catch {
      toast.error('Unable to log in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <header className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-serif font-bold text-foreground">Admin Panel</h1>
          <p className="text-foreground/70">Sign in to manage your content.</p>
        </header>

        <form onSubmit={handleLogin} className="space-y-6 rounded-lg border border-border bg-card p-8 shadow-md">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="username"
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={submitting}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-foreground">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              autoComplete="current-password"
              maxLength={128}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={submitting}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-foreground/70">
          First-time setup?{' '}
          <Link href="/admin/init" className="font-medium text-primary underline underline-offset-4">
            Create the initial admin account
          </Link>
        </p>
      </div>
    </main>
  )
}
