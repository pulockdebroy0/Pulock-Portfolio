import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { generateToken, hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const setupSecret = request.headers.get('x-admin-setup-secret')
  const configuredSecret = process.env.ADMIN_SECRET

  if (!configuredSecret || !setupSecret || setupSecret !== configuredSecret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let data: unknown
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!data || typeof data !== 'object') {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const input = data as { email?: unknown; password?: unknown }
  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : ''
  const password = typeof input.password === 'string' ? input.password : ''
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  if (!validEmail || email.length > 254) {
    return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
  }

  if (password.length < 12 || password.length > 128) {
    return NextResponse.json(
      { error: 'Password must be between 12 and 128 characters' },
      { status: 400 }
    )
  }

  try {
    const existingUsers = await sql`SELECT id FROM admin_users LIMIT 1`
    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'An admin account already exists. Sign in instead.' },
        { status: 409 }
      )
    }

    const passwordHash = hashPassword(password)
    const result = await sql`
      INSERT INTO admin_users (email, password_hash)
      VALUES (${email}, ${passwordHash})
      RETURNING id, email
    `

    const token = await generateToken(String(result[0].id), result[0].email)
    const response = NextResponse.json(
      { message: 'Admin account created successfully' },
      { status: 201 }
    )

    response.cookies.set({
      name: 'admin_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    })

    return response
  } catch {
    console.error('[v0] Admin setup failed.')
    return NextResponse.json({ error: 'Failed to setup admin user' }, { status: 500 })
  }
}
