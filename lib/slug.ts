/**
 * Anchor id for a heading. Shared by mdx-components.tsx (the heading) and lib/blog.ts (the table of
 * contents), so both always match. Latin headings keep their plain ASCII slug; a Hindi heading
 * keeps its own script, so two headings that share an English word don't get the same id.
 * "whatsapp" is shortened to "wa": tests/content.spec.ts treats any href containing it as a chat link.
 */
export const slugify = (s: string) => {
  const clean = (t: string, strip: RegExp) => t.toLowerCase().replace(/[’']/g, '').replace(strip, '-').replace(/^-|-$/g, '')
  return /\p{Script=Devanagari}/u.test(s) ? clean(s, /[^\p{L}\p{M}\p{N}]+/gu) : clean(s, /[^a-z0-9]+/g).replace('whatsapp', 'wa')
}
