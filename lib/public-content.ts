import 'server-only'
import sql from '@/lib/db'
import type { Media, PortfolioItem, Publication } from '@/lib/types'

export async function getPublicPortfolioItems(): Promise<PortfolioItem[]> {
  const rows = (await sql`
    SELECT
      id,
      title,
      description,
      image_url as "imageUrl",
      project_url as "projectUrl",
      technologies,
      order_index as "orderIndex",
      created_at as "createdAt",
      updated_at as "updatedAt"
    FROM portfolio
    ORDER BY order_index ASC, created_at DESC
  `) as unknown as PortfolioItem[]

  return rows.map((row) => ({ ...row, id: String(row.id) }))
}

export async function getPublicPublications(): Promise<Publication[]> {
  const rows = (await sql`
    SELECT
      id,
      title,
      description,
      image_url as "imageUrl",
      publication_url as "publicationUrl",
      publication_date as "publicationDate",
      order_index as "orderIndex",
      created_at as "createdAt",
      updated_at as "updatedAt"
    FROM publications
    ORDER BY publication_date DESC NULLS LAST, order_index ASC
  `) as unknown as Publication[]

  return rows.map((row) => ({ ...row, id: String(row.id) }))
}

export async function getPublicMedia(): Promise<Media[]> {
  const rows = (await sql`
    SELECT
      id,
      title,
      description,
      image_url as "imageUrl",
      alt_text as "altText",
      slug,
      featured,
      created_at as "createdAt",
      updated_at as "updatedAt"
    FROM media
    WHERE slug IS NOT NULL AND slug <> ''
    ORDER BY featured DESC, created_at DESC
  `) as unknown as Media[]

  return rows.map((row) => ({ ...row, id: String(row.id) }))
}
