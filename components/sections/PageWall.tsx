import { SectionHeading } from '@/components/ui/PageHero'
import { PageWallBody } from '@/components/sections/PageWallBody'
import { WALL_MIN, type WallPage } from '@/lib/data/network-pages'

/** Page wall section on /network and the homepage. Renders nothing until pages are approved. */
export function PageWall({ pages, variant }: { pages: WallPage[]; variant: 'network' | 'home' }) {
  const isNetwork = variant === 'network'
  if (pages.length === 0 || (!isNetwork && pages.length < WALL_MIN)) return null
  return (
    <section className={isNetwork ? 'pb-24 sm:pb-32' : 'border-t border-line py-24 sm:py-28'} aria-labelledby={`${variant}-wall-title`}>
      <div className="container-x">
        <SectionHeading
          eyebrow={isNetwork ? 'Pages we work with' : 'Our network'}
          title={<span id={`${variant}-wall-title`}>{isNetwork ? 'Some of the pages in our network' : 'Pages your audience already follows'}</span>}
        />
        <PageWallBody pages={pages} variant={variant} />
      </div>
    </section>
  )
}
