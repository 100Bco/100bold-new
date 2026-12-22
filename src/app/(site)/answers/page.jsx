import Link from 'next/link'
import { notFound } from 'next/navigation'
import { topics, liveAnswers } from '@/data/answers'
import '@/styles/legal.css'
import '@/styles/answers.css'
import { withSocial } from '@/lib/seo'

export const metadata = withSocial({
  title: 'Answers: SEO, AI Search, Websites and Growth for Service Businesses | 100Bold',
  description: 'Short, direct answers about 100Bold and about growing a service business with SEO, AI search, websites, ads, LinkedIn for CEOs and AI video.',
  alternates: { canonical: '/answers' },
})

const groups = topics.map((t) => ({ ...t, items: liveAnswers.filter((x) => x.topic === t.id) })).filter((g) => g.items.length)

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '100Bold Answers',
  url: 'https://100bold.co/answers',
  isPartOf: { '@id': 'https://100bold.co/#website' },
  publisher: { '@id': 'https://100bold.co/#organization' },
}

export default function Page() {
  if (!liveAnswers.length) notFound() // nothing approved yet: the library stays off the live site
  return (
    <article className="lg">
      <div className="mx">
        <header className="lg-head lg-head-wide">
          <p className="lg-eyebrow">Answers</p>
          <h1 className="lg-h1">Straight answers</h1>
          <div className="lg-intro"><p>One question per page, answered first. Every answer comes from what is already on 100bold.co, with links to the page it comes from.</p></div>
        </header>
        <div className="sm-grid an-list">
          {groups.map((g) => (
            <section key={g.id} className="sm-col">
              <h2>{g.name}</h2>
              <ul>{g.items.map((x) => (
                <li key={x.slug}><Link href={`/answers/${x.slug}`}>{x.q}{x.status !== 'approved' && <span className="an-draft">Draft</span>}</Link></li>
              ))}</ul>
            </section>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </article>
  )
}
