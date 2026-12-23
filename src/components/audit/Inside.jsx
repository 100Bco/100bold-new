import { audit } from '@/data/audit'

export function Inside() {
  const d = audit.inside
  return (
    <section className="au-sec au-inside" id="inside">
      <div className="mx">
        <div className="au-head">
          <p className="sd-eyebrow">What’s inside your report</p>
          <h2 className="sd-h2">{d.h2}</h2>
          <p>{d.sub}</p>
        </div>
        <ol className="au-grid">{d.items.map(([t, b], i) => <li key={t}><span className="au-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{b}</p></li>)}</ol>
        <div className="au-actions"><a className="nk-btn nk-btn-red" href="#audit-form">{d.button} ↗</a></div>
      </div>
    </section>
  )
}

export function Steps() {
  const d = audit.steps
  return (
    <section className="au-sec au-steps">
      <div className="mx">
        <div className="au-head"><p className="sd-eyebrow">How it works</p><h2 className="sd-h2">{d.h2}</h2></div>
        <ol className="au-step-list">{d.items.map(([t, b], i) => <li key={t}><span className="au-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{b}</p></li>)}</ol>
      </div>
    </section>
  )
}
