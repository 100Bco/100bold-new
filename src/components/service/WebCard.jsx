'use client'

import { useEffect, useRef, useState } from 'react'

/* One site in the library: a recording of a real scroll through the live site, so its scroll effects show.
   Desktop plays on hover; touch screens play while the card is on screen. */
export default function WebCard({ s, host, sub, eager }) {
  const v = useRef(null)
  const box = useRef(null)
  const [on, setOn] = useState(false)
  const [p, setP] = useState(0)

  const play = () => {
    const el = v.current
    if (!el) return
    if (el.preload !== 'auto') el.preload = 'auto'
    el.play().then(() => setOn(true)).catch(() => {})
  }
  const stop = (reset) => {
    const el = v.current
    if (!el) return
    el.pause()
    if (reset) { el.currentTime = 0; setP(0) }
    setOn(false)
  }

  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (fine || calm) return
    const io = new IntersectionObserver(([e]) => (e.intersectionRatio > 0.6 ? play() : stop(false)), { threshold: [0, 0.6, 1] })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  return (
    <a
      href={s.url} target="_blank" rel="noopener" className={'wg-link' + (on ? ' is-on' : '')}
      aria-label={`${s.name}: open the live site in a new tab`}
      onMouseEnter={() => matchMedia('(hover: hover)').matches && play()}
      onMouseLeave={() => matchMedia('(hover: hover)').matches && stop(true)}
      onFocus={play} onBlur={() => stop(true)}
    >
      <div className="wg-frame" ref={box}>
        <div className="wg-bar"><i /><i /><i /><span>{host}</span></div>
        <div className="wg-shot">
          <video
            ref={v} muted loop playsInline preload={eager ? 'metadata' : 'none'} poster={s.media + '.jpg'}
            onTimeUpdate={(e) => setP(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
            aria-hidden="true" tabIndex={-1}
          >
            <source src={s.media + '.mp4'} type="video/mp4" />
          </video>
          <span className="wg-hint" aria-hidden="true">Hover to scroll</span>
          <span className="wg-prog" aria-hidden="true"><b style={{ transform: `scaleX(${p})` }} /></span>
        </div>
        {s.concept && <em className="wg-tag">Concept</em>}
      </div>
      <div className="wg-meta">
        <div className="wg-top">
          <h2>{s.name}</h2>
          <span className="wg-go" aria-hidden="true">↗</span>
        </div>
        <p className="wg-sub">{sub}</p>
        <p className="wg-line">{s.line}</p>
      </div>
    </a>
  )
}
