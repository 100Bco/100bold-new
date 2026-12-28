'use client'

import { useEffect, useState } from 'react'

/* Phone only: a "Get my free audit" bar once the hero form has scrolled away; hidden again near the closing call */
export default function StickyCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const form = document.getElementById('audit-form')
    const end = document.querySelector('.xc')
    let past = false, atEnd = false
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === form) past = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === end) atEnd = e.isIntersecting
      })
      setShow(past && !atEnd)
    })
    form && io.observe(form); end && io.observe(end)
    return () => io.disconnect()
  }, [])
  return <a href="#audit-form" className={'au-sticky' + (show ? ' on' : '')} tabIndex={show ? 0 : -1}>Get my free audit <span aria-hidden="true">↗</span></a>
}
