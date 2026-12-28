import { audit, sample, SAMPLE_REPORT_URL } from '@/data/audit'

/* A sample report built in HTML: a fictional company with illustrative numbers, labelled as such */
export default function ReportPreview() {
  const p = audit.preview, s = sample
  const top = Math.max(...s.rivals.map((r) => r[1]))
  return (
    <section className="au-sec au-preview">
      <div className="mx">
        <div className="au-head au-head-c rv">
          <p className="sd-eyebrow">Sample report</p>
          <h2 className="sd-h2">{p.h2}</h2>
          <p>{p.sub}</p>
        </div>
        <div className="au-report rv">
          <div className="au-report-bar">
            <span><b>{s.name}</b> · {s.market}</span>
            <em>Sample report · illustrative data for a fictional company</em>
          </div>
          <div className="au-report-grid">
            <article className="au-card">
              <h3>AI Visibility</h3>
              <div className="au-score">
                <svg className="au-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" /><circle className="arc" cx="60" cy="60" r="50" pathLength="100" style={{ '--v': s.ai.score }} /></svg>
                <strong>{s.ai.score}%</strong>
                <span>of {s.ai.asked} real customer questions mention {s.name}</span>
              </div>
              <ul className="au-bars">{s.ai.engines.map(([n, v]) => <li key={n}><span>{n}</span><i><b style={{ width: v + '%' }} /></i><em>{v}%</em></li>)}</ul>
              <p className="au-small">Sites AI links to: {s.ai.cited.join(', ')}</p>
            </article>
            <article className="au-card">
              <h3>Google Search Performance</h3>
              <table className="au-table">
                <thead><tr><th>Search</th><th>Rank</th><th>Searches / mo</th></tr></thead>
                <tbody>{s.google.map(([q, r, v]) => <tr key={q}><td>{q}</td><td className={typeof r === 'number' && r <= 10 ? 'good' : 'bad'}>{r === '—' ? 'Not ranking' : '#' + r}</td><td>{v}</td></tr>)}</tbody>
              </table>
            </article>
            <article className="au-card">
              <h3>Competitor Comparison</h3>
              <p className="au-small">Share of AI answers that name each company</p>
              <ul className="au-bars au-rivals">{s.rivals.map(([n, v]) => <li key={n} className={n === s.name ? 'me' : ''}><span>{n}</span><i><b style={{ width: (v / top) * 100 + '%' }} /></i><em>{v}%</em></li>)}</ul>
            </article>
            <article className="au-card">
              <h3>90-Day Action Plan</h3>
              <ol className="au-plan">{s.plan.map(([t, l]) => <li key={t}><b>{t}</b>{l.map((x) => <span key={x}>{x}</span>)}</li>)}</ol>
            </article>
          </div>
        </div>
        <div className="au-actions au-actions-c">
          {SAMPLE_REPORT_URL && <a className="nk-btn nk-btn-ghost" href={SAMPLE_REPORT_URL} target="_blank" rel="noopener noreferrer">{p.button} ↗</a>}
          <a className="nk-btn nk-btn-red" href="#audit-form">{audit.form.button} ↗</a>
        </div>
      </div>
    </section>
  )
}
