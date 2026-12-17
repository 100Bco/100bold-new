import { renderShowcaseOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Websites built by 100Bold'
export const size = ogSize
export const contentType = ogContentType

const SHOTS = ['buildcore', 'cailanventures', 'frontline-er-houston', 'roofcraft', 'profusionrc', 'nailhaus', 'chelseabakehouse', 'smilelab', 'roofline', 'pimx-website', 'profusion', 'greenworks']

export default function Image() {
  return renderShowcaseOg({ title: ['Websites that', 'turn visits', 'into calls'], sub: 'Custom sites for service businesses', shots: SHOTS })
}
