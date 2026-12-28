'use client'

import { useEffect, useState } from 'react'
import { audit } from '@/data/audit'

/* A chat prompt box that types what customers ask; its send button is the call to action */
export default function PromptBar() {
  const { asks, cta } = audit.hero
  const [k, setK] = useState(0)
  const [t, setT] = useState(asks[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const full = asks[k]
    let i = 0
    setT('')
    const id = setInterval(() => { i++; setT(full.slice(0, i)); if (i >= full.length) clearInterval(id) }, 55)
    const next = setTimeout(() => setK((x) => (x + 1) % asks.length), full.length * 55 + 2600)
    return () => { clearInterval(id); clearTimeout(next) }
  }, [k])
  return (
    <div className="au-prompt">
      <span className="au-prompt-q" aria-hidden="true"><span>Ask anything</span>{t}<b /></span>
      <a href="#audit-form" className="au-prompt-go">{cta} <span aria-hidden="true">↗</span></a>
    </div>
  )
}
