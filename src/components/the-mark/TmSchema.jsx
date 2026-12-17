import { SITE } from '@/lib/seo'

/* Structured data for The Mark pages: breadcrumb trail, the page itself, and (on the
   program's main page) the LinkedIn for CEOs service. Uses only facts already on the page. */
const BASE = [
  ['Home', '/'],
  ['Services', '/services'],
  ['LinkedIn for CEOs', '/services/linkedin-for-ceos'],
]

export default function TmSchema({ trail = [], name, description, path, service = false }) {
  const crumbs = [...BASE, ...trail]
  const url = SITE + path
  const graph = [
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + (p === '/' ? '' : p) })),
    },
    {
      '@type': 'WebPage',
      '@id': url + '#webpage',
      url,
      name,
      description,
      isPartOf: { '@id': SITE + '/#website' },
      breadcrumb: { '@id': url + '#breadcrumb' },
      ...(service ? { mainEntity: { '@id': url + '#service' } } : {}),
    },
  ]
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': url + '#service',
      name: 'LinkedIn for CEOs',
      alternateName: 'The Mark',
      serviceType: 'LinkedIn management for founders and CEOs',
      description,
      url,
      provider: { '@id': SITE + '/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
    })
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />
}
