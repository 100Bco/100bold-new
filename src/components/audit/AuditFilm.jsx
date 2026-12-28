'use client'

import { useEffect, useRef } from 'react'
import { audit } from '@/data/audit'

/* The scroll moment: scrolling writes one AI answer (the fictional Roofline Roofing is left out),
   then pulls back until that answer is one tile among a hundred, and the named ones add up to 18.
   Progress is read from the pinned section and written straight to the DOM; no React state while scrolling. */
const clamp = (v) => Math.min(1, Math.max(0, v))
const range = (v, a, b) => clamp((v - a) / (b - a))
const ease = (t) => 1 - (1 - t) ** 3

// 100 tiles: which 18 name the company, and the order they fill in (fixed, so every visit matches)
const HIT = new Set([3, 11, 17, 24, 30, 38, 41, 47, 55, 59, 62, 68, 73, 79, 84, 88, 92, 97])
const ORDER = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 37) % 101) - ((b * 37) % 101))
const HOME = 44 // the tile the answer card lands on

export default function AuditFilm() {
  const f = audit.film
  const sec = useRef(null)
  useEffect(() => {
    const el = sec.current
    const $ = (s) => el.querySelector(s)
    const card = $('.af-card'), grid = $('.af-grid'), tiles = [...el.querySelectorAll('.af-tile')]
    const lead = $('.af-lead'), names = [...el.querySelectorAll('.af-name')], miss = $('.af-miss')
    const beats = [...el.querySelectorAll('.af-beat')], num = $('.af-num'), count = $('.af-count'), bar = $('.af-bar i')
    const full = f.lead
    const rank = new Map(ORDER.map((t, i) => [t, i]))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let geo = null
    const measure = () => {
      card.style.transform = 'none'
      const c = card.getBoundingClientRect(), t = tiles[HOME].getBoundingClientRect()
      geo = { dx: t.left + t.width / 2 - (c.left + c.width / 2), dy: t.top + t.height / 2 - (c.top + c.height / 2), s: t.width / c.width }
    }
    const render = (p) => {
      // beat 1 (0–.3): the answer writes itself
      const w = range(p, 0.04, 0.24)
      lead.textContent = full.slice(0, Math.round(full.length * w))
      names.forEach((n, i) => n.classList.toggle('in', p > 0.22 + i * 0.03))
      miss.classList.toggle('in', p > 0.34)
      // beat 2 (.44–.66): pull back, the card shrinks onto its tile
      const z = ease(range(p, 0.44, 0.66))
      card.style.transform = `translate(${geo.dx * z}px, ${geo.dy * z}px) scale(${1 + (geo.s - 1) * z})`
      card.style.opacity = String(1 - range(p, 0.6, 0.68))
      grid.style.opacity = String(range(p, 0.46, 0.6))
      // beat 3 (.6–.9): the other 99 answers fill in, the count climbs
      const fill = range(p, 0.6, 0.9) * 100
      let hits = 0
      tiles.forEach((t, i) => {
        const on = i === HOME ? p > 0.62 : rank.get(i) < fill
        t.classList.toggle('on', on)
        if (on && HIT.has(i)) hits++
      })
      num.textContent = String(hits)
      count.classList.toggle('in', p > 0.6)
      bar.style.transform = `scaleX(${p})`
      const b = p < 0.3 ? 0 : p < 0.44 ? 1 : p < 0.88 ? 2 : 3
      beats.forEach((x, i) => x.classList.toggle('in', i === b))
    }
    measure()
    if (reduced) { render(1); return }
    let raf = 0, last = -1, on = false
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const r = el.getBoundingClientRect(), vh = window.innerHeight
      const p = clamp(-r.top / Math.max(1, r.height - vh))
      if (Math.abs(p - last) < 0.0005) return
      last = p
      render(p)
    }
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on) { last = -1; raf = requestAnimationFrame(loop) } })
    io.observe(el)
    const onResize = () => { measure(); last = -1 }
    window.addEventListener('resize', onResize)
    render(0)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <section className="af" ref={sec} aria-label="How an AI answer leaves a business out, shown with a fictional company">
      <div className="af-stage">
        <p className="af-note">{f.note}</p>
        <ol className="af-beats" aria-hidden="true">{f.beats.map((b) => <li key={b} className="af-beat">{b}</li>)}</ol>
        <div className="af-grid" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={'af-tile' + (HIT.has(i) ? ' hit' : '')} />)}</div>
        <div className="af-card">
          <p className="af-q">{f.q}</p>
          <div className="af-a">
            <span className="af-bot" aria-hidden="true">✦</span>
            <div>
              <p className="af-lead" aria-hidden="true">{f.lead}</p>
              <ol>{f.names.map((n, i) => <li key={n} className="af-name"><b>{i + 1}</b>{n}</li>)}</ol>
              <p className="af-miss"><span aria-hidden="true">✕</span>{f.miss}</p>
            </div>
          </div>
        </div>
        <p className="af-count"><span className="af-num">18</span><span>{f.countLabel}</span></p>
        <div className="af-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  )
}
