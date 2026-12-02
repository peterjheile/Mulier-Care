import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { connection } from 'next/server'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'

import type {
  Event,
  EventListingsBlock as EventListingsProps,
} from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

import {
  formatEventDate,
  formatEventDateBadge,
  formatEventTime,
} from '@/utilities/formatEvents'

type CardProps = {
  event: Event
  featured?: boolean
}

function EventCard({ event, featured = false }: CardProps) {
  const image =
    event.image && typeof event.image === 'object' && event.image.url
      ? event.image
      : null

  const badge = formatEventDateBadge(event.startsAt)

  return (
    <Link
      href={`/events/${encodeURIComponent(event.slug!)}`}
      className={cn(
        'group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card',
        'transition-[translate,box-shadow,border-color] duration-300 ease-out-expo',
        'motion-safe:hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        'motion-reduce:transition-none',
        featured && 'lg:grid lg:grid-cols-[1.1fr_1fr]',
      )}
    >
      {/* Image */}
      <div
        className={cn(
          'relative overflow-hidden bg-tint',
          featured
            ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]'
            : 'aspect-[16/10]',
        )}
      >
        {image?.url ? (
          <Image
            src={image.url}
            alt={image.alt || event.title}
            fill
            sizes={
              featured
                ? '(min-width: 1280px) 640px, (min-width: 1024px) 55vw, 100vw'
                : '(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
            }
            style={{
              objectPosition: `${image.focalX ?? 50}% ${image.focalY ?? 50}%`,
            }}
            className="object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="spotlight-glow absolute inset-0 flex items-center justify-center">
            <CalendarDays
              aria-hidden="true"
              className="size-20 text-primary/20"
              strokeWidth={1}
            />
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-scrim/25 to-transparent"
        />

        {/* Date badge */}
        <div className="absolute top-4 left-4 flex size-[4.5rem] flex-col items-center justify-center overflow-hidden rounded-2xl bg-white text-primary shadow-card sm:top-5 sm:left-5 sm:size-20">
          <span className="w-full bg-primary py-0.5 text-center font-body text-[0.7rem] font-bold tracking-widest text-accent uppercase">
            {badge.month}
          </span>
          <span className="flex flex-1 items-center font-heading text-3xl leading-none sm:text-4xl">
            {badge.day}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={cn(
          'flex flex-1 flex-col p-6 sm:p-8',
          featured && 'lg:justify-center lg:p-12',
        )}
      >
        {featured && (
          <p className="eyebrow-editorial mb-5">Next on the calendar</p>
        )}

        <h3
          className={cn(
            'break-words font-heading leading-[1.1] tracking-tight text-balance text-primary',
            featured
              ? 'text-3xl sm:text-4xl lg:text-5xl'
              : 'text-2xl sm:text-3xl',
          )}
        >
          {event.title}
        </h3>

        <div className="mt-5 flex flex-col gap-3 font-body text-sm leading-relaxed text-ink-muted">
          <span className="flex min-w-0 items-start gap-2.5">
            <CalendarDays
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-primary"
            />
            <time dateTime={event.startsAt}>
              {formatEventDate(event.startsAt)} ·{' '}
              {formatEventTime(event.startsAt)}
            </time>
          </span>

          {event.locationName?.trim() && (
            <span className="flex min-w-0 items-start gap-2.5">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              <span className="min-w-0 break-words">{event.locationName}</span>
            </span>
          )}
        </div>

        {event.summary?.trim() && (
          <p
            className={cn(
              'mt-5 break-words whitespace-pre-line font-body text-base leading-relaxed text-ink-muted',
              featured ? 'line-clamp-4 sm:text-lg' : 'line-clamp-3',
            )}
          >
            {event.summary}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <span className="font-body text-sm font-semibold text-primary">
            Explore event
          </span>

          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-full bg-primary text-accent transition-transform duration-300 ease-out-expo motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
          >
            <ArrowRight className="size-5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export async function EventListingsBlock({
  eyebrow,
  title,
  description,
  limit,
}: EventListingsProps) {
  await connection()

  const payload = await getPayload({ config: configPromise })
  const requestedLimit =
    typeof limit === 'number' && Number.isFinite(limit) ? Math.floor(limit) : 6
  const safeLimit = Math.max(1, Math.min(24, requestedLimit))

  const result = await payload.find({
    collection: 'events',
    overrideAccess: false,
    draft: false,
    depth: 1,
    limit: safeLimit,
    sort: 'startsAt',
    where: {
      and: [
        { _status: { equals: 'published' } },
        { eventStatus: { equals: 'scheduled' } },
        { endsAt: { greater_than: new Date().toISOString() } },
      ],
    },
  })

  const events = result.docs.filter((event) => Boolean(event.slug))
  const [featured, ...remaining] = events

  return (
    <section
      aria-label={title?.trim() || 'Upcoming events'}
      className="py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        {(eyebrow || title || description) && (
          <Reveal className="mb-10 max-w-3xl lg:mb-14">
            {eyebrow && <p className="eyebrow-editorial mb-5">{eyebrow}</p>}

            {title && (
              <h2 className="font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-5 max-w-2xl whitespace-pre-line font-body text-base leading-relaxed text-pretty text-ink-muted sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>
        )}

        {featured ? (
          <div className="space-y-6 lg:space-y-8">
            <Reveal>
              <EventCard event={featured} featured />
            </Reveal>

            {remaining.length > 0 && (
              <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {remaining.map((event, index) => (
                  <Reveal
                    key={event.id}
                    delay={(index % 3) * 0.1}
                    className="h-full"
                  >
                    <EventCard event={event} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-2xl border border-dashed border-line bg-tint px-6 py-16 text-center">
              <CalendarDays
                aria-hidden="true"
                className="mx-auto mb-5 size-10 text-primary/60"
                strokeWidth={1.5}
              />

              <h3 className="font-heading text-2xl text-primary sm:text-3xl">
                More moments together are on the way.
              </h3>

              <p className="mx-auto mt-3 max-w-lg font-body leading-relaxed text-ink-muted">
                There are no upcoming events listed right now. Check back soon
                for our next gathering.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
