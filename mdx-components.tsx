import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { CampaignCta } from '@/components/sections/CampaignCta'
import { slugify } from '@/lib/slug'

/** Plain text of a heading, for its anchor id (so a table of contents can link to it). */
export const textOf = (n: ReactNode): string =>
  typeof n === 'string' || typeof n === 'number'
    ? String(n)
    : Array.isArray(n)
      ? n.map(textOf).join('')
      : n && typeof n === 'object' && 'props' in n
        ? textOf((n as { props: { children?: ReactNode } }).props.children)
        : ''

/** Styles + internal links for blog posts written in MDX. */
export const mdxComponents = {
  CampaignCta,
  a: ({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>) =>
    href.startsWith('#') ? (
      <a href={href} {...rest}>
        {children}
      </a>
    ) : href.startsWith('/') ? (
      <Link href={href} {...rest}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    ),
  h2: ({ children, ...rest }: ComponentPropsWithoutRef<'h2'>) => (
    <h2 id={slugify(textOf(children))} {...rest}>
      {children}
    </h2>
  ),
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
} satisfies MDXComponents

export function useMDXComponents(): MDXComponents {
  return mdxComponents
}
