import type { MetadataRoute } from 'next'

const privatePaths = ['/admin', '/admin/*', '/api', '/api/*']
const searchAndUserInitiatedBots = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'PerplexityBot',
  'Claude-SearchBot',
  'ChatGPT-User',
  'Perplexity-User',
  'Claude-User',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: privatePaths,
      },
      {
        userAgent: searchAndUserInitiatedBots,
        allow: '/',
        disallow: privatePaths,
      },
    ],
    sitemap: 'https://pulockdebroy.com/sitemap.xml',
  }
}
