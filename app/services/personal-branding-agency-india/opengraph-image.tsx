import { personalBrandingHub as hub } from '@/lib/data/agency-hubs'
import { ogContentType, ogSize, renderOg } from '@/lib/og'

export const alt = `PXR Infinity: ${hub.name}`
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({ title: hub.metaTitle, eyebrow: hub.name })
}
