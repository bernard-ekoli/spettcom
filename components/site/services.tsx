import Image from 'next/image'
import { ArrowUpRight, GraduationCap, MessagesSquare, Wrench } from 'lucide-react'
import { eventServices, serviceEnquiry, serviceImages, supportServices, type Service } from '@/lib/site-data'
import { QuoteLink } from './quote-link'
import { Reveal } from './reveal'

const supportIcons = {
  training: GraduationCap,
  consultancy: MessagesSquare,
  maintenance: Wrench,
}

export function Services() {
  const [lead, ...rest] = serviceImages

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            Our Services
          </p>
          <h2
            id="services-heading"
            className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl"
          >
            Everything your stage needs, supplied and run by one team.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <ol className="lg:col-span-7">
            {eventServices.map((service, index) => (
              <li key={service.id} className="border-t border-foreground/15 last:border-b">
                <Reveal delay={index * 60}>
                  <article
                    aria-labelledby={`service-${service.id}`}
                    className="group grid grid-cols-[3rem_1fr] gap-x-4 py-7 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:py-8"
                  >
                    <span aria-hidden="true" className="text-sm font-bold tabular-nums text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3
                        id={`service-${service.id}`}
                        className="text-xl font-extrabold tracking-tight text-balance md:text-2xl"
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-md leading-relaxed text-muted-foreground text-pretty">
                        {service.summary}
                      </p>
                    </div>
                    <ServiceEnquiry service={service} className="col-start-2 mt-4 md:col-start-3 md:mt-0" />
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-5">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              <ServiceFigure image={lead} className="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />
              <div className="grid grid-cols-2 gap-4">
                {rest.map((image) => (
                  <ServiceFigure
                    key={image.src}
                    image={image}
                    className="aspect-[4/5]"
                    sizes="(min-width: 1024px) 20vw, 50vw"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <ol start={eventServices.length + 1} className="mt-14 grid md:mt-20 lg:grid-cols-3 lg:gap-10">
          {supportServices.map((service, index) => {
            const Icon = supportIcons[service.id]
            return (
              <li key={service.id} className="border-t border-foreground/15">
                <Reveal delay={index * 60} className="h-full">
                  <article aria-labelledby={`service-${service.id}`} className="flex h-full flex-col py-7 md:py-8">
                    <div aria-hidden="true" className="flex items-center gap-3 text-sm font-bold tabular-nums text-primary">
                      {String(eventServices.length + index + 1).padStart(2, '0')}
                      <Icon className="size-6" />
                    </div>
                    <h3
                      id={`service-${service.id}`}
                      className="mt-4 text-xl font-extrabold tracking-tight text-balance md:text-2xl"
                    >
                      {service.title}
                    </h3>
                    <p className="mt-2 mb-5 max-w-2xl flex-1 leading-relaxed text-muted-foreground text-pretty">
                      {service.summary}
                    </p>
                    <ServiceEnquiry service={service} />
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function ServiceEnquiry({ service, className = '' }: { service: Service; className?: string }) {
  return (
    <QuoteLink
      message={serviceEnquiry(service)}
      className={`inline-flex w-fit items-center gap-1.5 text-sm font-bold text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-primary ${className}`}
    >
      Enquire
      <span className="sr-only"> about {service.title}</span>
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </QuoteLink>
  )
}

function ServiceFigure({
  image,
  className,
  sizes,
}: {
  image: (typeof serviceImages)[number]
  className: string
  sizes: string
}) {
  return (
    <Reveal>
      <figure>
        <div className={`relative overflow-hidden rounded-md bg-muted ${className}`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            style={{ objectPosition: image.position }}
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {image.caption}
        </figcaption>
      </figure>
    </Reveal>
  )
}
