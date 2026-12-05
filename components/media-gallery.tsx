import Link from 'next/link'
import type { Media } from '@/lib/types'

type MediaGalleryProps = {
  media: Media[]
  unavailable?: boolean
}

export function MediaGallery({ media, unavailable = false }: MediaGalleryProps) {
  if (unavailable) {
    return (
      <p className="py-12 text-center text-foreground/70" role="status">
        The media gallery is temporarily unavailable. Please try again later.
      </p>
    )
  }

  if (media.length === 0) {
    return (
      <p className="py-12 text-center text-foreground/70">
        No media items are currently published.
      </p>
    )
  }

  const featured = media.filter((item) => item.featured)
  const rest = media.filter((item) => !item.featured)
  const card = (item: Media, featuredCard = false) => (
    <Link
      key={item.id}
      href={`/media/${encodeURIComponent(item.slug)}`}
      className={`group relative block w-full overflow-hidden rounded-lg ${featuredCard ? 'aspect-video' : 'aspect-square'}`}
      aria-label={`Open ${item.title}`}
    >
      <img
        src={item.imageUrl}
        alt={item.altText || item.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 to-transparent p-4 pt-10 text-foreground">
        <span className={`${featuredCard ? 'text-xl' : 'text-sm'} block font-semibold`}>{item.title}</span>
        {featuredCard && item.description && <span className="mt-1 block line-clamp-2 text-sm text-foreground/80">{item.description}</span>}
      </span>
    </Link>
  )

  return (
    <div className="space-y-12">
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="mb-6 text-3xl font-serif font-bold text-foreground">Featured</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">{featured.map((item) => card(item, true))}</div>
        </section>
      )}
      {rest.length > 0 && (
        <section aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" className="mb-6 text-3xl font-serif font-bold text-foreground">Gallery</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{rest.map((item) => card(item))}</div>
        </section>
      )}
    </div>
  )
}
