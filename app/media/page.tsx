import type { Metadata } from 'next'
import { MediaGallery } from '@/components/media-gallery'
import { getPublicMedia } from '@/lib/public-content'
import type { Media } from '@/lib/types'

const siteUrl = 'https://pulockdebroy.com'
const mediaDescription =
  'Browse public media and profile images from Pulock Deb Roy, technology entrepreneur and Co-Founder & CMO of Ravenence Limited.'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Media Gallery | Pulock Deb Roy',
  description: mediaDescription,
  openGraph: {
    title: 'Media Gallery | Pulock Deb Roy',
    description: mediaDescription,
    type: 'website',
    url: `${siteUrl}/media`,
    images: [
      {
        url: `${siteUrl}/Pulock.jpeg`,
        alt: 'Pulock Deb Roy',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Media Gallery | Pulock Deb Roy',
    description: mediaDescription,
    images: [`${siteUrl}/Pulock.jpeg`],
  },
  alternates: {
    canonical: `${siteUrl}/media`,
  },
}

export default async function MediaPage() {
  let media: Media[] = []
  let unavailable = false

  try {
    media = await getPublicMedia()
  } catch {
    unavailable = true
    console.warn('[v0] Public media data is unavailable.')
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/media#collection`,
    name: 'Media Gallery | Pulock Deb Roy',
    description: mediaDescription,
    url: `${siteUrl}/media`,
    about: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
    },
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="mb-4 text-5xl font-serif font-bold text-foreground">Media Gallery</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-foreground/70">
            Browse public media and profile images from Pulock Deb Roy&apos;s work and professional profile.
          </p>
        </div>
        <MediaGallery media={media} unavailable={unavailable} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  )
}
