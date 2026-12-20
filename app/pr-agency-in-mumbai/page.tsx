import type { Metadata } from 'next'
import { LandingServicePage } from '@/components/sections/LandingServicePage'
import { cityPages } from '@/lib/data/landing-cluster-pages'
import { pageMetadata } from '@/lib/seo'

const page = cityPages.mumbai

export const metadata: Metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path })

export default function Page() {
  return <LandingServicePage page={page} />
}
