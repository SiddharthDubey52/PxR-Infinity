import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import type { ComponentType } from 'react'
import type { MDXProps } from 'mdx/types'
import { slugify } from './slug'

/**
 * BLOG — add a post by creating content/blog/<slug>.mdx with an exported `metadata` object.
 * The listing, sitemap, OG images and /blog/<slug> page pick it up automatically.
 * `faqs` are rendered as a visible FAQ at the end of the post AND as FAQPage JSON-LD,
 * so the two always match.
 */

export const blogCategories = ['PR', 'Meme Marketing', 'X Trends', 'Reality TV', 'Influencer', 'Entertainment'] as const
export type BlogCategory = (typeof blogCategories)[number]

export type PostMeta = {
  /** H1 (and <title> unless seoTitle is set) */
  title: string
  /** Shorter <title> (before "| PXR Infinity") when the H1 is long */
  seoTitle?: string
  /** Use seoTitle as the whole <title>, without "| PXR Infinity" (when the brand would push it past 65 characters) */
  seoTitleAbsolute?: boolean
  description: string
  date: string // YYYY-MM-DD, date first published
  updated?: string // YYYY-MM-DD, date the content last really changed
  category: BlogCategory
  /** Planning only — one main keyword per page, never reused */
  mainKeyword?: string
  relatedServices: string[]
  /** Hand-picked related posts (slugs) for "Keep reading" */
  relatedPosts?: string[]
  faqs?: { q: string; a: string }[]
  /** true → also listed in the /guides hub (practical, step-by-step posts) */
  guide?: boolean
  /** true → page exists but is noindex, and is left out of the blog list, guides, sitemap and related posts */
  draft?: boolean
  /** 40–60 word direct answer, shown in a card above the article */
  quickAnswer?: string
  /** true → never auto-fills another post's "Keep reading" box (only hand-picked links), so existing links stay put */
  pickedOnly?: boolean
  /** true → table of contents built from the article's H2s */
  toc?: boolean
  /** Campaign type pre-filled in the closing WhatsApp message */
  ctaTopic?: string
  /** Page language when it is not English, e.g. 'hi-IN' */
  lang?: string
}

export type Post = PostMeta & { slug: string; readingMinutes: number; words: number }

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

/** H2s of a post, in order, with the same ids mdx-components.tsx gives them. */
export function getHeadings(slug: string): { id: string; text: string }[] {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), 'utf8')
  return [...raw.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').trim()
    return { id: slugify(text), text }
  })
}

function countWords(slug: string) {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), 'utf8')
  const body = raw.replace(/export const metadata = \{[\s\S]*?\n\}\n/, '')
  return body.split(/\s+/).filter(Boolean).length
}

export async function getPost(slug: string): Promise<(Post & { Content: ComponentType<MDXProps> }) | null> {
  if (!getPostSlugs().includes(slug)) return null
  const mod = (await import(`@/content/blog/${slug}.mdx`)) as {
    default: ComponentType<MDXProps>
    metadata: PostMeta
  }
  const faqWords = (mod.metadata.faqs ?? []).reduce((n, f) => n + `${f.q} ${f.a}`.split(/\s+/).length, 0)
  const words = countWords(slug) + faqWords
  return { ...mod.metadata, slug, words, readingMinutes: Math.max(1, Math.round(words / 220)), Content: mod.default }
}

/** All posts, newest first (ties broken by title so the order is stable). */
export async function getAllPosts(): Promise<Post[]> {
  const posts = await Promise.all(getPostSlugs().map((s) => getPost(s)))
  return posts
    .filter((p): p is NonNullable<typeof p> => p !== null && !p.draft)
    .map(({ Content: _c, ...meta }) => meta) // eslint-disable-line @typescript-eslint/no-unused-vars
    .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : a.date < b.date ? 1 : -1))
}

/** The three "Keep reading" posts: hand-picked first, then the newest from the same category. */
export function getKeepReading(post: Post, allPosts: Post[]): Post[] {
  const all = allPosts.filter((p) => p.slug !== post.slug)
  const picked = (post.relatedPosts ?? []).map((slug) => all.find((p) => p.slug === slug)).filter((p) => p !== undefined)
  const fill = all.filter((p) => !p.pickedOnly)
  return [...picked, ...fill.filter((p) => !picked.includes(p) && p.category === post.category), ...fill]
    .filter((p, i, arr) => arr.indexOf(p) === i)
    .slice(0, 3)
}

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
