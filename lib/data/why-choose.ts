/**
 * "Why contestants, celebrities and brands choose PXR Infinity" — the proof section shown on each PR
 * owner page (Part C2). Every fact here is already published on the site and links to its source.
 *
 * Rules: results as facts, never adjectives. No "India's #1", no flat "best PR agency" claim and no
 * "guaranteed" wording unless Sid supplies a source (award, ranking or article).
 * Add a fact only once Sid confirms it; update "63+ campaigns" only when Sid updates the number.
 */
import type { ServiceSection } from './services'
import type { LandingSection } from './landing-pages'

export const WHY_CHOOSE_TITLE = 'Why contestants, celebrities and brands choose PXR Infinity'

type Fact = { label: string; title: string; desc: string; href: string }

/** The track record, also listed on /about */
export const trackRecord: Fact[] = [
  {
    label: 'Rise & Fall',
    title: 'The PR team behind Rise & Fall Season 2’s winner',
    desc: '246 media and meme page posts and 73 news articles across 35+ outlets.',
    href: '/work/shehzad-poonawalla-rise-and-fall-winner',
  },
  {
    label: 'Bigg Boss',
    title: 'Campaigns for contestants in Bigg Boss 17, 18, 19 and 20',
    desc: 'Season-long contestant PR, fan clubs and X trends in four straight seasons.',
    href: '/services/bigg-boss-pr',
  },
  {
    label: 'Lock Upp',
    title: 'Lock Upp campaigns in Season 1 and Season 2',
    desc: 'Contestant PR on Lock Upp since its first season.',
    href: '/services/reality-show-pr/lock-upp',
  },
  {
    label: 'Bigg Boss 19',
    title: 'Mridul Tiwari’s X trends at #1 in India',
    desc: 'One message a week; three trends reached #1 in India.',
    href: '/work/mridul-tiwari-bigg-boss-19-x-trends',
  },
  {
    label: 'Bigg Boss 18',
    title: 'Rajat Dalal: 210K mentions',
    desc: '#RajatIsTheBoss logged 210K mentions between 13 and 17 January 2025.',
    href: '/work/rajat-dalal-bigg-boss-18-pr-campaign',
  },
  {
    label: 'Prime Video',
    title: 'The Alliance: a #1 finale-day trend in India',
    desc: 'An X campaign across all 42 daily episodes of Prime Video’s The Alliance.',
    href: '/work/the-alliance-prime-video-x-campaign',
  },
  {
    label: 'Track record',
    title: '63+ campaigns',
    desc: 'Across Bigg Boss, Rise & Fall, Lock Upp and Prime Video’s The Alliance.',
    href: '/work',
  },
]

const howWeWork = [
  'A real team on the ground, every day of the season',
  'Content from every episode, out within hours',
  'Fan army coordination: one message, one hashtag',
  'Honest reporting: what happened, not promises',
  'No fake accounts and no fake engagement',
]

/** Facts for a page, never linking a page to itself (self-links point to /work instead). */
const factsFor = (path: string) => trackRecord.map((f) => (f.href === path ? { ...f, href: '/work' } : f))

/** For service pages in lib/data/services.ts */
export function whyChooseServiceSection(path: string, lead: string): ServiceSection {
  return {
    id: 'why-pxr-infinity',
    eyebrow: 'Our results speak for us',
    title: WHY_CHOOSE_TITLE,
    paragraphs: [lead, `How we work: ${howWeWork.join('; ').replace(/^./, (c) => c.toLowerCase())}.`],
    items: factsFor(path),
  }
}

/** For landing / sub-service pages in lib/data/landing-pages.ts and landing-subpages.ts */
export function whyChooseLandingSection(path: string, lead: string): LandingSection {
  return {
    id: 'why-pxr-infinity',
    eyebrow: 'Our results speak for us',
    title: WHY_CHOOSE_TITLE,
    paragraphs: [lead],
    items: factsFor(path).map(({ title, desc, href }) => ({ title, desc, href })),
    checklist: howWeWork,
  }
}

/** For audience pages in lib/data/audiences.ts (paragraphs only, links inline) */
export function whyChooseAudienceSection(path: string, lead: string): { title: string; paragraphs: string[] } {
  const linked = factsFor(path)
  const [riseFall, biggBoss, lockUpp, mridul, rajat, alliance, total] = linked
  return {
    title: WHY_CHOOSE_TITLE,
    paragraphs: [
      lead,
      `Our results speak for us: [the PR team behind Rise & Fall Season 2’s winner](${riseFall.href}), [campaigns for contestants in Bigg Boss 17, 18, 19 and 20](${biggBoss.href}), [Lock Upp campaigns in Season 1 and Season 2](${lockUpp.href}), [Mridul Tiwari’s X trends at #1 in India](${mridul.href}), [Rajat Dalal’s 210K mentions](${rajat.href}) and [a #1 finale-day trend for Prime Video’s The Alliance](${alliance.href}), across [63+ campaigns](${total.href}).`,
      `How we work: ${howWeWork.join('; ').replace(/^./, (c) => c.toLowerCase())}.`,
    ],
  }
}
