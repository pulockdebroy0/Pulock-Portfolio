'use client'

import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AdminNav } from '@/components/admin-nav'

export default function AdminLayout({
  children,
}: {
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const isPublicAdminRoute = pathname === '/admin/login' || pathname === '/admin/init'
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isPublicAdminRoute) {
      setIsAuthenticated(false)
      setIsLoading(false)
      return
    }

    let active = true
    setIsLoading(true)

    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/check', {
          credentials: 'same-origin',
          cache: 'no-store',
        })
        if (!active) return
        if (response.ok) {
          setIsAuthenticated(true)
        } else {
          setIsAuthenticated(false)
          router.replace('/admin/login')
        }
      } catch {
        if (active) {
          setIsAuthenticated(false)
          router.replace('/admin/login')
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void checkAuth()
    return () => {
      active = false
    }
  }, [isPublicAdminRoute, router])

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

  if (!isAuthenticated) {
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
