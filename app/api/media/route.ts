import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { createUniqueMediaSlug } from '@/lib/media-slug'
import { getCurrentUser } from '@/lib/auth'

// GET all media
export async function GET() {
  try {
    const media = await sql`
      SELECT id, title, description, image_url as "imageUrl", alt_text as "altText", slug, featured, created_at as "createdAt", updated_at as "updatedAt"
      FROM media
      ORDER BY created_at DESC
    `
    return NextResponse.json(media)
  } catch (error) {
    console.error('[v0] Error fetching media:', error)
    return NextResponse.json({ error: 'Failed to fetch media' }, { status: 500 })
  }
}

// POST new media
export async function POST(request: NextRequest) {
  if (!await getCurrentUser(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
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

  const body = input as { title?: unknown; description?: unknown; imageUrl?: unknown; altText?: unknown; featured?: unknown }
  const title = typeof body.title === 'string' ? body.title.trim() : ''
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  const imageUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : ''
  const altText = typeof body.altText === 'string' ? body.altText.trim() : title
  const featured = body.featured === undefined ? false : body.featured
  let parsedImageUrl: URL | null = null
  try {
    parsedImageUrl = new URL(imageUrl)
  } catch {
    parsedImageUrl = null
  }

  if (!title || title.length > 255 || !imageUrl || imageUrl.length > 2048 || parsedImageUrl?.protocol !== 'https:' || parsedImageUrl.username || parsedImageUrl.password) {
    return NextResponse.json({ error: 'Enter a title and a valid HTTPS image URL' }, { status: 400 })
  }
  if (description.length > 5000 || altText.length > 255 || typeof featured !== 'boolean') {
    return NextResponse.json({ error: 'Media fields exceed allowed limits or have invalid types' }, { status: 400 })
  }

  try {
    const slug = await createUniqueMediaSlug(title)
    const result = await sql`
      INSERT INTO media (title, description, image_url, alt_text, slug, featured)
      VALUES (${title}, ${description}, ${imageUrl}, ${altText || title}, ${slug}, ${featured})
      RETURNING id, title, description, image_url as "imageUrl", alt_text as "altText", slug, featured, created_at as "createdAt", updated_at as "updatedAt"
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating media:', error)
    return NextResponse.json({ error: 'Failed to create media' }, { status: 500 })
  }
}
