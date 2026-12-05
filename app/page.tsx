import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { StorySection } from '@/components/story-section'
import AboutSection from '@/components/about-section'
import { ServicesSection } from '@/components/services-section'
import { PortfolioSection } from '@/components/portfolio-section'
import PublicationsSection from '@/components/publications-section'
import { LifeActivitiesSection } from '@/components/life-activities-section'
import FAQSection from '@/components/faq-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'
import FloatingBackground from '@/components/floating-background'
import { faqs } from '@/lib/faq-data'
import { getPublicPortfolioItems, getPublicPublications } from '@/lib/public-content'

const siteUrl = 'https://pulockdebroy.com'
const homePageTitle = 'Pulock Deb Roy | Technology Entrepreneur, Co-Founder & CMO'
const homePageDescription =
  'Technology entrepreneur Pulock Deb Roy is Co-Founder & CMO at Ravenence Limited in Sylhet, Bangladesh, working across full-stack development, AI automation, and digital strategy.'

const homePageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/#webpage`,
      name: homePageTitle,
      description: homePageDescription,
      url: `${siteUrl}/`,
      author: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en-US',
      isPartOf: { '@id': `${siteUrl}/#website` },
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      name: 'Pulock Deb Roy',
      url: `${siteUrl}/`,
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
}

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [portfolioResult, publicationsResult] = await Promise.allSettled([
    getPublicPortfolioItems(),
    getPublicPublications(),
  ])

  const portfolioUnavailable = portfolioResult.status === 'rejected'
  const publicationsUnavailable = publicationsResult.status === 'rejected'

  if (portfolioUnavailable) console.warn('[v0] Public portfolio data is unavailable.')
  if (publicationsUnavailable) console.warn('[v0] Public publication data is unavailable.')

  return (
    <main className="min-h-screen bg-background">
      <FloatingBackground />
      <Navbar />
      <HeroSection />
      <StorySection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection
        items={portfolioUnavailable ? [] : portfolioResult.value}
        unavailable={portfolioUnavailable}
      />
      <PublicationsSection
        publications={publicationsUnavailable ? [] : publicationsResult.value}
        unavailable={publicationsUnavailable}
      />
      <LifeActivitiesSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageJsonLd) }}
      />
    </main>
  )
}
