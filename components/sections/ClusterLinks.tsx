import Link from 'next/link'
import { SectionHeading } from '@/components/ui/PageHero'
import { getAllPosts } from '@/lib/blog'
import { clusterGroups, findCluster, getPostLinks, pillarAnchor, postAnchor } from '@/lib/clusters'

/**
 * Internal link blocks, all generated from seo/clusters.json. What renders depends on the page:
 *  - ClusterLinks on a main page: every guide of the group, its second page and sub-services
 *  - ClusterLinks on a sub-service: up to the main page and across to its siblings
 *  - ClusterLinks on a blog post: "Related guides"
 *  - ClusterCallout on a blog post or second page: one line pointing to the group's main page
 * `linked` holds the paths the page already links to, so a block never repeats them.
 * The callout, and the main page's link to its second page, always show.
 */

const linkCls = 'font-semibold text-accent-light underline-offset-4 hover:underline'

type Item = { href: string; label: string }

function LinkList({ items }: { items: Item[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} className="inline-block py-1.5 text-[#d4d4e2] underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-current">
            {x.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-20" aria-labelledby={id}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={<span id={id}>{title}</span>} />
        <div className="space-y-12">{children}</div>
      </div>
    </section>
  )
}

function Group({ title, items }: { title: string; items: Item[] }) {
  if (items.length === 0) return null
  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold">{title}</h3>
      <LinkList items={items} />
    </div>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export async function ClusterLinks({ current, linked = new Set() }: { current: string; linked?: Set<string> }) {
  const found = findCluster(current)
  if (!found) return null
  const { cluster, role } = found
  const isNew = (x: { href: string }) => x.href !== current && !linked.has(x.href)
  const subServices = cluster.subServices.map((s) => ({ href: s.path, label: s.keyword })).filter(isNew)

  if (role === 'pillar') {
    const all = await getAllPosts()
    const guides = (slugs: string[]) =>
      slugs
        .map((slug) => all.find((p) => p.slug === slug))
        .filter((p) => p !== undefined)
        .map((p) => ({ href: `/blog/${p.slug}`, label: postAnchor(p) }))
        .filter(isNew)
    const services = [...cluster.twins.map((t) => ({ href: t.path, label: t.keyword })), ...subServices]
    const cross = cluster.crossGroups
      .map((id) => clusterGroups[id].pillar)
      .map((p) => ({ href: p.path, label: cap(p.keyword) }))
      .filter(isNew)
      .slice(0, 2)
    return (
      <Block id="cluster-links-title" eyebrow="Guides" title={`Guides on ${cluster.topic}`}>
        <LinkList items={guides(cluster.supporting)} />
        {cluster.moreGuides && <Group title={cluster.moreGuides.title} items={guides(cluster.moreGuides.posts)} />}
        <Group title="Pages in this service" items={services} />
        <Group title="Often planned together" items={cross} />
      </Block>
    )
  }

  if (role === 'sub') {
    const up = [{ href: cluster.pillar.path, label: cap(cluster.pillar.keyword) }].filter(isNew)
    const items = [...up, ...subServices.slice(0, 2)]
    if (items.length === 0) return null
    return (
      <Block id="cluster-links-title" eyebrow="Same service" title={`More on ${cluster.topic}`}>
        <LinkList items={items} />
      </Block>
    )
  }

  if (role === 'post') {
    const links = await getPostLinks(current.slice(6))
    const items = [
      ...(links?.twins ?? []).map((t) => ({ href: t.path, label: t.keyword })),
      ...(links?.siblings ?? []).map((p) => ({ href: `/blog/${p.slug}`, label: p.title })),
    ]
    if (items.length === 0) return null
    return (
      <section className="border-t border-line py-20" aria-labelledby="related-guides">
        <div className="container-x">
          <h2 id="related-guides" className="mb-8 text-2xl font-bold sm:text-3xl">
            Related guides
          </h2>
          <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
            {items.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className={`inline-block py-1 ${linkCls}`}>
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return null
}

/** Short strip inside a blog post (`lang` picks the wording) or on a group's second page. */
export function ClusterCallout({ current, lang }: { current: string; lang?: string }) {
  const found = findCluster(current)
  if (!found || (found.role !== 'post' && found.role !== 'twin')) return null
  const { cluster, role } = found
  const pillar = (label: string) => (
    <Link href={cluster.pillar.path} className={linkCls}>
      {label}
    </Link>
  )

  if (role === 'post') {
    const label = pillarAnchor(cluster, current.slice(6))
    return (
      <p className="rounded-2xl border border-accent/30 bg-accent/10 px-5 py-4" data-cluster-callout>
        {lang?.startsWith('hi') ? (
          <>अपने ब्रांड के लिए यह काम करवाना है? देखिए हमारा पेज: {pillar(label)}</>
        ) : (
          <>
            {cluster.lead ?? 'Need this done for your brand?'} See our {pillar(label)}.
          </>
        )}
      </p>
    )
  }

  const twin = cluster.twins.find((t) => t.path === current)!
  const [before, after] = (twin.callout ?? `For everything the service covers, with all our guides, see our [anchor] page.`).split('[anchor]')
  return (
    <section className="py-10" aria-label={`Main page for ${cluster.topic}`} data-cluster-callout>
      <div className="container-x">
        <p className="card p-6 text-lg leading-relaxed text-[#d4d4e2] sm:p-7">
          {before}
          {pillar(cluster.pillar.keyword)}
          {after}
        </p>
      </div>
    </section>
  )
}

/** /services hub: main pages that the service cards above don't already show. */
export function ClusterHubCards({ linked }: { linked: Set<string> }) {
  const missing = Object.values(clusterGroups).filter((c) => !linked.has(c.pillar.path))
  if (missing.length === 0) return null
  return (
    <section className="border-t border-line py-20" aria-labelledby="cluster-hub-title">
      <div className="container-x">
        <h2 id="cluster-hub-title" className="mb-10 text-2xl font-bold sm:text-3xl">
          Also from the same team
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {missing.map((c) => (
            <li key={c.pillar.path}>
              <Link href={c.pillar.path} className="card spotlight group flex h-full flex-col p-7 transition hover:border-accent/50">
                <span className="text-lg font-semibold group-hover:text-accent-light">{cap(c.pillar.keyword)}</span>
                <span className="mt-3 text-muted">{c.oneLine}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
