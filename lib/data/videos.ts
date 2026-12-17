/**
 * Agency videos for the "Watch: how a … campaign runs" slots. A slot renders nothing (and no
 * VideoObject schema) until its entry is filled in with a real, published video.
 * TODO(Sid): add your own YouTube Short or Instagram reel for each slot. Use the embed URL, e.g.
 *   'https://www.youtube.com/embed/<id>' or 'https://www.instagram.com/reel/<id>/embed'.
 */
export type VideoSlotId = 'reality-show' | 'bigg-boss' | 'lock-upp' | 'meme-marketing' | 'x-trends' | 'brand-campaigns'

export type AgencyVideo = {
  heading: string
  name: string
  description: string
  embedUrl: string
  thumbnailUrl: string
  uploadDate: string // YYYY-MM-DD
}

const videos: Partial<Record<VideoSlotId, AgencyVideo>> = {
  // 'reality-show': { heading: 'Watch: how a reality show PR campaign runs', name: '', description: '', embedUrl: '', thumbnailUrl: '', uploadDate: '' },
}

export const getVideo = (id: VideoSlotId) => {
  const v = videos[id]
  return v && v.embedUrl ? v : undefined
}
