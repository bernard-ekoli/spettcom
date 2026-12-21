import { whatsappLink } from '@/lib/site-data'
import { WhatsAppIcon } from './brand-icons'

export function WhatsAppFloat() {
  const href = whatsappLink()
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SPETTCOM on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-ink/25 transition-transform hover:scale-105 md:bottom-8 md:right-8 animate-in fade-in zoom-in-75 duration-500 delay-1000 fill-mode-backwards"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
