'use client'

import { useEffect } from 'react'
import Script from 'next/script'

/* MinAI (LeadConnector) website chat on every page (override the id with NEXT_PUBLIC_MINAI_CHAT_WIDGET_ID).
   Loaded after the page is idle. The greeting bubble shows on desktop only, so it never covers content on phones. */
const WIDGET_ID = process.env.NEXT_PUBLIC_MINAI_CHAT_WIDGET_ID || '697ca7c66fe41c7e9ae73524'
const HIDE_GREETING_ON_PHONES = '@media (max-width: 860px) { .lc_text-widget--prompt { display: none !important; } }'

export default function ChatWidget() {
  useEffect(() => {
    if (!WIDGET_ID) return
    const patch = () => {
      const root = document.querySelector('chat-widget')?.shadowRoot
      if (!root) return false
      if (!root.getElementById('bold-chat-style')) {
        const st = document.createElement('style')
        st.id = 'bold-chat-style'
        st.textContent = HIDE_GREETING_ON_PHONES
        root.appendChild(st)
      }
      return true
    }
    if (patch()) return
    const mo = new MutationObserver(() => { if (patch()) mo.disconnect() })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [])

  if (!WIDGET_ID) return null
  return (
    <Script
      id="minai-chat"
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id={WIDGET_ID}
      strategy="lazyOnload"
    />
  )
}
