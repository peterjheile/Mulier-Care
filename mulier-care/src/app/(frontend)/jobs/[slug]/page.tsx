import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock3, MapPin } from 'lucide-react'

import RichText from '@/components/RichText'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { FormBlock } from '@/blocks/Form/Component'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
}

const getJob = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'jobs',
    overrideAccess: false,
    draft: false,
    depth: 0,
    limit: 1,
    pagination: false,
    where: {
      and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }],
    },
  })

  return result.docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const job = await getJob(slug)

  return {
    title: job ? `${job.title} | Mulier Care` : 'Opportunity not found',
    description: job?.summary,
    robots: job?.isOpen ? undefined : { index: false, follow: true },
  }
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params
  const job = await getJob(slug)

  if (!job) notFound()

  const payload = await getPayload({ config: configPromise })

  const formID =
    typeof job.applicationForm === 'object' ? job.applicationForm?.id : job.applicationForm

  const formResult =
    job.isOpen && formID != null
      ? await payload.find({
          collection: 'forms',
          overrideAccess: false,
          depth: 0,
          limit: 1,
          pagination: false,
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

  const applicationForm = formResult?.docs[0]
  const canApply = job.isOpen && Boolean(applicationForm)

  const emailHref = job.applicationEmail
    ? `mailto:${job.applicationEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`
    : null

  return (
    <article className="pb-20 lg:pb-28">
      {/* Header */}
      <header className="border-b border-line bg-linear-to-b from-tint to-white pt-36 pb-12 sm:pt-40 lg:pt-44 lg:pb-16">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <Link
            href="/join-us"
            className="group mb-8 inline-flex min-h-11 items-center gap-2 font-body text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary lg:mb-10"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-1.5 motion-reduce:transition-none"
            />
            All opportunities
          </Link>

          <Reveal>
            <p className="eyebrow-editorial mb-5">
              {job.opportunityType === 'paid' ? 'Join our team' : 'Share your time and talents'}
            </p>

            <h1 className="max-w-4xl font-heading text-4xl leading-[1.05] tracking-tight text-balance break-words text-primary sm:text-5xl lg:text-6xl xl:text-7xl">
              {job.title}
            </h1>

            <div className="mt-6 flex flex-wrap gap-2 font-body text-sm">
              <span className="inline-flex items-center rounded-full bg-primary px-4 py-1.5 font-semibold text-accent">
                {job.opportunityType === 'paid' ? 'Paid position' : 'Volunteer'}
              </span>
              {!job.isOpen && (
                <span className="inline-flex items-center rounded-full border border-line bg-white px-4 py-1.5 font-semibold text-ink-muted">
                  Closed
                </span>
              )}
              {job.commitment && (
                <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-ink-muted">
                  <Clock3 aria-hidden="true" className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0 break-words">{job.commitment}</span>
                </span>
              )}
              {job.location && (
                <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-ink-muted">
                  <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0 break-words">{job.location}</span>
                </span>
              )}
            </div>

            <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-pretty text-ink-muted sm:text-lg lg:text-xl">
              {job.summary}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Details + sticky action card */}
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:px-12 lg:py-16">
        <Reveal className="min-w-0">
          <section aria-label="Opportunity details" className="max-w-3xl">
            <RichText data={job.description} className="rich-content" />
          </section>
        </Reveal>

        <Reveal delay={0.12} className="min-w-0 lg:sticky lg:top-36 lg:self-start">
          <aside className="h-fit w-full min-w-0 rounded-3xl border border-line bg-tint p-6 shadow-card sm:p-7">
            <h2 className="font-heading text-2xl leading-tight text-primary sm:text-3xl">
              {job.isOpen ? 'Take the next step.' : 'This opening is closed.'}
            </h2>

            <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
              {job.isOpen
                ? 'Tell us about yourself and what you would bring to this role.'
                : 'Explore our other opportunities to find another way to get involved.'}
            </p>

            <Button
              asChild
              className="mt-6 h-auto min-h-12 w-full min-w-0 max-w-full px-4 py-3 text-center leading-snug whitespace-normal"
            >
              <a href={canApply ? '#apply' : '/jobs'}>
                <span className="min-w-0 break-words whitespace-normal">
                  {canApply ? 'Start your application' : 'Explore opportunities'}
                </span>
              </a>
            </Button>

            {job.isOpen && emailHref && (
              <a
                href={emailHref}
                className="mt-3 block min-h-11 py-3 text-center font-body text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
              >
                Apply by email
              </a>
            )}
          </aside>
        </Reveal>
      </div>

      {/* Application form */}
      {canApply && applicationForm && (
        <section
          id="apply"
          className="scroll-mt-36 border-t border-line bg-linear-to-b from-tint to-white px-6 py-14 lg:scroll-mt-44 lg:px-12 lg:py-20"
        >
          <Reveal className="mx-auto max-w-3xl">
            <p className="eyebrow-editorial mb-5">Your next step</p>

            <h2 className="font-heading text-4xl leading-[1.05] tracking-tight text-primary sm:text-5xl">
              Apply for this opportunity.
            </h2>

            <p className="mt-4 mb-8 font-body text-base leading-relaxed text-ink-muted sm:text-lg">
              You’re applying for <strong className="font-semibold text-ink">{job.title}</strong>.
              Complete the form below to introduce yourself.
            </p>

            <FormBlock enableIntro={false} form={applicationForm} jobID={job.id} />
          </Reveal>
        </section>
      )}

      {job.isOpen && !applicationForm && (
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <p className="mx-auto max-w-3xl rounded-3xl border border-dashed border-line bg-tint px-6 py-8 text-center font-body leading-relaxed text-ink-muted">
            The online application is currently unavailable.
            {job.applicationEmail
              ? ' Please use the email application link above.'
              : ' Please check back soon.'}
          </p>
        </div>
      )}
    </article>
  )
}