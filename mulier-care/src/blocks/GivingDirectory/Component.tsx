'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Gift, Heart, Plus } from 'lucide-react'

import type { GivingDirectoryBlock as Props } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { StaggerList } from '@/blocks/TestimonyGrid/StaggerList'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

type GivingOption = NonNullable<Props['monetary']>[number]
type Category = 'money' | 'goods'

const priorityRank = { priority: 0, standard: 1 } as const

function getPriority(priority?: string | null): keyof typeof priorityRank {
  // Treat any previously saved urgent items as high priority too.
  return priority === 'priority' || priority === 'urgent' ? 'priority' : 'standard'
}

function getAction(option: GivingOption) {
  const label = option.linkLabel?.trim()
  if (!label) return null

  if (option.linkType === 'page') {
    const page = option.page
    if (!page || typeof page !== 'object' || !page.slug) return null
    return {
      label,
      href: page.slug === 'home' ? '/' : `/${encodeURIComponent(page.slug)}`,
      external: false,
    }
  }

  if (option.linkType === 'external' && option.url) {
    try {
      const url = new URL(option.url)
      if (url.protocol === 'https:') return { label, href: url.href, external: true }
    } catch {
      // An incomplete draft link should not hide the giving method.
    }
  }

  return null
}

function PriorityBadge({ priority }: Pick<GivingOption, 'priority'>) {
  if (getPriority(priority) !== 'priority') return null

  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-body text-xs font-semibold',
        'bg-accent text-accent-ink',
      )}
    >
      <span className="relative flex size-1.5" aria-hidden="true">
        <span className="relative size-1.5 rounded-full bg-current" />
      </span>
      High priority
    </span>
  )
}

