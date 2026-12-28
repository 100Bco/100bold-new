import { audit } from '@/data/audit'
import AuditForm from './AuditForm'
import AskAi from './AskAi'

export default function AuditHero() {
  const h = audit.hero
  return (
    <section className="au-hero">
      <div className="au-hero-glow" aria-hidden="true" />
      <div className="mx au-hero-grid">
        <div className="au-hero-copy">
          <p className="au-pill"><span /> {h.eyebrow}</p>
          <h1 className="au-h1">{h.h1}</h1>
          <p className="au-lead">{h.sub}</p>
          <ul className="au-chips">{h.chips.map((c) => <li key={c}><span aria-hidden="true">✓</span>{c}</li>)}</ul>
        </div>
        <AuditForm />
        <div className="au-hero-vis"><AskAi /></div>
      </div>
    </section>
  )
}
