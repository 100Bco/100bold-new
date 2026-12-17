import { siteGroups } from '@/data/sitemap'
import lastmod from '@/data/lastmod.json'

// lastmod.json holds the date each page's own source last changed (scripts/lastmod.mjs).
// Dynamic pages fall back to their route template, e.g. /services/web-design/[industry].
const dateFor = (p) => {
  if (lastmod[p]) return lastmod[p]
  const parent = p.slice(0, p.lastIndexOf('/'))
  const tpl = Object.keys(lastmod).find((k) => k.startsWith(parent + '/[') && k.split('/').length === p.split('/').length)
  return tpl ? lastmod[tpl] : undefined
}

export default function sitemap() {
  return siteGroups.flatMap((grp) => grp.links).map((l) => {
    const d = dateFor(l.path)
    return {
      url: 'https://100bold.co' + (l.path === '/' ? '/' : l.path),
      ...(d ? { lastModified: d } : {}),
      changeFrequency: 'monthly',
      priority: l.path === '/' ? 1 : g(l.path),
    }
  })
}
const g = (p) => (p.startsWith('/privacy') || p.startsWith('/terms') || p === '/sitemap' ? 0.3 : p.split('/').length > 3 ? 0.6 : 0.8)
