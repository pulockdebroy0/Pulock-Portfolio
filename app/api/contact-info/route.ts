import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

const defaults = {
  email: 'pulock@ravenence.com',
  linkedin_name: 'Pulock Deb Roy',
  linkedin_url: 'https://www.linkedin.com/in/pulock-deb-roy-833584218',
}

async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS contact_info (
      id           SERIAL PRIMARY KEY,
      email        VARCHAR(255) NOT NULL DEFAULT 'pulock@ravenence.com',
      linkedin_name VARCHAR(255) NOT NULL DEFAULT 'Pulock Deb Roy',
      linkedin_url  VARCHAR(255) NOT NULL DEFAULT 'https://www.linkedin.com/in/pulock-deb-roy-833584218',
      updated_at   TIMESTAMPTZ DEFAULT NOW()
    )
  `
}

export async function GET() {
  try {
    await ensureTable()
    const rows = await sql`SELECT email, linkedin_name, linkedin_url FROM contact_info LIMIT 1`
    return NextResponse.json(rows.length > 0 ? rows[0] : defaults)
  } catch {
    return NextResponse.json(defaults)
  }
}

export async function PUT(request: NextRequest) {
  const user = await getCurrentUser(request)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { email, linkedin_name, linkedin_url } = await request.json()

    if (!email || !linkedin_name || !linkedin_url) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    await ensureTable()
    const existing = await sql`SELECT id FROM contact_info LIMIT 1`

    if (existing.length === 0) {
      await sql`
        INSERT INTO contact_info (email, linkedin_name, linkedin_url)
        VALUES (${email}, ${linkedin_name}, ${linkedin_url})
      `
    } else {
      await sql`
        UPDATE contact_info
        SET email        = ${email},
            linkedin_name = ${linkedin_name},
            linkedin_url  = ${linkedin_url},
            updated_at   = NOW()
        WHERE id = ${existing[0].id}
      `
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[contact-info] PUT error:', error)
    return NextResponse.json({ error: 'Failed to update contact info' }, { status: 500 })
  }
}
