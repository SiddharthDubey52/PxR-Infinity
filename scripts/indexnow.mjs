/**
 * IndexNow ping (Bing, Yandex, Seznam, Naver …). Runs after `npm run build` (npm "postbuild").
 *
 * - Only on Vercel production builds (VERCEL_ENV=production); does nothing locally or on previews.
 * - Sends the sitemap URLs whose <lastmod> is within the last 3 days, i.e. the pages this deploy changed.
 * - Also sends dated lines from scripts/indexnow-extra.txt inside the same window (URLs no longer in the sitemap, e.g. redirects).
 * - Never fails the build: every error is logged and the script exits 0.
 * - Key file: public/9cf807e02f9fd0270ca399016e36ba0f.txt → https://www.pxrinfinity.com/9cf807e02f9fd0270ca399016e36ba0f.txt
 *
 * Note: the build finishes a little before the new deploy goes live, so search engines may fetch a page
 * moments before it updates. They re-crawl on their own schedule, so this is harmless.
 */
import fs from 'node:fs'
import path from 'node:path'

const KEY = '9cf807e02f9fd0270ca399016e36ba0f'
const HOST = 'www.pxrinfinity.com'
const SITE = `https://${HOST}`
const WINDOW_DAYS = 3

async function main() {
  if (process.env.VERCEL_ENV !== 'production' && !process.env.INDEXNOW_FORCE) {
    console.log('[indexnow] skipped (not a Vercel production build)')
    return
  }
  // Next.js writes the prerendered sitemap here at build time
  const file = path.join(process.cwd(), '.next', 'server', 'app', 'sitemap.xml.body')
  if (!fs.existsSync(file)) {
    console.log('[indexnow] skipped (no prerendered sitemap found)')
    return
  }
  const xml = fs.readFileSync(file, 'utf8')
  const since = Date.now() - WINDOW_DAYS * 86_400_000
  const extraFile = path.join(process.cwd(), 'scripts', 'indexnow-extra.txt')
  const extra = fs.existsSync(extraFile)
    ? [...fs.readFileSync(extraFile, 'utf8').matchAll(/^(\d{4}-\d{2}-\d{2})\s+(\S+)\s*$/gm)].map(([line, day, loc]) => [line, loc, `${day}T00:00:00+05:30`])
    : []
  const urls = [...[...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)], ...extra]
    .filter(([, , lastmod]) => new Date(lastmod).getTime() >= since)
    .map(([, loc]) => loc)
    .filter((u, i, all) => u.startsWith(SITE) && all.indexOf(u) === i)
    .slice(0, 10_000)
  if (urls.length === 0) {
    console.log('[indexnow] no recently changed URLs')
    return
  }
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 10_000)
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
    signal: ctrl.signal,
  })
  clearTimeout(timer)
  console.log(`[indexnow] submitted ${urls.length} URL(s): HTTP ${res.status}`)
}

main().catch((e) => console.log('[indexnow] failed (build not affected):', e?.message ?? e))
