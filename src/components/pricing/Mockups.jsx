/* Drawn-in-code pictures of the result each service brings: a search results page, a map listing, a Facebook ad,
   a showcase of sites we built, a social post. Sharp text, one look across cards. Content comes from the page data (`m`). */

import { sites, industries, industryBySlug } from '@/data/websites'

/* small platform marks, drawn so the card reads as Facebook / Instagram / LinkedIn at a glance */
export const Logo = ({ k, size = 18 }) => {
  if (k === 'fb') return (
    <svg className="mk-logo" width={size} height={size} viewBox="0 0 24 24" aria-label="Facebook" role="img"><circle cx="12" cy="12" r="12" fill="#0866FF" /><path d="M13.4 19.5v-6h2l.3-2.4h-2.3V9.6c0-.7.2-1.2 1.2-1.2h1.2V6.3c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.8H9v2.4h2v6h2.4z" fill="#fff" /></svg>
  )
  if (k === 'ig') return (
    <svg className="mk-logo" width={size} height={size} viewBox="0 0 24 24" aria-label="Instagram" role="img"><defs><radialGradient id="mk-ig" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".08" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285AEB" /></radialGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#mk-ig)" /><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="16.4" cy="7.6" r="1" fill="#fff" /></svg>
  )
  if (k === 'yt') return (
    <svg className="mk-logo" width={size} height={size} viewBox="0 0 24 24" aria-label="YouTube" role="img"><rect x="1" y="5" width="22" height="14" rx="4.5" fill="#FF0000" /><path d="M10 9v6l5.2-3z" fill="#fff" /></svg>
  )
  if (k === 'in') return (
    <svg className="mk-logo" width={size} height={size} viewBox="0 0 24 24" aria-label="LinkedIn" role="img"><rect width="24" height="24" rx="5" fill="#0A66C2" /><path d="M7.3 9.6h2.3v7.8H7.3zM8.5 5.9a1.3 1.3 0 110 2.7 1.3 1.3 0 010-2.7zM11.1 9.6h2.2v1.1c.3-.6 1.1-1.3 2.3-1.3 2.4 0 2.9 1.6 2.9 3.7v4.3h-2.3v-3.8c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2v3.9h-2.3z" fill="#fff" /></svg>
  )
  return null
}

/* Facebook-style reaction count and Like / Comment / Share bar */
const Reactions = ({ n = '1.2K', c = '84', sh = '26' }) => (
  <>
    <div className="mk-react"><span className="mk-rx"><i className="like">👍</i><i className="love">❤</i></span>{n}<span className="mk-rx-r">{c} comments · {sh} shares</span></div>
    <div className="mk-acts"><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>
  </>
)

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
    <div className="mk-wrapfb">
      <p className="mk-where"><Logo k="fb" size={16} /><Logo k="ig" size={16} /><span>Ad on Facebook &amp; Instagram</span></p>
      <div className="mk-stage">
      {/* intro: the two app icons fly in, get tapped, and Facebook opens into the ad */}
      <div className="mk-intro" aria-hidden="true">
        <span className="i-fb"><Logo k="fb" size={60} /></span>
        <span className="i-ig"><Logo k="ig" size={60} /></span>
      </div>
      <div className="mk mk-feed">
        <div className="mk-post-head">
          <span className="mk-avatar fb"><Logo k="fb" size={32} /></span>
          <div><p className="mk-name">{m.firm}</p><p className="mk-sp">Sponsored · <span aria-hidden="true">🌐</span></p></div>
          <span className="mk-dots" aria-hidden="true">···</span>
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
        <Reactions />
      </div>
      </div>
    </div>
  )
}

/* the web design library in miniature: a white page of every site we built, three to a row, scrolling by on its own.
   Pictures only (no video) to keep the pricing page light. `lead` puts the page's own industries first. */
