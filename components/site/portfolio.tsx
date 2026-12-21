'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Expand, Plus } from 'lucide-react'
import { portfolio, portfolioInitialCount, type PortfolioItem } from '@/lib/site-data'
import { Lightbox } from './lightbox'
import { Reveal } from './reveal'

export function Portfolio() {
  const [visibleCount, setVisibleCount] = useState(portfolioInitialCount)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const visibleItems = portfolio.slice(0, visibleCount)
  const [featured, ...gallery] = visibleItems
  const hasMore = visibleCount < portfolio.length

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Our Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl"
            >
              Recent work, on site.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty md:justify-self-end">
            Real stages, halls and open-air venues we&apos;ve equipped with sound, lighting and LED screens.
          </p>
        </Reveal>

        {featured && (
          <Reveal className="mt-14 md:mt-16">
            <GalleryButton
              item={featured}
              onOpen={() => setActiveIndex(0)}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="aspect-[4/3] md:aspect-[16/8]"
              fill
            />
          </Reveal>
        )}

        {gallery.length > 0 && (
          <ul className="mt-4 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {gallery.map((item, i) => (
              <li key={item.src} className="mb-4 break-inside-avoid">
                <GalleryButton
                  item={item}
                  onOpen={() => setActiveIndex(i + 1)}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </li>
            ))}
          </ul>
        )}

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => Math.min(c + portfolioInitialCount, portfolio.length))}
              className="inline-flex h-14 items-center gap-3 rounded-md border border-foreground/20 px-8 text-base font-bold transition-colors hover:border-primary hover:text-primary"
            >
              <Plus className="size-4" aria-hidden="true" />
              Load more
            </button>
          </div>
        )}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={visibleItems}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  )
}

function GalleryButton({
  item,
  onOpen,
  sizes,
  className = '',
  fill = false,
}: {
  item: PortfolioItem
  onOpen: () => void
  sizes: string
  className?: string
  fill?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open full-screen: ${item.title}`}
      className={`group relative block w-full overflow-hidden rounded-md bg-muted text-left ${className}`}
    >
      {fill ? (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: item.position }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes={sizes}
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-ink/80 to-transparent p-5 pt-16 text-ink-foreground"
      >
        <span>
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-accent">{item.category}</span>
          <span className="mt-1 block text-base font-bold md:text-lg">{item.title}</span>
        </span>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-4" />
        </span>
      </span>
    </button>
  )
}
