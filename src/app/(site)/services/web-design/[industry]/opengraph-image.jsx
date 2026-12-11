import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'
import { activeIndustries, industryBySlug, sitesFor } from '@/data/websites'

export const alt = 'Websites built by 100Bold'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return activeIndustries.map((i) => ({ industry: i.slug }))
}

/* Link preview: the industry's own photo (src/og-assets/img/ind-web-<slug>.jpg),
   or the first site's homepage until that photo exists */
export default async function Image({ params }) {
  const { industry } = await params
  const ind = industryBySlug[industry]
  const own = `ind-web-${industry}.jpg`
  const img = existsSync(join(process.cwd(), 'src/og-assets/img', own)) ? own : `web-${sitesFor(industry)[0].slug}.jpg`
  return renderPhotoOg({ title: ind.name.replace(/^./, (c) => c.toUpperCase()), img })
}
