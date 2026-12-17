import { LinkedInIcon } from './SocialIcons'
import { site } from '@/lib/site'

/** Small line at the end of every blog post. Link only, no embed script. */
export function FollowOnLinkedIn() {
  if (!site.socials.linkedin) return null
  return (
    <p className="mt-12 flex items-center gap-3 border-t border-line pt-8 text-muted">
      <LinkedInIcon className="size-5 shrink-0 text-accent-light" />
      <span>
        <a href={site.socials.linkedin} target="_blank" rel="me noopener noreferrer" className="font-semibold text-accent-light underline-offset-4 hover:underline">
          Follow PXR Infinity on LinkedIn
        </a>{' '}
        for campaign breakdowns.
      </span>
    </p>
  )
}
