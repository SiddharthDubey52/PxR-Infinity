import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/ui/PageHero'
import { ButtonLink, WhatsAppButton } from '@/components/ui/Buttons'
import { Icon } from '@/components/ui/Icon'
import { JsonLd } from '@/components/ui/JsonLd'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { ServiceCard } from '@/components/sections/HomeSections'
import { WorkCard } from '@/components/sections/WorkCard'
import { Faq } from '@/components/sections/Faq'
import { CtaSection } from '@/components/sections/CtaSection'
import { Rich } from '@/components/sections/LandingServicePage'
import { getService, services, type ServiceBlock, type ServiceSection } from '@/lib/data/services'
import { publishedCaseStudies } from '@/lib/data/work'
import { getAllPosts } from '@/lib/blog'
import { pageMetadata, serviceLd } from '@/lib/seo'
import { MemePricing, MidCta, QuickAnswer, RealWorkBlock, SeasonUpdates, VideoSlot, WhoWeWorkWith, clientTypes, realReachFaq } from '@/components/sections/PageBlocks'
import { quickAnswers, realWorkPages } from '@/lib/data/quick-answers'
import { SEASON_UPDATES_TITLE, seasonUpdates, videoSlots } from '@/lib/data/page-extras'
import { memeOffer } from '@/lib/data/pricing'
import { ExtraSections, InfoTable, WhyPxr } from '@/components/sections/ExtraSections'
import { extraFaqs, extraSections } from '@/lib/data/extra-sections'
import { whyPxr } from '@/lib/data/why-pxr'
import { ClusterCallout, ClusterLinks } from '@/components/sections/ClusterLinks'
import { linkedPaths } from '@/lib/clusters'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  return pageMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
  })
}

const d = (i: number) => ({ '--d': `${(i % 3) * 80}ms` }) as CSSProperties

/** Default block order; a service can set its own with `layout`. */
const DEFAULT_ORDER: ServiceBlock[] = [
  'quick',
  'intro',
  'deliverables',
  'process',
  'midCta',
  'callout',
  'sections',
  'work',
  'realWork',
  'extra',
  'why',
  'season',
  'video',
  'faq',
  'reading',
  'cluster',
  'related',
  'who',
  'memePricing',
]

