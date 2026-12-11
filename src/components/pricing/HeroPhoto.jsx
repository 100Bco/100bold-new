'use client'

import { useEffect, useRef } from 'react'

/* The hero's wide cinematic photo. As you scroll, it eases in and dims a little while the package card
   (which overlaps its bottom edge) slides up over it, so the hero hands straight over to the price. */
export default function HeroPhoto({ src, children }) {
  const box = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => {
      raf = 0
      const r = box.current.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)))
      box.current.style.setProperty('--hp', p.toFixed(3))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div className="pr-photo" ref={box}>
      <picture>
        <source media="(max-width: 720px)" srcSet={`${src}-m.webp`} />
        <img src={`${src}.webp`} alt="" width={2200} height={1228} fetchPriority="high" />
      </picture>
      {children}
    </div>
  )
}
