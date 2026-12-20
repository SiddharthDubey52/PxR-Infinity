import fs from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import clusters from '../seo/clusters.json'
import { SITE_URL, sitemapPages } from './helpers'

/** Link rules for the keyword clusters (seo/clusters.json), checked on the server HTML. */
type Group = {
  pillar: { path: string }
  twins: { path: string }[]
  subServices: { path: string }[]
  supporting: string[]
  moreGuides?: { posts: string[] }
}
const groups = Object.entries(clusters.groups as unknown as Record<string, Group>)
const published = new Set(sitemapPages)
const postsOf = (g: Group) => [...g.supporting, ...(g.moreGuides?.posts ?? [])].map((s) => `/blog/${s}`)

const mainLinks = (html: string) => {
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'))
  return [...main.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)].map((m) => m[1])
}

test('every blog post is in exactly one group', () => {
  const listed = groups.flatMap(([, g]) => postsOf(g))
  const files = fs.readdirSync(path.join(__dirname, '..', 'content', 'blog')).map((f) => `/blog/${f.replace('.mdx', '')}`)
  expect([...listed].sort()).toEqual([...files].sort())
})

for (const [id, g] of groups) {
  test(`cluster ${id}: main page, second pages and guides link to each other`, async ({ request }) => {
    const get = async (p: string) => (await request.get(p)).text()
    const fromPillar = mainLinks(await get(g.pillar.path))
    const support = [...postsOf(g).filter((p) => published.has(p)), ...g.twins.map((t) => t.path), ...g.subServices.map((s) => s.path)]
    expect(support.filter((p) => !fromPillar.includes(p)), 'missing from the main page').toEqual([])
    for (const p of [...postsOf(g), ...g.twins.map((t) => t.path), ...g.subServices.map((s) => s.path)]) {
      const html = await get(p)
      expect(mainLinks(html), `${p} → main page`).toContain(g.pillar.path)
      expect(mainLinks(html).filter((h) => h === p), `${p} links to itself`).toEqual([])
      if (p.startsWith('/blog/')) expect(html.match(/data-cluster-callout/g)?.length, `${p} callout`).toBeGreaterThanOrEqual(1)
    }
  })
}

const newPages = [
  '/services/movie-web-series-promotion/film-pr',
  '/services/influencer-marketing/instagram-influencer-marketing',
  '/services/social-media-management/instagram-management',
  '/pr-agency-in-delhi',
  '/pr-agency-in-mumbai',
  '/blog/what-is-influencer-marketing',
  '/blog/influencer-marketing-examples-india',
  '/blog/what-is-social-media-management',
  '/blog/what-is-moment-marketing',
  '/blog/product-launch-ideas-india',
  '/blog/biggest-twitter-trends-in-india',
  '/blog/twitter-trend-rules',
]

for (const p of newPages) {
  test(`new page ${p}: meta, schema, copy rules`, async ({ page, request }) => {
    await page.goto(p, { waitUntil: 'domcontentloaded' })
    expect((await page.title()).length).toBeLessThanOrEqual(60)
    const desc = (await page.locator('meta[name="description"]').getAttribute('content')) ?? ''
    expect(desc.length).toBeLessThanOrEqual(155)
    await expect(page.locator('h1')).toHaveCount(1)
    const ld = (await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => JSON.parse(x.textContent ?? '{}')))) as Record<string, never>[]
    const byType = (t: string) => ld.find((d) => d['@type'] === t) as unknown as { mainEntity: unknown[]; name: string; itemListElement: { name: string }[] }
    expect(byType(p.startsWith('/blog/') ? 'BlogPosting' : 'Service')).toBeTruthy()
    expect(byType('FAQPage').mainEntity.length).toBeGreaterThanOrEqual(4)
    expect(byType('FAQPage').mainEntity.length).toBeLessThanOrEqual(6)
    expect(byType('BreadcrumbList').name).toBeTruthy()
    for (const i of byType('BreadcrumbList').itemListElement) expect(i.name).toBeTruthy()
    const { text, work } = await page.evaluate(() => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement
      main.querySelectorAll('form, script, style').forEach((n) => n.remove())
      return { text: main.textContent ?? '', work: [...main.querySelectorAll('a[href^="/work"]')].length }
    })
    expect(text).not.toMatch(/shehzad|poonawalla|yogesh/i)
    expect(text).not.toMatch(/₹/)
    expect(work, 'links to case studies').toBe(0)
    const llms = fs.readFileSync(path.join(__dirname, '..', 'public', 'llms.txt'), 'utf8')
    expect(llms).toContain(`(${SITE_URL}${p})`)
    expect(await (await request.get('/sitemap.xml')).text()).toContain(`<loc>${SITE_URL}${p}</loc>`)
  })
}
