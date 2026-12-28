import Link from 'next/link'
import { Check } from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/ui/PageHero'
import { ButtonLink, WhatsAppButton } from '@/components/ui/Buttons'
import { JsonLd } from '@/components/ui/JsonLd'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { Rich } from '@/components/ui/Rich'
import { Faq } from '@/components/sections/Faq'
import { CtaSection } from '@/components/sections/CtaSection'
import { InfoTable } from '@/components/sections/ExtraSections'
import { MemePricing, MidCta, RealWorkBlock } from '@/components/sections/PageBlocks'
import { HUB_ENTITY_LINE, hubCards, retiredMemeHubCard, type AgencyHub, type HubCard } from '@/lib/data/agency-hubs'
import { getAllPosts } from '@/lib/blog'
import { ClusterCallout, ClusterLinks } from '@/components/sections/ClusterLinks'
import { linkedPaths } from '@/lib/clusters'
import { absoluteUrl } from '@/lib/site'
import { orgRef } from '@/lib/seo'

/**
 * Layout for the eight "agency in India" hub pages in lib/data/agency-hubs.ts.
 * Order: direct answer → what we do → process → proof → why us → who for → depth → FAQ → links → CTA.
 * Only imports shared components; it changes nothing used by existing pages.
 */

const textCls = 'max-w-3xl space-y-5 text-lg leading-relaxed text-[#d4d4e2]'

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className={textCls}>
      {items.map((p) => (
        <p key={p}>
          <Rich text={p} />
        </p>
      ))}
    </div>
  )
}

function Cards({ items }: { items: HubCard[] }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${items.length % 3 === 0 ? 'lg:grid-cols-3' : items.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map((x) => (
        <li key={x.title} className="card p-7" data-reveal>
          <h3 className="text-lg font-semibold">{x.title}</h3>
          <p className="mt-3 text-muted">
            <Rich text={x.desc} />
          </p>
        </li>
      ))}
    </ul>
  )
}

