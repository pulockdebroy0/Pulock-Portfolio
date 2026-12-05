import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { authCookie, generateToken, hashPassword, passwordNeedsRehash, verifyPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  let data: unknown
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!data || typeof data !== 'object' || !('email' in data) || !('password' in data)) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  const { email, password } = data as { email: unknown; password: unknown }
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 128) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 400 })
  }

  try {
    const normalizedEmail = email.trim().toLowerCase()
    const users = await sql`
      SELECT id, email, password_hash as "passwordHash"
      FROM admin_users
      WHERE email = ${normalizedEmail}
      LIMIT 1
    `

    if (users.length === 0 || !verifyPassword(password, users[0].passwordHash)) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    const user = users[0]
    if (passwordNeedsRehash(user.passwordHash)) {
      try {
        const upgradedHash = hashPassword(password)
        await sql`UPDATE admin_users SET password_hash = ${upgradedHash} WHERE id = ${user.id}`
      } catch {
        console.warn('[v0] Legacy password hash upgrade was deferred.')
      }
    }

    const token = await generateToken(String(user.id), user.email)
    const response = NextResponse.json({
      message: 'Login successful',
      user: { id: user.id, email: user.email },
    })
    response.cookies.set(authCookie(token))
    return response
  } catch {
    console.error('[v0] Login request failed.')
    return NextResponse.json({ error: 'Failed to login' }, { status: 500 })
  }
}
