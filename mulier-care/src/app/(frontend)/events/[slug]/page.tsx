import type { Metadata } from 'next'

import { cache } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, CalendarDays, Clock3, MapPin } from 'lucide-react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { FormBlock } from '@/blocks/Form/Component'

import {
  canRegisterForEvent,
  formatEventDate,
  formatEventTime,
  hasEventEnded,
} from '@/utilities/formatEvents'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{
    slug: string
  }>
}

const getEvent = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'events',
    overrideAccess: false,
    draft: false,
    depth: 1,
    limit: 1,
    where: {
      and: [
        { slug: { equals: slug } },
        { _status: { equals: 'published' } },
      ],
    },
  })

  return result.docs[0] ?? null
})

export async function generateMetadata({
  params,
}: Args): Promise<Metadata> {
  const { slug } = await params
  const event = await getEvent(slug)

  if (!event) {
    return { title: 'Event not found | Mulier Care' }
  }

  return {
    title: `${event.title} | Mulier Care`,
    description: event.summary,
  }
}

export default async function EventPage({ params }: Args) {
  const { slug } = await params
  const event = await getEvent(slug)

  if (!event) notFound()

  const now = Date.now()
  const ended = hasEventEnded(event, now)
  const cancelled = event.eventStatus === 'cancelled'
  const registrationAllowed = canRegisterForEvent(event, now)

  const image =
    event.image && typeof event.image === 'object' && event.image.url
      ? event.image
      : null

  const formID =
    event.registrationForm && typeof event.registrationForm === 'object'
      ? event.registrationForm.id
      : event.registrationForm

  const payload = await getPayload({ config: configPromise })

  const forms =
    registrationAllowed && formID != null
      ? await payload.find({
          collection: 'forms',
          overrideAccess: false,
          depth: 0,
          limit: 1,
          where: {
            id: { equals: formID },
          },
          select: {
            title: true,
            fields: true,
            submitButtonLabel: true,
            confirmationType: true,
            confirmationMessage: true,
            redirect: true,
          },
        })
      : null

  const form = forms?.docs[0] ?? null

  const registrationMessage = cancelled
    ? 'This event has been cancelled.'
    : ended
      ? 'This event has ended.'
      : formID == null
        ? 'No online registration form is available for this event.'
        : !registrationAllowed
          ? 'Online registration is closed.'
          : !form
            ? 'Online registration is currently unavailable.'
            : null

  return (
    <article className="pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 rounded font-body text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All events
        </Link>

        <header className="mt-10 max-w-4xl">
          <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Mulier Care Events
          </p>

          <h1 className="font-heading text-5xl leading-[1.05] text-primary sm:text-6xl lg:text-7xl">
            {event.title}
          </h1>

          <p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-slate-600 sm:text-xl">
            {event.summary}
          </p>

          {(cancelled || ended) && (
            <p className="mt-6 inline-flex rounded-full border border-primary/15 bg-primary/5 px-4 py-2 font-body text-sm font-semibold text-primary">
              {cancelled ? 'Event cancelled' : 'Past event'}
            </p>
          )}
        </header>

        {image?.url && (
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl bg-primary/5 sm:aspect-[16/8] lg:mt-14">
            <Image
              src={image.url}
              alt={image.alt || event.title}
              fill
              sizes="(min-width: 1280px) 1184px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <section aria-labelledby="event-about">
            <h2
              id="event-about"
              className="mb-6 font-heading text-3xl text-primary sm:text-4xl"
            >
              About the event
            </h2>

            {event.description?.root && (
              <RichText
                data={event.description}
                className="font-body leading-relaxed text-slate-700 [&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:text-primary [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-2xl [&_h3]:text-primary [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_a]:text-primary [&_a]:underline"
              />
            )}
          </section>

          <aside className="rounded-3xl border border-primary/10 bg-primary/[0.03] p-7 sm:p-8">
            <h2 className="font-heading text-3xl text-primary">
              At a glance
            </h2>

            <dl className="mt-7 space-y-6 font-body">
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <CalendarDays aria-hidden="true" className="size-4" />
                  Starts
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  <time dateTime={event.startsAt}>
                    {formatEventDate(event.startsAt)}
                    <br />
                    {formatEventTime(event.startsAt)}
                  </time>
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Clock3 aria-hidden="true" className="size-4" />
                  Ends
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  <time dateTime={event.endsAt}>
                    {formatEventDate(event.endsAt)}
                    <br />
                    {formatEventTime(event.endsAt)}
                  </time>
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <MapPin aria-hidden="true" className="size-4" />
                  Location
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">
                    {event.locationName}
                  </span>

                  {event.address && (
                    <span className="mt-1 block whitespace-pre-line">
                      {event.address}
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            {form ? (
              <>
                <Button asChild size="lg" className="mt-8 w-full">
                  <a href="#register">Register for this event</a>
                </Button>

                <p className="mt-3 text-center font-body text-xs leading-relaxed text-slate-600">
                  Registration closes{' '}
                  {formatEventDate(
                    event.registrationClosesAt || event.startsAt,
                  )}{' '}
                  at{' '}
                  {formatEventTime(
                    event.registrationClosesAt || event.startsAt,
                  )}
                  .
                </p>
              </>
            ) : (
              <p className="mt-8 border-t border-primary/10 pt-6 font-body text-sm leading-relaxed text-slate-600">
                {registrationMessage}
              </p>
            )}
          </aside>
        </div>

        {form && (
          <section
            id="register"
            aria-labelledby="registration-title"
            className="mt-20 scroll-mt-32 border-t border-primary/10 pt-14 lg:mt-28 lg:pt-20"
          >
            <div className="mx-auto mb-9 max-w-3xl">
              <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Join us
              </p>

              <h2
                id="registration-title"
                className="font-heading text-4xl text-primary sm:text-5xl"
              >
                Be part of something meaningful.
              </h2>

              <p className="mt-4 font-body text-lg leading-relaxed text-slate-600">
                Complete the form below to register for {event.title}.
              </p>
            </div>

            <FormBlock
              form={form}
              enableIntro={false}
              eventID={event.id}
            />
          </section>
        )}
      </div>
    </article>
  )
}