import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Minimal Markdown renderer for blog posts. Supports ## / ### headings, paragraphs, "- " lists,
 * "> " blockquotes, **bold** and [text](url) links. Internal links ("/...") use next/link;
 * external links are plain <a> with no rel, so they stay followed (no nofollow/sponsored/ugc).
 */

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0
  let index = 0
  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0
    if (start > last) nodes.push(text.slice(last, start))
    const key = `${keyPrefix}-${index++}`
    if (match[1] !== undefined) {
      nodes.push(<strong key={key} className="font-semibold text-[var(--color-near-black)]">{match[1]}</strong>)
    } else {
      const [label, href] = [match[2], match[3]]
      const className = 'font-medium text-[var(--color-gold-dark)] underline underline-offset-4 hover:text-[var(--color-burgundy)]'
      nodes.push(
        href.startsWith('/') ? (
          <Link key={key} href={href} className={className}>{label}</Link>
        ) : (
          <a key={key} href={href} className={className}>{label}</a>
        ),
      )
    }
    last = start + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export function Markdown({ content, title }: { content: string; title?: string }) {
  const blocks = content.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean)

  return (
    <>
      {blocks.map((block, i) => {
        const key = `b${i}`
        if (block.startsWith('### ')) {
          return <h3 key={key} className="mt-8 mb-3 text-2xl text-[var(--color-near-black)]">{renderInline(block.slice(4), key)}</h3>
        }
        if (block.startsWith('## ')) {
          return <h2 key={key} className="mt-10 mb-4 text-3xl text-[var(--color-near-black)]">{renderInline(block.slice(3), key)}</h2>
        }
        if (block.startsWith('# ')) {
          // The page already renders the post title as its H1; skip a duplicate, demote anything else.
          const text = block.slice(2)
          if (title && text.trim() === title.trim()) return null
          return <h2 key={key} className="mt-10 mb-4 text-3xl text-[var(--color-near-black)]">{renderInline(text, key)}</h2>
        }
        if (block.startsWith('> ')) {
          return (
            <blockquote key={key} className="my-6 border-l-4 border-[var(--color-gold-primary)] bg-[var(--color-cream)] px-5 py-4 text-sm italic text-[var(--color-burgundy)]/80">
              {renderInline(block.replace(/^> ?/gm, ''), key)}
            </blockquote>
          )
        }
        if (block.startsWith('- ')) {
          const items = block.split('\n').filter((line) => line.startsWith('- '))
          return (
            <ul key={key} className="mt-4 ml-6 list-disc space-y-2 text-base leading-8 text-[var(--color-burgundy)]/80">
              {items.map((line, j) => (
                <li key={`${key}-${j}`}>{renderInline(line.slice(2), `${key}-${j}`)}</li>
              ))}
            </ul>
          )
        }
        return <p key={key} className="mt-4 text-base leading-8 text-[var(--color-burgundy)]/80">{renderInline(block.replace(/\n/g, ' '), key)}</p>
      })}
    </>
  )
}
