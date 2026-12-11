/* Drawn-in-code pictures of the result each service brings: a search results page, a map listing, a social ad.
   Sharp text, one look across cards, no real platform logos. Content comes from the page data (`m`). */

const Stars = ({ n = 5 }) => (
  <span className="mk-stars" aria-hidden="true">{'★★★★★'.slice(0, n)}<i>{'★★★★★'.slice(n)}</i></span>
)

export function SearchMock({ m }) {
  return (
    <div className="mk mk-search">
      <div className="mk-bar"><span className="mk-glass" />{m.query}</div>
      <div className="mk-res top">
        <span className="mk-tag">#1 result</span>
        <p className="mk-url">{m.domain} › {m.path}</p>
        <p className="mk-title">{m.firm} | {m.title}</p>
        <p className="mk-snip">{m.snippet}</p>
        <p className="mk-rate"><Stars /> 4.9 · 312 reviews</p>
      </div>
      <div className="mk-res dim"><p className="mk-url">otherfirm.com</p><span className="mk-line w70" /><span className="mk-line w90" /></div>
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
          <div><p className="mk-name">{m.firm}</p><p className="mk-meta"><b>4.9</b> <Stars /> (312) · {m.category}</p><p className="mk-open">Open 24 hours</p></div>
          <span className="mk-call">Call</span>
        </li>
        <li className="dim"><div><p className="mk-name">Other Law Group</p><p className="mk-meta"><b>4.2</b> <Stars n={4} /> (58)</p></div></li>
      </ul>
    </div>
  )
}

export function FeedMock({ m }) {
  return (
    <div className="mk mk-feed">
      <div className="mk-post-head">
        <span className="mk-avatar">YF</span>
        <div><p className="mk-name">{m.firm}</p><p className="mk-sp">Sponsored</p></div>
      </div>
      <p className="mk-copy">{m.copy}</p>
      <div className="mk-media" style={{ backgroundImage: `url(${m.image})` }} />
      <div className="mk-cta-row"><div><p className="mk-dom">{m.domain}</p><p className="mk-head">{m.headline}</p></div><span className="mk-btn">{m.button}</span></div>
    </div>
  )
}

export default function Mockup({ type, m }) {
  if (type === 'search') return <SearchMock m={m} />
  if (type === 'map') return <MapMock m={m} />
  if (type === 'feed') return <FeedMock m={m} />
  return null
}
