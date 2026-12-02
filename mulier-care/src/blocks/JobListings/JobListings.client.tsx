'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  BriefcaseBusiness,
  Clock3,
  HeartHandshake,
  MapPin,
} from 'lucide-react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import * as m from 'motion/react-m'

import { easeOutExpo } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import type { Job } from '@/payload-types'
import { cn } from '@/utilities/ui'

export type JobListing = Pick<
  Job,
  | 'id'
  | 'title'
  | 'slug'
  | 'opportunityType'
  | 'commitment'
  | 'location'
  | 'summary'
  | 'priority'
  | 'applicationEmail'
>

type Props = {
  jobs: JobListing[]
}

const filters = [
  { value: 'paid', label: 'Paid positions', icon: BriefcaseBusiness },
  { value: 'volunteer', label: 'Volunteer', icon: HeartHandshake },
] as const

const priorityOrder = { urgent: 0, high: 1, normal: 2 }

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
}

export function JobListingsClient({ jobs }: Props) {
  const [activeType, setActiveType] = useState<Job['opportunityType']>('paid')
  const resultsID = useId()

  const visibleJobs = jobs
    .filter((job) => job.opportunityType === activeType)
    .sort(
      (a, b) =>
        priorityOrder[a.priority ?? 'normal'] - priorityOrder[b.priority ?? 'normal'],
    )

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {/* Filter bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:mb-10">
          <div
            role="group"
            aria-label="Filter opportunities"
            className="relative grid w-full max-w-md grid-cols-2 rounded-full border border-line bg-tint p-1.5"
          >
            {/* Sliding indicator (transform only) */}
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-primary shadow-button-hover',
                'transition-transform duration-300 ease-out-expo motion-reduce:transition-none',
                activeType === 'volunteer' && 'translate-x-full',
              )}
            />

            {filters.map(({ value, label, icon: Icon }) => {
              const selected = activeType === value
              const count = jobs.filter((job) => job.opportunityType === value).length

              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  aria-controls={resultsID}
                  onClick={() => setActiveType(value)}
                  className={cn(
                    'relative z-10 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 font-body text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:px-4',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                    selected ? 'text-accent' : 'text-ink-muted hover:text-primary',
                  )}
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  <span className="truncate">{label}</span>
                  <span className="text-xs tabular-nums opacity-70">{count}</span>
                </button>
              )
            })}
          </div>

          <p role="status" className="font-body text-sm text-ink-muted">
            {visibleJobs.length}{' '}
            {visibleJobs.length === 1 ? 'opportunity' : 'opportunities'} available
          </p>
        </div>

        <div id={resultsID}>
          {visibleJobs.length === 0 ? (
            <m.div
              key={`${activeType}-empty`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              className="rounded-3xl border border-dashed border-line bg-tint px-6 py-16 text-center"
            >
              <HeartHandshake aria-hidden="true" className="mx-auto mb-5 size-10 text-primary/60" />
              <h3 className="font-heading text-2xl text-primary sm:text-3xl">
                No {activeType === 'paid' ? 'paid positions' : 'volunteer openings'} right now.
              </h3>
              <p className="mx-auto mt-3 max-w-md font-body leading-relaxed text-ink-muted">
                Please check back soon, or explore the other category.
              </p>
            </m.div>
          ) : (
            <m.ul
              key={activeType}
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              className="m-0 grid list-none gap-5 p-0 lg:grid-cols-2 lg:gap-6"
            >
              {visibleJobs.map((job) => {
                const href = `/jobs/${encodeURIComponent(job.slug ?? '')}`
                const urgent = job.priority === 'urgent'
                const highNeed = job.priority === 'high'

                return (
                  <m.li key={job.id} variants={itemVariants} className="min-w-0">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:transform-none sm:p-8">
                      {urgent && (
                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-accent" />
                      )}

                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-body text-sm font-semibold text-primary">
                          {job.opportunityType === 'paid' ? 'Paid opportunity' : 'Volunteer opportunity'}
                        </span>

                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-body text-xs font-semibold',
                            urgent
                              ? 'bg-accent text-primary'
                              : highNeed
                                ? 'bg-primary/10 text-primary'
                                : 'border border-line bg-white text-ink-muted',
                          )}
                        >
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                          {urgent ? 'Urgent' : highNeed ? 'High need' : 'Open'}
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl leading-tight tracking-tight text-ink sm:text-3xl">
                        <Link
                          href={href}
                          className="transition-colors group-hover:text-primary after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        >
                          {job.title}
                        </Link>
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-2 font-body text-sm text-ink-muted">
                        <span className="inline-flex items-center gap-2 rounded-full bg-tint px-3 py-1.5">
                          <Clock3 aria-hidden="true" className="size-4 shrink-0 text-primary" />
                          {job.commitment}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full bg-tint px-3 py-1.5">
                          <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
                          {job.location}
                        </span>
                      </div>

                      <p className="mt-5 mb-8 line-clamp-3 font-body leading-relaxed text-ink-muted">
                        {job.summary}
                      </p>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                        <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary">
                          View details
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5 motion-reduce:transition-none"
                          />
                        </span>

                        <Button asChild className="relative z-10">
                          <Link href={`${href}#apply`} aria-label={`Apply for ${job.title}`}>
                            Apply now
                          </Link>
                        </Button>
                      </div>

                      {job.applicationEmail && (
                        <a
                          href={`mailto:${job.applicationEmail}?subject=${encodeURIComponent(
                            `Application: ${job.title}`,
                          )}`}
                          className="relative z-10 mt-3 w-fit py-2 font-body text-xs text-ink-muted underline underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          Prefer to apply by email?
                        </a>
                      )}
                    </article>
                  </m.li>
                )
              })}
            </m.ul>
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}