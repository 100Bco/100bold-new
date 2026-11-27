'use client'

import Script from 'next/script'

/* MinAI (LeadConnector) website chat. Shows on every page (widget id below)
   (override with NEXT_PUBLIC_MINAI_CHAT_WIDGET_ID). Loaded after the page is idle. */
const WIDGET_ID = process.env.NEXT_PUBLIC_MINAI_CHAT_WIDGET_ID || '697ca7c66fe41c7e9ae73524'

export default function ChatWidget() {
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
