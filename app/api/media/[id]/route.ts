import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { createUniqueMediaSlug } from '@/lib/media-slug'
import { getCurrentUser } from '@/lib/auth'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!await getCurrentUser(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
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
    const { id } = await params
    let parsedImageUrl: URL | null = null
    try {
      parsedImageUrl = new URL(imageUrl)
    } catch {
      parsedImageUrl = null
    }

    if (!title || title.length > 255 || !imageUrl || imageUrl.length > 2048 || parsedImageUrl?.protocol !== 'https:' || parsedImageUrl.username || parsedImageUrl.password) {
      return NextResponse.json(
        { error: 'Title and image URL are required' },
        { status: 400 }
      )
    }

    if (description.length > 5000 || altText.length > 255 || typeof featured !== 'boolean') {
      return NextResponse.json({ error: 'Media fields exceed allowed limits or have invalid types' }, { status: 400 })
    }

    const slug = await createUniqueMediaSlug(title, id)
    const result = await sql`
      UPDATE media
      SET title = ${title}, description = ${description || ''}, image_url = ${imageUrl}, alt_text = ${altText || title}, slug = ${slug}, featured = ${featured || false}, updated_at = NOW()
      WHERE id = ${id}
      RETURNING id, title, description, image_url as "imageUrl", alt_text as "altText", slug, featured, created_at as "createdAt", updated_at as "updatedAt"
    `

    if (result.length === 0) {
      return NextResponse.json({ error: 'Media not found' }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error('[v0] Error updating media:', error)
    return NextResponse.json({ error: 'Failed to update media' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!await getCurrentUser(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id } = await params

    const result = await sql`
      DELETE FROM media
      WHERE id = ${id}
      RETURNING id
    `

    if (result.length === 0) {
      return NextResponse.json({ error: 'Media not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Media deleted successfully' })
  } catch (error) {
    console.error('[v0] Error deleting media:', error)
    return NextResponse.json({ error: 'Failed to delete media' }, { status: 500 })
  }
}
