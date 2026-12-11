import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'

export const alt = '100Bold sitemap'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderPhotoOg({ title: 'Sitemap', img: 'page-legal.jpg' })
}
