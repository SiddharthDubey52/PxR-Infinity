import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  poweredByHeader: false,
  // Short, keyword-rich URLs → the real pages (301). Safe to share on social / in bios.
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true })
    // Bare domain → the one official address, same path + query (308 permanent).
    // Matches this exact host only, so Vercel preview deployments are never redirected.
    const toWww = (host: string) => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value: host }],
      destination: 'https://www.pxrinfinity.com/:path*',
      permanent: true,
    })
    return [
      toWww('pxrinfinity.com'),
      r('/bigg-boss-pr', '/services/bigg-boss-pr'),
      r('/reality-show-pr', '/services/reality-show-pr'),
      r('/meme-marketing', '/services/meme-marketing'),
      r('/twitter-x-trends', '/services/x-twitter-trends'),
      r('/twitter-trends', '/services/x-twitter-trends'),
      r('/celebrity-pr', '/services/celebrity-pr'),
      r('/pr-media-coverage', '/services/pr-media-coverage'),
      r('/movie-music-promotion', '/services/movie-web-series-promotion'),
      r('/brand-launch', '/services/brand-launch-campaigns'),
      r('/crisis-pr', '/services/crisis-pr-reputation-management'),
      r('/work/shehzad-poonawalla', '/work/shehzad-poonawalla-rise-and-fall-winner'),
      r('/work/niharika-tiwari', '/work/niharika-tiwari-rise-and-fall-finalist'),
      r('/work/the-alliance', '/work/the-alliance-prime-video-x-campaign'),
      // Two meme marketing pages merged into one (Dec 2026).
      r('/services/meme-marketing-agency-india', '/services/meme-marketing'),
      // Retired blog posts → the stronger page that now covers them (single hop, never a chain).
      r('/blog/how-many-nano-influencers', '/blog/nano-vs-macro-influencers'),
      r('/blog/nano-influencer-barter-vs-paid', '/blog/nano-vs-macro-influencers'),
      r('/blog/one-trend-or-a-series', '/blog/how-to-plan-an-x-trend-campaign'),
      r('/blog/what-if-a-trend-doesnt-chart', '/blog/how-to-plan-an-x-trend-campaign'),
      r('/blog/hiring-help-for-an-x-trend', '/blog/how-to-plan-an-x-trend-campaign'),
      r('/blog/twitter-trend-budget-planner', '/blog/twitter-trend-price-india'),
      r('/blog/trend-campaign-for-product-launch', '/blog/x-trends-for-brands-india'),
      r('/blog/x-space-run-sheet', '/blog/how-do-x-spaces-work'),
      r('/blog/regional-ott-series-launch', '/blog/how-to-promote-a-web-series'),
      r('/blog/questions-before-hiring-a-series-launch-team', '/blog/how-to-promote-a-web-series'),
      r('/blog/meme-marketing-on-a-small-budget', '/blog/how-much-does-meme-marketing-cost-in-india'),
      r('/blog/meme-page-campaign-timeline', '/blog/meme-marketing-brief-template'),
      r('/blog/meme-pages-for-app-launches', '/blog/meme-marketing-for-brands-india'),
      r('/blog/pap-pages-vs-entertainment-news-pages', '/blog/paparazzi-coverage-how-it-works'),
      r('/blog/paps-coverage-for-brand-launches', '/blog/paparazzi-coverage-how-it-works'),
      r('/blog/reality-show-bad-clip-response-plan', '/blog/how-celebrities-manage-pr-in-reality-shows'),
      r('/blog/reality-show-pr-for-ott-and-live-shows', '/services/reality-show-pr'),
      r('/blog/tv-actor-pr-plan-first-90-days', '/pr-for-tv-actors'),
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

const withMDX = createMDX({
  options: {
    // string form keeps the plugin serialisable for Turbopack
    remarkPlugins: [['remark-gfm']],
  },
})

export default withMDX(nextConfig)
