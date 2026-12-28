'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { getLenis } from '@/lib/SmoothScroll'
import { report as r } from '@/data/audit'

const FILE = '/samples/roofline-audit.html'

/* "Explore the full audit": the AI mention bars, then the whole fictional Roofline report in a scrollable reader.
   The report body lives in one static file (also the "open in a new tab" copy), loaded when the reader nears the screen. */
export default function SampleReport() {
  const box = useRef(null)
  const bars = useRef(null)
  const pane = useRef(null)
  const [html, setHtml] = useState('')
  const [seen, setSeen] = useState(false)
  const [large, setLarge] = useState(false)
  const [at, setAt] = useState({ n: 1, t: r.first })
  const [prog, setProg] = useState(0)
  // one stable object: React re-inserts the HTML whenever this object changes, which would undo the wiring below
  const inner = useMemo(() => ({ __html: html }), [html])

  // bars count up once on screen; the report loads a screen ahead
  useEffect(() => {
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); a.disconnect() } }, { threshold: 0.4 })
    const b = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      b.disconnect()
      fetch(FILE).then((x) => x.text()).then((t) => {
        const doc = new DOMParser().parseFromString(t, 'text/html')
        setHtml(doc.getElementById('full')?.innerHTML || '')
      }).catch(() => {})
    }, { rootMargin: '900px 0px' })
    if (bars.current) a.observe(bars.current)
    if (box.current) b.observe(box.current)
    return () => { a.disconnect(); b.disconnect() }
  }, [])

  // wire the report once it is in: answer filters, section spy, reading progress, print
  useEffect(() => {
    const el = pane.current
    if (!html || !el) return
    el.classList.add('enhanced')
    const q = (s, p = el) => p.querySelector(s), qa = (s, p = el) => [...p.querySelectorAll(s)]
    const offs = []
    for (const ex of qa('.explorer')) {
      const list = q('.answers', ex), items = qa('.answer', list), input = q('input', ex), filters = qa('.filter', ex), sort = q('.sort', ex)
      const run = () => {
        const needle = input.value.trim().toLocaleLowerCase()
        const order = items.slice()
        if (sort.value === 'alpha') order.sort((x, y) => q('h4', x).textContent.localeCompare(q('h4', y).textContent))
        if (sort.value === 'reverse') order.reverse()
        let n = 0
        for (const it of order) {
          const ok = it.textContent.toLocaleLowerCase().includes(needle) && filters.every((f) => !f.value || q('.' + f.name, it).textContent === f.value)
          it.hidden = !ok; if (ok) n++
          list.append(it)
        }
        q('output', ex).textContent = n + ' / ' + items.length
        q('.empty', ex).hidden = !!n
      }
      ex.addEventListener('input', run); ex.addEventListener('change', run); run()
      offs.push(() => { ex.removeEventListener('input', run); ex.removeEventListener('change', run) })
    }
    const print = q('#print')
    const doPrint = () => window.open(FILE + '?print=1', '_blank', 'noopener')
    print?.addEventListener('click', doPrint)
    const secs = qa('section')
    const links = qa('nav a')
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) {
        const i = secs.indexOf(e.target)
        links.forEach((a) => { const on = a.hash === '#' + e.target.id; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current') })
        const a = links.find((l) => l.hash === '#' + e.target.id)
        setAt({ n: i + 1, t: a ? a.lastChild.textContent.trim() : '' })
      }
    }, { root: el, rootMargin: '-10% 0px -65% 0px' })
    secs.forEach((s) => io.observe(s))
    // section links scroll inside the reader, not the page
    const jump = (ev) => {
      const a = ev.target.closest('a[href^="#"]'); if (!a) return
      const t = el.querySelector(a.hash); if (!t) return
      ev.preventDefault()
      el.scrollTo({ top: t.offsetTop - 8, behavior: 'smooth' })
    }
    const onScroll = () => setProg(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight))
    el.addEventListener('click', jump); el.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); offs.forEach((f) => f()); print?.removeEventListener('click', doPrint); el.removeEventListener('click', jump); el.removeEventListener('scroll', onScroll) }
  }, [html])

  // full-screen view: stop the page scroll, Esc closes
  useEffect(() => {
    const l = getLenis()
    document.documentElement.classList.toggle('au-tall', large)
    if (large) l?.stop(); else l?.start()
    const key = (e) => { if (e.key === 'Escape') setLarge(false) }
    if (large) document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [large])

  return (
    <section id="sample" className="au-sample" ref={box}>
      <div className="mx">
        <div className="au-sample-top">
          <div className="rv">
            <p className="au-label">{r.eyebrow}</p>
            <h2 className="au-h2">{r.h2}<span className="au-dot">.</span></h2>
            <p className="au-sample-lede">{r.lede}</p>
          </div>
          <div className="rv rv-d1"><figure className={'au-compare' + (seen ? ' on' : '')} ref={bars}>
            <figcaption>{r.caption}</figcaption>
            {r.bars.map(([name, v], i) => (
              <div className={'au-bar' + (i === r.bars.length - 1 ? ' own' : '')} key={name} style={{ '--v': (v / r.of) * 100 + '%', '--d': i * 0.15 + 's' }}>
                <span>{name}</span>
                <i aria-hidden="true" />
                <b><Count to={v} go={seen} delay={i * 150} /> / {r.of}</b>
              </div>
            ))}
          </figure></div>
        </div>

        <div className="rv rv-d2 au-reader-wrap"><article className={'au-reader' + (large ? ' large' : '')} aria-labelledby="au-reader-name">
          <div className="au-readerbar">
            <div className="au-reader-id">
              <strong id="au-reader-name">{r.name}</strong>
              <small aria-live="polite">{html ? <>Section {String(at.n).padStart(2, '0')} of 12 · {at.t}</> : r.meta}</small>
            </div>
            <div className="au-reader-acts">
              <a href={FILE} target="_blank" rel="noopener">{r.open} <span aria-hidden="true">↗</span></a>
              <button type="button" onClick={() => setLarge(!large)} aria-expanded={large}>{large ? r.close : r.expand}</button>
            </div>
            <i className="au-reader-prog" style={{ transform: `scaleX(${prog})` }} aria-hidden="true" />
          </div>
          {html
            ? <div id="full" ref={pane} className="au-reader-pane" tabIndex={0} role="region" aria-label={r.region} data-lenis-prevent dangerouslySetInnerHTML={inner} />
            : <div className="au-reader-wait"><a href={FILE} target="_blank" rel="noopener">{r.open} ↗</a></div>}
        </article></div>
        {large && <div className="au-reader-back" onClick={() => setLarge(false)} aria-hidden="true" />}
      </div>
    </section>
  )
}

function Count({ to, go, delay }) {
  // the server HTML (and the text copy for AI agents) carries the real number; on screen it counts up from 0
  const [n, setN] = useState(to)
  const still = useRef(false)
  useEffect(() => {
    still.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!still.current) setN(0)
  }, [])
  useEffect(() => {
    if (!go || still.current) return
    let raf, t0
    const id = setTimeout(() => {
      const step = (t) => { t0 = t0 || t; const k = Math.min(1, (t - t0) / 1200); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step) }
      raf = requestAnimationFrame(step)
    }, delay)
    return () => { clearTimeout(id); cancelAnimationFrame(raf) }
  }, [go, to, delay])
  return <>{n}</>
}
