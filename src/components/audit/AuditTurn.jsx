import { audit } from '@/data/audit'

/* Two sections under the film: what the report holds (six picture tiles) and how it arrives (a three-stop track) */
const Pic = ({ i }) => {
  if (i === 0) return (<div className="pv pv-ai"><span className="b">Who do you recommend?</span><span className="r ok">✓ Named</span><span className="r no">✕ Left out</span></div>)
  if (i === 1) return (<div className="pv pv-rank">{[['roof repair', '#14', 'up'], ['hail damage', '#9', 'good'], ['metal roofing', '—', 'no']].map(([q, r, c]) => <p key={q}><span>{q}</span><b className={c}>{r}</b></p>)}</div>)
  if (i === 2) return (<div className="pv pv-bars">{[86, 62, 34, 22].map((w, j) => <i key={j} className={j === 2 ? 'me' : ''} style={{ '--w': w + '%' }} />)}</div>)
  if (i === 3) return (<div className="pv pv-gauge"><svg viewBox="0 0 120 70"><path d="M10 64a50 50 0 0 1 100 0" stroke="#E9E2D8" strokeWidth="10" fill="none" strokeLinecap="round" /><path className="arc" d="M10 64a50 50 0 0 1 100 0" stroke="currentColor" strokeWidth="10" fill="none" strokeLinecap="round" pathLength="100" /></svg><b>Page speed</b></div>)
  if (i === 4) return (<div className="pv pv-q">{['?', '?', '?'].map((q, j) => <span key={j}>{q}</span>)}</div>)
  return (<div className="pv pv-plan">{['30', '60', '90'].map((d) => <span key={d}><b>{d}</b>days</span>)}</div>)
}

export function ReportParts() {
  const d = audit.inside
  return (
    <section className="au-parts" id="inside">
      <div className="mx">
        <div className="au-sec-head rv"><p className="au-read au-read-dk">{d.h2}</p><h2 className="au-h2">{audit.turn.h2}</h2></div>
        <ol className="au-tiles">{d.items.map(([t, b], i) => (
          <li key={t} className="rv">
            <div className="au-pic" aria-hidden="true"><Pic i={i} /></div>
            <span className="au-n">{String(i + 1).padStart(2, '0')}</span>
            <h3>{t}</h3>
            <p>{b}</p>
          </li>
        ))}</ol>
      </div>
    </section>
  )
}

const Stop = ({ i }) => {
  if (i === 0) return (<svg viewBox="0 0 48 48" fill="none"><rect x="9" y="6" width="30" height="36" rx="5" stroke="currentColor" strokeWidth="2.6" /><path d="M16 16h16M16 23h16M16 30h9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>)
  if (i === 1) return (<svg viewBox="0 0 48 48" fill="none"><circle cx="21" cy="21" r="12" stroke="currentColor" strokeWidth="2.6" /><path d="M30 30l9 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /><path d="M16 21h10M21 16v10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>)
  return (<svg viewBox="0 0 48 48" fill="none"><rect x="5" y="10" width="38" height="28" rx="5" stroke="currentColor" strokeWidth="2.6" /><path d="M7 13l17 13 17-13" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" /></svg>)
}

export function HowItWorks() {
  const d = audit.steps
  return (
    <section className="au-how">
      <div className="mx">
        <div className="au-sec-head rv"><p className="au-read au-read-dk">{d.h2}</p><h2 className="au-h2">{audit.turn.how}</h2></div>
        <ol className="au-track rv">
          <span className="au-track-line" aria-hidden="true"><i /></span>
          {d.items.map(([t, b], i) => (
            <li key={t}>
              <span className="au-stop" aria-hidden="true"><Stop i={i} /></span>
              <span className="au-when">{d.when[i]}</span>
              <h3>{t}</h3>
              <p>{b}</p>
            </li>
          ))}
        </ol>
        <div className="au-actions au-actions-c"><a className="nk-btn nk-btn-red" href="#audit-form">{audit.form.button} ↑</a></div>
      </div>
    </section>
  )
}
