import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getCurrentUser, hashPassword, verifyPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let data: unknown
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!data || typeof data !== 'object' || !('currentPassword' in data) || !('newPassword' in data)) {
    return NextResponse.json({ error: 'Both password fields are required' }, { status: 400 })
  }

  const { currentPassword, newPassword } = data as { currentPassword: unknown; newPassword: unknown }
  if (
    typeof currentPassword !== 'string' ||
    typeof newPassword !== 'string' ||
    newPassword.length < 12 ||
    newPassword.length > 128
  ) {
    return NextResponse.json({ error: 'New password must be 12–128 characters' }, { status: 400 })
  }

  try {
    const users = await sql`
      SELECT password_hash as "passwordHash"
      FROM admin_users
      WHERE id = ${user.id}
      LIMIT 1
    `
    if (users.length === 0 || !verifyPassword(currentPassword, users[0].passwordHash)) {
      return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 })
    }

    const passwordHash = hashPassword(newPassword)
    await sql`UPDATE admin_users SET password_hash = ${passwordHash} WHERE id = ${user.id}`
    return NextResponse.json({ message: 'Password updated successfully' })
  } catch {
    console.error('[v0] Password change failed.')
    return NextResponse.json({ error: 'Unable to update password' }, { status: 500 })
  }
}
