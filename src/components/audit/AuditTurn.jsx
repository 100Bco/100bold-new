import { audit } from '@/data/audit'
import AuditForm from './AuditForm'

/* The ask: the form, with what the report holds and how it arrives set beside it as plain lists */
export default function AuditTurn() {
  const ins = audit.inside, st = audit.steps
  return (
    <section className="au-turn" id="inside">
      <div className="mx au-turn-grid">
        <div className="au-turn-copy">
          <h2 className="au-turn-h">{audit.form.h2}</h2>
          <p className="au-turn-sub">{audit.form.sub}</p>
          <h3 className="au-read au-read-dk">{ins.h2}</h3>
          <ol className="au-list">{ins.items.map(([t, b]) => <li key={t}><b>{t}</b><span>{b}</span></li>)}</ol>
          <h3 className="au-read au-read-dk">{st.h2}</h3>
          <ol className="au-flow">{st.items.map(([t, b]) => <li key={t}><b>{t}</b><span>{b}</span></li>)}</ol>
        </div>
        <AuditForm />
      </div>
    </section>
  )
}
