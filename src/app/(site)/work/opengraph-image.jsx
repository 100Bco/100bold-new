import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'

export const alt = '100Bold client results and case studies'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderPhotoOg({ title: 'Client results', img: 'page-work.jpg' })
}
