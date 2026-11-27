'use client'

import Script from 'next/script'

/* MinAI (LeadConnector) website chat. Shows on every page once a widget id is set
   in NEXT_PUBLIC_MINAI_CHAT_WIDGET_ID; renders nothing until then. Loaded after the page is idle. */
const WIDGET_ID = process.env.NEXT_PUBLIC_MINAI_CHAT_WIDGET_ID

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
