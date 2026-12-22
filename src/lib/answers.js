import { siteGroups } from '@/data/sitemap'
import { cases } from '@/data/work'

/* Page names for the "from our site" links on each answer */
const names = Object.fromEntries([
  ...siteGroups.flatMap((g) => g.links.map((l) => [l.path, l.name])),
  ...cases.map((c) => [c.to, `Case study: ${c.client}`]),
  ['/', 'Home'],
  ['/services/linkedin-for-ceos/about', 'LinkedIn for CEOs: about the program'],
])
export const pageName = (p) => names[p] || p
