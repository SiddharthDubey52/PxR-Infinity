'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { WALL_MIN, checkedLabel, type WallPage } from '@/lib/data/network-pages'
import type { Honeycomb } from '@/lib/vendor/honeycomb'

/**
 * The page wall body. Every circle, name and count is in the server HTML; honeycomb.js (loaded only
 * here, after the markup is on the page) adds the motion. Without JavaScript the circles sit in a
 * plain wrapped row. No circle, name or handle links anywhere.
 */
/** The interactive part of the page wall (see PageWall.tsx for the section and heading). */
export function PageWallBody({ pages, variant }: { pages: WallPage[]; variant: 'network' | 'home' }) {
  const root = useRef<HTMLDivElement>(null)
  const api = useRef<(Pick<Honeycomb, 'play' | 'playing' | 'destroy'> & Partial<Pick<Honeycomb, 'filter'>>) | null>(null)
  const [focus, setFocus] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const showWall = pages.length >= WALL_MIN
  const isNetwork = variant === 'network'

  useEffect(() => {
    if (!showWall) return
    let alive = true
    let wall: Pick<Honeycomb, 'play' | 'playing' | 'destroy'> | null = null
    // /network: the honeycomb wall. Homepage: the globe (Sid, Dec 2026). Each loads only where it is used.
    const start = isNetwork
      ? import('@/lib/vendor/honeycomb').then(
          ({ honeycomb }) =>
            (el: HTMLElement) =>
              honeycomb(el, { onFocus: (i) => setFocus(i) }),
        )
      : import('@/lib/globe').then(
          ({ globe }) =>
            (el: HTMLElement) =>
              globe(el, { onFocus: (i) => setFocus(i) }),
        )
    start.then((make) => {
      if (!alive || !root.current) return
      wall = make(root.current)
      api.current = wall
      setPlaying(wall.playing)
    })
    return () => {
      alive = false
      wall?.destroy()
      api.current = null
    }
  }, [showWall, isNetwork])

  if (pages.length === 0 || (!isNetwork && !showWall)) return null

  const categories = [...new Set(pages.map((p) => p.category))]
  const pickFilter = (c: string) => {
    setFilter(c)
    api.current?.filter?.((i) => c === 'All' || pages[i].category === c)
  }
  const togglePlay = () => {
    const next = !(api.current?.playing ?? playing)
    api.current?.play(next)
    setPlaying(next)
  }
  const p = pages[focus] ?? pages[0]
  const LIST_SHOWN = 10
  // Globe copies: enough for about 150 circles on a wide screen, so the whole globe stays full
  const copies = Math.min(6, Math.max(1, Math.ceil(150 / pages.length) - 1))

  return (
    <>
      {showWall && (
        <>
          {isNetwork && categories.length > 1 && (
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" role="group" aria-label="Show pages by category">
              {['All', ...categories].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => pickFilter(c)}
                  aria-pressed={filter === c}
                  className={`min-h-11 shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                    filter === c ? 'border-white bg-white text-bg' : 'border-line-strong text-muted hover:border-accent hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          <div ref={root} className={isNetwork ? 'pxr-comb' : 'pxr-comb pxr-comb--globe'} role="group" aria-label="Pages in our network. Use the arrow keys to move between pages.">
            {pages.map((x) => (
              <button key={x.handle} type="button" className="cell">
                <Image src={x.image} alt={`${x.name} profile photo`} width={144} height={144} loading="lazy" fetchPriority="low" sizes="(max-width: 480px) 96px, 128px" />
                <span className="sr-only">
                  {x.name}, @{x.handle}, {x.followers} followers
                </span>
              </button>
            ))}
            {/* Globe only: repeat copies that keep it full on wide screens (hidden from assistive tech, never focusable) */}
            {!isNetwork &&
              Array.from({ length: copies }, (_, c) =>
                pages.map((x, i) => (
                  <button key={`${x.handle}-copy-${c}`} type="button" className="cell" data-dup={i} aria-hidden="true" tabIndex={-1}>
                    <Image src={x.image} alt="" width={144} height={144} loading="lazy" fetchPriority="low" sizes="(max-width: 480px) 96px, 128px" />
                  </button>
                )),
              )}
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[#d4d4e2]" aria-live="polite">
              <strong className="font-semibold text-white">{p.name}</strong> <span className="text-muted">@{p.handle}</span>
              <span className="mx-2 text-faint">·</span>
              {p.followers} followers <span className="text-faint">(checked {checkedLabel(p.followersChecked)})</span>
              <span className="mx-2 text-faint">·</span>
              <span className="text-muted">{p.category}</span>
            </p>
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-muted transition hover:border-accent hover:text-white"
            >
              {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
              {playing ? 'Pause' : 'Play'}
            </button>
          </div>
        </>
      )}

      {isNetwork && (
        <div className="mt-12">
          <h3 className="text-xl font-semibold">Pages by followers</h3>
          <ol className="mt-6 divide-y divide-line rounded-3xl border border-line">
            {pages.map((x, i) => (
              <li key={x.handle} hidden={!showAll && i >= LIST_SHOWN} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4">
                <span>
                  <span className="mr-3 font-display text-sm text-faint">{i + 1}</span>
                  <strong className="font-semibold text-white">{x.name}</strong> <span className="text-sm text-muted">@{x.handle}</span>
                </span>
                <span className="text-sm text-muted">
                  <span className="font-semibold text-white">{x.followers}</span> followers · {x.category} · checked {checkedLabel(x.followersChecked)}
                </span>
              </li>
            ))}
          </ol>
          {pages.length > LIST_SHOWN && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="mt-4 inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-muted transition hover:border-accent hover:text-white"
            >
              {showAll ? 'Show fewer' : `Show all ${pages.length}`}
            </button>
          )}
          <p className="mt-6 max-w-3xl text-sm text-faint">
            Follower counts are as shown on each page’s Instagram profile on the date given. Pages appear here with their permission. We don’t add the counts together, because many
            people follow more than one page.
          </p>
        </div>
      )}

      {!isNetwork && (
        <p className="mt-8">
          <Link href="/network" className="font-semibold text-accent-light underline-offset-4 hover:underline">
            See our network →
          </Link>
        </p>
      )}
    </>
  )
}
