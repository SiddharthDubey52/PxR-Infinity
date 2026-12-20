import fs from 'node:fs'
import path from 'node:path'
import clusters from '@/seo/clusters.json'
import { getAllPosts, getKeepReading, getPost, getPostSlugs, type Post } from './blog'

/**
 * KEYWORD CLUSTERS: which page owns which keyword, and which pages support it.
 * The map lives in seo/clusters.json. To add a page, add its slug or path there (once, in one group)
 * and every link block built by components/sections/ClusterLinks.tsx picks it up.
 */

export type ClusterPage = { path: string; keyword: string; callout?: string }
export type Cluster = {
  topic: string
  /** One line used on the /services hub */
  oneLine: string
  /** Replaces "Need this done for your brand?" where the reader isn't a brand */
  lead?: string
  pillar: ClusterPage & { anchors: string[] }
  twins: ClusterPage[]
  subServices: ClusterPage[]
  crossGroups: string[]
  supporting: string[]
  /** A second list under its own heading, for groups that cover two audiences */
  moreGuides?: { title: string; posts: string[] }
}

export const clusterGroups = clusters.groups as Record<string, Cluster>
/** Day the link blocks last changed. Used for the sitemap's lastmod only, never shown on a page. */
export const clustersUpdatedAt = clusters.updatedAt

const postsOf = (c: Cluster) => [...c.supporting, ...(c.moreGuides?.posts ?? [])]

export type ClusterRole = 'pillar' | 'twin' | 'sub' | 'post'

export function findCluster(current: string): { id: string; cluster: Cluster; role: ClusterRole } | undefined {
  for (const [id, cluster] of Object.entries(clusterGroups)) {
    if (cluster.pillar.path === current) return { id, cluster, role: 'pillar' }
    if (cluster.twins.some((t) => t.path === current)) return { id, cluster, role: 'twin' }
    if (cluster.subServices.some((s) => s.path === current)) return { id, cluster, role: 'sub' }
    if (current.startsWith('/blog/') && postsOf(cluster).includes(current.slice(6))) return { id, cluster, role: 'post' }
  }
}

/** Every internal path inside page data: `href: '/x'`, `[text](/x)` and paths with a #hash. */
export function linkedPaths(...data: unknown[]): Set<string> {
  const out = new Set<string>()
  for (const m of JSON.stringify(data).matchAll(/(?:"|\]\()(\/[a-z0-9/-]*)(?=[#")])/g)) out.add(m[1])
  return out
}

const PROPER: Record<string, string> = {
  india: 'India', indian: 'Indian', bollywood: 'Bollywood', instagram: 'Instagram', twitter: 'Twitter', youtube: 'YouTube',
  linkedin: 'LinkedIn', telugu: 'Telugu', splitsvilla: 'Splitsvilla', pr: 'PR', ott: 'OTT', tv: 'TV', roi: 'ROI', b2b: 'B2B',
  x: 'X', atl: 'ATL', btl: 'BTL', ttl: 'TTL', ugc: 'UGC', d2c: 'D2C',
}

/** A post's main keyword as link text: "meme marketing roi" → "Meme marketing ROI". */
export function postAnchor(p: Post): string {
  if (!p.mainKeyword) return p.seoTitle ?? p.title
  const t = p.mainKeyword
    .split(' ')
    .map((w) => PROPER[w.toLowerCase()] ?? w)
    .join(' ')
    .replace(/bigg boss/gi, 'Bigg Boss')
    .replace(/lock upp/gi, 'Lock Upp')
    .replace(/doesnt/g, 'doesn’t')
  return t.charAt(0).toUpperCase() + t.slice(1)
}

/** Pillar link text for a post. Rotates through the group's variants, in list order. */
export function pillarAnchor(c: Cluster, slug: string): string {
  return c.pillar.anchors[Math.max(0, postsOf(c).indexOf(slug)) % c.pillar.anchors.length]
}

/** Paths a post already links to: its text, "Services related to this article" and "Keep reading". */
function linkedFromPost(post: Post, all: Post[]): Set<string> {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${post.slug}.mdx`), 'utf8')
  const out = linkedPaths(raw)
  for (const s of post.relatedServices) out.add(`/services/${s}`)
  for (const p of getKeepReading(post, all)) out.add(`/blog/${p.slug}`)
  return out
}

export type PostLinks = { twins: ClusterPage[]; siblings: Post[] }

/**
 * Sibling guides for every post, worked out together so links spread evenly: each post takes the
 * siblings with the fewest incoming links so far, from its own half of the group first.
 * A small group is topped up with at most two guides from a neighbouring group.
 */
async function planPostLinks(): Promise<Map<string, PostLinks>> {
  const all = await getAllPosts()
  const published = new Map(all.map((p) => [p.slug, p]))
  const every = (await Promise.all(getPostSlugs().map(getPost))).filter((p) => p !== null)
  const linked = new Map(every.map((p) => [p.slug, linkedFromPost(p, all)]))
  const incoming = new Map(all.map((p) => [p.slug, 0]))
  const bump = (slug: string) => incoming.set(slug, (incoming.get(slug) ?? 0) + 1)
  for (const p of all) for (const href of linked.get(p.slug)!) if (href.startsWith('/blog/')) bump(href.slice(6))

  const plan = new Map<string, PostLinks>()
  for (const cluster of Object.values(clusterGroups)) {
    for (const slug of postsOf(cluster)) {
      const have = linked.get(slug)
      if (!have) throw new Error(`seo/clusters.json lists "${slug}", but content/blog/${slug}.mdx does not exist`)
      const isMore = (s: string) => cluster.moreGuides?.posts.includes(s) ?? false
      const usable = (s: string) => s !== slug && published.has(s) && !have.has(`/blog/${s}`)
      const byNeed = (a: string, b: string) =>
        Number(isMore(a) !== isMore(slug)) - Number(isMore(b) !== isMore(slug)) || incoming.get(a)! - incoming.get(b)!
      const picks = postsOf(cluster).filter(usable).sort(byNeed).slice(0, 3)
      if (picks.length < 3) {
        const neighbours = clusterGroups[cluster.crossGroups[0]].supporting.filter(usable).sort((a, b) => incoming.get(a)! - incoming.get(b)!)
        picks.push(...neighbours.slice(0, Math.min(2, 3 - picks.length)))
      }
      picks.forEach(bump)
      plan.set(slug, { twins: cluster.twins.filter((t) => !have.has(t.path)), siblings: picks.map((s) => published.get(s)!) })
    }
  }
  return plan
}

let postPlan: Promise<Map<string, PostLinks>> | undefined
export const getPostLinks = async (slug: string) => (await (postPlan ??= planPostLinks())).get(slug)

/** lastmod for a page: the newer of its own date and the day its link block changed. */
export const withClusterDate = (pagePath: string, updatedAt: string) =>
  findCluster(pagePath) && clustersUpdatedAt > updatedAt ? clustersUpdatedAt : updatedAt
