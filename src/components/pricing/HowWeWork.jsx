'use client'

import { useEffect, useRef, useState } from 'react'

/* How we work: three promises joined by one red line that draws itself as you scroll.
   Each promise lights up when the line reaches it. */
export default function HowWeWork({ items }) {
  const sec = useRef(null)
  const path = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return }
    let raf = 0
    const tick = () => {
      raf = 0
      const r = sec.current.getBoundingClientRect()
      const vh = innerHeight
      // 0 when the section top reaches 85% of the screen, 1 when its bottom reaches 75%
      const v = (vh * 0.85 - r.top) / (r.height + vh * 0.1)
      setP(Math.max(0, Math.min(1, v)))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  const steps = [0.12, 0.5, 0.88]
  return (
    <section className="pr-how" ref={sec} aria-labelledby="how-h" style={{ '--p': p }}>
      <div className="pr-wrap">
        <div className="pr-how-head">
          <h2 id="how-h">How we work</h2>
        </div>
        <div className="pr-how-track">
          {/* desktop: a wave through the three steps; mobile: a straight line down the left */}
          <svg className="pr-how-line" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
            <path className="bg" d="M 167 80 C 330 80, 340 220, 500 220 S 670 360, 833 360" />
            <path ref={path} className="fg" pathLength="1" d="M 167 80 C 330 80, 340 220, 500 220 S 670 360, 833 360" style={{ strokeDashoffset: 1 - p }} />
          </svg>
          <span className="pr-how-vline" aria-hidden="true"><b style={{ transform: `scaleY(${p})` }} /></span>
          <ol>
            {items.map((it, i) => (
              <li key={it.title} className={'pr-step s' + (i + 1) + (p >= steps[i] - 0.06 ? ' on' : '')}>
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
      </div>
    </section>
  )
}
