'use client'

import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { BOOK_URL } from '@/data/pricing'

/* Pricing hero. Opens as a full-screen cinematic photo with the headline on it. While you scroll, the hero holds
   still: the photo shrinks into its rounded frame, the words rise above it and turn dark, then the page moves on
   and the package card slides up onto the photo's bottom edge. */
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function HeroScroll({ p }) {
  const sec = useRef(null)
  const pin = useRef(null)
  const frame = useRef(null)
  const text = useRef(null)

  useEffect(() => {
    const el = sec.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let geo = null
    const measure = () => {
      const pr = pin.current.getBoundingClientRect()
      const fr = frame.current.getBoundingClientRect()
      const tr = text.current.getBoundingClientRect()
      const curDy = parseFloat(sec.current.style.getPropertyValue('--dy')) || 0
      geo = {
        // the words' middle line in their final place
        mid: (tr.top + tr.bottom) / 2 - curDy - pr.top,
        W: pr.width, H: pr.height,
        // final frame as insets from the pin box
        t: fr.top - pr.top, l: fr.left - pr.left, r: pr.right - fr.right, b: pr.bottom - fr.bottom,
        // how far the words sit down inside the full photo at the start
        dy: Math.max(0, pr.bottom - 56 - tr.bottom),
      }
    }
    const tick = () => {
      raf = 0
      if (!geo) measure()
      const r = el.getBoundingClientRect()
      const top = parseFloat(getComputedStyle(pin.current).top) || 0
      const raw = reduce ? 1 : Math.max(0, Math.min(1, (top - r.top) / Math.max(1, r.height - geo.H)))
      const e = ease(Math.min(1, raw / 0.9)) // finish a little before the pin lets go
      const g = geo
      el.style.setProperty('--t', e.toFixed(4))
      el.style.setProperty('--clip', `inset(${(g.t * e).toFixed(1)}px ${(g.r * e).toFixed(1)}px ${(g.b * e).toFixed(1)}px ${(g.l * e).toFixed(1)}px round ${(36 * e).toFixed(1)}px)`)
      const dy = g.dy * (1 - e)
      el.style.setProperty('--dy', `${dy.toFixed(1)}px`)
      // words stay white while they sit on the photo and turn dark as they clear its top edge
      const clear = Math.max(0, Math.min(1, (g.t * e - (g.mid + dy)) / 50 + 0.5))
      el.style.setProperty('--tc', clear.toFixed(3))
      el.style.setProperty('--cx', `${(g.l * e + 24).toFixed(1)}px`)
      el.style.setProperty('--cy', `${(g.t * e + 24).toFixed(1)}px`)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const re = () => { geo = null; on() }
    tick()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', re)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', re); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="pr-hs" ref={sec}>
      <div className="pr-hs-pin" ref={pin}>
        <div className="pr-hs-photo" aria-hidden="true">
          <picture>
            <source media="(max-width: 720px)" srcSet={`${p.photo}-m.webp`} />
            <img src={`${p.photo}.webp`} alt="" width={2200} height={1228} fetchPriority="high" />
          </picture>
          <span className="pr-hs-shade" />
          <span className="pr-chip pr-hs-chip c1"><Icon name="calendar" size={16} />Month to month</span>
          <span className="pr-chip pr-hs-chip c2"><Icon name="key" size={16} />You own everything</span>
        </div>
        <div className="pr-wrap pr-hs-layout">
          <div className="pr-hero-top pr-hs-text" ref={text}>
            <div>
              <p className="pr-eyebrow"><span className="pr-ic"><Icon name={p.icon} size={20} /></span>Pricing · {p.industry}</p>
              <h1>{p.h1}</h1>
            </div>
            <div className="pr-hero-side">
              <p className="pr-sub">{p.sub}</p>
              <div className="pr-hero-act">
                <a href={BOOK_URL} className="pr-btn pr-btn-red">Book a call <Icon name="arrow" size={18} /></a>
                <p className="pr-from"><span>{p.pack.name} from</span><b>{p.pack.price}</b><span>{p.pack.per.replace('/ ', '/')}</span></p>
              </div>
            </div>
          </div>
          <div className="pr-hs-frame" ref={frame} />
        </div>
      </div>
    </section>
  )
}
