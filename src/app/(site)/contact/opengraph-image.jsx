import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Book a call with 100Bold'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderPhotoOg({ title: 'Book a call', img: 'page-contact.jpg' })
}
