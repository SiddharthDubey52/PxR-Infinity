/**
 * /why-pxr-infinity copy (Part 3 of the Dec 2026 push). Approved claims only.
 * Placement rule: the ₹10,000 point and table row sit away from every page, post or reach count.
 * Left out until confirmed: the "same-day" speed claim and "you talk directly to the campaign team".
 */
import { MEME_PRICE_LINE, MEME_PRICE_PLAIN } from './pricing'
import { REAL_WORK_TEXT, realReachFaq } from './real-work'
import type { Faq } from './services'

export const WHY_UPDATED = '2026-12-19'

export const whyQuickAnswer =
  'Clients choose PXR Infinity because one team runs everything a campaign needs (memes, X trends, creators, paps and entertainment pages, PR) and backs it with results. We have delivered 63+ campaigns and run 650+ X trends, with a 25,000+ meme page network, using real pages and real people only.'

export const whyPoints: { title: string; text: string }[] = [
  { title: 'Results first, not promises', text: 'Our work includes Bigg Boss (Seasons 17–20), Lock Upp (Seasons 1–2), the Rise & Fall Season 2 winner’s campaign, and The Alliance (Prime Video) finale X campaign. Every case study on our [Work page](/work) shows what we did and what moved.' },
  { title: 'One team, every channel', text: 'Most campaigns need several agencies: one for memes, one for influencers, one for PR, one for X. We plan and run all of them together, so the message, timing and reporting stay in one place. See [meme marketing](/services/meme-marketing), [X trends](/services/x-twitter-trends), [influencer marketing](/services/influencer-marketing), [PR and media coverage](/services/pr-media-coverage) and [brand campaigns](/services/brand-campaigns).' },
  { title: 'Entertainment-grade buzz, for brands too', text: 'Reality shows are the hardest test of attention: a contestant’s reputation can change in a single episode. We run those campaigns week after week. Brands get the same habits: trend spotting, fast meme and [moment marketing](/services/meme-marketing/moment-marketing), and launch-day X trends.' },
  { title: 'Real pages. Real people. Real conversations.', text: REAL_WORK_TEXT },
  { title: 'Hindi, English and regional', text: 'Memes and trends land best in the language people actually joke in. We run campaigns in Hindi, English and regional languages.' },
  { title: 'Clear starting price', text: `${MEME_PRICE_LINE} Other services are quoted on WhatsApp after your brief.` },
  { title: 'Reports you can check', text: 'At the end, you get reach, engagement, trend peak positions and what we learned, so the next campaign is better.' },
]

/** "Price clarity" stays last, with two rows between it and the "Network" row. */
export const whyTable = {
  caption: 'PXR Infinity vs a typical agency setup',
  head: ['', 'Typical setup', 'PXR Infinity'],
  rows: [
    ['Channels', 'Separate vendors for memes, influencers, PR and X', 'One team plans and runs all of them'],
    ['Network', 'A few known pages', '25,000+ meme pages in network'],
    ['Entertainment experience', 'Rare', 'Bigg Boss 17–20, Lock Upp S1–S2, Rise & Fall S2 winner'],
    ['Engagement', 'Sometimes bought', 'Real pages and real people only'],
    ['Language', 'Mostly English', 'Hindi, English and regional'],
    ['Price clarity', '“Contact us”', 'Meme marketing from ₹10,000; others quoted after the brief'],
  ],
}

export const whyFaqs: Faq[] = [
  { q: 'Why should I choose PXR Infinity over other agencies?', a: 'Choose us if you want memes, X trends, creators, entertainment pages and PR planned by one team, with case studies you can read first. If you need paid ads, SEO or a website, another kind of agency will suit you better, and we can work alongside them.' },
  realReachFaq,
  { q: 'What results has PXR Infinity delivered?', a: '63+ campaigns and 650+ X trends, with up to 9B+ reach delivered in a single month. Published examples include a #1 finale-day trend in India for Prime Video’s The Alliance and PR for the Rise & Fall Season 2 winner.', cta: { label: 'See our work', href: '/work' } },
  { q: 'Do you work with brands as well as celebrities?', a: 'Yes. We run awareness, launch, meme and creator campaigns for brands, D2C companies and startups, alongside our work for celebrities, films, music and reality show contestants.', cta: { label: 'See: brand campaigns', href: '/services/brand-campaigns' } },
  { q: 'How much does it cost to work with PXR Infinity?', a: `${MEME_PRICE_PLAIN} Other services are quoted on WhatsApp after your brief.` },
]
