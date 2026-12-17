import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { JsonLd } from '@/components/ui/JsonLd'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { Rich } from '@/components/ui/Rich'
import { WhatsAppButton } from '@/components/ui/Buttons'
import { CtaSection } from '@/components/sections/CtaSection'
import { FAQ_HUB_UPDATED, faqGroups, glossary } from '@/lib/data/faq-hub'
import { faqLd, pageMetadata } from '@/lib/seo'

const PATH = '/faq'
const TITLE = 'FAQ: PR, Meme Marketing and X Trends'

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description:
    'Answers to the questions clients ask most about meme marketing, brand campaigns, X trends, Bigg Boss and reality show PR, celebrity PR and working with PXR Infinity.',
  path: PATH,
})

const strip = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1')

export default function FaqHubPage() {
  const all = faqGroups.flatMap((g) => g.faqs)
  return (
    <>
      <JsonLd data={faqLd(all.map((f) => ({ q: f.q, a: strip(f.a) })))} />

      <PageHero
        crumbs={[{ name: 'FAQ', path: PATH }]}
        eyebrow="FAQ"
        title="PXR Infinity FAQ: answers to the questions clients ask most"
        intro="Short answers on meme marketing, brand campaigns, X trends, reality show and celebrity PR, and how we work. Each answer links to the page with the full detail."
      >
        <WhatsAppButton message="Hi PXR Infinity! I have a question about a campaign." label="Ask us on WhatsApp" />
      </PageHero>

      <div className="container-x pb-10">
        <LastUpdated date={FAQ_HUB_UPDATED} path={PATH} name={TITLE} />
        <nav aria-label="FAQ topics" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {[...faqGroups.map((g) => ({ id: g.id, title: g.title })), { id: 'glossary', title: 'Glossary' }].map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm text-muted transition hover:border-accent hover:text-white">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {faqGroups.map((g) => (
        <section key={g.id} id={g.id} className="border-t border-line py-16 sm:py-20" aria-labelledby={`${g.id}-title`}>
          <div className="container-x max-w-3xl">
            <h2 id={`${g.id}-title`} className="text-2xl font-bold sm:text-3xl">
              {g.title}
            </h2>
            <div className="mt-8 space-y-8">
              {g.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-semibold">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-[#d4d4e2]">
                    <Rich text={f.a} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="glossary" className="border-t border-line py-16 sm:py-20" aria-labelledby="glossary-title">
        <div className="container-x max-w-3xl">
          <h2 id="glossary-title" className="text-2xl font-bold sm:text-3xl">
            Glossary
          </h2>
          <dl className="mt-8 space-y-6">
            {glossary.map((t) => (
              <div key={t.term}>
                <dt className="text-lg font-semibold">{t.term}</dt>
                <dd className="mt-2 leading-relaxed text-[#d4d4e2]">
                  <Rich text={t.def} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaSection title={<>Still have a question? Ask us.</>} />
    </>
  )
}
