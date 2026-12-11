import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'

export const alt = '100Bold privacy and cookie policy'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderPhotoOg({ title: 'Privacy & cookies', img: 'page-legal.jpg' })
}
