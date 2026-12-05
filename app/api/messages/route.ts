import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

export async function GET(request: NextRequest) {
  if (!await getCurrentUser(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const messages = await sql`
      SELECT id, name, email, message, is_read as "read", created_at as "createdAt"
      FROM messages
      ORDER BY created_at DESC
    `
    return NextResponse.json(messages)
  } catch {
    console.error('[messages] GET failed')
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: 'Cross-origin submission is not allowed' }, { status: 403 })
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return NextResponse.json({ error: 'Request body is too large' }, { status: 413 })
  }

  let input: unknown
  try {
    input = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!input || typeof input !== 'object') {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const body = input as { name?: unknown; email?: unknown; message?: unknown }
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || name.length > 100) {
    return NextResponse.json({ error: 'Name must be between 1 and 100 characters' }, { status: 400 })
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ error: 'Message must be between 1 and 5000 characters' }, { status: 400 })
  }

  try {
    const result = await sql`
      INSERT INTO messages (name, email, message, is_read)
      VALUES (${name}, ${email}, ${message}, false)
      RETURNING id, name, email, message, is_read as "read", created_at as "createdAt"
    `
    return NextResponse.json(result[0], { status: 201 })
  } catch {
    console.error('[messages] POST failed')
    return NextResponse.json({ error: 'Failed to save message' }, { status: 500 })
  }
}
