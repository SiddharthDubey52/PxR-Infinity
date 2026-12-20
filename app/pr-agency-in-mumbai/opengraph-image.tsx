import { cityPages } from '@/lib/data/landing-cluster-pages'
import { ogContentType, ogSize, renderOg } from '@/lib/og'

const page = cityPages.mumbai

export const alt = `PXR Infinity: ${page.name}`
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({ title: page.metaTitle, eyebrow: 'PR & Media Coverage' })
}
