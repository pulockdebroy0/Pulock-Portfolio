import { ArrowUpRight, FileText } from 'lucide-react'
import type { Publication } from '@/lib/types'

type PublicationsSectionProps = {
  publications: Publication[]
  unavailable?: boolean
}

function safeWebUrl(value?: string | null) {
  if (!value) return null

  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

function formatDate(value?: string | Date | null) {
  if (!value) return 'Date unavailable'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function PublicationsSection({
  publications,
  unavailable = false,
}: PublicationsSectionProps) {
  return (
    <section id="publications" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,3vw+1rem,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            Thoughts &amp; publications.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Writing on technology, product development, and digital strategy.
          </p>
        </div>

        {unavailable ? (
          <div className="mt-12 max-w-md rounded-[var(--radius-card)] bg-card p-7">
            <p className="font-semibold text-foreground">Publications are temporarily unavailable.</p>
            <p className="mt-1.5 text-sm text-muted-foreground">Please try again later.</p>
          </div>
        ) : publications.length === 0 ? (
          <div className="mt-12 max-w-md rounded-[var(--radius-card)] bg-card p-8">
            <FileText className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-semibold text-foreground">No publications are currently published.</p>
          </div>
        ) : (
          <div className="mt-12 max-w-3xl space-y-3">
            {publications.map((publication) => {
              const url = safeWebUrl(publication.publicationUrl)
              const content = (
                <>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      {formatDate(publication.publicationDate)}
                    </span>
                    {url && <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />}
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-foreground">
                    {publication.title}
                  </h3>
                  {publication.description && (
                    <p className="mt-2 line-clamp-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                      {publication.description}
                    </p>
                  )}
                </>
              )
              const className = 'group block rounded-[var(--radius-card)] bg-card p-6 transition-[transform,background-color] duration-300 ease-[var(--ease-out)] hover:-translate-y-1 hover:bg-secondary md:p-7'

              return url ? (
                <a
                  key={publication.id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${className} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                >
                  {content}
                  <span className="sr-only">Read publication</span>
                </a>
              ) : (
                <article key={publication.id} className={className}>
                  {content}
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
