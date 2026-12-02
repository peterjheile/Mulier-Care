'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Play, X } from 'lucide-react'

import { ScrollRow } from './ScrollRow'
import { cn } from '@/utilities/ui'

export type VideoStory = {
  id: string
  title: string
  quote: string | null
  attribution: string
  topic: string | null
  story: string | null
  youtubeID: string
  /** Start time in seconds, from a timestamped link */
  start: number | null
  poster: { url: string; alt: string; focalX: number; focalY: number } | null
}

type Props = {
  label: string
  stories: VideoStory[]
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4 font-body leading-relaxed text-white/85">
      {text
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
    </div>
  )
}

/** Uses the testimony photo when there is one, otherwise the YouTube thumbnail. */
function Thumbnail({ story }: { story: VideoStory }) {
  const [source, setSource] = useState(`https://i.ytimg.com/vi/${story.youtubeID}/maxresdefault.jpg`)

  const imageClass =
    'object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none'

  if (story.poster) {
    return (
      <Image
        src={story.poster.url}
        alt=""
        fill
        sizes="(min-width: 1280px) 1100px, 92vw"
        className={imageClass}
        style={{ objectPosition: `${story.poster.focalX}% ${story.poster.focalY}%` }}
      />
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={source}
      alt=""
      loading="lazy"
      // Not every video has a max-resolution thumbnail; fall back to the standard one.
      onError={() => {
        const fallback = `https://i.ytimg.com/vi/${story.youtubeID}/hqdefault.jpg`
        if (source !== fallback) setSource(fallback)
      }}
      className={cn('absolute inset-0 h-full w-full', imageClass)}
    />
  )
}

function VideoCard({ story, onOpen }: { story: VideoStory; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Play video: ${story.title}`}
      className={cn(
        'group relative block w-full overflow-hidden rounded-3xl bg-ink text-left shadow-card sm:rounded-[2rem]',
        'transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        'motion-reduce:transition-none motion-reduce:transform-none',
      )}
    >
      <span className="relative block aspect-[4/3] w-full sm:aspect-video">
        <Thumbnail story={story} />

        <span aria-hidden="true" className="scrim-bottom pointer-events-none absolute inset-0" />

        {story.topic && (
          <span className="absolute top-4 left-4 max-w-[75%] rounded-full bg-white px-4 py-1.5 font-body text-xs font-semibold text-primary shadow-card sm:top-6 sm:left-6 sm:text-sm">
            {story.topic}
          </span>
        )}

        {/* Play button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-primary text-accent shadow-button-hover transition-transform duration-300 ease-out-expo group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none motion-reduce:transform-none sm:size-24">
            <Play aria-hidden="true" className="ml-1 size-9 fill-current sm:size-10" />
          </span>
        </span>

        <span className="absolute inset-x-0 bottom-0 block p-5 text-white sm:p-8 lg:p-10">
          <span className="block max-w-3xl font-heading text-2xl leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {story.title}
          </span>

          {story.quote && (
            <span className="mt-3 hidden max-w-2xl font-body text-base leading-relaxed text-white/85 line-clamp-2 sm:block lg:text-lg">
              “{story.quote}”
            </span>
          )}

          <span className="mt-3 block font-body text-sm font-semibold text-accent sm:text-base">
            {story.attribution}
          </span>
        </span>
      </span>
    </button>
  )
}

export function VideoCarousel({ label, stories }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const detailsID = useId()

  const [index, setIndex] = useState<number | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  const total = stories.length
  const active = index !== null ? stories[index] : null
  const isOpen = index !== null
  const hasDetails = Boolean(active?.story || active?.quote)

  // Open as a modal covering the whole screen, and lock page scroll behind it.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !isOpen) return

    if (!dialog.open) dialog.showModal()

    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.documentElement.style.overflow = previous
    }
  }, [isOpen])

  function show(next: number) {
    setIndex(((next % total) + total) % total)
    setDetailsOpen(false)
  }

  function close() {
    dialogRef.current?.close()
  }

  const embedURL = active
    ? `https://www.youtube-nocookie.com/embed/${active.youtubeID}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1${
        active.start ? `&start=${active.start}` : ''
      }`
    : ''

  return (
    <>
      {total === 1 ? (
        <VideoCard story={stories[0]} onOpen={() => show(0)} />
      ) : (
        <ScrollRow
          label={label}
          itemClassName="w-[90%] sm:w-[92%]"
          trackClassName="-mx-5 px-5 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8 lg:-mx-12 lg:px-12 lg:scroll-px-12"
        >
          {stories.map((story, i) => (
            <VideoCard key={story.id} story={story} onOpen={() => show(i)} />
          ))}
        </ScrollRow>
      )}

      {/* Full-screen player */}
      <dialog
        ref={dialogRef}
        aria-label={active ? `Video: ${active.title}` : 'Video player'}
        className="m-0 h-dvh max-h-none w-dvw max-w-none overflow-hidden border-0 bg-black p-0 text-white backdrop:bg-black"
        onClose={() => {
          setIndex(null)
          setDetailsOpen(false)
        }}
        onKeyDown={(event) => {
          if (index === null) return

          if (event.key === 'ArrowRight') {
            event.preventDefault()
            show(index + 1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            show(index - 1)
          }
        }}
      >
        {active && (
          <div key={active.id} className="animate-reveal flex h-full flex-col">
            {/* Top bar */}
            <div className="flex shrink-0 items-start justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5">
              <div className="min-w-0">
                {active.topic && (
                  <p className="mb-1.5 inline-flex rounded-full bg-white/10 px-3 py-0.5 font-body text-xs font-semibold text-accent">
                    {active.topic}
                  </p>
                )}
                <h3 className="font-heading text-xl leading-tight tracking-tight sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-1 font-body text-sm text-white/75">{active.attribution}</p>
              </div>

              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label="Close video"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-[rotate,background-color,color] duration-300 ease-out-expo hover:rotate-90 hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:transform-none"
              >
                <X aria-hidden="true" className="size-6" />
              </button>
            </div>

            {/* Player: sized to the largest 16:9 box that fits the space */}
            <div className="min-h-0 flex-1 px-2 sm:px-8 [container-type:size]">
              <div className="flex h-full w-full items-center justify-center">
                <div className="aspect-video w-[min(100cqw,calc(100cqh*16/9))] overflow-hidden rounded-xl bg-black">
                  <iframe
                    key={active.id}
                    src={embedURL}
                    title={active.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Details drawer: quote and story */}
            <div
              id={detailsID}
              inert={!detailsOpen}
              className={cn(
                'grid shrink-0 transition-[grid-template-rows] duration-300 ease-out-expo motion-reduce:transition-none',
                detailsOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="min-h-0 overflow-hidden bg-surface-dark">
                <div className="mx-auto max-h-[38dvh] max-w-3xl space-y-8 overflow-y-auto px-5 py-6 sm:px-8">
                  {active.quote && (
                    <blockquote className="m-0 border-l-4 border-accent pl-5 font-heading text-xl leading-relaxed whitespace-pre-line sm:text-2xl">
                      “{active.quote}”
                    </blockquote>
                  )}

                  {active.story && (
                    <section aria-labelledby={`${detailsID}-story`}>
                      <h4 id={`${detailsID}-story`} className="mb-3 font-body text-sm font-semibold text-accent">
                        Full story
                      </h4>
                      <Paragraphs text={active.story} />
                    </section>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-5">
              {total > 1 ? (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => show((index ?? 0) - 1)}
                    aria-label="Previous video"
                    className="flex size-12 items-center justify-center rounded-full bg-accent text-primary transition-[translate] duration-300 ease-out-expo hover:-translate-x-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <ChevronLeft aria-hidden="true" className="size-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => show((index ?? 0) + 1)}
                    aria-label="Next video"
                    className="flex size-12 items-center justify-center rounded-full bg-accent text-primary transition-[translate] duration-300 ease-out-expo hover:translate-x-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <ChevronRight aria-hidden="true" className="size-6" />
                  </button>
                  <span className="font-body text-sm font-semibold tabular-nums text-white/75">
                    {(index ?? 0) + 1} / {total}
                  </span>
                </div>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-3">
                <a
                  href={`https://www.youtube.com/watch?v=${active.youtubeID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden min-h-12 items-center gap-2 rounded-full px-4 font-body text-sm font-semibold text-white/75 transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:inline-flex"
                >
                  Watch on YouTube
                  <ExternalLink aria-hidden="true" className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>

                {hasDetails && (
                  <button
                    type="button"
                    aria-expanded={detailsOpen}
                    aria-controls={detailsID}
                    onClick={() => setDetailsOpen((value) => !value)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/40 px-5 font-body text-sm font-semibold text-white transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                  >
                    {detailsOpen ? 'Hide details' : active.story ? 'Read the full story' : 'Read more'}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'size-4 transition-transform duration-300 ease-out-expo motion-reduce:transition-none',
                        !detailsOpen && 'rotate-180',
                      )}
                    />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}