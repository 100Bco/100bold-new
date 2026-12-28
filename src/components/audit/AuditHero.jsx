import { audit } from '@/data/audit'
import PromptBar from './PromptBar'
import AuditForm from './AuditForm'

/* Hero: the statement and the prompt a customer types on the left, the form on the right (first thing on a phone after the headline) */
export default function AuditHero() {
  const h = audit.hero
  return (
    <section className="au-hero">
      <div className="au-hero-fx" aria-hidden="true"><i /><i /></div>
      <div className="mx au-hero-grid">
        <div className="au-hero-copy">
          <p className="au-read au-in" style={{ '--i': 0 }}><span className="au-live" aria-hidden="true" />{h.eyebrow}</p>
          <h1 className="au-h1">
            {h.h1.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<span className="au-w"><span style={{ '--i': i }}>{w}</span></span></span>)}
          </h1>
          <p className="au-lead au-in" style={{ '--i': 5 }}>{h.sub}</p>
          <ul className="au-facts au-in" style={{ '--i': 6 }}>{h.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <AuditForm />
        <div className="au-hero-prompt"><PromptBar /></div>
      </div>
    </section>
  )
}
