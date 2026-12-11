import Link from 'next/link'
import WebCard from './WebCard'
import { sites as allSites, activeIndustries, industryBySlug, sitesFor, featured } from '@/data/websites'

const host = (u) => {
  try { return u.includes('claude.ai') ? 'Concept site' : new URL(u).hostname.replace(/^www\./, '') } catch { return u }
}

/* Website library: the sites we built, filtered by industry. Each filter is its own page,
   so one industry can be sent as a link. Each card plays a real scroll through the site. */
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
            {ind ? ind.line : `${live} live sites${concepts ? ` and ${concepts === 1 ? 'one concept' : concepts + ' concepts'}` : ''} for service businesses, from Austin contractors to a Norfolk bakery. Pick an industry, watch each site scroll, then open it live.`}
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

        {active ? (
          <Grid list={list} />
        ) : (
          /* "All": a featured row first, then one block per industry (most sites first) so similar work sits together */
          <>
            <section className="wg-group" aria-labelledby="wg-g-featured">
              <div className="wg-group-head">
                <h2 id="wg-g-featured">Featured</h2>
              </div>
              <Grid list={featured.map((f) => allSites.find((x) => x.slug === f)).filter(Boolean)} />
            </section>
            {activeIndustries.map((i) => {
              const rest = sitesFor(i.slug).filter((x) => !featured.includes(x.slug))
              if (!rest.length) return null
              return (
                <section key={i.slug} className="wg-group" aria-labelledby={`wg-g-${i.slug}`}>
                  <div className="wg-group-head">
                    <h2 id={`wg-g-${i.slug}`}>{i.name}<i>{rest.length}</i></h2>
                    <Link href={`/services/web-design/${i.slug}`} className="wg-group-link">Industry page →</Link>
                  </div>
                  <Grid list={rest} eagerFirst={false} />
                </section>
              )
            })}
          </>
        )}
      </div>
    </section>
  )
}

function Grid({ list, eagerFirst = true }) {
  return (
    <ul className="wg-grid">
      {list.map((s, n) => (
        <li key={s.slug} className="wg-card">
          <WebCard s={s} host={host(s.url)} sub={`${industryBySlug[s.industry].short} · ${s.place}`} eager={eagerFirst && n < 3} />
        </li>
      ))}
    </ul>
  )
}
