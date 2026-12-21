import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { contact, facebookUrl, fullAddress, mapsLink, site, whatsappLink } from '@/lib/site-data'
import { FacebookIcon, WhatsAppIcon } from './brand-icons'
import { Reveal } from './reveal'

export function Contact() {
  const whatsapp = whatsappLink()
  const { callPhone } = contact

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight text-balance md:text-7xl"
          >
            Let&apos;s bring your event to life.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            We work across {site.serviceArea}. Tell us your event date, venue and city so we can plan the right sound,
            lighting and screen setup for you.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-md bg-accent px-8 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-5" />
                Get a Quote on WhatsApp
              </a>
            )}
            <a
              href={`tel:${callPhone.dial}`}
              className="inline-flex h-14 items-center justify-center gap-3 rounded-md bg-primary-foreground px-8 text-base font-bold text-primary transition-transform hover:-translate-y-0.5"
            >
              <Phone className="size-5" aria-hidden="true" />
              Call {callPhone.display}
            </a>
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-md border border-primary-foreground/40 px-8 text-base font-bold transition-colors hover:bg-primary-foreground/10"
              >
                <FacebookIcon className="size-5" />
                Facebook
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={250}>
          <dl className="mt-16 grid gap-10 border-t border-primary-foreground/20 pt-10 md:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground/65">Office address</dt>
              <dd className="mt-3">
                <address className="flex gap-3 text-lg font-bold not-italic leading-relaxed">
                  <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                  {fullAddress}
                </address>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-8 mt-3 inline-flex items-center gap-1.5 text-sm font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  Open in Google Maps
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground/65">
                WhatsApp &amp; Phone
              </dt>
              {whatsapp && (
                <dd className="mt-3 text-lg font-bold">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 hover:text-accent"
                  >
                    <WhatsAppIcon className="size-5 text-accent" />
                    {contact.whatsappDisplay}
                    <span className="text-sm font-medium text-primary-foreground/65">WhatsApp</span>
                  </a>
                </dd>
              )}
              <dd className="mt-3 text-lg font-bold">
                <a href={`tel:${callPhone.dial}`} className="inline-flex items-center gap-3 hover:text-accent">
                  <Phone className="size-5 text-accent" aria-hidden="true" />
                  {callPhone.display}
                  <span className="text-sm font-medium text-primary-foreground/65">Calls</span>
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
