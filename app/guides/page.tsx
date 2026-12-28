import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero, SectionHeading } from '@/components/ui/PageHero'
import { CtaSection } from '@/components/sections/CtaSection'
import { getAllPosts } from '@/lib/blog'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'PR Guides for Contestants, Actors & Brands',
  description:
    'Practical PR guides from PXR Infinity: preparing for a reality show, running fan clubs, planning X trends, media kits for actors, crisis PR and launches.',
  path: '/guides',
})

/** Hand-picked guides, grouped by reader, each with a line written for this page (not the post's own description). */
const picks: { group: string; posts: { slug: string; note: string }[] }[] = [
  {
    group: 'Reality show contestants and families',
    posts: [
      { slug: 'how-to-prepare-pr-before-entering-a-reality-show', note: 'Use it in the weeks before entry, while you can still set up accounts, photos and people.' },
      { slug: 'fan-club-guide-for-contestants', note: 'Use it when supporters are scattered and each group is saying something different.' },
      { slug: 'bigg-boss-contestant-family-guide', note: 'Use it if you are the family running the accounts while the contestant is inside.' },
    ],
  },
  {
    group: 'Actors and celebrities',
    posts: [
      { slug: 'media-kit-checklist-for-actors', note: 'Use it before you pitch a single journalist or casting team.' },
      { slug: 'crisis-pr-guide-for-indian-celebrities', note: 'Use it in the first hours after a story turns against you.' },
      { slug: 'questions-to-ask-a-pr-agency', note: 'Use it before you sign a retainer with anyone, including us.' },
    ],
  },
  {
    group: 'Brands and startups',
    posts: [
      { slug: 'how-to-launch-and-promote-a-brand-in-india', note: 'Use it to plan a launch from the first teaser to week two.' },
      { slug: 'meme-marketing-brief-template', note: 'Use it to send a meme agency or page everything they need on one page.' },
      { slug: 'influencer-campaign-brief-template', note: 'Use it so creators know the message without losing their own voice.' },
    ],
  },
  {
    group: 'Films, OTT and X trends',
    posts: [
      { slug: 'ott-show-launch-plan', note: 'Use it for the 30 days before a series drops.' },
      { slug: 'how-to-plan-an-x-trend-campaign', note: 'Use it to take one hashtag from idea to report.' },
      { slug: 'hashtag-campaign-planning-template', note: 'Use it as the hour-by-hour sheet for the day of the push.' },
    ],
  },
]

export default async function GuidesPage() {
  const all = await getAllPosts()
  const groups = picks.map((g) => ({ ...g, posts: g.posts.map((x) => ({ ...x, post: all.find((p) => p.slug === x.slug) })).filter((x) => x.post) }))

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Guides', path: '/guides' }]}
        eyebrow="PR guides"
        title={
          <>
            Practical PR guides, <span className="text-gradient">step by step</span>.
          </>
        }
        intro="Twelve checklists and playbooks our team uses most, picked by who you are and what you are about to do. Seekho, phir plan karo."
      />

      {groups.map((g) => (
        <section key={g.group} className="pb-20 sm:pb-24" aria-labelledby={`g-${g.group.replace(/\W+/g, '-')}`}>
          <div className="container-x">
            <SectionHeading eyebrow="Guides" title={<span id={`g-${g.group.replace(/\W+/g, '-')}`}>{g.group}</span>} />
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {g.posts.map(({ slug, note, post }, i) => (
                <li key={slug} data-reveal style={{ '--d': `${(i % 3) * 80}ms` } as CSSProperties}>
                  <Link href={`/blog/${slug}`} className="card spotlight group flex h-full min-h-52 flex-col p-7 transition hover:border-accent/50">
                    <span className="text-sm text-faint">{post!.readingMinutes} min read</span>
                    <span className="mt-3 font-display text-lg leading-snug font-semibold group-hover:text-accent-light">{post!.title}</span>
                    <span className="mt-3 text-muted">{note}</span>
                    <span className="mt-auto pt-6 text-sm font-semibold text-muted transition group-hover:text-gold">Read the guide →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="pb-8">
        <div className="container-x">
          <p className="text-muted">
            Looking for more? Browse every article on the <Link href="/blog" className="text-accent-light underline underline-offset-4">PXR Infinity blog</Link>.
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
