import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Bricolage_Grotesque } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Toaster } from '@/components/ui/sonner'
import { faqs } from '@/lib/faq-data'
import './globals.css'

const siteUrl = 'https://pulockdebroy.com'
const metadataTitle = 'Pulock Deb Roy | Entrepreneur, Co-Founder & CMO'
const metadataDescription =
  'Pulock Deb Roy is an entrepreneur and Co-Founder & CMO at Ravenence Limited in Sylhet, Bangladesh, focused on web development, AI automation, and digital strategy.'
const ravenenceOrganizationId = 'https://ravenence.com/#organization'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: metadataTitle,
  description: metadataDescription,
  authors: [{ name: 'Pulock Deb Roy', url: `${siteUrl}/` }],
  creator: 'Pulock Deb Roy',
  publisher: 'Pulock Deb Roy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    title: metadataTitle,
    description: metadataDescription,
    type: 'website',
    url: `${siteUrl}/`,
    siteName: 'Pulock Deb Roy',
    locale: 'en_US',
    images: [
      {
        url: `${siteUrl}/Pulock.jpeg`,
        alt: 'Pulock Deb Roy, entrepreneur and Co-Founder & CMO at Ravenence Limited',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@pulockdebroy',
    site: '@pulockdebroy',
    images: [`${siteUrl}/Pulock.jpeg`],
    title: metadataTitle,
    description: metadataDescription,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      {
        url: '/icon-light-32x32.png',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  referrer: 'strict-origin-when-cross-origin',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark',
  themeColor: '#0b0b0c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Pulock Deb Roy',
        alternateName: ['Pulock Deb Roy', 'Pulock', 'Pulock Deb', 'Pulock Kumar Deb Roy'],
        jobTitle: 'Co-Founder & Chief Marketing Officer (CMO)',
        hasOccupation: [
          { '@type': 'Occupation', name: 'Entrepreneur' },
          { '@type': 'Occupation', name: 'Co-Founder' },
          { '@type': 'Occupation', name: 'Founder' },
          { '@type': 'Occupation', name: 'Researcher' },
        ],
        url: `${siteUrl}/`,
        mainEntityOfPage: {
          '@type': 'ProfilePage',
          '@id': `${siteUrl}/#profilepage`,
        },
        image: {
          '@type': 'ImageObject',
          url: `${siteUrl}/Pulock.jpeg`,
        },
        email: 'pulock@ravenence.com',
        telephone: '+88-01739-161076',
        givenName: 'Pulock',
        familyName: 'Deb Roy',
        description: metadataDescription,
        nationality: {
          '@type': 'Country',
          name: 'Bangladesh',
        },
        homeLocation: {
          '@type': 'Place',
          name: 'Sylhet, Bangladesh',
        },
        sameAs: [
          'https://www.linkedin.com/in/pulock-deb-roy-833584218/',
          'https://www.facebook.com/pulockdebroy.dip.9/',
          'https://www.instagram.com/pulock_deb_roy/',
          'https://www.threads.com/@pulock_deb_roy',
          'https://www.youtube.com/@pulockdebroy',
          'https://x.com/pulockdebroy',
          'https://scholar.google.com/citations?user=qH708uoAAAAJ&hl=en',
          'https://www.ravenence.com/team/pulock-deb-roy',
          `${siteUrl}/`,
        ],
        worksFor: {
          '@type': 'Organization',
          '@id': ravenenceOrganizationId,
          name: 'Ravenence Limited',
          url: 'https://www.ravenence.com/',
        },
        memberOf: [
          {
            '@type': 'Organization',
            '@id': ravenenceOrganizationId,
            name: 'Ravenence Limited',
            url: 'https://www.ravenence.com/',
          },
        ],
        knowsAbout: [
          'Entrepreneurship',
          'Full-Stack Web Development',
          'Next.js Development',
          'React Development',
          'UI/UX Design',
          'Brand Strategy',
          'AI Automation Systems',
          'PostgreSQL Database Architecture',
          'CRM Integration',
          'Digital Strategy',
          'Product Development',
          'API Development',
          'Digital Marketing',
          'SEO',
          'Digital Transformation',
          'Artificial Intelligence',
          'Business Strategy',
          'Research',
        ],
        skills: [
          'Next.js',
          'React',
          'TypeScript',
          'PostgreSQL',
          'UI/UX Design',
          'AI Automation',
          'Full-stack Development',
          'Web Development',
          'Digital Marketing',
          'Brand Strategy',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Professional',
          email: 'pulock@ravenence.com',
          telephone: '+88-01739-161076',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://ravenence.com/#organization',
        name: 'Ravenence Limited',
        url: 'https://ravenence.com',
        logo: 'https://www.ravenence.com/icon-512.png',
        description:
          'Ravenence rebuilds business websites around the questions customers ask Google and AI, then keeps publishing answers and tracks how often each client is found and named.',
        founder: {
          '@id': `${siteUrl}/#person`,
        },
        employee: {
          '@id': `${siteUrl}/#person`,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Sylhet',
          addressCountry: 'BD',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Pulock Deb Roy',
        description: metadataDescription,
        url: `${siteUrl}/`,
        publisher: {
          '@id': `${siteUrl}/#person`,
        },
        mainEntity: {
          '@id': `${siteUrl}/#person`,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/`,
        name: metadataTitle,
        description: metadataDescription,
        url: `${siteUrl}/`,
        author: {
          '@id': `${siteUrl}/#person`,
        },
        inLanguage: 'en-US',
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
        mainEntity: {
          '@id': `${siteUrl}/#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profilepage`,
        name: 'Pulock Deb Roy',
        url: `${siteUrl}/`,
        mainEntity: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
        },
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

  return (
    <html lang="en" className="bg-background">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} font-sans antialiased grain`}>
        {children}
        <Toaster position="bottom-right" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
