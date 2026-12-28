import { notFound } from 'next/navigation'
import Icon from '@/components/pricing/Icon'
import Founder from '@/components/pricing/Founder'
import Mockup, { LibraryMock } from '@/components/pricing/Mockups'
import { pricingPages, pricingBySlug, BOOK_URL, planUrl, priceLabel, fmt } from '@/data/pricing'
import { company } from '@/data/company'

/* One pricing page. Served at its own subdomain (middleware rewrites e.g. pi-law-pricing.100bold.co/ to here).
   Order (handoff A5): hero, packages, all services, websites we built, founder, final call to action, footer. */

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

const LOGO = '/100BOLD - OP3-09 (1).png'
const AD_NOTE = 'Ad spend is paid directly to the platform and is not included in our fee.'
const WEB_NOTE = 'Free website requires 6 months of service. If you cancel before month 6, the remaining build cost is billed, prorated by month.'

const Book = ({ className = 'pr-btn pr-btn-red', children = 'Book a free call' }) => (
  <a href={BOOK_URL} className={className}>{children} <Icon name="arrow" size={18} /></a>
)
const Orbit = () => (
  <svg className="pr-orbit" width="1300" height="560" viewBox="-650 -280 1300 560" fill="none" aria-hidden="true" focusable="false">
    <defs><radialGradient id="pr-orbit-glow"><stop offset="0" stopColor="#C8102E" stopOpacity=".5" /><stop offset="1" stopColor="#C8102E" stopOpacity="0" /></radialGradient></defs>
    <circle r="260" fill="url(#pr-orbit-glow)" />
    <g transform="rotate(-8)">
      {[200, 330, 460, 600].map((r, i) => <ellipse key={r} rx={r} ry={r * 0.36} stroke={`rgba(255,255,255,${0.16 - i * 0.03})`} strokeWidth="1.2" />)}
    </g>
    <circle cx="-430" cy="70" r="7" fill="#C8102E" />
    <circle cx="592" cy="-51" r="5" fill="#fff" opacity=".6" />
    <circle cx="560" cy="110" r="4" fill="#C8102E" opacity=".8" />
  </svg>
)
// a service name links to its page on 100bold.co when it has one
const Name = ({ r, as: Tag = 'span' }) => (
  <Tag className="pr-svc-name">{r.link ? <a href={r.link}>{r.name}</a> : r.name}</Tag>
)
const Price = ({ r }) => (
  <span className="pr-price-sm"><b>{priceLabel(r)}</b>{r.ad && <small>+ ad spend</small>}</span>
)

function Tier({ p, t, all }) {
  const isFree = (a) => a === 'Client Reactivation'
  return (
    <article className={'pk-col' + (t.popular ? ' pop' : '')} aria-labelledby={`pk-${t.key}`}>
      {t.popular && <span className="pk-badge">Most popular</span>}
      <h3 id={`pk-${t.key}`} className="pk-name">{t.name}{t.tag && <small>{t.tag}</small>}</h3>
      <p className="pk-was"><s>{fmt(t.total)}/mo</s> if bought separately</p>
      <p className="pk-price"><b>{fmt(t.price)}</b><span>/mo</span></p>
      <p className="pk-save">Save {fmt(t.save)}/mo</p>
      <p className="pk-terms">Month to month. No long-term contract.</p>
      <a href={planUrl(p, t.key)} className={'pr-btn ' + (t.popular ? 'pr-btn-red' : 'pr-btn-line')}>Start with {t.name} <Icon name="arrow" size={18} /></a>
      <div className="pk-inc">
        <p className="pk-inc-h">Includes</p>
        <ul>
          {all.map((a) => (
            <li key={a}><Icon name="check" size={18} /><span>{a}{isFree(a) && t.freeNote && <small> ({t.freeNote})</small>}</span>{isFree(a) && <em className="pk-free">Free</em>}</li>
          ))}
        </ul>
        <p className="pk-web">{t.web}</p>
      </div>
    </article>
  )
}

