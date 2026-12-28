import { audit } from '@/data/audit'
import PromptBar from './PromptBar'

/* Hero: one stacked statement across the width, and the prompt box a customer types into */
export default function AuditHero() {
  const h = audit.hero
  return (
    <section className="au-hero">
      <div className="mx">
        <p className="au-read">{h.eyebrow}</p>
        <h1 className="au-h1">{h.h1a} <em>{h.h1em}</em>{h.h1b}</h1>
        <div className="au-hero-row">
          <p className="au-lead">{h.sub}</p>
          <ul className="au-facts">{h.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <PromptBar />
      </div>
    </section>
  )
}
