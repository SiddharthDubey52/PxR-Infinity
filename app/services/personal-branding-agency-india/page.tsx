import type { Metadata } from 'next'
import { AgencyHubPage } from '@/components/sections/AgencyHubPage'
import { personalBrandingHub as hub } from '@/lib/data/agency-hubs'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ title: hub.metaTitle, description: hub.metaDescription, path: hub.path })

export default function Page() {
  return <AgencyHubPage hub={hub} />
}
