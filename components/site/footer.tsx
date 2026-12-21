import Image from 'next/image'
import { contact, facebookUrl, fullAddress, navLinks, site, whatsappLink } from '@/lib/site-data'
import { FacebookIcon, WhatsAppIcon } from './brand-icons'

export function Footer() {
  const year = new Date().getFullYear()
  const whatsapp = whatsappLink()

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <div className="inline-block rounded-md bg-background p-3">
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              className="h-20 w-auto"
            />
          </div>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-foreground/65">{fullAddress}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="font-semibold text-ink-foreground/80 hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Get in touch</h2>
          <a
            href={`tel:${contact.callPhone.dial}`}
            className="mt-5 inline-block font-semibold text-ink-foreground/80 hover:text-accent"
          >
            {contact.callPhone.display}
          </a>
          {(facebookUrl || whatsapp) && (
            <ul className="mt-6 flex gap-3">
              {facebookUrl && (
                <li>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="SPETTCOM on Facebook"
                    className="flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <FacebookIcon className="size-5" />
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with SPETTCOM on WhatsApp"
                    className="flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <WhatsAppIcon className="size-5" />
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-ink-foreground/60 sm:flex-row sm:justify-between md:px-8">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p>Serving clients across {site.serviceArea}</p>
        </div>
      </div>
    </footer>
  )
}
