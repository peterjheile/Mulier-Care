import configPromise from '@payload-config'
import { connection } from 'next/server'
import { getPayload } from 'payload'
import { Quote } from 'lucide-react'

import type { HighlightedTestimoniesBlock as Props } from '@/payload-types'
import { Expandable } from '@/components/Expandable'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

import { HighlightPhoto } from './HighlightPhoto.client'

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4 font-body leading-relaxed text-ink-muted sm:text-lg">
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

export async function HighlightedTestimoniesBlock({
  eyebrow,
  title,
  description,
  testimonies,
}: Props) {
  const selectedIDs = Array.from(
    new Set(
      (testimonies ?? []).flatMap((row) => {
        const testimony = row?.testimony
        const id = testimony && typeof testimony === 'object' ? testimony.id : testimony
        return typeof id === 'number' && Number.isFinite(id) ? [id] : []
      }),
    ),
  )

  if (selectedIDs.length === 0) return null

  // Keep publication changes current.
  await connection()
  const payload = await getPayload({ config: configPromise })

  // Resolve IDs again instead of trusting potentially draft/populated page data.
  const result = await payload.find({
    collection: 'testimonies',
    overrideAccess: false,
    user: null,
    draft: false,
    depth: 1,
    pagination: false,
    limit: selectedIDs.length,
    select: {
      title: true,
      quote: true,
      attribution: true,
      topic: true,
      story: true,
      photo: true,
    },
    where: {
      and: [{ id: { in: selectedIDs } }, { _status: { equals: 'published' } }],
    },
  })

  const byID = new Map(result.docs.map((testimony) => [testimony.id, testimony]))
  const stories = selectedIDs.flatMap((id) => {
    const testimony = byID.get(id)
    return testimony?.quote?.trim() ? [testimony] : []
  })

  if (stories.length === 0) return null

  return (
    <section
      aria-label={title?.trim() || 'Highlighted testimonies'}
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      {(eyebrow || title || description) && (
        <Reveal className="mb-14 max-w-3xl lg:mb-24">
          {eyebrow && <p className="eyebrow-editorial mb-5">{eyebrow}</p>}
          {title && (
            <h2 className="font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-5 max-w-2xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      )}

      <ol className="m-0 list-none space-y-20 p-0 lg:space-y-36">
        {stories.map((testimony, index) => {
          const photo =
            testimony.photo && typeof testimony.photo === 'object' && testimony.photo.url
              ? testimony.photo
              : null

          const flip = index % 2 === 1
          const attribution = testimony.attribution?.trim() || 'Anonymous'
          const longQuote = testimony.quote.length > 260

          return (
            <li key={testimony.id}>
              <article className={cn('grid items-center gap-12 lg:gap-16', photo && 'lg:grid-cols-12')}>
                {photo && (
                  <div className={cn('min-w-0 px-3 pt-4 sm:px-6 lg:col-span-5', flip && 'lg:order-2')}>
                    <HighlightPhoto
                      url={photo.url!}
                      alt={photo.alt || testimony.title}
                      focalX={photo.focalX ?? 50}
                      focalY={photo.focalY ?? 50}
                      flip={flip}
                    />
                  </div>
                )}

                <Reveal
                  delay={0.1}
                  className={cn(
                    'min-w-0',
                    photo ? 'lg:col-span-7' : 'max-w-4xl',
                    photo && flip && 'lg:order-1',
                  )}
                >
                  <div className="mb-6 flex flex-wrap items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="font-heading text-5xl leading-none text-accent tabular-nums"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {testimony.topic && (
                      <span className="rounded-full border border-line bg-tint px-4 py-1.5 font-body text-sm font-semibold text-primary">
                        {testimony.topic}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-3xl leading-[1.08] tracking-tight text-balance text-primary sm:text-4xl lg:text-5xl">
                    {testimony.title}
                  </h3>

                  <figure className="mt-8 lg:mt-10">
                    <Quote
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="mb-4 size-10 text-accent lg:size-12"
                    />

                    <blockquote className="m-0">
                      <p
                        className={cn(
                          'font-heading leading-[1.35] text-ink',
                          'break-words whitespace-pre-line',
                          longQuote
                            ? 'text-xl sm:text-2xl lg:text-3xl'
                            : 'text-2xl sm:text-3xl lg:text-4xl',
                        )}
                      >
                        {testimony.quote}
                      </p>
                    </blockquote>

                    <figcaption className="mt-6 flex items-center gap-3 font-body text-base font-semibold text-primary">
                      <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-accent" />
                      {attribution}
                    </figcaption>
                  </figure>

                  {testimony.story?.trim() && (
                    <Expandable
                      className="mt-8 max-w-2xl"
                      label="Read the full story"
                      srLabel={testimony.title}
                    >
                      <Paragraphs text={testimony.story} />
                    </Expandable>
                  )}
                </Reveal>
              </article>
            </li>
          )
        })}
      </ol>
    </section>
  )
}