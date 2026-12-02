import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import type { GiftImpactBlock as Props } from '@/payload-types'
import { Button } from '@/components/ui/button'
import { StaggerList } from '@/blocks/TestimonyGrid/StaggerList'
import { Reveal } from '@/components/Reveal'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

type GiftOption = NonNullable<Props['giftOptions']>[number]

type ResolvedLink = { href: string; external: boolean; newTab: boolean }

/** Turns an option's link group into a safe href, or null when it is incomplete. */
function resolveLink(
  link: GiftOption['link'] | Props['buttonLink'] | null | undefined,
): ResolvedLink | null {
  if (!link) return null
  const newTab = Boolean(link.newTab)

  if (link.type === 'reference') {
    const page = link.reference?.value
    if (!page || typeof page !== 'object' || !page.slug) return null

    return {
      href: page.slug === 'home' ? '/' : `/${encodeURIComponent(page.slug)}`,
      external: false,
      newTab,
    }
  }

  if (link.type === 'custom' && link.url) {
    try {
      const url = new URL(link.url.trim())
      if (url.protocol === 'https:' || url.protocol === 'http:') {
        return { href: url.href, external: true, newTab }
      }
    } catch {
      // Incomplete draft URLs are skipped instead of rendering a broken link.
    }
  }

  return null
}

export function GiftImpactBlock({
  eyebrow,
  title,
  description,
  giftOptions,
  buttonLabel,
  buttonLink,
  note,
}: Props) {
  const options = (giftOptions ?? []).flatMap((option, index) => {
    if (typeof option?.amount !== 'number' || !Number.isFinite(option.amount) || option.amount <= 0) {
      return []
    }
    if (!option.title?.trim()) return []

    return [
      {
        id: option.id ?? String(index),
        amount: option.amount,
        title: option.title.trim(),
        description: option.description?.trim() || null,
        link: resolveLink(option.link),
      },
    ]
  })

  if (!title?.trim() || options.length === 0) return null

  const ctaLabel = buttonLabel?.trim()
  const cta = ctaLabel ? resolveLink(buttonLink) : null

  return (
    <section
      aria-label={title}
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* Heading column: stays in view beside the list on large screens */}
        <Reveal className="min-w-0 lg:sticky lg:top-40 lg:self-start">
          {eyebrow && <p className="eyebrow-editorial mb-5">{eyebrow}</p>}

          <h2 className="m-0 font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
            {title}
          </h2>

          {description && (
            <p className="mt-5 max-w-xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
              {description}
            </p>
          )}

          {cta && ctaLabel && (
            <Button asChild size="lg" className="group mt-8 w-full sm:w-auto">
              <Link
                href={cta.href}
                {...(cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {ctaLabel}
                {cta.newTab && <span className="sr-only">(opens in a new tab)</span>}
                {cta.external || cta.newTab ? (
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                ) : (
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                )}
              </Link>
            </Button>
          )}

          {note && (
            <p className="mt-8 max-w-xl border-l-2 border-accent pl-4 font-body text-sm leading-relaxed whitespace-pre-line text-ink-muted">
              {note}
            </p>
          )}
        </Reveal>

        {/* Cost list: each row appears one at a time */}
        <StaggerList step={120} className="m-0 min-w-0 list-none border-t border-line p-0">
          {options.map((option, index) => {
            const amount = currency.format(option.amount)

            return (
              <li
                key={option.id}
                className="group/row translate-y-6 border-b border-line opacity-0 transition-[opacity,translate] duration-700 ease-out-expo data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
              >
                <div className="grid gap-x-8 gap-y-3 py-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:py-8 lg:grid-cols-[10rem_minmax(0,1fr)_auto] lg:items-center">
                  {/* Amount, with a gold rule that draws in as the row appears */}
                  <div>
                    <p className="m-0 font-heading text-4xl leading-none tracking-tight text-primary tabular-nums sm:text-5xl">
                      {amount}
                    </p>
                    <span
                      aria-hidden="true"
                      style={{ '--d': `${200 + Math.min(index, 6) * 120}ms` } as CSSProperties}
                      className="mt-3 block h-0.5 w-10 origin-left scale-x-0 rounded-full bg-accent transition-[scale,width] delay-(--d) duration-700 ease-out-expo group-hover/row:w-16 group-hover/row:delay-0 group-data-[shown=true]/row:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="m-0 font-heading text-2xl leading-tight tracking-tight text-balance text-ink sm:text-[1.7rem]">
                      {option.title}
                    </h3>
                    {option.description && (
                      <p className="mt-2 font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted">
                        {option.description}
                      </p>
                    )}
                  </div>

                  {option.link && (
                    <Link
                      href={option.link.href}
                      {...(option.link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group/link inline-flex min-h-11 w-fit items-center gap-2.5 rounded-full font-body text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:col-start-2 lg:col-start-auto lg:justify-self-end"
                    >
                      Give {amount}
                      <span className="sr-only">
                        : {option.title}
                        {option.link.newTab ? ' (opens in a new tab)' : ''}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex size-9 items-center justify-center rounded-full border border-line bg-tint transition-[background-color,border-color,color,translate] duration-300 ease-out-expo group-hover/link:translate-x-1 group-hover/link:border-primary group-hover/link:bg-primary group-hover/link:text-accent motion-reduce:transition-none motion-reduce:transform-none"
                      >
                        {option.link.external || option.link.newTab ? (
                          <ArrowUpRight className="size-4" />
                        ) : (
                          <ArrowRight className="size-4" />
                        )}
                      </span>
                    </Link>
                  )}
                </div>
              </li>
            )
          })}
        </StaggerList>
      </div>
    </section>
  )
}