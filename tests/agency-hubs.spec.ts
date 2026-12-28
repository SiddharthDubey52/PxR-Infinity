import fs from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import { SITE_URL, WHATSAPP, sitemapPages, skipIntro } from './helpers'
import { agencyHubs } from '../lib/data/agency-hubs'

/** The eight agency hubs (lib/data/agency-hubs.ts) and the guides published with them. */
const guides = [
  'twitter-campaign-guide',
  'how-long-does-a-twitter-trend-last',
  'how-to-choose-a-meme-marketing-agency',
  'moment-marketing-examples-india',
  'how-to-market-an-independent-film-india',
  'ott-vs-theatrical-film-marketing',
  'celebrity-image-management-guide',
  'pr-for-singers-india',
  'social-media-audit-checklist',
  'content-pillars-for-indian-brands',
  'how-to-choose-a-social-media-management-company',
  'influencer-marketing-platform-vs-agency',
  'micro-influencer-marketing-india',
  'personal-branding-examples',
  'linkedin-personal-branding-guide',
  'personal-branding-cost-india',
  'atl-btl-ttl-marketing',
  'app-launch-marketing-plan',
].map((s) => `/blog/${s}`)
const newPages = [...agencyHubs.map((h) => h.path), ...guides]
// Published with the meme hub, which was merged into /services/meme-marketing (Dec 2026). They now get
// their links from that page's guide block, so they are left out of the hub-to-hub link count below.
const retiredHubGuides = ['how-to-choose-a-meme-marketing-agency', 'moment-marketing-examples-india', 'micro-influencer-marketing-india'].map((s) => `/blog/${s}`)

type Ld = Record<string, unknown> & { '@type': string }
const jsonLd = async (page: import('@playwright/test').Page): Promise<Ld[]> =>
  (await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => x.textContent ?? ''))).map((t) => JSON.parse(t))

for (const url of newPages) {
  test(`new page ${url}: meta, schema, FAQ parity, links, copy rules`, async ({ page }) => {
    await skipIntro(page)
    await page.goto(url, { waitUntil: 'load' })

    expect((await page.title()).length, 'title length').toBeLessThanOrEqual(60)
    const desc = (await page.locator('meta[name="description"]').getAttribute('content')) ?? ''
    expect(desc.length, 'description length').toBeLessThanOrEqual(155)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE_URL}${url}`)
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')

    // JSON-LD parses, has the right types, and the FAQ matches what the visitor sees
    const ld = await jsonLd(page)
    const types = ld.map((d) => d['@type'])
    expect(types).toEqual(expect.arrayContaining([url.startsWith('/blog/') ? 'BlogPosting' : 'Service', 'BreadcrumbList', 'FAQPage']))
    expect(types.some((t) => t === 'Review' || t === 'AggregateRating')).toBe(false)
    const schemaFaq = (ld.find((d) => d['@type'] === 'FAQPage')!.mainEntity as { name: string; acceptedAnswer: { text: string } }[]).map((q) => [q.name, q.acceptedAnswer.text])
    const visibleFaq = await page.$$eval('details.faq', (els) => els.map((e) => [e.querySelector('h3')?.textContent, e.querySelector('p')?.textContent]))
    expect(schemaFaq).toEqual(visibleFaq)

    // No skipped heading levels
    const levels = await page.$$eval('main h1, main h2, main h3, main h4', (hs) => hs.map((h) => Number(h.tagName[1])))
    levels.forEach((l, i) => i > 0 && expect(l - levels[i - 1], `heading ${i} jumps a level`).toBeLessThanOrEqual(1))

    // Internal links: at least three, and none of them broken
    const hrefs = await page.$$eval('main a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')!.split('#')[0]).filter(Boolean))])
    expect(hrefs.length).toBeGreaterThanOrEqual(3)
    const known = new Set([...sitemapPages, '/contact'])
    expect(hrefs.filter((h) => !known.has(h)), 'links to missing or noindex pages').toEqual([])

    // Copy rules
    // (the contact form's budget choices are the visitor's own budget, not our prices)
    const text = await page.evaluate(() => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement
      main.querySelectorAll('form, script, style').forEach((n) => n.remove())
      return main.textContent ?? ''
    })
    expect(text).not.toMatch(/shehzad|poonawalla|yogesh|founder of pxr/i)
    const prices = text.match(/₹\s?[\d,]+/g) ?? []
    expect(prices.every((p) => p.replace(/\s/g, '') === '₹10,000')).toBe(true)
    // The meme hub (the one hub that showed the price) was merged into /services/meme-marketing
    expect(prices).toEqual([])
  })
}

for (const h of agencyHubs) {
  test(`hub ${h.path}: direct answer, length and contact links`, async ({ page }) => {
    await skipIntro(page)
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto(h.path, { waitUntil: 'load' })
    // The answer may hold one [link](/path); count and match its visible text
    const answer = h.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    const words = answer.split(/\s+/).length
    expect(words).toBeGreaterThanOrEqual(40)
    expect(words).toBeLessThanOrEqual(60)
    await expect(page.locator('main p', { hasText: answer }).first()).toBeVisible()
    expect(h.faqs.length).toBeGreaterThanOrEqual(6)
    // WhatsApp and the contact form sit in the hero; the form is repeated at the end
    const hero = page.locator('main section').first()
    await expect(hero.locator(`a[href^="https://wa.me/${WHATSAPP}"]`)).toBeVisible()
    await expect(hero.locator('a[href="/contact"]')).toBeVisible()
    await expect(page.locator('#proposal')).toBeAttached()
    for (const href of ['/why-pxr-infinity', '/services/brand-campaigns']) await expect(page.locator(`main a[href="${href}"]`).first()).toBeAttached()
  })
}

test('every new page has three or more links in from other new pages, and is in sitemap and llms.txt', async ({ page, request }) => {
  const inbound = new Map(newPages.map((p) => [p, new Set<string>()]))
  await skipIntro(page)
  for (const from of newPages) {
    await page.goto(from, { waitUntil: 'domcontentloaded' })
    const hrefs = await page.$$eval('main a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!.split('#')[0]))
    for (const to of hrefs) if (to !== from) inbound.get(to)?.add(from)
  }
  expect([...inbound].filter(([p, s]) => s.size < 3 && !retiredHubGuides.includes(p)).map(([p, s]) => `${p}: ${s.size}`)).toEqual([])
  const sitemap = await (await request.get('/sitemap.xml')).text()
  const llms = fs.readFileSync(path.join(__dirname, '..', 'public', 'llms.txt'), 'utf8')
  for (const p of newPages) {
    expect(sitemap).toContain(`<loc>${SITE_URL}${p}</loc>`)
    expect(llms).toContain(`${SITE_URL}${p}`)
  }
})
