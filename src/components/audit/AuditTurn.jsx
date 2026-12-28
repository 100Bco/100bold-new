import { audit } from '@/data/audit'

/* What the report holds and how it arrives, as two plain lists; the button goes back up to the form */
export default function AuditTurn() {
  const ins = audit.inside, st = audit.steps
  return (
    <section className="au-turn" id="inside">
      <div className="mx au-turn-grid">
        <div>
          <h2 className="au-turn-h">{audit.turn.h2a} <em>{audit.turn.h2em}</em></h2>
          <p className="au-turn-sub">{audit.turn.sub}</p>
          <a className="nk-btn nk-btn-red au-turn-btn" href="#audit-form">{audit.form.button} ↑</a>
        </div>
        <div>
          <h3 className="au-read au-read-dk">{ins.h2}</h3>
          <ol className="au-list">{ins.items.map(([t, b]) => <li key={t}><b>{t}</b><span>{b}</span></li>)}</ol>
          <h3 className="au-read au-read-dk">{st.h2}</h3>
          <ol className="au-flow">{st.items.map(([t, b]) => <li key={t}><b>{t}</b><span>{b}</span></li>)}</ol>
        </div>
      </div>
    </section>
  )
}
