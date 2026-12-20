import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { ServiceCard } from '@/components/sections/HomeSections'
import { CtaSection } from '@/components/sections/CtaSection'
import { WhatsAppButton, ButtonLink } from '@/components/ui/Buttons'
import Link from 'next/link'
import { services } from '@/lib/data/services'
import { audiences } from '@/lib/data/audiences'
import { SectionHeading } from '@/components/ui/PageHero'
import { ClusterHubCards } from '@/components/sections/ClusterLinks'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'PR, Meme Marketing & X Trend Services',
  description:
    'PXR Infinity services: PR and media coverage, meme marketing, X trends, influencer marketing, celebrity and Bigg Boss PR, film and music promotion.',
  path: '/services',
})

const groups = [
  { id: 'Brands', title: 'For brands & startups', intro: 'Launch loud, stay relevant and protect your reputation.' },
  { id: 'Entertainment', title: 'For films, OTT & music', intro: 'Release-week buzz that turns into footfalls, watch-time and streams.' },
  { id: 'Talent', title: 'For celebrities, creators & contestants', intro: 'Image, fandom and visibility — managed with full confidentiality.' },
] as const

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }]}
        eyebrow="Services"
        title={
          <>
            Full-service PR, memes & trends — <span className="text-gradient">one team</span>.
          </>
        }
        intro="Whether you’re launching a D2C brand, releasing a film, dropping a single or entering the Bigg Boss house, we plan PR, meme marketing, X trends, influencers and media as one campaign."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact">Get Free Proposal</ButtonLink>
          <WhatsAppButton label="Trend karwana hai? Baat karte hain." />
        </div>
      </PageHero>

      {groups.map((g) => {
        const list = services.filter((s) => s.group === g.id)
        return (
          <section key={g.id} className="py-14 sm:py-20" aria-labelledby={`g-${g.id}`}>
            <div className="container-x">
              <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-reveal>
                <h2 id={`g-${g.id}`} className="text-2xl font-bold sm:text-3xl">
                  {g.title}
                </h2>
                <p className="max-w-md text-muted">{g.intro}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((s, i) => (
                  <ServiceCard key={s.slug} s={s} i={i} />
                ))}
              </ul>
            </div>
          </section>
        )
      })}

      <ClusterHubCards linked={new Set(services.map((s) => `/services/${s.slug}`))} />

      <section className="border-t border-line py-24" aria-labelledby="who-title">
        <div className="container-x">
          <SectionHeading eyebrow="Who we work with" title={<span id="who-title">PR built for who you are.</span>} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`} className="card spotlight group flex h-full flex-col p-7 transition hover:border-accent/50">
                  <span className="text-sm text-accent-light">{a.eyebrow}</span>
                  <span className="mt-2 font-display text-lg leading-snug font-semibold group-hover:text-accent-light">
                    {a.mainKeyword.charAt(0).toUpperCase() + a.mainKeyword.slice(1)}
                  </span>
                  <span className="mt-3 line-clamp-2 text-muted">{a.metaDescription}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line py-16" aria-labelledby="why-title">
        <div className="container-x max-w-3xl">
          <h2 id="why-title" className="text-2xl font-bold sm:text-3xl">
            Not sure which service you need?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#d4d4e2]">
            If you want memes, creators, X trends and PR on one calendar, start with our{' '}
            <Link href="/services/brand-campaigns" className="font-semibold text-accent-light underline-offset-4 hover:underline">
              brand campaign agency
            </Link>{' '}
            page. If you are comparing agencies, read{' '}
            <Link href="/why-pxr-infinity" className="font-semibold text-accent-light underline-offset-4 hover:underline">
              why clients choose PXR Infinity
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
