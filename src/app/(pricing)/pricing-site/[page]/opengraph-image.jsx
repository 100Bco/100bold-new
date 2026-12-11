import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'
import { pricingPages, pricingBySlug } from '@/data/pricing'

export const alt = '100Bold pricing'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return pricingPages.map((p) => ({ page: p.slug }))
}

/* Logo + industry name on the industry's own photo (falls back to the matching web-design industry photo) */
const FALLBACK = { standard: 'web-library.jpg', medical: 'ind-web-healthcare.jpg', trades: 'ind-web-construction.jpg', nail: 'ind-web-beauty.jpg', 'pi-law': 'web-library.jpg' }

export default async function Image({ params }) {
  const { page } = await params
  const p = pricingBySlug[page]
  const own = `pricing-${page}.jpg`
  const img = existsSync(join(process.cwd(), 'src/og-assets/img', own)) ? own : FALLBACK[page]
  return renderPhotoOg({ title: p.ogTitle, img })
}
