/* Drawn-in-code pictures of the result each service brings: a search results page, a map listing, a social ad,
   a new website, a social feed. Sharp text, one look across cards, no real platform logos. Content comes from
   the page data (`m`). */

const Stars = ({ n = 5 }) => (
  <span className="mk-stars" aria-hidden="true">{'★★★★★'.slice(0, n)}<i>{'★★★★★'.slice(n)}</i></span>
)

export function SearchMock({ m }) {
  return (
    <div className="mk mk-search">
      <div className="mk-bar"><span className="mk-glass" /><span className="mk-typed" style={{ '--n': m.query.length }}>{m.query}</span><span className="mk-caret" /></div>
      <div className="mk-res top">
        <span className="mk-tag">#1 result</span>
        <p className="mk-url">{m.domain} › {m.path}</p>
        <p className="mk-title">{m.firm} | {m.title}</p>
        <p className="mk-snip">{m.snippet}</p>
        <p className="mk-rate"><Stars /> 4.9 · 312 reviews</p>
      </div>
      <div className="mk-res dim"><p className="mk-url">{m.other || 'competitor.com'}</p><span className="mk-line w70" /><span className="mk-line w90" /></div>
    </div>
  )
}

export function MapMock({ m }) {
  return (
    <div className="mk mk-map">
      <svg className="mk-mapbg" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="150" fill="#e9efe6" />
        <path d="M0 40 L400 70 M0 115 L400 95 M90 0 L130 150 M260 0 L230 150 M330 0 L360 150" stroke="#fff" strokeWidth="10" />
        <path d="M0 40 L400 70 M90 0 L130 150" stroke="#f6d77c" strokeWidth="4" />
        <circle cx="300" cy="105" r="30" fill="#d6e6f2" />
      </svg>
      <span className="mk-pin main" style={{ left: '42%', top: '18%' }} />
      <span className="mk-pin" style={{ left: '70%', top: '32%' }} />
      <span className="mk-pin" style={{ left: '20%', top: '40%' }} />
      <ul className="mk-list">
        <li className="top">
          <div><p className="mk-name">{m.firm}</p><p className="mk-meta"><b>4.9</b> <Stars /> (312) · {m.category}</p><p className="mk-open">{m.open || 'Open 24 hours'}</p></div>
          <span className="mk-call">{m.button || 'Call'}</span>
        </li>
        <li className="dim"><div><p className="mk-name">{m.other || 'Another business'}</p><p className="mk-meta"><b>4.2</b> <Stars n={4} /> (58)</p></div></li>
      </ul>
    </div>
  )
}

export function FeedMock({ m }) {
  return (
    <div className="mk mk-feed">
      <div className="mk-post-head">
        <span className="mk-avatar">{m.initials || 'YF'}</span>
        <div><p className="mk-name">{m.firm}</p><p className="mk-sp">Sponsored</p></div>
      </div>
      <p className="mk-copy">{m.copy}</p>
      {m.before ? (
        <div className="mk-media mk-ba">
          <span className="b" style={{ backgroundImage: `url(${m.before})` }}><em>Before</em></span>
          <span className="a" style={{ backgroundImage: `url(${m.image})` }}><em>After</em></span>
          <i className="mk-wipe" />
        </div>
      ) : (
        <div className="mk-media" style={{ backgroundImage: `url(${m.image})` }} />
      )}
      <div className="mk-cta-row"><div><p className="mk-dom">{m.domain}</p><p className="mk-head">{m.headline}</p></div><span className="mk-btn">{m.button}</span></div>
    </div>
  )
}

/* a website in a browser window: either a real screenshot (`shot`) or a drawn layout */
export function SiteMock({ m }) {
  return (
    <div className="mk mk-site">
      <div className="mk-chrome"><i /><i /><i /><span>{m.domain}</span></div>
      {m.shot ? (
        <div className="mk-shot" style={{ backgroundImage: `url(${m.shot})` }} />
      ) : (
        <div className="mk-page">
          <div className="mk-nav"><b>{m.brand}</b><span /><span /><span /><em>{m.button}</em></div>
          <div className="mk-hero" style={{ backgroundImage: `url(${m.image})` }}>
            <p>{m.headline}</p>
            <em>{m.button}</em>
          </div>
          <div className="mk-tiles"><span /><span /><span /></div>
        </div>
      )}
      {m.badge && <span className="mk-badge">{m.badge}</span>}
    </div>
  )
}

/* a social profile: name, posting rhythm and a grid of recent posts */
export function GridMock({ m }) {
  return (
    <div className="mk mk-grid">
      <div className="mk-post-head">
        <span className="mk-avatar">{m.initials || 'YB'}</span>
        <div><p className="mk-name">{m.handle}</p><p className="mk-sp">{m.stats}</p></div>
        <span className="mk-follow">Follow</span>
      </div>
      <div className="mk-tilesq">
        {m.tiles.map((t, i) => (
          t.img
            ? <span key={i} style={{ backgroundImage: `url(${t.img})`, backgroundPosition: t.pos || 'center' }} />
            : <span key={i} className="txt" style={{ background: t.bg }}>{t.text}</span>
        ))}
      </div>
    </div>
  )
}

export default function Mockup({ type, m }) {
  if (type === 'search') return <SearchMock m={m} />
  if (type === 'map') return <MapMock m={m} />
  if (type === 'feed') return <FeedMock m={m} />
  if (type === 'site') return <SiteMock m={m} />
  if (type === 'grid') return <GridMock m={m} />
  return null
}