const HIDE = ['houghgc', 'themark'] // not shown on the pricing pages
export function LibraryMock({ m }) {
  const order = (s) => {
    const l = (m.lead || []).indexOf(s.industry)
    return l >= 0 ? l : (m.lead || []).length + industries.findIndex((i) => i.slug === s.industry)
  }
  const list = sites.filter((s) => !HIDE.includes(s.slug)).sort((a, b) => order(a) - order(b))
  const grid = (hidden) => (
    <ul className="mk-lib-grid" aria-hidden={hidden || undefined}>
      {list.map((s) => (
        <li key={s.slug}>
          <span className="mk-lib-img" style={{ backgroundImage: `url(/pricing/lib/${s.slug}.webp)` }} />
          <b>{s.name}</b>
          <small>{industryBySlug[s.industry]?.short}</small>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="mk mk-lib">
      <div className="mk-chrome"><i /><i /><i />{m.href ? <a href={m.href}>{m.href.replace('https://', '')}</a> : <span>100bold.co/services/web-design</span>}</div>
      <div className="mk-lib-page">
        <div className="mk-lib-head"><b>Websites we built</b><small>{list.length} sites for service businesses</small></div>
        <div className="mk-lib-view"><div className="mk-lib-track">{grid(false)}{grid(true)}</div></div>
      </div>
    </div>
  )
}

export function SiteMock({ m }) {
  if (m.library) return <LibraryMock m={m} />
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

/* one organic post as it looks in the feed, with the networks it goes out to */
export function GridMock({ m }) {
  const img = m.tiles.find((t) => t.img)
  const caption = m.caption || m.tiles.find((t) => t.text)?.text
  return (
    <div className="mk-wrapfb">
      <p className="mk-where"><Logo k="fb" size={16} /><Logo k="ig" size={16} /><Logo k="in" size={16} /><span>Posted to Facebook, Instagram &amp; LinkedIn</span></p>
      <div className="mk mk-grid">
        <div className="mk-post-head">
          <span className="mk-avatar">{m.initials || 'YB'}</span>
          <div><p className="mk-name">{m.firm || m.handle}</p><p className="mk-sp">{m.when || '2h'} · <span aria-hidden="true">🌐</span></p></div>
          <span className="mk-follow">Follow</span>
        </div>
        <p className="mk-copy">{caption}</p>
        <div className="mk-media mk-post-img" style={{ backgroundImage: `url(${img.img})`, backgroundPosition: img.pos || 'center' }}>
          {m.tag && <em className="mk-post-tag">{m.tag}</em>}
        </div>
        <Reactions n={m.likes || '486'} c={m.comments || '32'} sh={m.shares || '14'} />
      </div>
    </div>
  )
}

/* client reactivation: a text thread from the business, the client answers, the visit gets booked */
export function TextsMock({ m }) {
  return (
    <div className="mk mk-texts">
      <div className="mk-tx-head"><span className="mk-tx-av">{m.from.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span><div><b>{m.from}</b><small>Text message</small></div></div>
      <div className="mk-tx-body">
        {m.msgs.map((x, i) => <p key={i} className={'mk-tx ' + (x.me ? 'me' : 'them')}>{x.t}</p>)}
      </div>
    </div>
  )
}

/* YouTube in-stream ad: the video, the yellow ad bar, the skip button and the call to action */
export function YouTubeMock({ m }) {
  return (
    <div className="mk mk-yt">
      <div className="mk-yt-vid" style={{ backgroundImage: `url(${m.image})` }}>
        <span className="mk-yt-ad">Ad · 0:12</span>
        <span className="mk-yt-skip">Skip ad ›</span>
        <i className="mk-yt-bar"><i /></i>
      </div>
      <div className="mk-yt-row">
        <Logo k="yt" size={30} />
        <div><p className="mk-name">{m.line}</p><p className="mk-sp">Sponsored · {m.channel}</p></div>
        <span className="mk-btn">{m.button}</span>
      </div>
    </div>
  )
}

/* website refresh: the old page wipes into the new one */
export function RefreshMock({ m }) {
  return (
    <div className="mk mk-site mk-refresh">
      <div className="mk-chrome"><i /><i /><i /><span>{m.domain}</span></div>
      <div className="mk-rf">
        <div className="mk-rf-old" aria-hidden="true">
          <p className="mk-rf-logo">{m.brand}</p>
          <span className="mk-rf-ln w80" /><span className="mk-rf-ln w60" /><span className="mk-rf-ln w70" />
          <div className="mk-rf-box" /><span className="mk-rf-ln w50" />
          <em>Before</em>
        </div>
        <div className="mk-rf-new">
          <div className="mk-nav"><b>{m.brand}</b><span /><span /><span /><em>{m.button}</em></div>
          <div className="mk-hero" style={{ backgroundImage: `url(${m.image})` }}><p>{m.headline}</p><em>{m.button}</em></div>
          <em className="mk-rf-tag">After</em>
        </div>
        <i className="mk-rf-line" />
      </div>
    </div>
  )
}

export default function Mockup({ type, m }) {
  if (type === 'texts') return <TextsMock m={m} />
  if (type === 'youtube') return <YouTubeMock m={m} />
  if (type === 'refresh') return <RefreshMock m={m} />
  if (type === 'search') return <SearchMock m={m} />
  if (type === 'map') return <MapMock m={m} />
  if (type === 'feed') return <FeedMock m={m} />
  if (type === 'site') return <SiteMock m={m} />
  if (type === 'grid') return <GridMock m={m} />
  return null
}
