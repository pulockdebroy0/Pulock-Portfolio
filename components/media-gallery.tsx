'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Media } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

type MediaGalleryProps = {
  media: Media[]
  unavailable?: boolean
}

export function MediaGallery({ media, unavailable = false }: MediaGalleryProps) {
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null)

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
    <DialogTrigger
      key={item.id}
      asChild
      onClick={() => setSelectedMedia(item)}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        className={`group relative block w-full overflow-hidden rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${featuredCard ? 'aspect-video' : 'aspect-square'}`}
      >
        <Image
          src={item.imageUrl}
          alt={item.altText || item.title}
          fill
          sizes={featuredCard ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'}
          loading="lazy"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 to-transparent p-4 pt-10 text-foreground">
          <span className={`${featuredCard ? 'text-xl' : 'text-sm'} block font-semibold`}>
            {item.title}
          </span>
          {featuredCard && item.description && (
            <span className="mt-1 block line-clamp-2 text-sm text-foreground/80">
              {item.description}
            </span>
          )}
        </span>
      </button>
    </DialogTrigger>
  )

  return (
    <Dialog
      open={Boolean(selectedMedia)}
      onOpenChange={(open) => {
        if (!open) setSelectedMedia(null)
      }}
    >
      <div className="space-y-12">
        {featured.length > 0 && (
          <section aria-labelledby="featured-heading">
            <h2 id="featured-heading" className="mb-6 text-3xl font-serif font-bold text-foreground">
              Featured
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {featured.map((item) => card(item, true))}
            </div>
          </section>
        )}
        {rest.length > 0 && (
          <section aria-labelledby="gallery-heading">
            <h2 id="gallery-heading" className="mb-6 text-3xl font-serif font-bold text-foreground">
              Gallery
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((item) => card(item))}
            </div>
          </section>
        )}
      </div>
      <DialogContent className="max-h-[90vh] w-full overflow-y-auto sm:max-w-5xl">
        {selectedMedia && (
          <>
            <div className="overflow-hidden rounded-lg bg-secondary">
              <Image
                src={selectedMedia.imageUrl}
                alt={selectedMedia.altText || selectedMedia.title}
                width={1600}
                height={1200}
                sizes="(max-width: 768px) 100vw, 80vw"
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>
            <DialogHeader>
              <DialogTitle className="text-balance text-xl font-semibold">
                {selectedMedia.title}
              </DialogTitle>
              <DialogDescription className="text-left leading-relaxed">
                {selectedMedia.description || selectedMedia.altText || 'Media item from Pulock Deb Roy’s gallery.'}
              </DialogDescription>
            </DialogHeader>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