export default async function PricingPage({ params }) {
  const { page } = await params
  const p = pricingBySlug[page]
  if (!p) notFound()
  const from = Math.min(...p.tiers.map((t) => t.price))
  const big = p.rows.filter((r) => r.big)
  const rest = p.rows.filter((r) => !r.big)

  return (
    <>
      <header className="pr-nav">
        <div className="pr-wrap pr-nav-in">
          <a href="https://100bold.co/" className="pr-logo" aria-label="100Bold home"><img src={LOGO} alt="100Bold" /></a>
          <span className="pr-nav-label">{p.label}</span>
          <Book className="pr-btn pr-btn-dark pr-nav-cta" />
        </div>
      </header>

      <main id="main">
        {/* hero: the industry photo full width with the headline on it */}
        <section className="pr-hb" style={{ '--hb': `url(${p.photo}.webp)`, '--hbm': `url(${p.photo}-m.webp)` }}>
          <div className="pr-wrap pr-hb-in">
            <h1>{p.h1}</h1>
            <p className="pr-lead">{p.sub}</p>
            <div className="pr-hero-act">
              <Book />
              <a href="#packages" className="pr-from">Packages from <b>{fmt(from)}/mo</b></a>
            </div>
          </div>
        </section>

        {/* packages: one table, Growth in the middle on ink */}
        <section className="pr-sec pk" id="packages" aria-labelledby="pk-h">
          <div className="pr-wrap">
            <div className="pr-head">
              <p className="pr-kicker">Packages</p>
              <h2 id="pk-h">Bundle and save every month</h2>
              <p className="pr-head-sub">Each package costs less than buying the same services one by one.</p>
            </div>
            <div className="pk-grid">
              {p.tiers.map((t, i) => <Tier key={t.key} p={p} t={t} all={p.tiers.slice(0, i + 1).flatMap((x) => x.adds)} />)}
            </div>
            <div className="pr-notes">
              <p>{WEB_NOTE}</p>
              <p>{AD_NOTE}</p>
            </div>
          </div>
        </section>

        {/* every service on its own: the main ones with a picture of the result, the rest as a menu */}
        <section className="pr-sec sv" id="services" aria-labelledby="sv-h">
          <div className="pr-wrap">
            <div className="pr-head">
              <p className="pr-kicker">All services</p>
              <h2 id="sv-h">Or pick only what you need</h2>
              <p className="pr-head-sub">Every service is priced on its own and runs month to month.</p>
            </div>
            <div className="sv-rows">
              {big.map((r, i) => (
                <article key={r.k} className={'sv-row' + (i % 2 ? ' flip' : '')}>
                  <div className="pv"><Mockup type={r.mock} m={r.m} /></div>
                  <div className="sv-txt">
                    <p className="sv-num">{String(i + 1).padStart(2, '0')}</p>
                    <Name r={r} as="h3" />
                    <p className="sv-what">{r.what}</p>
                    <Price r={r} />
                    {r.link && <a href={r.link} className="pr-tlink">How it works <Icon name="arrow" size={16} /></a>}
                  </div>
                </article>
              ))}
            </div>
            <details className="sv-more">
              <summary><span>See all services</span><span className="sv-plus" aria-hidden="true" /></summary>
              <ul className="sv-menu">
                {rest.map((r) => (
                  <li key={r.k}>
                    <div><Name r={r} /><p>{r.what}</p></div>
                    <Price r={r} />
                  </li>
                ))}
              </ul>
            </details>
            <div className="pr-notes"><p>{AD_NOTE}</p></div>
          </div>
        </section>

        {/* websites we built: the library, scrolling by */}
        <section className="pr-sec pt" aria-labelledby="pt-h">
          <div className="pr-wrap pt-in">
            <div className="pt-copy">
              <p className="pr-kicker">Portfolio</p>
              <h2 id="pt-h">Websites we built</h2>
              <p className="pr-head-sub">Sites for law firms, clinics, contractors and local businesses. Built to load fast and turn visitors into calls.</p>
              <a href={p.webLink} className="pr-tlink">See the full library <Icon name="arrow" size={16} /></a>
            </div>
            <div className="pt-lib"><LibraryMock m={{ href: p.webLink }} /></div>
          </div>
        </section>

        <Founder />

      </main>

      <div className="pr-end">
        <section className="pr-cta" aria-labelledby="cta-h">
          <Orbit />
          <div className="pr-wrap pr-cta-in">
            <h2 id="cta-h">Let&apos;s map your plan</h2>
            <p>Tell us your goals. We&apos;ll lay out the plan on one free call.</p>
            <div className="pr-cta-act">
              <Book />
              <a href={p.industry.href} className="pr-tlink">{p.industry.text} <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        </section>

      <footer className="pr-footer">
        <div className="pr-wrap">
          <div className="pr-foot-grid">
            <div className="pr-foot-brand">
              <a href="https://100bold.co/" className="pr-logo" aria-label="100Bold home"><img src={LOGO} alt="100Bold" /></a>
              <p>SEO, Google Business Profile, ads, websites and client reactivation for service businesses. Specialized teams.</p>
            </div>
            <div>
              <p className="pr-foot-h">Talk to us</p>
              <ul>
                <li><a href={`tel:${company.tel}`}>{company.phone}</a></li>
                <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              </ul>
            </div>
            <div>
              <p className="pr-foot-h">Office</p>
              <address className="pr-foot-addr">{company.address.replace(', Austin', ',\nAustin').split('\n').map((l, i) => <span key={i}>{l.replace(/,$/, '')}<br /></span>)}</address>
            </div>
            <div>
              <p className="pr-foot-h">Follow</p>
              <ul>
                <li><a href="https://www.linkedin.com/company/100bold" target="_blank" rel="noopener">LinkedIn</a></li>
                <li><a href="https://www.facebook.com/100bold.co" target="_blank" rel="noopener">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="pr-foot-base">
            <p>© 2026 100Bold. Prices per brand or location.</p>
            <p><a href="https://100bold.co/privacy">Privacy</a> · <a href="https://100bold.co/terms">Terms</a></p>
          </div>
        </div>
      </footer>
      </div>
    </>
  )
}
