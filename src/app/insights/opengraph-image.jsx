import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'

export const alt = '100Bold insights'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderPhotoOg({ title: 'Insights', img: 'page-insights.jpg' })
}
