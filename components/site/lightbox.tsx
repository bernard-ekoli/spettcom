'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PortfolioItem } from '@/lib/site-data'

type LightboxProps = {
  items: PortfolioItem[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function Lightbox({ items, index, onIndexChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)
  const item = items[index]

  const prev = useCallback(
    () => onIndexChange((index - 1 + items.length) % items.length),
    [index, items.length, onIndexChange],
  )
  const next = useCallback(
    () => onIndexChange((index + 1) % items.length),
    [index, items.length, onIndexChange],
  )

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      previouslyFocused?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  if (!item) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image ${index + 1} of ${items.length}`}
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 text-ink-foreground animate-in fade-in duration-300"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const delta = e.changedTouches[0].clientX - touchStartX.current
        if (Math.abs(delta) > 50) (delta > 0 ? prev : next)()
        touchStartX.current = null
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-sm font-semibold tabular-nums text-ink-foreground/70">
          {index + 1} / {items.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-ink-foreground/20"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={onClose}>
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes="100vw"
          onClick={(e) => e.stopPropagation()}
          className="max-h-full w-auto max-w-full rounded-md object-contain animate-in fade-in zoom-in-95 duration-300"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground md:left-6 md:flex"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          aria-label="Next image"
          className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground md:right-6 md:flex"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-5 md:justify-center md:px-8">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 md:hidden"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{item.category}</p>
          <p className="mt-1 font-bold">{item.title}</p>
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 md:hidden"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  )
}
