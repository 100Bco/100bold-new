import { founder } from '@/data/home'

/* the founder section from the 100bold.co homepage, rebuilt for the pricing pages (no site nav or motion library) */
const stats = [
  { n: '4 yrs', label: 'in private equity' },
  { n: '1.6M', label: 'users on a marketing platform' },
  { n: '36', label: 'cafe franchise locations' },
]

export default function Founder() {
  return (
    <section className="pf" aria-labelledby="pf-h">
      <div className="pr-wrap pf-grid">
        <div className="pf-port">
          <img src="/founder/minh-mac-bw.webp" alt={founder.imgAlt} loading="lazy" width="928" height="1152" />
          <div className="pf-nm">
            <div><b>Minh Mac</b><span>Founder, 100Bold</span></div>
            <a href="https://100bold.co/about" className="pf-link">{founder.cta} <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="pf-copy">
          <h2 id="pf-h">{founder.h2}</h2>
          <ul className="pf-stats">
            {stats.map((s) => <li key={s.label}><b>{s.n}</b><span>{s.label}</span></li>)}
          </ul>
          <blockquote className="pf-q">
            <p>“{founder.quote.map((p) => (typeof p === 'string' ? p : p.hl)).join('')}”</p>
            <cite>{founder.who}</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
