import { notFound } from 'next/navigation'
import Icon from '@/components/pricing/Icon'
import HowWeWork from '@/components/pricing/HowWeWork'
import HeroPhoto from '@/components/pricing/HeroPhoto'
import { pricingPages, pricingBySlug, howWeWork, groupsFor, BOOK_URL } from '@/data/pricing'

/* One pricing page. Served at its own subdomain (middleware rewrites e.g. pi-law-pricing.100bold.co/ to here) */

export const dynamicParams = false
export function generateStaticParams() {
  return pricingPages.map((p) => ({ page: p.slug }))
}

export async function generateMetadata({ params }) {
  const { page } = await params
  const p = pricingBySlug[page]
  if (!p) return {}
  return {
    metadataBase: new URL(`https://${p.host}`),
    title: p.title,
    description: p.description,
    alternates: { canonical: `https://${p.host}/` },
    openGraph: { title: p.title, description: p.description, url: `https://${p.host}/`, siteName: '100Bold', type: 'website' },
    twitter: { card: 'summary_large_image' },
    robots: { index: false, follow: false, nocache: true },
  }
}

const Book = ({ children, className = 'pr-btn pr-btn-red' }) => (
  <a href={BOOK_URL} className={className}>{children} <Icon name="arrow" size={18} /></a>
)

