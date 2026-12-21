import Image from 'next/image'
import { about } from '@/lib/site-data'
import { Reveal } from './reveal'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-ink py-24 text-ink-foreground md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-md bg-ink-foreground/5 lg:max-w-none">
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 100vw"
              style={{ objectPosition: about.image.position }}
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-6">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              {about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl"
            >
              {about.heading}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 flex flex-col gap-5 text-lg leading-relaxed text-ink-foreground/70">
              {about.paragraphs.map((p) => (
                <p key={p} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-10 border-t border-ink-foreground/15 pt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-ink-foreground/60">Events we power</h3>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                {about.eventTypes.map((type) => (
                  <li key={type} className="flex items-center gap-2 text-base font-semibold">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
