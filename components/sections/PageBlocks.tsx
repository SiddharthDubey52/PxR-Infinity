import Link from 'next/link'
import { BadgeCheck, Zap } from 'lucide-react'
import { SectionHeading } from '@/components/ui/PageHero'
import { WhatsAppButton } from '@/components/ui/Buttons'
import { Rich } from '@/components/ui/Rich'
import { MEME_PRICE_LINE } from '@/lib/data/pricing'
import { getVideo, type VideoSlotId } from '@/lib/data/videos'
import { site } from '@/lib/site'
import { REAL_WORK_TEXT } from '@/lib/data/real-work'
export { realReachFaq } from '@/lib/data/real-work'

/**
 * Small, shared blocks used across service, sub-service and audience pages.
 * All server-rendered, so every word is in the HTML crawlers and AI tools read.
 */

/** 40–60 word direct answer under the hero. Names PXR Infinity once, with one proof point. */
export function QuickAnswer({ text, narrow = false, children }: { text: string; narrow?: boolean; children?: React.ReactNode }) {
  return (
    <section className="pb-12" aria-labelledby="quick-answer-title">
      <div className={narrow ? 'container-x max-w-3xl' : 'container-x'}>
        <div className="card max-w-3xl border-accent/30 p-7 sm:p-8">
          <h2 id="quick-answer-title" className="flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-accent-light uppercase">
            <Zap aria-hidden="true" className="size-4" />
            Quick answer
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#d4d4e2]">
            <Rich text={text} />
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}

export function RealWorkBlock() {
  return (
    <section className="border-t border-line py-20" aria-labelledby="real-work-title">
      <div className="container-x">
        <div className="card flex max-w-3xl flex-col gap-5 p-7 sm:flex-row sm:p-9">
          <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent-light">
            <BadgeCheck aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h2 id="real-work-title" className="text-2xl font-bold">
              Real pages. Real people. Real conversations.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#d4d4e2]">{REAL_WORK_TEXT}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Mid-page CTA strip: WhatsApp (service name pre-filled) + email. */
export function MidCta({ service, note }: { service: string; note?: string }) {
  return (
    <section className="py-12" aria-label={`Talk to us about ${service}`}>
      <div className="container-x">
        <div className="card flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xl font-semibold">Talk to us about {service}</p>
            <p className="mt-2 text-muted">{note ?? 'Share your brief on WhatsApp and we’ll send a plan and quote, usually within 24 hours.'}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
            <WhatsAppButton message={`Hi PXR Infinity! I'm interested in ${service}.`} label="Share your brief" className="whitespace-nowrap" />
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(service)}`} className="whitespace-nowrap text-muted underline-offset-4 transition hover:text-white hover:underline">
              or email {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** "Who we work with": every client type, each linked to the page made for it. */
export const clientTypes = [
  { title: 'Brands', desc: 'Brand awareness, meme and moment campaigns.', href: '/services/brand-campaigns' },
  { title: 'D2C brands and startups', desc: 'Launches, PR and creator campaigns.', href: '/pr-for-startups-and-d2c-brands' },
  { title: 'Production houses and OTT', desc: 'Film, series and trailer promotion.', href: '/services/movie-web-series-promotion' },
  { title: 'Celebrities and actors', desc: 'Image, media and fan club work.', href: '/services/celebrity-pr' },
  { title: 'Reality show contestants', desc: 'Bigg Boss, Lock Upp, Rise & Fall and more.', href: '/services/reality-show-pr' },
  { title: 'Musicians and creators', desc: 'Song launches and creator PR.', href: '/pr-for-music-labels-and-artists' },
]

/** `linked`: paths to leave out because the page already links to them. */
export function WhoWeWorkWith({ currentPath, linked }: { currentPath: string; linked?: Set<string> }) {
  const items = clientTypes.filter((c) => c.href !== currentPath && !linked?.has(c.href))
  return (
    <section className="border-t border-line py-20" aria-labelledby="who-we-work-with-title">
      <div className="container-x">
        <h2 id="who-we-work-with-title" className="mb-8 text-2xl font-bold sm:text-3xl">
          Who we work with
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="card group flex h-full flex-col p-6 transition hover:border-accent/50">
                <span className="font-semibold group-hover:text-accent-light">{c.title}</span>
                <span className="mt-1 text-sm text-muted">{c.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/**
 * The approved meme marketing starting price. Kept in its own section, away from any page,
 * post or reach number. TODO(Sid): GST extra? Confirm how taxes are shown before adding anything.
 */
export function MemePricing({ service = 'Meme Marketing' }: { service?: string }) {
  return (
    <section id="pricing" className="border-t border-line py-20" aria-labelledby="meme-pricing-title">
      <div className="container-x">
        <SectionHeading eyebrow="Pricing" title={<span id="meme-pricing-title">Pricing</span>} />
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-[#d4d4e2]">
            <Rich text={MEME_PRICE_LINE} />
          </p>
          <div className="mt-8">
            <WhatsAppButton message={`Hi PXR Infinity! I'm interested in ${service}. Here is my brief:`} label="Share your brief on WhatsApp" />
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Video slot ("Watch: how a … campaign runs"). Renders nothing until a real video is added in
 * lib/data/videos.ts, then a lazy-loaded embed plus VideoObject JSON-LD.
 */
export function VideoSlot({ id }: { id: VideoSlotId }) {
  const v = getVideo(id)
  if (!v) return null
  return (
    <section className="border-t border-line py-20" aria-labelledby={`video-${id}-title`}>
      <div className="container-x max-w-3xl">
        <h2 id={`video-${id}-title`} className="mb-8 text-2xl font-bold sm:text-3xl">
          {v.heading}
        </h2>
        <div className="aspect-[9/16] max-w-sm overflow-hidden rounded-3xl border border-line">
          <iframe src={v.embedUrl} title={v.name} loading="lazy" allowFullScreen className="size-full" />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'VideoObject',
              name: v.name,
              description: v.description,
              thumbnailUrl: v.thumbnailUrl,
              uploadDate: v.uploadDate,
              embedUrl: v.embedUrl,
            }),
          }}
        />
      </div>
    </section>
  )
}

/**
 * "Season updates" freshness block. Shows only lines that have a date and are either confirmed
 * by Sid or carry a public source link. Hidden while the list is empty.
 */
export type SeasonUpdate = { date: string; text: string; source?: string }

export function SeasonUpdates({ title, updates }: { title: string; updates: SeasonUpdate[] }) {
  if (updates.length === 0) return null
  return (
    <section className="border-t border-line py-20" aria-labelledby="season-updates-title">
      <div className="container-x max-w-3xl">
        <h2 id="season-updates-title" className="mb-8 text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
        <ul className="space-y-4">
          {updates.map((u) => (
            <li key={u.text} className="flex gap-4 text-[#d4d4e2]">
              <time dateTime={u.date} className="shrink-0 text-sm text-faint">
                {u.date}
              </time>
              <span>
                <Rich text={u.text} />
                {u.source && (
                  <>
                    {' '}
                    <a href={u.source} target="_blank" rel="noopener noreferrer" className="text-accent-light underline-offset-4 hover:underline">
                      Source
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
