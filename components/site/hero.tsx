import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { images, site } from '@/lib/site-data'
import { QuoteLink } from './quote-link'

export function Hero() {
  const main = images.lineArray
  const inset = images.console

  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:px-8 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-primary animate-in fade-in slide-in-from-bottom-3 duration-700 fill-mode-backwards">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            Serving all of {site.serviceArea}
          </p>

          <h1
            id="hero-heading"
            className="mt-7 text-5xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-6xl xl:text-7xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150 fill-mode-backwards"
          >
            Exceptional <span className="text-primary">Sound.</span> Brilliant{' '}
            <span className="text-primary">Lighting.</span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-backwards">
            {site.description}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-backwards">
            <QuoteLink className="inline-flex h-14 items-center justify-center rounded-md bg-primary px-8 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              Get a Quote
            </QuoteLink>
            <a
              href="#portfolio"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-md border border-foreground/20 px-8 text-base font-bold text-foreground transition-colors hover:border-foreground"
            >
              Explore Our Work
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6 lg:pl-8">
          <div className="relative ml-auto aspect-[4/5] w-full overflow-hidden rounded-md bg-muted sm:w-11/12 lg:w-full xl:w-11/12 animate-in fade-in duration-1000">
            <Image
              src={main.src}
              alt={main.alt}
              fill
              priority
              sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, 92vw"
              style={{ objectPosition: main.position }}
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-10 left-0 w-2/5 max-w-56 border-4 border-background bg-background shadow-xl shadow-ink/15 sm:-bottom-12 lg:-left-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700 fill-mode-backwards">
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <Image
                src={inset.src}
                alt={inset.alt}
                fill
                sizes="224px"
                style={{ objectPosition: inset.position }}
                className="object-cover"
              />
            </div>
          </div>

          <span aria-hidden="true" className="absolute -right-0 top-8 hidden h-24 w-1 bg-accent sm:block lg:-right-3" />
        </div>
      </div>
    </section>
  )
}
