import { NextResponse } from 'next/server'

/* Hidden pricing pages live on their own subdomains. Each host serves one page from /pricing-site/<slug>;
   on 100bold.co that folder does not exist (404), so the pages stay off the main site. */
const HOSTS = {
  'pricing.100bold.co': 'standard',
  'pi-law-pricing.100bold.co': 'pi-law',
  'medical-pricing.100bold.co': 'medical',
  'trades-pricing.100bold.co': 'trades',
  'nail-pricing.100bold.co': 'nail',
}
// local builds and Vercel previews can open /pricing-site/<slug> directly for review
const isPreviewHost = (h) => h.startsWith('localhost') || h.startsWith('127.0.0.1') || h.endsWith('.vercel.app')

export function middleware(req) {
  const host = (req.headers.get('host') || '').toLowerCase().replace(/:\d+$/, '')
  const { pathname } = req.nextUrl
  const slug = HOSTS[host]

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

  if (pathname.startsWith('/pricing-site') && !isPreviewHost(host)) {
    return new NextResponse('Not found', { status: 404 })
  }
  return NextResponse.next()
}

export const config = {
  // skip Next internals and public files (anything with a dot: images, fonts, robots.txt...)
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
}
