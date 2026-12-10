import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'
import { activeIndustries, industryBySlug, sitesFor } from '@/data/websites'

export const alt = 'Websites built by 100Bold'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return activeIndustries.map((i) => ({ industry: i.slug }))
}

/* Link preview: the first site of the industry, with the industry name */
export default async function Image({ params }) {
  const { industry } = await params
  const ind = industryBySlug[industry]
  const first = sitesFor(industry)[0]
  return renderPhotoOg({ title: `Websites for ${ind.short.toLowerCase()}`, img: `web-${first.slug}.jpg` })
}