export default async function PricingPage({ params }) {
  const { page } = await params
  const p = pricingBySlug[page]
  if (!p) notFound()
  const hasFee = p.rows.some((r) => r.fee)

  return (
    <>
      <header className="pr-top">
        <div className="pr-wrap pr-top-in">
          <a href="https://100bold.co/" className="pr-logo" aria-label="100Bold home"><img src="/100BOLD - OP3-09 (1).png" alt="100Bold" /></a>
          <nav className="pr-nav" aria-label="Pricing by industry">
            {pricingPages.map((x) => (
              <a key={x.slug} href={`https://${x.host}/`} className={x.slug === p.slug ? 'on' : ''} aria-current={x.slug === p.slug ? 'page' : undefined}>{x.nav}</a>
            ))}
          </nav>
          <a href={BOOK_URL} className="pr-btn pr-btn-dark pr-top-cta">Book a call</a>
        </div>
        <nav className="pr-mnav" aria-label="Pricing by industry">
          {pricingPages.map((x) => (
            <a key={x.slug} href={`https://${x.host}/`} className={x.slug === p.slug ? 'on' : ''}>{x.nav}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        {/* 1. Hero. With a photo: headline on cream, then a wide cinematic photo whose bottom edge the package card
            overlaps, so the hero runs straight into the price. Without one: the industry's 3D object on a cream stage. */}
        {p.photo ? (
          <section className="pr-hero pr-hero-photo">
            <div className="pr-wrap">
              <div className="pr-hero-top">
                <div>
                  <p className="pr-eyebrow"><span className="pr-ic"><Icon name={p.icon} size={20} /></span>Pricing · {p.industry}</p>
                  <h1>{p.h1}</h1>
                </div>
                <div className="pr-hero-side">
                  <p className="pr-sub">{p.sub}</p>
                  <div className="pr-hero-act">
                    <Book>Book a call</Book>
                    <p className="pr-from"><span>{p.pack.name} from</span><b>{p.pack.price}</b><span>{p.pack.per.replace('/ ', '/')}</span></p>
                  </div>
                </div>
              </div>
              <HeroPhoto src={p.photo}>
                <span className="pr-chip c1"><Icon name="calendar" size={16} />Month to month</span>
                <span className="pr-chip c2"><Icon name="key" size={16} />You own everything</span>
              </HeroPhoto>
            </div>
          </section>
        ) : (
          <section className="pr-hero">
            <div className="pr-wrap pr-hero-in">
              <div className="pr-hero-copy">
                <p className="pr-eyebrow"><span className="pr-ic"><Icon name={p.icon} size={20} /></span>Pricing · {p.industry}</p>
                <h1>{p.h1}</h1>
                <p className="pr-sub">{p.sub}</p>
                <div className="pr-hero-act">
                  <Book>Book a call</Book>
                  <p className="pr-from"><span>{p.pack.name} from</span><b>{p.pack.price}</b><span>{p.pack.per.replace('/ ', '/')}</span></p>
                </div>
              </div>
              <div className="pr-stage" aria-hidden="true">
                <span className="pr-ring" />
                <img className="pr-obj" src={`/pricing/3d/${p.obj}.webp`} alt="" width={682} height={576} />
                <span className="pr-chip c1"><Icon name="calendar" size={16} />Month to month</span>
                <span className="pr-chip c2"><Icon name="key" size={16} />You own everything</span>
                <span className="pr-chip c3"><Icon name="check" size={16} />{p.pack.items.length} services in {p.pack.name}</span>
              </div>
            </div>
          </section>
        )}

        {/* 2. Recommended package */}
        <section className={'pr-pack-sec' + (p.photo ? ' up' : '')} aria-labelledby="pack-h">
          <div className="pr-wrap">
            <div className="pr-pack">
              <div className="pr-pack-main">
                <p className="pr-badge">{p.pack.badge}</p>
                <h2 id="pack-h">{p.pack.name}</h2>
                <p className="pr-price"><b>{p.pack.price}</b> <span>{p.pack.per}</span></p>
                <p className="pr-note">{p.pack.note}</p>
                <Book>{p.pack.cta}</Book>
              </div>
              <div className="pr-pack-list">
                <p className="pr-list-h">What&apos;s included</p>
                <ul>
                  {p.pack.items.map((it) => <li key={it}><span className="pr-tick"><Icon name="check" size={16} /></span>{it}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. All services */}
        <section className="pr-list-sec" aria-labelledby="all-h">
          <div className="pr-wrap">
            <div className="pr-head">
              <h2 id="all-h">Every service, one price list</h2>
              <p>Start with what you need most. Add any service when you are ready.</p>
            </div>
            <div className="pr-groups">
              {groupsFor(p).map((g) => (
                <article key={g.key} className={'pr-group' + (g.hot ? ' hot' : '')}>
                  <header className="pr-group-head">
                    <div className="pr-group-obj"><img src={`/pricing/3d/${g.obj}.webp`} alt="" width={682} height={576} loading="lazy" /></div>
                    <div>
                      <h3>{g.title}</h3>
                      <p>{g.line}</p>
                    </div>
                  </header>
                  <ul>
                    {g.rows.map((r) => (
                      <li key={r.name} className={r.hot ? 'hot' : ''}>
                        <details>
                          <summary>
                            <span className="pr-svc">{r.name}{r.hot && <em>Most needed</em>}</span>
                            <span className="pr-pill">{r.price}{r.fee && <sup>*</sup>}</span>
                          </summary>
                          <p>{r.what}</p>
                        </details>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {hasFee && <p className="pr-foot">* Management fee. Ad spend is paid directly to the platform and is not included.</p>}
          </div>
        </section>

        {/* 4. How we work */}
        <HowWeWork items={howWeWork} />

        {/* 5. Final CTA */}
        <section className="pr-cta">
          <div className="pr-wrap">
            <div className="pr-cta-box">
              <h2>Not sure where to start?</h2>
              <p>Tell us about your business. We will recommend a plan in one free call.</p>
              <Book>Book a call</Book>
            </div>
          </div>
        </section>
      </main>

      <footer className="pr-footer">
        <div className="pr-wrap pr-footer-in">
          <a href="https://100bold.co/" className="pr-logo" aria-label="100Bold home"><img src="/100BOLD - OP3-09 (1).png" alt="100Bold" /></a>
          <p>100Bold · Austin, Texas · Hanoi</p>
          <p className="pr-legal"><a href="https://100bold.co/privacy">Privacy</a> · <a href="https://100bold.co/terms">Terms</a></p>
          <p className="pr-copy">© 2026 100Bold. Prices in USD, per brand or location.</p>
        </div>
      </footer>
    </>
  )
}
