import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ogSize, ogContentType } from '@/lib/og'
import { cases } from '@/data/work'

export const alt = '100Bold case study'
export const size = ogSize
export const contentType = ogContentType

const slug = (to) => to.split('/').pop()

export function generateStaticParams() {
  return cases.map((c) => ({ slug: slug(c.to) }))
}

/* Each case uses its own designed cover (client, headline result), cropped to the share size */
export default async function Image({ params }) {
  const { slug: s } = await params
  const data = await readFile(join(process.cwd(), 'src/og-assets/img', `work-${s}.jpg`))
  const src = `data:image/jpeg;base64,${data.toString('base64')}`
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex' }}>
      <img src={src} width={1200} height={630} style={{ width: 1200, height: 630 }} />
    </div>,
    ogSize
  )
}
