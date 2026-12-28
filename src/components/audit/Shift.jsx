import { audit } from '@/data/audit'

/* Why it matters: ten Google results (you are still seen at #7) beside one AI answer with three names (you are not) */
export default function Shift() {
  const d = audit.shift
  return (
    <section className="au-sec au-shift">
      <div className="mx">
        <div className="au-head au-head-c rv"><p className="sd-eyebrow">{d.eyebrow}</p><h2 className="sd-h2">{d.h2}</h2></div>
        <div className="au-vs">
          <figure className="au-vs-card rv">
            <figcaption><span className="au-tag">Google search</span></figcaption>
            <ol className="au-serp" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <li key={i} className={i === 6 ? 'me' : ''}><b>{i + 1}</b><i style={{ width: 55 + ((i * 37) % 40) + '%' }} />{i === 6 && <em>You</em>}</li>)}</ol>
            <p>{d.google}</p>
          </figure>
          <span className="au-vs-arrow" aria-hidden="true">→</span>
          <figure className="au-vs-card au-vs-ai rv">
            <figcaption><span className="au-tag au-tag-red">AI answer</span></figcaption>
            <div className="au-aibox" aria-hidden="true">
              <p className="au-aibox-q">Who should I hire?</p>
              <ol>{['Competitor A', 'Competitor B', 'Competitor C'].map((n, i) => <li key={n}><b>{i + 1}</b>{n}</li>)}</ol>
              <p className="au-aibox-miss"><span>✕</span> You</p>
            </div>
            <p>{d.ai}</p>
          </figure>
        </div>
      </div>
    </section>
  )
}