function LinkCards({ items }: { items: { title: string; desc: string; href: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} className="card group flex h-full flex-col p-6 transition hover:border-accent/50">
            <span className="font-semibold group-hover:text-accent-light">{x.title}</span>
            <span className="mt-2 text-sm text-muted">{x.desc}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export async function AgencyHubPage({ hub }: { hub: AgencyHub }) {
  const posts = await getAllPosts()
  const guides = hub.guides
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p) => p !== undefined)
    .map((p) => ({ title: p.title, desc: p.description, href: `/blog/${p.slug}` }))
  const others = hubCards.filter((h) => h.path !== hub.path).map((h) => ({ title: h.name, desc: h.oneLine, href: h.path }))
  const message = `Hi PXR Infinity! I'm interested in ${hub.topic}.`
  const inServices = hub.path.startsWith('/services/')

  const what = (
    <section className="border-y border-line bg-bg-2 py-20 sm:py-24" aria-labelledby="what-title">
      <div className="container-x">
        <SectionHeading eyebrow="What we do" title={<span id="what-title">{hub.what.title}</span>} />
        <Paragraphs items={hub.what.paragraphs} />
        <div className="mt-12">
          <Cards items={hub.what.items} />
        </div>
      </div>
    </section>
  )

  const proof = (
    <section className="border-t border-line py-20 sm:py-24" aria-labelledby="proof-title">
      <div className="container-x">
        <SectionHeading eyebrow="Proof" title={<span id="proof-title">{hub.proof.title}</span>} />
        <Paragraphs items={[hub.proof.lead]} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {hub.proof.stories.map((s) => (
            <article key={s.title} className="card flex flex-col p-7 sm:p-9">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <dl className="mt-5 space-y-4 text-[#d4d4e2]">
                {(
                  [
                    ['The problem', s.problem],
                    ['What we did', s.did],
                    ['What happened', s.result],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm font-semibold text-accent-light">{k}</dt>
                    <dd className="mt-1 leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href={s.href} className="mt-auto pt-6 font-semibold text-accent-light underline-offset-4 hover:underline">
                {s.linkText} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${absoluteUrl(hub.path)}#service`,
          name: hub.name,
          serviceType: hub.serviceType,
          description: hub.metaDescription,
          url: absoluteUrl(hub.path),
          provider: orgRef(),
          areaServed: { '@type': 'Country', name: 'India' },
        }}
      />

      <PageHero
        crumbs={[...(inServices ? [{ name: 'Services', path: '/services' }] : []), { name: hub.name, path: hub.path }]}
        eyebrow={hub.name}
        title={hub.h1}
        intro={
          <p>
            <Rich text={hub.answer} />
          </p>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton label="Share your brief on WhatsApp" message={message} />
          <ButtonLink href="/contact">Use the contact form</ButtonLink>
        </div>
      </PageHero>

      {hub.proofFirst ? (
        <>
          {proof}
          {what}
        </>
      ) : (
        what
      )}

      <section className="py-20 sm:py-24" aria-labelledby="process-title">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title={<span id="process-title">{hub.process.title}</span>} />
          <Paragraphs items={[hub.process.lead]} />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {hub.process.steps.map((s, i) => (
              <li key={s.title} className="border-t border-accent/40 pt-6">
                <h3 className="text-lg font-semibold">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-2 text-muted">
                  <Rich text={s.desc} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <MidCta service={hub.topic} />

      <ClusterCallout current={hub.path} />

      {hub.proofFirst ? null : proof}

      <section className="border-t border-line py-20 sm:py-24" aria-labelledby="why-title">
        <div className="container-x">
          <SectionHeading eyebrow="Why PXR Infinity" title={<span id="why-title">{hub.why.title}</span>} />
          <div className={textCls}>
            {hub.why.paragraphs.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
            <p>
              <Link href="/why-pxr-infinity" className="font-semibold text-accent-light underline-offset-4 hover:underline">
                Why clients choose PXR Infinity →
              </Link>
            </p>
          </div>
          <div className="mt-12">
            <InfoTable caption={`PXR Infinity vs a typical agency for ${hub.topic}`} head={['', 'Typical agency', 'PXR Infinity']} rows={hub.why.rows} />
          </div>
        </div>
      </section>

      <RealWorkBlock />

      <section className="border-t border-line py-20 sm:py-24" aria-labelledby="who-title">
        <div className="container-x">
          <SectionHeading eyebrow="Who it is for" title={<span id="who-title">{hub.who.title}</span>} />
          <ul className="card max-w-3xl space-y-4 p-7 sm:p-9">
            {hub.who.items.map((x) => (
              <li key={x} className="flex gap-3 text-[#d4d4e2]">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-light" />
                <span>
                  <Rich text={x} />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-muted">
            <Rich text={hub.who.notFor} />
          </p>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24" aria-labelledby="depth-title">
        <div className="container-x">
          <SectionHeading eyebrow={hub.depth.eyebrow} title={<span id="depth-title">{hub.depth.title}</span>} />
          <Paragraphs items={hub.depth.paragraphs} />
          <div className="mt-12">
            <InfoTable {...hub.depth.table} />
          </div>
        </div>
      </section>

      {hub.showMemePrice && <MemePricing />}

      <Faq faqs={hub.faqs} title={hub.faqTitle} />

      {guides.length > 0 && (
        <section className="border-t border-line py-20" aria-labelledby="guides-title">
          <div className="container-x">
            <SectionHeading eyebrow="Guides" title={<span id="guides-title">Read before you brief anyone</span>} />
            <LinkCards items={guides} />
          </div>
        </section>
      )}

      <ClusterLinks
        current={hub.path}
        linked={linkedPaths(
          { ...hub, path: undefined, faqs: undefined },
          guides,
          others.filter((o) => o.href !== retiredMemeHubCard.path),
        )}
      />

      <section className="border-t border-line py-20" aria-labelledby="more-title">
        <div className="container-x">
          <SectionHeading eyebrow="One team" title={<span id="more-title">What else the same team runs</span>} />
          <Paragraphs items={[HUB_ENTITY_LINE, hub.linksLine]} />
          <div className="mt-12">
            <LinkCards items={others} />
          </div>
          <div className="mt-10">
            <LastUpdated date={hub.updatedAt} path={hub.path} name={hub.metaTitle} />
          </div>
        </div>
      </section>

      <CtaSection
        defaultService={hub.formService}
        whatsappMessage={message}
        title={hub.ctaTitle}
        intro="Tell us the goal, the dates and who you want to reach. You’ll get a custom plan and quote, usually within 24 hours."
      />
    </>
  )
}
