import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

/** Plain text of a heading, for its anchor id (so a table of contents can link to it). */
const textOf = (n: ReactNode): string =>
  typeof n === 'string' || typeof n === 'number'
    ? String(n)
    : Array.isArray(n)
      ? n.map(textOf).join('')
      : n && typeof n === 'object' && 'props' in n
        ? textOf((n as { props: { children?: ReactNode } }).props.children)
        : ''
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Styles + internal links for blog posts written in MDX. */
const components: MDXComponents = {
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
}

export function useMDXComponents(): MDXComponents {
  return components
}
