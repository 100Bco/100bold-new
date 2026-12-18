import { notFound } from 'next/navigation'
import { withSocial } from '@/lib/seo'
import WebGallery from '@/components/service/WebGallery'
import Journey from '@/components/service/Journey'
import Closing from '@/components/home/Closing'
import { web as d } from '@/data/serviceDetail'
import { activeIndustries, industryBySlug, sitesFor, lowerName } from '@/data/websites'
import '@/styles/services.css'
import '@/styles/service-detail.css'
import '@/styles/web-gallery.css'

export const dynamicParams = false
export function generateStaticParams() {
  return activeIndustries.map((i) => ({ industry: i.slug }))
}

export async function generateMetadata({ params }) {
  const { industry } = await params
  const ind = industryBySlug[industry]
  if (!ind) return {}
  const n = sitesFor(industry).length
  return withSocial({
    title: `${ind.name.replace(/\b[a-z]/g, (c) => c.toUpperCase())} Website Design | 100Bold`,
    description: `${n} ${n === 1 ? 'website' : 'websites'} we designed and built for ${lowerName(ind.name)}. ${ind.line.split('. ').slice(1).join('. ')}`.trim(),
    alternates: { canonical: `/services/web-design/${industry}` },
  })
}

export default async function Page({ params }) {
  const { industry } = await params
  const ind = industryBySlug[industry]
  if (!ind || !sitesFor(industry).length) notFound()
  const url = `https://100bold.co/services/web-design/${industry}`
  const schema = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `Websites for ${ind.name}`, url, hasPart: sitesFor(industry).filter((x) => !x.concept).map((x) => ({ '@type': 'WebSite', name: x.name, url: x.url })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://100bold.co/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://100bold.co/services' },
      { '@type': 'ListItem', position: 3, name: 'Web design', item: 'https://100bold.co/services/web-design' },
      { '@type': 'ListItem', position: 4, name: ind.name, item: url },
    ] },
  ]
  return (
    <main id="main" className="sd-page">
      <WebGallery active={industry} />
      <Journey d={d.steps} />
      <Closing data={d.closing} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  )
}
