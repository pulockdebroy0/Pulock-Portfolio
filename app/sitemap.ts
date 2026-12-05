import type { MetadataRoute } from 'next'
import sql from '@/lib/db'

export const dynamic = 'force-dynamic'

const baseUrl = 'https://pulockdebroy.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapEntries: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/media`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/license`, changeFrequency: 'yearly', priority: 0.4 },
  ]

  try {
    const media = (await sql`
      SELECT slug, updated_at as "updatedAt"
      FROM media
      WHERE slug IS NOT NULL AND slug <> ''
    `) as unknown as Array<{ slug: string; updatedAt: Date | string | null }>

    sitemapEntries.push(
      ...media.map((item) => {
        const updatedAt = item.updatedAt ? new Date(item.updatedAt) : null
        const validLastModified = updatedAt && !Number.isNaN(updatedAt.getTime())

        return {
          url: `${baseUrl}/media/${encodeURIComponent(item.slug)}`,
          ...(validLastModified ? { lastModified: updatedAt } : {}),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        }
      })
    )
  } catch {
    console.warn('[v0] Media entries unavailable while generating the sitemap.')
  }

  return sitemapEntries
}
