import { JsonLd } from '@/components/ui/JsonLd'
import { absoluteUrl } from '@/lib/site'

/**
 * Visible "Last updated" line plus WebPage JSON-LD with dateModified.
 * Opt-in only: rendered on pages whose data sets `showLastUpdated: true`, so other pages are unchanged.
 * `date` is the page's `updatedAt` (YYYY-MM-DD) — set it to the real edit date.
 */
export function LastUpdated({ date, path, name }: { date: string; path: string; name: string }) {
  const label = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  return (
    <>
      <p className="text-sm text-faint">
        Last updated <time dateTime={date}>{label}</time>
      </p>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': absoluteUrl(path),
          url: absoluteUrl(path),
          name,
          dateModified: date,
          inLanguage: 'en-IN',
        }}
      />
    </>
  )
}
