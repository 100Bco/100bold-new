'use client'

import { useEffect, useRef } from 'react'

/* When the page is being scrolled, the cursor sweeps across cards; don't restart videos then
   (each restart is a seek, and a burst of them while scrolling is what makes the page stutter). */
let lastScroll = 0
if (typeof window !== 'undefined') addEventListener('scroll', () => { lastScroll = performance.now() }, { passive: true })

/* One site in the library: a recording of a real scroll through the live site, so its scroll effects show.
   Every video loops on its own while it is on screen (paused off screen to keep scrolling smooth);
   hovering a card restarts its video from the top. */
export default function WebCard({ s, host, sub, eager }) {
  const v = useRef(null)
  const box = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const el = v.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let seen = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!seen) { seen = true; el.preload = 'auto' }
        el.play().catch(() => {})
      } else {
        el.pause()
      }
    }, { rootMargin: '150px 0px' })
    io.observe(box.current)
    // progress bar: write straight to the element, no React re-render per frame
    const tick = () => { if (bar.current) bar.current.style.transform = `scaleX(${el.currentTime / (el.duration || 1)})` }
    el.addEventListener('timeupdate', tick)
    return () => { io.disconnect(); el.removeEventListener('timeupdate', tick) }
  }, [])

  const restart = () => {
    const el = v.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (performance.now() - lastScroll < 250) return
    el.currentTime = 0
    el.play().catch(() => {})
  }

  return (
    <a
      href={s.url} target="_blank" rel="noopener" className="wg-link"
      aria-label={`${s.name}: open the live site in a new tab`}
      onMouseEnter={restart} onFocus={restart}
    >
      <div className="wg-frame" ref={box}>
        <div className="wg-bar"><i /><i /><i /><span>{host}</span></div>
        <div className="wg-shot">
          <video
            ref={v} muted loop playsInline disablePictureInPicture
            preload={eager ? 'auto' : 'none'} poster={s.media + '.jpg'}
            aria-hidden="true" tabIndex={-1}
          >
            <source src={s.media + '.mp4'} type="video/mp4" />
          </video>
          <span className="wg-prog" aria-hidden="true"><b ref={bar} /></span>
        </div>
        {s.concept && <em className="wg-tag">Concept</em>}
      </div>
      <div className="wg-meta">
        <div className="wg-top">
          <h3>{s.name}</h3>
          <span className="wg-go" aria-hidden="true">↗</span>
        </div>
        <p className="wg-sub">{sub}</p>
        <p className="wg-line">{s.line}</p>
      </div>
    </a>
  )
}
