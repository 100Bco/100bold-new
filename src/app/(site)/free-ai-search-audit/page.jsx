import AuditHero from '@/components/audit/AuditHero'
import ReportPreview from '@/components/audit/ReportPreview'
import StickyCta from '@/components/audit/StickyCta'
import AuditFilm from '@/components/audit/AuditFilm'
import { ReportParts, HowItWorks } from '@/components/audit/AuditTurn'
import Faq from '@/components/home/Faq'
import Closing from '@/components/home/Closing'
import { audit as d } from '@/data/audit'
import '@/styles/services.css'
import '@/styles/service-detail.css'
import '@/styles/audit.css'
import { withSocial } from '@/lib/seo'

export const metadata = withSocial({ title: d.title, description: d.description, alternates: { canonical: '/' + d.slug } })

const url = 'https://100bold.co/' + d.slug
const schema = [
  { '@context': 'https://schema.org', '@type': 'Service', name: 'Free AI Search Audit', serviceType: 'SEO and AI search audit', description: d.description, url, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, provider: { '@id': 'https://100bold.co/#organization' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: d.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://100bold.co/' },
    { '@type': 'ListItem', position: 2, name: 'Free AI Search Audit', item: url },
  ] },
]

export default function Page() {
  return (
    <main id="main" className="sd-page au-page">
      <AuditHero />
      <AuditFilm />
      <ReportParts />
      <ReportPreview />
      <HowItWorks />
      <Faq data={d.faq} />
      <Closing data={d.closing} />
      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  )
}
