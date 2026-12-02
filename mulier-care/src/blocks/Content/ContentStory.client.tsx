'use client'

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'

import { cn } from '@/utilities/ui'

export type StoryGroup = {
  id: string
  title: string
  paragraphs: string[]
  image: { url: string; alt: string; focalX: number; focalY: number } | null
}

type Props = {
  eyebrow: string | null
  groups: StoryGroup[]
  textPosition: 'left' | 'right'
}

/** How long each group stays on screen while autoplaying. */
const DURATION = 7000

/** Minimum time between changes, so rapid clicks can't pile up animations. */
const TRANSITION_LOCK = 900

/** How many cards are visible in the stack (the rest wait hidden at the back). */
const VISIBLE_CARDS = 4

/** Resting transform for a card at a given depth in the stack. */
function stackTransform(position: number, index: number) {
  if (position === 0) return 'none'

  const tilt = (index % 2 === 0 ? 1 : -1) * (2 + position * 1.25)
  return `translate3d(${position * 20}px, ${position * -16}px, 0) rotate(${tilt}deg) scale(${1 - position * 0.06})`
}

const arrowClass =
  'flex size-12 items-center justify-center rounded-full border-2 border-primary bg-primary text-accent transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-button-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:transform-none'

export function ContentStory({ eyebrow, groups, textPosition }: Props) {
  const total = groups.length
  const multiple = total > 1
  const regionID = useId()

  const rootRef = useRef<HTMLDivElement>(null)
  const lockedUntil = useRef(0)
  const reducedMotion = useRef(false)

  const [active, setActive] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const [direction, setDirection] = useState<1 | -1>(1)

  // Autoplay runs until the person takes control.
  const [autoplay, setAutoplay] = useState(true)
  // Paused only while a keyboard user is focused inside (not after a mouse click).
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reducedMotion.current = true
      setAutoplay(false)
    }
  }, [])

  // Only run the timer while the section is on screen and the tab is visible.
  useEffect(() => {
    const element = rootRef.current
    if (!element || !multiple) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    })
    observer.observe(element)

    const onVisibility = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [multiple])

  const running = multiple && autoplay && inView && pageVisible && !keyboardFocus

  function go(next: number, dir: 1 | -1) {
    const target = ((next % total) + total) % total
    if (target === active) return

    // Ignore changes while the previous one is still animating.
    const now = performance.now()
    if (now < lockedUntil.current) return
    lockedUntil.current = reducedMotion.current ? 0 : now + TRANSITION_LOCK

    setDirection(dir)
    setLeaving(active)
    setActive(target)
  }

  function userGo(next: number, dir: 1 | -1) {
    setAutoplay(false)
    go(next, dir)
  }

  return (
    <div
      ref={rootRef}
      role={multiple ? 'region' : undefined}
      aria-roledescription={multiple ? 'carousel' : undefined}
      aria-label={multiple ? eyebrow || 'Our story' : undefined}
      onFocus={(event) => {
        if (event.target instanceof Element && event.target.matches(':focus-visible')) {
          setKeyboardFocus(true)
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false)
      }}
      onKeyDown={(event) => {
        if (!multiple) return
        if (event.key === 'ArrowRight') userGo(active + 1, 1)
        if (event.key === 'ArrowLeft') userGo(active - 1, -1)
      }}
      className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20"
    >
      {/* ---------- Text ---------- */}
      <div className={cn('min-w-0', textPosition === 'right' && 'lg:order-2')}>
        {eyebrow && <p className="eyebrow-editorial mb-6">{eyebrow}</p>}

        {/* All panels share one grid cell, so the tallest sets the height and nothing jumps. */}
        <div
          id={regionID}
          aria-live={autoplay ? 'off' : 'polite'}
          className="grid"
          style={{ '--story-shift': direction === 1 ? '1.5rem' : '-1.5rem' } as CSSProperties}
        >
          {groups.map((group, index) => {
            const state = index === active ? 'active' : index === leaving ? 'leaving' : 'idle'

            return (
              <div
                key={group.id}
                data-state={state}
                aria-hidden={state !== 'active'}
                inert={state !== 'active'}
                role={multiple ? 'group' : undefined}
                aria-roledescription={multiple ? 'slide' : undefined}
                aria-label={multiple ? `${index + 1} of ${total}` : undefined}
                className="story-panel col-start-1 row-start-1 min-w-0"
              >
                <h2
                  className="story-item m-0 font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl"
                  style={{ '--i': 0 } as CSSProperties}
                >
                  {group.title}
                </h2>

                <div className="mt-6 space-y-4 lg:mt-7">
                  {group.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="story-item font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted lg:text-lg"
                      style={{ '--i': paragraphIndex + 1 } as CSSProperties}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* ---------- Controls ---------- */}
        {multiple && (
          <div className="mt-10 lg:mt-12">
            {/* Segmented progress: the active segment fills while autoplaying */}
            <div className="flex gap-2" role="group" aria-label="Choose a section">
              {groups.map((group, index) => (
                <button
                  key={group.id}
                  type="button"
                  aria-label={`Show ${group.title}`}
                  aria-current={index === active ? 'true' : undefined}
                  aria-controls={regionID}
                  onClick={() => userGo(index, index > active ? 1 : -1)}
                  className="group flex h-6 flex-1 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="relative block h-1 w-full overflow-hidden rounded-full bg-primary/15 transition-colors group-hover:bg-primary/30">
                    {index < active && <span className="absolute inset-0 bg-primary/40" />}

                    {index === active &&
                      (autoplay ? (
                        <span
                          key={`${active}-${group.id}`}
                          className="story-progress absolute inset-0 origin-left bg-primary"
                          style={
                            {
                              '--story-duration': `${DURATION}ms`,
                              animationPlayState: running ? 'running' : 'paused',
                            } as CSSProperties
                          }
                          onAnimationEnd={() => go(active + 1, 1)}
                        />
                      ) : (
                        <span className="absolute inset-0 bg-primary" />
                      ))}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="m-0 font-body text-sm font-semibold text-primary tabular-nums">
                {String(active + 1).padStart(2, '0')}
                <span className="text-ink-muted"> / {String(total).padStart(2, '0')}</span>
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setKeyboardFocus(false)
                    setAutoplay((value) => !value)
                  }}
                  aria-label={autoplay ? 'Pause automatic slides' : 'Play automatic slides'}
                  className="flex size-11 items-center justify-center rounded-full text-primary transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {autoplay ? (
                    <Pause aria-hidden="true" className="size-4 fill-current" />
                  ) : (
                    <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
                  )}
                </button>

                <button
                  type="button"
                  aria-label="Previous"
                  aria-controls={regionID}
                  onClick={() => userGo(active - 1, -1)}
                  className={arrowClass}
                >
                  <ArrowLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  aria-controls={regionID}
                  onClick={() => userGo(active + 1, 1)}
                  className={arrowClass}
                >
                  <ArrowRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ---------- Image stack ---------- */}
      <div className={cn('min-w-0', textPosition === 'right' && 'lg:order-1')}>
        <div className="relative mx-auto aspect-[4/5] w-[78%] max-w-md sm:w-[70%] lg:w-[82%]">
          {/* Soft gold block behind the stack */}
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-5 translate-y-5 rounded-[2rem] bg-accent/25 sm:translate-x-7 sm:translate-y-7"
          />

          {groups.map((group, index) => {
            const position = (index - active + total) % total
            const hidden = position >= VISIBLE_CARDS

            // Forward: the card that just left flicks to the back.
            // Backward: the card that just arrived pulls out from the back.
            const motion =
              direction === 1 && index === leaving
                ? 'flick'
                : direction === -1 && index === active && leaving !== null
                  ? 'unflick'
                  : undefined

            return (
              <div
                key={group.id}
                aria-hidden={index !== active}
                data-motion={motion}
                style={
                  {
                    '--stack-transform': stackTransform(position, index),
                    '--stack-from': stackTransform(total - 1, index),
                    zIndex: total - position,
                    opacity: hidden ? 0 : 1,
                  } as CSSProperties
                }
                className="story-card absolute inset-0 overflow-hidden rounded-[2rem] bg-tint shadow-card-hover will-change-transform"
              >
                {group.image ? (
                  <Image
                    src={group.image.url}
                    alt={index === active ? group.image.alt : ''}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 448px, 78vw"
                    draggable={false}
                    className="object-cover"
                    style={{ objectPosition: `${group.image.focalX}% ${group.image.focalY}%` }}
                  />
                ) : (
                  <div className="spotlight-glow absolute inset-0 bg-linear-to-br from-primary/15 to-accent/30" />
                )}

                {/* Shade the cards further back so the front one reads clearly */}
                <span
                  aria-hidden="true"
                  style={{ opacity: Math.min(position * 0.16, 0.5) }}
                  className="absolute inset-0 bg-scrim transition-opacity duration-700 motion-reduce:transition-none"
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}