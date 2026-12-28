/**
 * PAGE WALL: named pages in the network, shown on /network and the homepage.
 *
 * Source: network-pages.json (biggest page first). Only entries with `approved: true` are shown;
 * set it once the page has agreed to be listed (see permission-tracker.csv). While no page is
 * approved, nothing renders anywhere.
 *
 * Rules: never link to a page (no profile links, buttons, nofollow links or sameAs); the @handle
 * is plain text. Never add the follower counts together or present a total as reach. Each count
 * is shown with its own `followersChecked` date.
 */
import data from './network-pages.json'

export type WallPage = {
  handle: string
  name: string
  category: string
  /** As shown on the profile, e.g. "43.2M" */
  followers: string
  followersNumber: number
  /** YYYY-MM-DD, the day the count was read */
  followersChecked: string
  /** Served from /public */
  image: string
  approved: boolean
}

/** Fewer approved pages than this: /network shows only the ranked list, the homepage shows nothing.
 *  The homepage shows every approved page, as a full-width band (Sid, Dec 2026). */
export const WALL_MIN = 7

export const approvedPages: WallPage[] = (data.pages as WallPage[])
  .filter((p) => p.approved === true)
  .sort((a, b) => b.followersNumber - a.followersNumber)

/** "2026-12-28" → "28 Dec 2026" */
export const checkedLabel = (d: string) =>
  new Date(`${d}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })
