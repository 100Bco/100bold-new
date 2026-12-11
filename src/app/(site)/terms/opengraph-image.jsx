import { renderPhotoOg, ogSize, ogContentType } from '@/lib/og'

export const alt = '100Bold terms of use and disclaimer'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderPhotoOg({ title: 'Terms & disclaimer', img: 'page-legal.jpg' })
}
