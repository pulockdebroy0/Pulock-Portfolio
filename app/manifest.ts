import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pulock Deb Roy | Technology Entrepreneur, Co-Founder & CMO',
    short_name: 'Pulock Deb Roy',
    description: 'Technology entrepreneur and Co-Founder & CMO at Ravenence Limited, based in Sylhet, Bangladesh.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0b0c',
    theme_color: '#0b0b0c',
    scope: '/',
    icons: [
      {
        src: '/Pulock.jpeg',
        type: 'image/jpeg',
        purpose: 'any',
      },
    ],
    categories: ['business', 'productivity'],
  }
}
