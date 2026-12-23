import { audit } from '@/data/audit'
import AuditForm from './AuditForm'

export default function AuditHero() {
  const h = audit.hero
  return (
    <section className="au-hero">
      <div className="mx au-hero-grid">
        <div className="au-hero-copy">
          <p className="sd-eyebrow">{h.eyebrow}</p>
          <h1 className="au-h1">{h.h1}</h1>
          <p className="au-lead">{h.sub}</p>
          <p className="au-note"><span aria-hidden="true">✓</span> {h.note}</p>
          <a href="#inside" className="au-link">{h.link} <span aria-hidden="true">↓</span></a>
        </div>
        <AuditForm />
      </div>
    </section>
  )
}
