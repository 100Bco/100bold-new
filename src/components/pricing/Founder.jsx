import { founder } from '@/data/pricing'

/* who runs the work: portrait, three numbers on hairline rows, one quote, a link to the About page */
export default function Founder() {
  return (
    <section className="pr-sec pf" aria-labelledby="pf-h">
      <div className="pr-wrap pf-grid">
        <figure className="pf-port">
          <img src="/founder/minh-mac-bw.webp" alt="Minh Mac, founder of 100Bold" loading="lazy" width="928" height="1152" />
        </figure>
        <div className="pf-copy">
          <p className="pr-kicker">Who you work with</p>
          <h2 id="pf-h">{founder.h2}</h2>
          <ul className="pf-stats">
            {founder.stats.map((s) => <li key={s.label}><b>{s.n}</b><span>{s.label}</span></li>)}
          </ul>
          <blockquote className="pf-q">
            <p>“{founder.quote}”</p>
            <footer>{founder.who} · <a href="https://100bold.co/about">About 100Bold <span aria-hidden="true">→</span></a></footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
