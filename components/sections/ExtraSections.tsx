import Link from 'next/link'
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/ui/PageHero'
import { Rich } from '@/components/ui/Rich'
import { extraSections } from '@/lib/data/extra-sections'
import { whyPxr } from '@/lib/data/why-pxr'

type Table = { caption: string; head: string[]; rows: string[][] }

/** Same look as the existing service-page tables. */
export function InfoTable({ caption, head, rows }: Table) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-line">
      <table className="w-full min-w-[640px] text-left text-[0.95rem]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-bg-2 text-sm text-faint">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-5 py-4 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-line">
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
  )
}

/** Extra H2 sections for a page, from lib/data/extra-sections.ts. Nothing renders when a page has none. */
export function ExtraSections({ path }: { path: string }) {
  return (extraSections[path] ?? []).map((s) => (
    <section key={s.id} id={s.id} className="border-t border-line py-20 sm:py-24" aria-labelledby={`${s.id}-title`}>
      <div className="container-x">
        <SectionHeading eyebrow={s.eyebrow} title={<span id={`${s.id}-title`}>{s.title}</span>} />
        <div className="space-y-10">
          {s.paragraphs && (
            <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#d4d4e2]">
              {s.paragraphs.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          )}
          {s.blocks && (
            <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
              {s.blocks.map((b) => (
                <div key={b.title}>
                  <h3 className="text-xl font-semibold">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#d4d4e2]">
                    <Rich text={b.text} />
                  </p>
                </div>
              ))}
            </div>
          )}
          {s.list && (
            <ul className="card max-w-3xl space-y-4 p-7 sm:p-9">
              {s.list.map((x) => (
                <li key={x} className="flex gap-3 text-[#d4d4e2]">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-light" />
                  <span>
                    <Rich text={x} />
                  </span>
                </li>
              ))}
            </ul>
          )}
          {s.examples && (
            <>
              <ul className="max-w-3xl space-y-5 text-[#d4d4e2]">
                {s.examples.map((e) => (
                  <li key={e.name} className="leading-relaxed">
                    <strong className="font-semibold text-white">{e.name}.</strong> {e.text}{' '}
                    <a href={e.source} target="_blank" rel="noopener noreferrer" className="text-accent-light underline-offset-4 hover:underline">
                      Source<span className="sr-only">: {e.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="max-w-3xl text-sm text-faint">These are public campaigns by other brands and their agencies, not PXR Infinity’s work.</p>
            </>
          )}
          {s.table && <InfoTable {...s.table} />}
        </div>
      </div>
    </section>
  ))
}

/** "Why choose PXR Infinity for …?" Each page has its own copy in lib/data/why-pxr.ts. */
export function WhyPxr({ path }: { path: string }) {
  const w = whyPxr[path]
  if (!w) return null
  return (
    <section id="why-choose-pxr" className="border-t border-line py-20 sm:py-24" aria-labelledby="why-choose-pxr-title">
      <div className="container-x">
        <SectionHeading eyebrow="Why PXR Infinity" title={<span id="why-choose-pxr-title">Why choose PXR Infinity for {w.service}?</span>} />
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#d4d4e2]">
          {w.text.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
          <ul className="space-y-3 text-base">
            {w.points.map((x) => (
              <li key={x} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-light" />
                <span>
                  <Rich text={x} />
                </span>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/why-pxr-infinity" className="font-semibold text-accent-light underline-offset-4 hover:underline">
              Why clients choose PXR Infinity →
            </Link>
          </p>
        </div>
        {w.table && (
          <div className="mt-12">
            <InfoTable {...w.table} />
          </div>
        )}
      </div>
    </section>
  )
}
