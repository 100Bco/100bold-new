import Link from 'next/link'
import { notFound } from 'next/navigation'
import { topics, liveAnswers, answerBySlug } from '@/data/answers'
import { pageName } from '@/lib/answers'
import '@/styles/legal.css'
import '@/styles/answers.css'
import { withSocial } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() {
  return liveAnswers.map((x) => ({ slug: x.slug }))
}

const cut = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…')

export async function generateMetadata({ params }) {
  const { slug } = await params
  const x = answerBySlug(slug)
  if (!x) return {}
  return withSocial({
    title: `${x.q} | 100Bold`,
    description: cut(x.a),
    alternates: { canonical: `/answers/${x.slug}` },
    ...(x.status !== 'approved' ? { robots: { index: false, follow: false } } : {}),
  })
}

export default async function Page({ params }) {
  const { slug } = await params
  const x = answerBySlug(slug)
  if (!x) notFound()
  const topic = topics.find((t) => t.id === x.topic)
  const related = liveAnswers.filter((y) => y.topic === x.topic && y.slug !== x.slug).slice(0, 4)
  const url = `https://100bold.co/answers/${x.slug}`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        url,
        isPartOf: { '@id': 'https://100bold.co/#website' },
        publisher: { '@id': 'https://100bold.co/#organization' },
        mainEntity: { '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: [x.a, ...(x.more || [])].join(' ') } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://100bold.co/' },
          { '@type': 'ListItem', position: 2, name: 'Answers', item: 'https://100bold.co/answers' },
          { '@type': 'ListItem', position: 3, name: x.q, item: url },
        ],
      },
    ],
  }

  return (
    <article className="lg">
      <div className="mx">
        <header className="lg-head lg-head-wide">
          <p className="an-crumbs"><Link href="/answers">Answers</Link> / {topic?.name}{x.status !== 'approved' && <span className="an-draft">Draft, not live</span>}</p>
          <h1 className="lg-h1 an-h1">{x.q}</h1>
          <div className="an-answer">
            <p className="an-label">Short answer</p>
            <p>{x.a}</p>
          </div>
        </header>
        {x.more?.length > 0 && <div className="an-body">{x.more.map((p) => <p key={p}>{p}</p>)}</div>}
        <section className="an-block">
          <h2>Where this comes from on our site</h2>
          <ul>{x.from.map((p) => <li key={p}><Link href={p}>{pageName(p)}</Link></li>)}</ul>
        </section>
        {related.length > 0 && (
          <section className="an-block">
            <h2>Related questions</h2>
            <ul>{related.map((y) => <li key={y.slug}><Link href={`/answers/${y.slug}`}>{y.q}</Link></li>)}</ul>
          </section>
        )}
        <div className="an-cta">
          <Link className="an-btn" href="/contact">Book a call</Link>
          <p>In 30 minutes, we review where you stand and tell you what we would do first.</p>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </article>
  )
}
