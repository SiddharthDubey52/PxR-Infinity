/**
 * Per-page extras that several templates share, keyed by page path.
 *  - videoSlots: which "Watch: …" video goes on a page (hidden until lib/data/videos.ts has the video)
 *  - seasonUpdates: "Season updates (December 2026)" lines on the Tier 1 reality show pages.
 *    Hidden while empty. Add a line ONLY if Sid confirms it or it has a public source link.
 */
import type { SeasonUpdate } from '@/components/sections/PageBlocks'
import type { VideoSlotId } from './videos'

export const videoSlots: Record<string, VideoSlotId> = {
  '/services/reality-show-pr': 'reality-show',
  '/pr-for-reality-show-contestants': 'reality-show',
  '/services/bigg-boss-pr': 'bigg-boss',
  '/services/reality-show-pr/lock-upp': 'lock-upp',
  '/services/meme-marketing': 'meme-marketing',
  '/services/x-twitter-trends': 'x-trends',
  '/services/brand-campaigns': 'brand-campaigns',
}

export const SEASON_UPDATES_TITLE = 'Season updates (December 2026)'

// TODO(Sid): 3–5 dated, factual lines per page, e.g. what is new in Bigg Boss 20, Lock Upp Season 3
// news. Format: { date: '2026-12-18', text: '…', source: 'https://…' }. Nothing renders until added.
export const seasonUpdates: Record<string, SeasonUpdate[]> = {
  '/services/bigg-boss-pr': [],
  '/services/reality-show-pr': [],
  '/services/reality-show-pr/lock-upp': [],
  '/pr-for-reality-show-contestants': [],
}
