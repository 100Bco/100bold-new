/* Shared SEO helpers: one source for site URL and per-page social tags */
export const SITE = 'https://100bold.co'

export const absUrl = (path = '/') => (path.startsWith('http') ? path : SITE + (path === '/' ? '' : path))

/* Adds Open Graph and Twitter tags that match the page's own title, description and URL.
   Without this, pages inherit the homepage's og:title, og:description and og:url. */
export function withSocial(m) {
  const url = absUrl(m.alternates?.canonical || '/')
  const pick = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined))
  return {
    ...m,
    openGraph: pick({ title: m.title, description: m.description, url, siteName: '100Bold', type: 'website', locale: 'en_US', ...m.openGraph }),
    twitter: pick({ card: 'summary_large_image', title: m.title, description: m.description, ...m.twitter }),
  }
}
