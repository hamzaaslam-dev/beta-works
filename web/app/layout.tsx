import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { JsonLd, personSchema, topic } from '@/components/json-ld'
import { SmoothScroll } from '@/components/smooth-scroll'
import { services, site, team } from '@/lib/content'
import './globals.css'

const display = Bricolage_Grotesque({ variable: '--font-bricolage', subsets: ['latin'], display: 'swap' })
const body = Geist({ variable: '--font-geist', subsets: ['latin'], display: 'swap' })

export const viewport: Viewport = {
  themeColor: '#0a0a0c',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Best Web Development Company in Pakistan | Beta Works',
  description: site.tagline,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Google Search Console: paste the verification code here when available.
  // verification: { google: 'PASTE_CODE_HERE' },
  openGraph: {
    title: 'Best Web Development Company in Pakistan | Beta Works',
    description: site.tagline,
    url: '/',
    siteName: site.name,
    locale: 'en_PK',
    type: 'website',
    images: [
      {
        url: '/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Beta Works, software company in Lahore, Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Web Development Company in Pakistan | Beta Works',
    description: site.tagline,
    images: ['/brand/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180' }],
  },
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#organization`,
  name: site.name,
  alternateName: site.alternateName,
  url: site.url,
  logo: `${site.url}/brand/icon-512.png`,
  image: `${site.url}/brand/og-image.png`,
  description: site.tagline,
  email: site.email,
  telephone: site.phone,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: 31.5204, longitude: 74.3587 },
  areaServed: [
    { '@type': 'City', name: 'Lahore' },
    { '@type': 'Country', name: 'Pakistan' },
    'Worldwide',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.phone,
    email: site.email,
    contactType: 'sales',
    areaServed: ['PK', 'Worldwide'],
    availableLanguage: ['en', 'ur'],
  },
  founder: team.filter((m) => m.founder).map(personSchema),
  numberOfEmployees: { '@type': 'QuantitativeValue', value: team.length },
  knowsAbout: [
    ...services.map((s) => topic(s.name, s.entity)),
    topic('Real estate development', 'https://en.wikipedia.org/wiki/Real_estate_development'),
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Beta Works services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.name,
        url: `${site.url}/services/${s.slug}`,
      },
    })),
  },
  sameAs: site.sameAs,
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  alternateName: site.alternateName,
  url: site.url,
  inLanguage: 'en-PK',
  publisher: { '@id': `${site.url}/#organization` },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="btn btn-volt sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">
          {children}
        </main>
        <SiteFooter />
        <SmoothScroll />
        <JsonLd data={organization} />
        <JsonLd data={website} />
      </body>
    </html>
  )
}
