'use client'

import { useEffect, useRef, useState } from 'react'
import { audit } from '@/data/audit'

/* Hero chat: a customer asks an AI assistant who to hire, the answer names three (fictional) businesses,
   then "Your business: not mentioned". Loops through four trades. Runs only on screen; still for reduced motion. */
export default function AskAi() {
  const asks = audit.asks
  const ref = useRef(null)
  const [k, setK] = useState(0)
  const [typed, setTyped] = useState('')
  const [stage, setStage] = useState(0) // 0 typing question, 1 thinking, 2..4 names, 5 verdict
  const [on, setOn] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const q = asks[k].q
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(q); setStage(5); return }
    if (!on) return
    const t = []
    let i = 0
    setTyped(''); setStage(0)
    const id = setInterval(() => { i++; setTyped(q.slice(0, i)); if (i >= q.length) clearInterval(id) }, 38)
    const base = q.length * 38 + 300
    t.push(setTimeout(() => setStage(1), base))
    ;[2, 3, 4].forEach((s, j) => t.push(setTimeout(() => setStage(s), base + 900 + j * 420)))
    t.push(setTimeout(() => setStage(5), base + 2500))
    t.push(setTimeout(() => setK((x) => (x + 1) % asks.length), base + 6200))
    return () => { clearInterval(id); t.forEach(clearTimeout) }
  }, [k, on])

  const a = asks[k]
  return (
    <div className="au-chat" ref={ref} aria-hidden="true">
      <div className="au-chat-top"><i /><i /><i /><span>AI assistant</span><em>Illustration</em></div>
      <div className="au-chat-body">
        <p className="au-q">{typed}<b className={stage === 0 ? 'cur' : 'cur off'} /></p>
        <div className="au-a">
          <span className="au-bot">✦</span>
          <div>
            {stage === 1 && <p className="au-dots"><i /><i /><i /></p>}
            {stage >= 2 && <p className="au-a-lead">Here are three well-reviewed options:</p>}
            <ol>{a.names.map((n, j) => <li key={n} className={stage >= j + 2 ? 'in' : ''}><b>{j + 1}</b>{n}</li>)}</ol>
          </div>
        </div>
        <p className={'au-miss' + (stage >= 5 ? ' in' : '')}><span>✕</span> Your business: <b>not mentioned</b></p>
      </div>
      <p className="au-chat-foot">Fictional businesses. Your audit tests real questions for your market.</p>
    </div>
  )
}
