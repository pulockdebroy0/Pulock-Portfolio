'use client'

import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import useSWR from 'swr'
import { AdminNav } from '@/components/admin-nav'
import { fetchJson } from '@/lib/fetch-json'

export default function AdminLayout({
  children,
}: {
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const isPublicAdminRoute = pathname === '/admin/login' || pathname === '/admin/init'
  const { data: auth, isLoading, error } = useSWR(
    isPublicAdminRoute ? null : '/api/auth/check',
    (url) => fetchJson<{ authenticated: boolean }>(url),
    { shouldRetryOnError: false, revalidateOnFocus: false }
  )

  useEffect(() => {
    if (!isPublicAdminRoute && error) router.replace('/admin/login')
  }, [error, isPublicAdminRoute, router])

  if (isPublicAdminRoute) {
    return <>{children}</>
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-foreground">Verifying authentication...</p>
        </div>
      </div>
    )
  }

  if (!auth?.authenticated) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminNav />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
