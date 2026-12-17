import Link from 'next/link'
import type { ReactNode } from 'react'

const linkCls = 'font-semibold text-accent-light underline-offset-4 hover:underline'

/** Renders [text](/path) links and **bold** inside a data string. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[1]) {
      parts.push(
        <Link key={m.index} href={m[2]} className={linkCls}>
          {m[1]}
        </Link>,
      )
    } else {
      parts.push(
        <strong key={m.index} className="font-semibold text-white">
          {m[3]}
        </strong>,
      )
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

