import Script from 'next/script'
import CookieBanner from '@/components/CookieBanner'
import ChatWidget from '@/components/ChatWidget'
import { Analytics } from '@vercel/analytics/next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import RevealObserver from '@/components/RevealObserver'
import SmoothScroll from '@/lib/SmoothScroll'
import Cursor from '@/components/Cursor'
import { company } from '@/data/company'
import { SITE } from '@/lib/seo'
import './globals.css'
import '@/styles/kinetic.css'
import '@/styles/home.css'
import '@/styles/hero-stream.css'
import '@/styles/run-answer.css'
import '@/styles/process-gauge.css'
import '@/styles/sections.css'
import '@/styles/cookie.css'

const POSITIONING = '100Bold is a growth agency for $5M+ service businesses. We get you found on Google and in AI search, turn ad spend into signed clients and booked jobs, and make your CEO the best-known name in your market.'

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: '100Bold | Growth Agency for $5M+ Service Businesses',
    template: '%s',
  },
  description: '100Bold helps $5M+ service businesses win more of the right clients through SEO and AI search, Meta ads, and LinkedIn for CEOs. Based in Austin, Texas.',
  openGraph: {
    title: '100Bold | Growth Agency for $5M+ Service Businesses',
    description: 'Growth agency for $5M+ service businesses. SEO and AI search, Meta ads, and LinkedIn for CEOs.',
    siteName: '100Bold',
    locale: 'en_US',
    images: [{ url: '/og/home.png?v=3', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.png' },
}

/* One connected entity graph for the whole site. Contact details come from company.js,
   so the address, phone and email stay identical everywhere they appear. */
const [street, city, stateZip] = company.address.split(', ')
const [region, postalCode] = stateZip.split(' ')
const ORG_ID = SITE + '/#organization'

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: company.name,
      alternateName: '100Bold Agency',
      url: SITE,
      logo: { '@type': 'ImageObject', '@id': SITE + '/#logo', url: SITE + '/logo.png', width: 1499, height: 921 },
      image: { '@id': SITE + '/#logo' },
      description: POSITIONING,
      email: company.email,
      telephone: '+1-' + company.phone,
      address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressRegion: region, postalCode, addressCountry: 'US' },
      areaServed: { '@type': 'Country', name: 'United States' },
      founder: { '@type': 'Person', '@id': SITE + '/about#minh-mac', name: 'Minh Mac', jobTitle: 'Founder', url: SITE + '/about' },
      sameAs: [
        'https://www.facebook.com/100bold.co',
        'https://www.linkedin.com/company/100bold',
        'https://www.instagram.com/100bold.co/',
      ],
      slogan: 'Start Brave. Stay Bold.',
      knowsAbout: ['AI SEO', 'Generative engine optimization', 'Local SEO', 'Web design', 'Meta ads', 'LinkedIn for CEOs', 'AI video production'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          ['SEO and AI Search', '/services/seo-ai-search'],
          ['Web design', '/services/web-design'],
          ['Meta ads', '/services/meta-ads'],
          ['AI Production', '/services/ai-production'],
          ['LinkedIn for CEOs', '/services/linkedin-for-ceos'],
        ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': SITE + path + '#service', name, url: SITE + path, provider: { '@id': ORG_ID } } })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': SITE + '/#website',
      name: company.name,
      url: SITE,
      description: POSITIONING,
      inLanguage: 'en-US',
      publisher: { '@id': ORG_ID },
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Bebas+Neue&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SmoothScroll />
        <Cursor />
        <RevealObserver />
        <Nav />
        {children}
        <Footer />

        {/* Schema Markup */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />

        {/* Cookie notice; loads Google Analytics only after consent */}
        <CookieBanner />
        <ChatWidget />

        {/* Wistia Video */}
        <Script src="https://fast.wistia.com/player.js" strategy="lazyOnload" />
        <Script src="https://fast.wistia.com/embed/futnh0kwqu.js" strategy="lazyOnload" type="module" />

        <Analytics />
      </body>
    </html>
  )
}