function GivingCard({ option, category }: { option: GivingOption; category: Category }) {
  const action = getAction(option)
  const [open, setOpen] = useState(false)
  const panelID = useId()

  const steps = (option.steps ?? []).filter((step) => step?.instruction?.trim())
  const note = option.note?.trim()
  const hasInstructions = steps.length > 0 || Boolean(note)

  const level = getPriority(option.priority) === 'priority' ? 'priority' : null
  const Icon = category === 'money' ? Heart : Gift

  const card = (
    <article
      className={cn(
        'flex h-full min-w-0 flex-col bg-white p-6 sm:p-7',
        level ? 'rounded-[calc(1.5rem-2px)]' : 'rounded-3xl border border-line shadow-card',
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 ease-out-expo group-hover/card:-rotate-6 group-hover/card:scale-110 motion-reduce:transition-none motion-reduce:transform-none',
            level ? 'bg-primary text-accent' : 'bg-tint text-primary',
          )}
        >
          <Icon className="size-6" strokeWidth={1.6} />
        </span>

        <PriorityBadge priority={option.priority} />
      </div>

      <h3 className="font-heading text-2xl leading-[1.1] tracking-tight break-words text-primary sm:text-3xl">
        {option.title}
      </h3>

      {option.impact && (
        <p className="mt-3 font-body text-base leading-relaxed break-words whitespace-pre-line text-ink-muted">
          {option.impact}
        </p>
      )}

      <div className="mt-auto pt-7">
        {action && (
          <Button asChild className="w-full whitespace-normal sm:w-auto">
            <Link
              href={action.href}
              {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="min-w-0 break-words">{action.label}</span>
              {action.external ? (
                <>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  <span className="sr-only">(opens in a new tab)</span>
                </>
              ) : (
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              )}
            </Link>
          </Button>
        )}

        {hasInstructions && (
          <div className={cn('border-t border-line', action && 'mt-6')}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelID}
              onClick={() => setOpen((value) => !value)}
              className="group flex min-h-14 w-full items-center justify-between gap-4 rounded-sm py-4 text-left font-body text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span>
                {category === 'money' ? 'How to give' : 'Donation & drop-off details'}
                <span className="sr-only">: {option.title}</span>
              </span>
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-tint transition-colors duration-300 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-accent motion-reduce:transition-none"
              >
                <Plus className="size-4 transition-transform duration-300 ease-out-expo group-aria-expanded:rotate-45 motion-reduce:transition-none" />
              </span>
            </button>

            <div
              id={panelID}
              inert={!open}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-out-expo motion-reduce:transition-none',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="pb-2">
                  {steps.length > 0 && (
                    <ol role="list" className="m-0 list-none space-y-4 p-0">
                      {steps.map((step, index) => (
                        <li
                          key={step.id ?? index}
                          className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="flex size-7 items-center justify-center rounded-full bg-primary font-body text-xs font-semibold text-accent"
                          >
                            {index + 1}
                          </span>
                          <span className="pt-0.5 font-body text-sm leading-relaxed break-words whitespace-pre-line text-ink-muted">
                            {step.instruction}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {note && (
                    <p
                      className={cn(
                        'rounded-r-lg border-l-2 border-accent bg-accent/10 px-4 py-3 font-body text-sm leading-relaxed break-words whitespace-pre-line text-ink-muted',
                        steps.length > 0 && 'mt-5',
                      )}
                    >
                      <strong className="font-semibold text-ink">Good to know: </strong>
                      {note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  )

  return (
    <div
      className={cn(
        'group/card h-full transition-[translate] duration-300 ease-out-expo hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none',
        level && 'glow-border',
      )}
      data-level={level ?? undefined}
    >
      {card}
    </div>
  )
}

function GivingCategory({
  id,
  category,
  title,
  intro,
  options,
}: {
  id: string
  category: Category
  title: string
  intro?: string | null
  options: GivingOption[]
}) {
  if (options.length === 0) return null

  // Highest need first; equal priorities keep the order set in the CMS.
  const sorted = options
    .map((option, index) => ({ option, index }))
    .sort(
      (a, b) =>
        priorityRank[getPriority(a.option.priority)] - priorityRank[getPriority(b.option.priority)] ||
        a.index - b.index,
    )
    .map(({ option }) => option)

  const columns =
    sorted.length === 1
      ? 'max-w-xl grid-cols-1'
      : sorted.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-36">
      <Reveal className="mb-8 max-w-3xl lg:mb-10">
        <p className="eyebrow-editorial mb-5">
          {category === 'money' ? 'Monetary donations' : 'In-kind donations'}
        </p>
        <h2
          id={`${id}-title`}
          className="font-heading text-4xl leading-[1.05] tracking-tight text-balance break-words text-primary sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-5 max-w-2xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
            {intro}
          </p>
        )}
      </Reveal>

      {/* Cards appear one at a time as they scroll into view */}
      <StaggerList className={cn('m-0 grid list-none items-start gap-5 p-0 lg:gap-6', columns)}>
        {sorted.map((option, index) => (
          <li
            key={option.id ?? index}
            className="h-full min-w-0 translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-out-expo data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
          >
            <GivingCard option={option} category={category} />
          </li>
        ))}
      </StaggerList>
    </section>
  )
}

export function GivingDirectoryBlock({
  moneyTitle,
  moneyIntro,
  monetary,
  goodsTitle,
  goodsIntro,
  goods,
}: Props) {
  const id = useId()
  const moneyID = `${id}-financial`
  const goodsID = `${id}-supplies`

  const methods = (monetary ?? []).filter((row) => row?.title?.trim())
  const items = (goods ?? []).filter((row) => row?.title?.trim())

  if (methods.length === 0 && items.length === 0) return null

  const jumpClass =
    'group inline-flex min-h-12 items-center gap-3 rounded-full border border-line bg-white px-5 py-2.5 font-body text-sm font-semibold text-primary transition-[translate,background-color,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-primary/30 hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:transform-none'

  const jumpArrow =
    'size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5 motion-reduce:transition-none'

  return (
    <section
      aria-label="Ways to give"
      className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-16"
    >
      {methods.length > 0 && items.length > 0 && (
        <Reveal>
          <nav aria-label="Jump to a giving section" className="mb-12 flex flex-wrap gap-3 lg:mb-16">
            <a href={`#${moneyID}`} className={jumpClass}>
              Monetary donations
              <ArrowDown aria-hidden="true" className={jumpArrow} />
            </a>
            <a href={`#${goodsID}`} className={jumpClass}>
              In-kind donations
              <ArrowDown aria-hidden="true" className={jumpArrow} />
            </a>
          </nav>
        </Reveal>
      )}

      <div className="space-y-20 lg:space-y-28">
        {methods.length > 0 && (
          <GivingCategory
            id={moneyID}
            category="money"
            title={moneyTitle || 'Give financially'}
            intro={moneyIntro}
            options={methods}
          />
        )}

        {items.length > 0 && (
          <GivingCategory
            id={goodsID}
            category="goods"
            title={goodsTitle || 'Give supplies'}
            intro={goodsIntro}
            options={items}
          />
        )}
      </div>
    </section>
  )
}