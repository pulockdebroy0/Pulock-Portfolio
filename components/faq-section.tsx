'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faqs } from '@/lib/faq-data'

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] },
  viewport: { once: true, margin: '0px 0px -100px 0px' },
})

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative overflow-hidden border-t border-secondary bg-background/50 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...reveal(0)} className="mb-16 max-w-3xl">
          <h2 className="font-display text-[clamp(2rem,3vw+1rem,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            Frequently asked questions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Common questions about services, experience, and how to work together. Can&apos;t find what you&apos;re looking for? Reach out directly.
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)} className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="group rounded-lg border border-secondary bg-secondary/20 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-secondary/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 text-left"
                aria-expanded={openIndex === idx}
                aria-controls={`faq-content-${idx}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-semibold text-foreground">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 ${
                      openIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    id={`faq-content-${idx}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-secondary px-6 py-4">
                      <p className="leading-relaxed text-muted-foreground">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
