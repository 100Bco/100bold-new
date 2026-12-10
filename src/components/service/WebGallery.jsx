import Link from 'next/link'
import { sites as allSites, activeIndustries, industryBySlug, sitesFor } from '@/data/websites'

const host = (u) => {
  try { return u.includes('claude.ai') ? 'Concept site' : new URL(u).hostname.replace(/^www\./, '') } catch { return u }
}

/* Website library: the sites we built, filtered by industry. Each filter is its own page,
   so one industry can be sent as a link. Hover a card on desktop to scroll the whole page. */
export default function WebGallery({ active }) {
  const ind = active ? industryBySlug[active] : null
  const list = sitesFor(active)
  const concepts = allSites.filter((s) => s.concept).length
  const live = allSites.length - concepts
  return (
    <section className="wg" aria-labelledby="wg-h1">
      <div className="mx">
        <nav className="sdh-crumb" aria-label="Breadcrumb">
          <Link href="/services">Services</Link><span>/</span>
          {ind ? <><Link href="/services/web-design">Web design</Link><span>/</span><b>{ind.short}</b></> : <b>Web design</b>}
        </nav>
        <div className="wg-head">
          <h1 id="wg-h1" className="wg-h1">
            {ind ? <>Websites for <span className="r">{ind.name.toLowerCase()}</span></> : <>Websites we <span className="r">built</span></>}
          </h1>
          <p className="wg-lede">
            {ind ? ind.line : `${live} live sites${concepts ? ` and ${concepts === 1 ? 'one concept' : concepts + ' concepts'}` : ''} for service businesses, from Austin contractors to a Norfolk bakery. Pick an industry, then open any site to see it live.`}
          </p>
        </div>

        <nav className="wg-filter" aria-label="Filter by industry">
          <Link href="/services/web-design" scroll={false} className={!active ? 'on' : ''} aria-current={!active ? 'page' : undefined}>
            All <i>{allSites.length}</i>
          </Link>
          {activeIndustries.map((i) => (
            <Link key={i.slug} href={`/services/web-design/${i.slug}`} scroll={false} className={active === i.slug ? 'on' : ''} aria-current={active === i.slug ? 'page' : undefined}>
              {i.short} <i>{i.count}</i>
            </Link>
          ))}
        </nav>

        <ul className="wg-grid">
          {list.map((s, n) => (
            <li key={s.slug} className="wg-card">
              <a href={s.url} target="_blank" rel="noopener" className="wg-link" aria-label={`${s.name}: open the live site in a new tab`}>
                <div className="wg-frame">
                  <div className="wg-bar"><i /><i /><i /><span>{host(s.url)}</span></div>
                  <div className="wg-shot" style={{ '--dur': `${Math.max(4, Math.round(s.h / 450))}s` }}>
                    <img src={s.img} alt={`${s.name} website homepage`} width={720} height={s.h} loading={n < 4 ? 'eager' : 'lazy'} decoding="async" />
                  </div>
                  {s.concept && <em className="wg-tag">Concept</em>}
                </div>
                <div className="wg-meta">
                  <div className="wg-top">
                    <h2>{s.name}</h2>
                    <span className="wg-go" aria-hidden="true">↗</span>
                  </div>
                  <p className="wg-sub">{industryBySlug[s.industry].short} · {s.place}</p>
                  <p className="wg-line">{s.line}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
