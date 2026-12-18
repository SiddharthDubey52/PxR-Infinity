import type { Metadata } from 'next'
import { PageHero, SectionHeading } from '@/components/ui/PageHero'
import { ButtonLink, WhatsAppButton } from '@/components/ui/Buttons'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { Rich } from '@/components/ui/Rich'
import { CtaSection } from '@/components/sections/CtaSection'
import { InfoTable } from '@/components/sections/ExtraSections'
import { Faq } from '@/components/sections/Faq'
import { MidCta, QuickAnswer } from '@/components/sections/PageBlocks'
import { WHY_UPDATED, whyFaqs, whyPoints, whyQuickAnswer, whyTable } from '@/lib/data/why-page'
import { pageMetadata } from '@/lib/seo'

const PATH = '/why-pxr-infinity'
const TITLE = 'Why Choose PXR Infinity? Proof, Process & Results | PXR Infinity'

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: 'Why clients choose PXR Infinity: 63+ campaigns, 650+ X trends, a 25,000+ meme page network, real pages only, and reports you can check.',
  path: PATH,
})

export default function WhyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Why PXR Infinity', path: PATH }]}
        eyebrow="Why PXR Infinity"
        title="Why Brands, Celebrities and Contestants Choose PXR Infinity"
        intro="Evidence instead of adjectives: what we have done, how we work and what you get at the end."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#proposal">Get Free Proposal</ButtonLink>
          <WhatsAppButton message="Hi PXR Infinity! I'd like to discuss a campaign." />
        </div>
      </PageHero>

      <QuickAnswer text={whyQuickAnswer} />

      <div className="container-x pb-12">
        <LastUpdated date={WHY_UPDATED} path={PATH} name={TITLE} />
      </div>

      <section className="border-t border-line py-20 sm:py-24" aria-labelledby="reasons-title">
        <div className="container-x">
          <SectionHeading eyebrow="Proof and process" title={<span id="reasons-title">Seven reasons clients choose us</span>} />
          <ol className="max-w-3xl space-y-12">
            {whyPoints.map((p, i) => (
              <li key={p.title} className="border-t border-accent/40 pt-6">
                <h3 className="text-xl font-semibold sm:text-2xl">
                  {i + 1}. {p.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[#d4d4e2]">
                  <Rich text={p.text} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <MidCta service="a campaign with PXR Infinity" />

      <section className="border-t border-line py-20 sm:py-24" aria-labelledby="compare-title">
        <div className="container-x">
          <SectionHeading eyebrow="Compare" title={<span id="compare-title">PXR Infinity vs a typical agency setup</span>} />
          <InfoTable {...whyTable} />
        </div>
      </section>

      <Faq faqs={whyFaqs} title="Choosing PXR Infinity: FAQs" />

      <CtaSection />
    </>
  )
}
