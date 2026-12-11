'use client'

import { useEffect, useRef, useState } from 'react'

/* How we work: the section pins while you scroll; one red line draws through the three promises and each
   lights up as the line reaches it. The page only moves on once the line is done and step 3 is lit. */
export default function HowWeWork({ items }) {
  const sec = useRef(null)
  const path = useRef(null)
  const pin = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return }
    let raf = 0
    const tick = () => {
      raf = 0
      const r = sec.current.getBoundingClientRect()
      // 0 when the section pins (its top reaches the top bar), 1 just before it unpins
      const top = parseFloat(getComputedStyle(pin.current).top) || 0
      const v = (top - r.top) / Math.max(1, r.height - pin.current.offsetHeight)
      setP(Math.max(0, Math.min(1, v)))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  const line = Math.min(1, p / 0.85) // the line finishes at 85% of the pin, the rest is a pause on the finished state
  const steps = [0.02, 0.5, 0.99]
  return (
    <section className="pr-how" ref={sec} aria-labelledby="how-h" style={{ '--p': line }}>
      <div className="pr-how-pin" ref={pin}><div className="pr-wrap">
        <div className="pr-how-head">
          <h2 id="how-h">How we work</h2>
        </div>
        <div className="pr-how-track">
          {/* desktop: a wave through the three steps; mobile: a straight line down the left */}
          <svg className="pr-how-line" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
            <path className="bg" d="M 167 80 C 330 80, 340 220, 500 220 S 670 360, 833 360" />
            <path ref={path} className="fg" pathLength="1" d="M 167 80 C 330 80, 340 220, 500 220 S 670 360, 833 360" style={{ strokeDashoffset: 1 - line }} />
          </svg>
          <span className="pr-how-vline" aria-hidden="true"><b style={{ transform: `scaleY(${line})` }} /></span>
          <ol>
            {items.map((it, i) => (
              <li key={it.title} className={'pr-step s' + (i + 1) + (line >= steps[i] ? ' on' : '')}>
                <div className="pr-step-obj"><img src={`/pricing/3d/${it.obj}.webp`} alt="" width={682} height={576} loading="lazy" /></div>
                <div className="pr-step-copy">
                  <span className="pr-step-n">0{i + 1}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div></div>
    </section>
  )
}
