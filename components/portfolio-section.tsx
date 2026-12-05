'use client'

import { motion, MotionConfig } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { PortfolioItem } from '@/lib/types'

const easeOut = [0.16, 1, 0.3, 1] as const

type PortfolioSectionProps = {
  items: PortfolioItem[]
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

export function PortfolioSection({ items, unavailable = false }: PortfolioSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section id="portfolio" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,3vw+1rem,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
              Selected projects.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Selected work in web applications, AI tools, and digital experiences.
            </p>
          </div>

          {unavailable ? (
            <div className="mt-12 max-w-md rounded-[var(--radius-card)] bg-card p-7">
              <p className="font-semibold text-foreground">Projects are temporarily unavailable.</p>
              <p className="mt-1.5 text-sm text-muted-foreground">Please try again later.</p>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-12 max-w-md rounded-[var(--radius-card)] bg-card p-8">
              <p className="font-semibold text-foreground">No projects are currently published.</p>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
              {items.map((item, index) => {
                const techList = item.technologies
                  ? item.technologies.split(',').map((technology) => technology.trim()).filter(Boolean)
                  : []
                const projectUrl = safeWebUrl(item.projectUrl)

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, ease: easeOut, delay: (index % 2) * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="group overflow-hidden rounded-[var(--radius-card)] bg-card"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                      <Image
                        src={item.imageUrl || '/placeholder.svg'}
                        alt={item.title}
                        fill
                        unoptimized
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>

                      {techList.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {techList.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-muted-foreground"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}

                      {projectUrl && (
                        <a
                          href={projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary transition-colors duration-200 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        >
                          View project
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </motion.article>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  )
}
