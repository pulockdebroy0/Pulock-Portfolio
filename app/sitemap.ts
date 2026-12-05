import type { MetadataRoute } from 'next'

const baseUrl = 'https://pulockdebroy.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/media`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/license`, changeFrequency: 'yearly', priority: 0.4 },
  ]
}
