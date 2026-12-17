/**
 * "Brand campaigns we run" block, shown on the brand pages so each one links to the
 * brand campaigns hub (/services/brand-campaigns) and its campaign types.
 */
import type { ServiceSection } from './services'
import type { LandingSection } from './landing-pages'

const HUB = '/services/brand-campaigns'

const types = [
  { title: 'Brand awareness campaigns', desc: 'One idea across memes, creators, trends and pages.', href: `${HUB}#brand-awareness-campaigns` },
  { title: 'Meme and moment marketing', desc: 'Original memes and fast topical posts.', href: '/services/meme-marketing' },
  { title: 'X trend campaigns', desc: 'A launch-day hashtag with real communities.', href: '/services/x-twitter-trends' },
  { title: 'Influencer campaigns', desc: 'Creators matched to your customers.', href: '/services/influencer-marketing' },
  { title: 'Paps and entertainment pages', desc: 'Reach for events, drops and appearances.', href: '/services/pr-media-coverage/paps-page-promotion' },
  { title: 'Product and app launches', desc: 'Teasers, launch day and sustain waves.', href: '/services/brand-launch-campaigns' },
]

const lead = () =>
  `This page is one part of the [brand campaigns](${HUB}) we run for D2C brands, startups, apps and entertainment brands across India. Each campaign type can run on its own or together on one calendar.`

export const brandBlockService = (selfPath: string): ServiceSection => ({
  id: 'brand-campaigns-we-run',
  eyebrow: 'For brands',
  title: 'Brand campaigns we run',
  paragraphs: [lead()],
  items: types.filter((t) => t.href !== selfPath).map((t) => ({ ...t, label: 'Campaign type' })),
})

export const brandBlockLanding = (selfPath: string): LandingSection => ({
  id: 'brand-campaigns-we-run',
  eyebrow: 'For brands',
  title: 'Brand campaigns we run',
  paragraphs: [lead()],
  items: types.filter((t) => t.href !== selfPath),
})

/** Audience pages take paragraphs only, so the list is written inline. */
export const brandBlockAudience = () => ({
  title: 'Brand campaigns we run',
  paragraphs: [
    lead(),
    'Campaign types: [brand awareness campaigns](/services/brand-campaigns#brand-awareness-campaigns), [meme and moment marketing](/services/meme-marketing), [X trend campaigns](/services/x-twitter-trends), [influencer campaigns](/services/influencer-marketing), [paps and entertainment pages](/services/pr-media-coverage/paps-page-promotion) and [product and app launches](/services/brand-launch-campaigns).',
  ],
})
