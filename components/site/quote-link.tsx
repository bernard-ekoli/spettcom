import type { ReactNode } from 'react'
import { quoteLink } from '@/lib/site-data'

export function QuoteLink({
  children,
  className,
  message,
  onClick,
}: {
  children: ReactNode
  className?: string
  message?: string
  onClick?: () => void
}) {
  const { href, external } = quoteLink(message)
  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