const renderSection = (sec: ServiceSection) =>
  sec.table && sec.table.rows.length === 0 && !sec.paragraphs?.length && !sec.items?.length && !sec.blocks?.length && !sec.list?.length ? null : (
    <section key={sec.id} id={sec.id} className="border-t border-line py-24 sm:py-28" aria-labelledby={`${sec.id}-title`}>
      <div className="container-x">
        <SectionHeading eyebrow={sec.eyebrow} title={<span id={`${sec.id}-title`}>{sec.title}</span>} />
        {sec.paragraphs && (
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#d4d4e2]">
            {sec.paragraphs.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
        )}
        {sec.items && (
          <ul
            className={`grid gap-4 sm:grid-cols-2 ${sec.items.length % 3 === 0 ? 'lg:grid-cols-3' : sec.items.length >= 4 ? 'lg:grid-cols-4' : ''} ${sec.paragraphs ? 'mt-12' : ''}`}
          >
            {sec.items.map((it, i) => (
              <li key={it.title} data-reveal style={d(i)}>
                {it.href ? (
                  <Link href={it.href} className="card spotlight group flex h-full flex-col p-7 transition hover:border-accent/50">
                    {it.label && <span className="text-sm text-accent-light">{it.label}</span>}
                    <span className="mt-2 text-lg font-semibold group-hover:text-accent-light">{it.title}</span>
                    <span className="mt-3 text-muted">{it.desc}</span>
                    <span className="mt-auto pt-6 text-sm font-semibold text-muted transition group-hover:text-gold">Read more →</span>
                  </Link>
                ) : (
                  <div className="card flex h-full flex-col p-7">
                    {it.label && <span className="text-sm text-accent-light">{it.label}</span>}
                    <h3 className="mt-2 text-lg font-semibold">{it.title}</h3>
                    <p className="mt-3 text-muted">{it.desc}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        {sec.table && sec.table.rows.length > 0 && (
          <div className={`overflow-x-auto rounded-3xl border border-line ${sec.paragraphs || sec.items ? 'mt-12' : ''}`}>
            <table className="w-full min-w-[640px] text-left text-[0.95rem]">
              <caption className="sr-only">{sec.table.caption}</caption>
              <thead className="bg-bg-2 text-sm text-faint">
                <tr>
                  {sec.table.head.map((h) => (
                    <th key={h} scope="col" className="px-5 py-4 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sec.table.rows.map((r, i) => (
                  <tr key={i} className="border-t border-line">
                    {r.map((c, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" className="px-5 py-4 font-semibold text-white">
                          {c}
                        </th>
                      ) : (
                        <td key={j} className="px-5 py-4 text-muted">
                          {c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {sec.blocks && (
          <div className={`grid gap-x-12 gap-y-10 lg:grid-cols-2 ${sec.paragraphs || sec.items || sec.table ? 'mt-12' : ''}`}>
            {sec.blocks.map((b) => (
              <div key={b.title}>
                <h3 className="text-xl font-semibold">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-[#d4d4e2]">
                  <Rich text={b.text} />
                </p>
              </div>
            ))}
          </div>
        )}
        {sec.list && (
          <ul className={`card max-w-3xl space-y-4 p-7 sm:p-9 ${sec.paragraphs || sec.items || sec.blocks || sec.table ? 'mt-12' : ''}`}>
            {sec.list.map((x) => (
              <li key={x} className="flex gap-3 text-[#d4d4e2]">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-light" />
                <span>
                  <Rich text={x} />
                </span>
              </li>
            ))}
          </ul>
        )}
        {sec.note && <p className="mt-6 max-w-3xl text-sm text-faint">{sec.note}</p>}
      </div>
    </section>
  )

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) notFound()

  const related = s.related.map(getService).filter((x) => x !== undefined)
  // Only real, published case studies; ones where this service was the lead come first
  const work = publishedCaseStudies
    .filter((c) => c.services.includes(s.slug))
    .sort((a, b) => a.services.indexOf(s.slug) - b.services.indexOf(s.slug))
    .slice(0, 3)
  const allPosts = await getAllPosts()
  const posts = s.relatedPosts.map((slug) => allPosts.find((p) => p.slug === slug)).filter((p) => p !== undefined)
  const path = `/services/${s.slug}`
  const isMeme = s.slug === 'meme-marketing'
  const realWork = realWorkPages.has(path)
  const faqs = [...s.faqs, ...(extraFaqs[path] ?? []), ...(realWork && (!s.layout || s.layout.includes('realWork')) ? [realReachFaq] : [])]

  const order = s.layout ?? DEFAULT_ORDER
  const has = (b: ServiceBlock) => order.includes(b)
  const linked = linkedPaths(
    { ...s, faqs: s.faqs.map((f) => f.cta?.href) },
    quickAnswers[path],
    has('extra') ? extraSections[path] : undefined,
    has('why') ? whyPxr[path] : undefined,
    has('who') ? clientTypes : undefined,
    has('related') ? related.map((r) => `/services/${r.slug}`) : undefined,
    has('reading') ? posts.map((p) => `/blog/${p.slug}`) : undefined,
  )
  const placed = new Set(order.filter((b) => b.startsWith('section:')).map((b) => b.slice(8)))

  // Pages without their own `layout` render exactly as before (same markup, same generated ids).
  if (!s.layout) {
    return (
      <>
        <JsonLd data={{ ...serviceLd({ name: s.name, description: s.metaDescription, path, serviceType: s.serviceType }), ...(isMeme ? { offers: memeOffer } : {}) }} />

        <PageHero
          crumbs={[
            { name: 'Services', path: '/services' },
            { name: s.name, path },
          ]}
          eyebrow={s.name}
          title={s.h1}
          intro={<p>{s.short}</p>}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#proposal">Get Free Proposal</ButtonLink>
            <WhatsAppButton message={`Hi PXR Infinity! I'm interested in ${s.name}.`} />
          </div>
        </PageHero>

        {quickAnswers[path] && <QuickAnswer text={quickAnswers[path]} />}

        {/* Intro */}
        <section className="pb-20 sm:pb-28">
          <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <div className="space-y-6 text-lg leading-relaxed text-[#d4d4e2]">
              {s.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.introLinks?.map((l) => (
                <p key={l.href}>
                  <Link href={l.href} className="font-semibold text-accent-light underline-offset-4 hover:underline">
                    Read: {l.label} →
                  </Link>
                </p>
              ))}
              {s.showLastUpdated && <LastUpdated date={s.updatedAt} path={path} name={s.metaTitle} />}
            </div>
            <aside className="card h-fit p-7" data-reveal style={d(1)} aria-labelledby="ideal-title">
              <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-accent/30 to-blue/25">
                <Icon name={s.icon} className="size-5" />
              </div>
              <h2 id="ideal-title" className="text-lg font-semibold">
                Ideal for
              </h2>
              <ul className="mt-5 space-y-3">
                {s.idealFor.map((x) => (
                  <li key={x} className="flex gap-3 text-muted">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-light" />
                    {x}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* Deliverables */}
        <section className="border-y border-line bg-bg-2 py-24 sm:py-28" aria-labelledby="deliver-title">
          <div className="container-x">
            <SectionHeading eyebrow="What you get" title={<span id="deliver-title">What’s included in {s.name.toLowerCase()}</span>} />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.deliverables.map((x, i) => (
                <li key={x.title} className="card p-7" data-reveal style={d(i)}>
                  <span className="font-display text-sm text-accent-light">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-lg font-semibold">{x.title}</h3>
                  <p className="mt-3 text-muted">{x.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 sm:py-28" aria-labelledby="process-title">
          <div className="container-x">
            <SectionHeading eyebrow="How we run it" title={<span id="process-title">Our process</span>} />
            <ol className={`grid gap-x-4 gap-y-10 ${s.process.length === 5 ? 'md:grid-cols-3 lg:grid-cols-5' : 'md:grid-cols-4'}`}>
              {s.process.map((p, i) => (
                <li key={p.title} className="relative border-t border-accent/40 pt-6" data-reveal style={d(i)}>
                  <span className="font-display text-4xl font-bold text-white/10">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <MidCta service={s.name} />

        <ClusterCallout current={path} />

        {/* Long-form sections (hub pages) */}
        {s.sections?.map((sec) =>
          sec.table && sec.table.rows.length === 0 && !sec.paragraphs?.length && !sec.items?.length ? null : (
            <section key={sec.id} id={sec.id} className="border-t border-line py-24 sm:py-28" aria-labelledby={`${sec.id}-title`}>
              <div className="container-x">
                <SectionHeading eyebrow={sec.eyebrow} title={<span id={`${sec.id}-title`}>{sec.title}</span>} />
                {sec.paragraphs && (
                  <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#d4d4e2]">
                    {sec.paragraphs.map((p, i) => (
                      <p key={i}>
                        <Rich text={p} />
                      </p>
                    ))}
                  </div>
                )}
                {sec.items && (
                  <ul
                    className={`grid gap-4 sm:grid-cols-2 ${sec.items.length % 3 === 0 ? 'lg:grid-cols-3' : sec.items.length >= 4 ? 'lg:grid-cols-4' : ''} ${sec.paragraphs ? 'mt-12' : ''}`}
                  >
                    {sec.items.map((it, i) => (
                      <li key={it.title} data-reveal style={d(i)}>
                        {it.href ? (
                          <Link href={it.href} className="card spotlight group flex h-full flex-col p-7 transition hover:border-accent/50">
                            {it.label && <span className="text-sm text-accent-light">{it.label}</span>}
                            <span className="mt-2 text-lg font-semibold group-hover:text-accent-light">{it.title}</span>
                            <span className="mt-3 text-muted">{it.desc}</span>
                            <span className="mt-auto pt-6 text-sm font-semibold text-muted transition group-hover:text-gold">Read more →</span>
                          </Link>
                        ) : (
                          <div className="card flex h-full flex-col p-7">
                            {it.label && <span className="text-sm text-accent-light">{it.label}</span>}
                            <h3 className="mt-2 text-lg font-semibold">{it.title}</h3>
                            <p className="mt-3 text-muted">{it.desc}</p>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && sec.table.rows.length > 0 && (
                  <div className={`overflow-x-auto rounded-3xl border border-line ${sec.paragraphs || sec.items ? 'mt-12' : ''}`}>
                    <table className="w-full min-w-[640px] text-left text-[0.95rem]">
                      <caption className="sr-only">{sec.table.caption}</caption>
                      <thead className="bg-bg-2 text-sm text-faint">
                        <tr>
                          {sec.table.head.map((h) => (
                            <th key={h} scope="col" className="px-5 py-4 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((r, i) => (
                          <tr key={i} className="border-t border-line">
                            {r.map((c, j) =>
                              j === 0 ? (
                                <th key={j} scope="row" className="px-5 py-4 font-semibold text-white">
                                  {c}
                                </th>
                              ) : (
                                <td key={j} className="px-5 py-4 text-muted">
                                  {c}
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {sec.note && <p className="mt-6 max-w-3xl text-sm text-faint">{sec.note}</p>}
              </div>
            </section>
          ),
        )}

        {/* Related work */}
        {work.length > 0 && (
          <section className="pb-24" aria-labelledby="work-title">
            <div className="container-x">
              <SectionHeading eyebrow="Proof" title={<span id="work-title">Related case studies</span>} />
              <div className={`grid gap-6 md:grid-cols-2 ${work.length > 2 ? 'lg:grid-cols-3' : ''}`}>
                {work.map((c, i) => (
                  <WorkCard key={c.slug} c={c} i={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        {realWork && <RealWorkBlock />}

        <ExtraSections path={path} />
        <WhyPxr path={path} />

        {seasonUpdates[path] && <SeasonUpdates title={SEASON_UPDATES_TITLE} updates={seasonUpdates[path]} />}

        {videoSlots[path] && <VideoSlot id={videoSlots[path]} />}

        <Faq faqs={faqs} title={`${s.name} FAQs`} />

        {/* Further reading */}
        {posts.length > 0 && (
          <section className="border-t border-line py-24" aria-labelledby="reading-title">
            <div className="container-x">
              <SectionHeading eyebrow="Guides" title={<span id="reading-title">Further reading</span>} />
              <ul className="grid gap-4 md:grid-cols-3">
                {posts.map((p, i) => (
                  <li key={p.slug} data-reveal style={d(i)}>
                    <Link href={`/blog/${p.slug}`} className="card spotlight group flex h-full min-h-44 flex-col p-7 transition hover:border-accent/50">
                      <span className="text-sm text-accent-light">{p.category}</span>
                      <span className="mt-3 font-display text-lg leading-snug font-semibold group-hover:text-accent-light">{p.title}</span>
                      <span className="mt-auto pt-6 text-sm font-semibold text-muted transition group-hover:text-gold">Read the guide →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <ClusterLinks current={path} linked={linked} />

        {/* Related services */}
        <section className="border-t border-line py-24" aria-labelledby="related-title">
          <div className="container-x">
            <SectionHeading eyebrow="Works well with" title={<span id="related-title">Related services</span>} />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ServiceCard key={r.slug} s={r} i={i} />
              ))}
            </ul>
          </div>
        </section>

        <WhoWeWorkWith currentPath={path} />

        {isMeme && <MemePricing />}

        <CtaSection
          defaultService={s.name}
          whatsappMessage={`Hi PXR Infinity! I'm interested in ${s.name}.`}
          title={<>Let’s plan your {s.ctaName ?? s.name.toLowerCase()} campaign.</>}
        />
      </>
    )
  }

  const blocks: Record<string, ReactNode> = {
    quick: (
      <>
        {quickAnswers[path] && (
          <QuickAnswer text={quickAnswers[path]}>
            {s.quickCta && (
              <>
                <p className="mt-4 text-lg leading-relaxed text-[#d4d4e2]">
                  <Rich text={s.quickCta.text} />
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="#proposal">Get Free Proposal</ButtonLink>
                  <WhatsAppButton message={`Hi PXR Infinity! I'm interested in ${s.name}.`} label="Share your brief" />
                </div>
                {s.showLastUpdated && !has('intro') && (
                  <div className="mt-6">
                    <LastUpdated date={s.updatedAt} path={path} name={s.metaTitle} />
                  </div>
                )}
              </>
            )}
          </QuickAnswer>
        )}
      </>
    ),
    intro: (
      <>
        {/* Intro */}
        <section className="pb-20 sm:pb-28">
          <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <div className="space-y-6 text-lg leading-relaxed text-[#d4d4e2]">
              {s.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.introLinks?.map((l) => (
                <p key={l.href}>
                  <Link href={l.href} className="font-semibold text-accent-light underline-offset-4 hover:underline">
                    Read: {l.label} →
                  </Link>
                </p>
              ))}
              {s.showLastUpdated && <LastUpdated date={s.updatedAt} path={path} name={s.metaTitle} />}
            </div>
            <aside className="card h-fit p-7" data-reveal style={d(1)} aria-labelledby="ideal-title">
              <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-accent/30 to-blue/25">
                <Icon name={s.icon} className="size-5" />
              </div>
              <h2 id="ideal-title" className="text-lg font-semibold">
                Ideal for
              </h2>
              <ul className="mt-5 space-y-3">
                {s.idealFor.map((x) => (
                  <li key={x} className="flex gap-3 text-muted">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-light" />
                    {x}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </>
    ),
    deliverables: (
      <>
        {/* Deliverables */}
        <section className="border-y border-line bg-bg-2 py-24 sm:py-28" aria-labelledby="deliver-title">
          <div className="container-x">
            <SectionHeading eyebrow="What you get" title={<span id="deliver-title">What’s included in {s.name.toLowerCase()}</span>} />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.deliverables.map((x, i) => (
                <li key={x.title} className="card p-7" data-reveal style={d(i)}>
                  <span className="font-display text-sm text-accent-light">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-lg font-semibold">{x.title}</h3>
                  <p className="mt-3 text-muted">{x.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </>
    ),
    process: (
      <>
        {/* Process */}
        <section className="py-24 sm:py-28" aria-labelledby="process-title">
          <div className="container-x">
            <SectionHeading eyebrow="How we run it" title={<span id="process-title">{s.processTitle ?? 'Our process'}</span>} />
            <ol className={`grid gap-x-4 gap-y-10 ${s.process.length === 5 ? 'md:grid-cols-3 lg:grid-cols-5' : s.process.length === 6 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
              {s.process.map((p, i) => (
                <li key={p.title} className="relative border-t border-accent/40 pt-6" data-reveal style={d(i)}>
                  <span className="font-display text-4xl font-bold text-white/10">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.desc}</p>
                </li>
              ))}
            </ol>
            {s.processExtra && (
              <div className="mt-16 space-y-6">
                {s.processExtra.paragraphs?.map((x) => (
                  <p key={x} className="max-w-3xl text-lg leading-relaxed text-[#d4d4e2]">
                    <Rich text={x} />
                  </p>
                ))}
                {s.processExtra.list && (
                  <ul className="card max-w-3xl space-y-4 p-7 sm:p-9">
                    {s.processExtra.list.map((x) => (
                      <li key={x} className="flex gap-3 text-[#d4d4e2]">
                        <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-light" />
                        <span>
                          <Rich text={x} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.processExtra.table && <InfoTable {...s.processExtra.table} />}
                {s.processExtra.note && <p className="max-w-3xl text-sm text-faint">{s.processExtra.note}</p>}
              </div>
            )}
          </div>
        </section>
      </>
    ),
    midCta: (
      <>
        <MidCta service={s.name} />
      </>
    ),
    callout: (
      <>
        <ClusterCallout current={path} />
      </>
    ),
    work: (
      <>
        {/* Related work */}
        {work.length > 0 && (
          <section className="pb-24" aria-labelledby="work-title">
            <div className="container-x">
              <SectionHeading eyebrow="Proof" title={<span id="work-title">Related case studies</span>} />
              <div className={`grid gap-6 md:grid-cols-2 ${work.length > 2 ? 'lg:grid-cols-3' : ''}`}>
                {work.map((c, i) => (
                  <WorkCard key={c.slug} c={c} i={i} />
                ))}
              </div>
            </div>
          </section>
        )}
      </>
    ),
    realWork: <>{realWork && <RealWorkBlock />}</>,
    extra: (
      <>
        <ExtraSections path={path} />
      </>
    ),
    why: (
      <>
        <WhyPxr path={path} />
      </>
    ),
    season: <>{seasonUpdates[path] && <SeasonUpdates title={SEASON_UPDATES_TITLE} updates={seasonUpdates[path]} />}</>,
    video: <>{videoSlots[path] && <VideoSlot id={videoSlots[path]} />}</>,
    faq: (
      <>
        <Faq faqs={faqs} title={`${s.name} FAQs`} />
      </>
    ),
    reading: (
      <>
        {/* Further reading */}
        {posts.length > 0 && (
          <section className="border-t border-line py-24" aria-labelledby="reading-title">
            <div className="container-x">
              <SectionHeading eyebrow="Guides" title={<span id="reading-title">Further reading</span>} />
              <ul className="grid gap-4 md:grid-cols-3">
                {posts.map((p, i) => (
                  <li key={p.slug} data-reveal style={d(i)}>
                    <Link href={`/blog/${p.slug}`} className="card spotlight group flex h-full min-h-44 flex-col p-7 transition hover:border-accent/50">
                      <span className="text-sm text-accent-light">{p.category}</span>
                      <span className="mt-3 font-display text-lg leading-snug font-semibold group-hover:text-accent-light">{p.title}</span>
                      <span className="mt-auto pt-6 text-sm font-semibold text-muted transition group-hover:text-gold">Read the guide →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </>
    ),
    cluster: (
      <>
        <ClusterLinks current={path} linked={linked} />
      </>
    ),
    related: (
      <>
        {/* Related services */}
        <section className="border-t border-line py-24" aria-labelledby="related-title">
          <div className="container-x">
            <SectionHeading eyebrow="Works well with" title={<span id="related-title">{s.relatedTitle ?? 'Related services'}</span>} />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ServiceCard key={r.slug} s={r} i={i} />
              ))}
            </ul>
            {s.guideList && (
              <div className="mt-16">
                <h3 className="text-xl font-semibold">{s.guideTitle ?? 'Guides to plan your campaign'}</h3>
                <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {s.guideList.map((g, i) => (
                    <li key={g.href} data-reveal style={d(i)}>
                      <Link href={g.href} className="card spotlight group flex h-full flex-col p-7 transition hover:border-accent/50">
                        <span className="font-display text-lg leading-snug font-semibold group-hover:text-accent-light">{g.title}</span>
                        <span className="mt-3 text-muted">{g.desc}</span>
                        <span className="mt-auto pt-6 text-sm font-semibold text-muted transition group-hover:text-gold">Read the guide →</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </>
    ),
    who: (
      <>
        <WhoWeWorkWith currentPath={path} />
      </>
    ),
    memePricing: <>{isMeme && <MemePricing />}</>,
  }

  return (
    <>
      <JsonLd data={{ ...serviceLd({ name: s.name, description: s.metaDescription, path, serviceType: s.serviceType }), ...(isMeme ? { offers: memeOffer } : {}) }} />

      <PageHero
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: s.name, path },
        ]}
        eyebrow={s.name}
        title={s.h1}
        intro={<p>{s.short}</p>}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#proposal">Get Free Proposal</ButtonLink>
          <WhatsAppButton message={`Hi PXR Infinity! I'm interested in ${s.name}.`} />
        </div>
      </PageHero>

      {order.map((b) =>
        b.startsWith('section:') ? (
          <Fragment key={b}>{s.sections?.filter((x) => x.id === b.slice(8)).map(renderSection)}</Fragment>
        ) : b === 'sections' ? (
          <Fragment key={b}>{s.sections?.filter((x) => !placed.has(x.id)).map(renderSection)}</Fragment>
        ) : (
          <Fragment key={b}>{blocks[b]}</Fragment>
        ),
      )}

      <CtaSection
        defaultService={s.name}
        whatsappMessage={`Hi PXR Infinity! I'm interested in ${s.name}.`}
        title={<>Let’s plan your {s.ctaName ?? s.name.toLowerCase()} campaign.</>}
      />
    </>
  )
}
