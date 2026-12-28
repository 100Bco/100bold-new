import { audit } from '@/data/audit'

/* small pictures for each part of the report (decorative) */
const Pic = ({ i }) => {
  if (i === 0) return (<div className="pv pv-ai"><span className="b">Who do you recommend?</span><span className="r ok">✓ You</span><span className="r no">✕ Not you</span></div>)
  if (i === 1) return (<div className="pv pv-rank">{[['roof repair', 14, 'up'], ['hail damage', 9, 'good'], ['metal roofing', '—', 'no']].map(([q, r, c]) => <p key={q}><span>{q}</span><b className={c}>{r === '—' ? '—' : '#' + r}</b></p>)}</div>)
  if (i === 2) return (<div className="pv pv-bars">{[86, 62, 34, 22].map((w, j) => <i key={j} className={j === 2 ? 'me' : ''} style={{ '--w': w + '%' }} />)}</div>)
  if (i === 3) return (<div className="pv pv-gauge"><svg viewBox="0 0 120 70"><path d="M10 64a50 50 0 0 1 100 0" stroke="#EDE6DC" strokeWidth="10" fill="none" strokeLinecap="round" /><path className="arc" d="M10 64a50 50 0 0 1 100 0" stroke="currentColor" strokeWidth="10" fill="none" strokeLinecap="round" pathLength="100" /></svg><b>Speed</b></div>)
  if (i === 4) return (<div className="pv pv-q">{['?', '?', '?'].map((q, j) => <span key={j}>{q}</span>)}</div>)
  return (<div className="pv pv-plan">{['30', '60', '90'].map((d) => <span key={d}><b>{d}</b>days</span>)}</div>)
}

export function Inside() {
  const d = audit.inside
  return (
    <section className="au-sec au-inside" id="inside">
      <div className="mx">
        <div className="au-head au-head-c rv"><p className="sd-eyebrow">What’s inside your report</p><h2 className="sd-h2">{d.h2}</h2></div>
        <ol className="au-bento">{d.items.map(([t, b], i) => <li key={t} className={'rv au-b' + i}><div className="au-pic" aria-hidden="true"><Pic i={i} /></div><span className="au-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{b}</p></li>)}</ol>
        <div className="au-actions au-actions-c"><a className="nk-btn nk-btn-red" href="#audit-form">{d.button} ↗</a></div>
      </div>
    </section>
  )
}

const StepPic = ({ i }) => {
  if (i === 0) return (<div className="sp sp-form"><i /><i /><i /><i /><b /></div>)
  if (i === 1) return (<div className="sp sp-test">{['ChatGPT', 'Claude', 'Google'].map((n) => <span key={n}>{n}</span>)}</div>)
  return (<div className="sp sp-mail"><svg viewBox="0 0 64 48" fill="none"><rect x="2" y="2" width="60" height="44" rx="6" stroke="currentColor" strokeWidth="3" /><path d="M4 6l28 22L60 6" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></svg><em>24h</em></div>)
}

export function Steps() {
  const d = audit.steps
  return (
    <section className="au-sec au-steps">
      <div className="mx">
        <div className="au-head au-head-c rv"><p className="sd-eyebrow">How it works</p><h2 className="sd-h2">{d.h2}</h2></div>
        <ol className="au-step-list">{d.items.map(([t, b], i) => <li key={t} className="rv"><div className="au-step-pic" aria-hidden="true"><StepPic i={i} /></div><span className="au-n">Step {i + 1}</span><h3>{t}</h3><p>{b}</p></li>)}</ol>
      </div>
    </section>
  )
}
