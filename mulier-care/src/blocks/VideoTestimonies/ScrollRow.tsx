'use client'

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { cn } from '@/utilities/ui'

type Props = {
  /** Accessible name for the carousel region */
  label: string
  /** Sizing classes for each slide, e.g. "w-[80%] sm:w-80" */
  itemClassName?: string
  /** Extra classes for the scrolling track (e.g. edge-bleed margins) */
  trackClassName?: string
  children: ReactNode
}

const arrowClass =
  'flex size-12 items-center justify-center rounded-full border-2 border-primary bg-primary text-accent transition-[translate,box-shadow,background-color,color,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-button-hover active:scale-95 disabled:pointer-events-none disabled:border-line disabled:bg-tint disabled:text-ink-muted/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:transform-none'

/** Reusable scroll-snap row: native swipe on touch, arrows + progress bar when it overflows. */
export function ScrollRow({ label, itemClassName, trackClassName, children }: Props) {
  const trackRef = useRef<HTMLUListElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const frame = useRef<number | null>(null)

  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const slides = Children.toArray(children)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return

    const max = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < max - 4)

    if (barRef.current && el.scrollWidth > 0) {
      const visible = (el.scrollLeft + el.clientWidth) / el.scrollWidth
      barRef.current.style.transform = `scaleX(${Math.min(1, visible)})`
    }
  }, [])

  const schedule = useCallback(() => {
    if (frame.current != null) return
    frame.current = requestAnimationFrame(() => {
      frame.current = null
      update()
    })
  }, [update])

  useEffect(() => {
    update()
    const el = trackRef.current
    if (!el) return

    const observer = new ResizeObserver(schedule)
    observer.observe(el)

    return () => {
      observer.disconnect()
      if (frame.current != null) cancelAnimationFrame(frame.current)
    }
  }, [update, schedule])

  function scrollByCard(direction: 1 | -1) {
    const el = trackRef.current
    if (!el) return

    const first = el.firstElementChild as HTMLElement | null
    const step = (first?.offsetWidth ?? el.clientWidth) + 20
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    el.scrollBy({ left: direction * step, behavior: reduce ? 'auto' : 'smooth' })
  }

  const scrollable = canPrev || canNext

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        onScroll={schedule}
        className={cn(
          'm-0 flex list-none snap-x snap-mandatory items-stretch gap-5 overflow-x-auto p-0 pt-2 pb-8',
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          trackClassName,
        )}
      >
        {slides.map((slide, index) => (
          <li
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            className={cn('flex shrink-0 snap-start', itemClassName)}
          >
            {slide}
          </li>
        ))}
      </ul>

      <div className={cn('mt-1 items-center gap-6', scrollable ? 'flex' : 'hidden')}>
        <div aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-line">
          <span
            ref={barRef}
            className="block h-full origin-left rounded-full bg-primary transition-transform duration-300 ease-out-expo motion-reduce:transition-none"
            style={{ transform: 'scaleX(0.4)' }}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous"
            disabled={!canPrev}
            onClick={() => scrollByCard(-1)}
            className={arrowClass}
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={!canNext}
            onClick={() => scrollByCard(1)}
            className={arrowClass}
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}