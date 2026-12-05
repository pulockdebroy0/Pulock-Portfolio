import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Login and first-run setup are public pages; setup actions still require the server secret.
  if (pathname === '/admin/login' || pathname === '/admin/init') {
    return NextResponse.next()
  }

  // Allow access to setup route
  if (pathname === '/api/auth/setup') {
    return NextResponse.next()
  }

  // Allow access to check route
  if (pathname === '/api/auth/check') {
    return NextResponse.next()
  }

  // Allow access to login API route
  if (pathname === '/api/auth/login') {
    return NextResponse.next()
  }

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('admin_token')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/auth/:path*'],
}
