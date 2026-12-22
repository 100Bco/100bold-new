import { NextResponse } from 'next/server'
import { aiAgent, mdFile } from '@/lib/agents'

/* Hidden pricing pages live on their own subdomains, served by a separate Vercel project (100bold-pricing,
   env PRICING_ONLY=1) built from this same repo. Each host serves one page from /pricing-site/<slug>.
   On 100bold.co that folder does not exist (404), so the pages stay off the main site; on the pricing project
   every other page sends people to 100bold.co. */
const PRICING_ONLY = process.env.PRICING_ONLY === '1'
const HOSTS = {
  'pricing.100bold.co': 'standard',
  'pi-law-pricing.100bold.co': 'pi-law',
  'medical-pricing.100bold.co': 'medical',
  'trades-pricing.100bold.co': 'trades',
  'nail-pricing.100bold.co': 'nail',
}
// local builds and Vercel previews can open /pricing-site/<slug> directly for review
const isPreviewHost = (h) => h.startsWith('localhost') || h.startsWith('127.0.0.1') || h.endsWith('.vercel.app')

export function middleware(req, event) {
  const host = (req.headers.get('host') || '').toLowerCase().replace(/:\d+$/, '')
  const { pathname } = req.nextUrl
  const slug = HOSTS[host]

  // llms.txt and robots.txt are served as files everywhere; the middleware only notes AI visits to them
  if (pathname === '/llms.txt' || pathname === '/robots.txt') {
    const agent = !slug && !PRICING_ONLY && aiAgent(req.headers.get('user-agent') || '')
    if (agent) logAgent(req, event, { agent, path: pathname, view: 'file' })
    return NextResponse.next()
  }

  if (slug) {
    let res
    if (pathname === '/') {
      const url = req.nextUrl.clone()
      url.pathname = `/pricing-site/${slug}`
      res = NextResponse.rewrite(url)
    } else if (pathname.startsWith(`/pricing-site/${slug}/`)) {
      res = NextResponse.next() // its link-preview image
    } else {
      return NextResponse.redirect(new URL(pathname + req.nextUrl.search, 'https://100bold.co'))
    }
    res.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return res
  }

  if (PRICING_ONLY) {
    // previews of the pricing project: allow /pricing-site/<slug> for review, nothing else
    if (pathname.startsWith('/pricing-site/')) {
      const res = NextResponse.next()
      res.headers.set('X-Robots-Tag', 'noindex, nofollow')
      return res
    }
    return NextResponse.redirect(new URL(pathname + req.nextUrl.search, 'https://100bold.co'))
  }

  if (pathname.startsWith('/pricing-site') && !isPreviewHost(host)) {
    return new NextResponse('Not found', { status: 404 })
  }

  /* AI agents (ChatGPT, Claude, Perplexity, Grok, crawlers...) get the page's plain-text copy at the same address.
     People, Googlebot and Bingbot always get the normal page (see src/lib/agents.js). */
  const agent = aiAgent(req.headers.get('user-agent') || '')
  const md = mdFile(pathname)
  if (agent) logAgent(req, event, { agent, path: pathname, view: md ? 'markdown' : 'normal' })
  if (agent && md) {
    const url = req.nextUrl.clone()
    url.pathname = md
    url.search = ''
    const res = NextResponse.rewrite(url)
    res.headers.set('Content-Type', 'text/markdown; charset=utf-8')
    res.headers.set('X-Agent-View', 'markdown')
    res.headers.set('Vary', 'User-Agent')
    return res
  }
  if (md) {
    const res = NextResponse.next()
    res.headers.set('Vary', 'User-Agent')
    return res
  }
  return NextResponse.next()
}

/* One log line per AI visit: Vercel > Logs, search "ai-visit".
   Set AI_LOG_WEBHOOK (for example a Google Sheet web app) to also keep each visit somewhere permanent. */
function logAgent(req, event, v) {
  const entry = {
    type: 'ai-visit',
    time: new Date().toISOString(),
    ...v,
    host: req.headers.get('host') || '',
    ua: (req.headers.get('user-agent') || '').slice(0, 300),
  }
  console.log(JSON.stringify(entry))
  const hook = process.env.AI_LOG_WEBHOOK
  if (hook && event?.waitUntil) {
    event.waitUntil(fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) }).catch(() => {}))
  }
}

export const config = {
  // skip Next internals and public files (anything with a dot: images, fonts, robots.txt...)
  // plus llms.txt and robots.txt, so AI visits to them are logged too
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)', '/llms.txt', '/robots.txt'],
}
