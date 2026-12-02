import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import type { CallToActionBlock as Props } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

type LinkGroup = Props['primaryLink']

type ResolvedLink = {
  label: string
  href: string
  newTab: boolean
  external: boolean
}

/** Turns a CMS link group into a safe href, or null when it is incomplete. */
function resolveLink(link: LinkGroup | null | undefined): ResolvedLink | null {
  const label = link?.label?.trim()
  if (!link || !label) return null

  let href: string | null = null

  if (link.type === 'reference') {
    const page = link.reference?.value
    if (page && typeof page === 'object' && page.slug) {
      href = page.slug === 'home' ? '/' : `/${encodeURIComponent(page.slug)}`
    }
  } else if (link.type === 'custom') {
    const url = link.url?.trim()

    if (url?.startsWith('/') && !url.startsWith('//')) {
      href = url
    } else if (url) {
      try {
        const parsed = new URL(url)
        if (['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol)) href = parsed.href
      } catch {
        // Incomplete draft URLs are skipped instead of rendering a broken link.
      }
    }
  }

  if (!href) return null

  return {
    label,
    href,
    newTab: Boolean(link.newTab),
    external: /^https?:/i.test(href),
  }
}

function ActionLink({
  link,
  className,
  children,
}: {
  link: ResolvedLink
  className?: string
  children: React.ReactNode
}) {
  const newTab = link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const content = (
    <>
      {children}
      {link.newTab && <span className="sr-only">(opens in a new tab)</span>}
    </>
  )

  return link.external || !link.href.startsWith('/') ? (
    <a href={link.href} className={className} {...newTab}>
      {content}
    </a>
  ) : (
    <Link href={link.href} className={className} {...newTab}>
      {content}
    </Link>
  )
}

function ArrowIcon({ link }: { link: ResolvedLink }) {
  const Icon = link.newTab || link.external ? ArrowUpRight : ArrowRight

  return (
    <Icon
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Low impact: compact invitation band                                 */
/* ------------------------------------------------------------------ */

function LowImpact({
  eyebrow,
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow?: string | null
  title: string
  description?: string | null
  primary: ResolvedLink | null
  secondary: ResolvedLink | null
}) {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Reveal>
        <div className="group/cta relative isolate overflow-hidden rounded-3xl border border-line bg-tint p-6 shadow-card sm:p-8 lg:p-10">
          {/* Soft gold glow drifts in on hover */}
          <div
            aria-hidden="true"
            className="spotlight-glow pointer-events-none absolute inset-0 -z-10 opacity-50 transition-opacity duration-700 group-hover/cta:opacity-100 motion-reduce:transition-none"
          />

          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="min-w-0 max-w-2xl">
              {eyebrow && <p className="eyebrow-editorial mb-4">{eyebrow}</p>}

              <h2 className="m-0 font-heading text-3xl leading-[1.1] tracking-tight text-balance text-primary sm:text-4xl">
                {title}
              </h2>

              {description && (
                <p className="mt-3 font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
                  {description}
                </p>
              )}
            </div>

            {(primary || secondary) && (
              <div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6">
                {primary && (
                  <Button asChild size="lg" className="group w-full sm:w-auto">
                    <ActionLink link={primary}>
                      {primary.label}
                      <ArrowIcon link={primary} />
                    </ActionLink>
                  </Button>
                )}

                {secondary && (
                  <ActionLink
                    link={secondary}
                    className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-2 font-body text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-base"
                  >
                    {secondary.label}
                    <ArrowIcon link={secondary} />
                  </ActionLink>
                )}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* High impact: prominent purple panel, optional image                 */
/* ------------------------------------------------------------------ */

function HighImpact({
  eyebrow,
  title,
  description,
  image,
  primary,
  secondary,
}: {
  eyebrow?: string | null
  title: string
  description?: string | null
  image: { url: string; alt: string; focalX: number; focalY: number } | null
  primary: ResolvedLink | null
  secondary: ResolvedLink | null
}) {
  const hasImage = Boolean(image)

  const text = (
    <div
      className={cn(
        'relative min-w-0',
        hasImage ? 'p-7 sm:p-12 lg:p-16' : 'mx-auto max-w-3xl px-7 py-16 text-center sm:px-12 sm:py-20 lg:py-28',
      )}
    >
      {eyebrow && (
        <p className="mb-6 inline-flex items-center gap-3 font-body text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-accent" />
          {eyebrow}
          {!hasImage && <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-accent" />}
        </p>
      )}

      <h2 className="m-0 font-heading text-4xl leading-[1.05] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'mt-5 font-body text-base leading-relaxed whitespace-pre-line text-pretty text-white/85 sm:text-lg lg:text-xl',
            hasImage ? 'max-w-xl' : 'mx-auto max-w-2xl',
          )}
        >
          {description}
        </p>
      )}

      {(primary || secondary) && (
        <div
          className={cn(
            'mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:mt-10',
            !hasImage && 'sm:justify-center',
          )}
        >
          {primary && (
            <Button
              asChild
              size="lg"
              className="group w-full border-accent bg-accent text-primary sm:w-auto"
            >
              <ActionLink link={primary}>
                {primary.label}
                <ArrowIcon link={primary} />
              </ActionLink>
            </Button>
          )}

          {secondary && (
            <ActionLink
              link={secondary}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-2 font-body text-base font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
            >
              {secondary.label}
              <ArrowIcon link={secondary} />
            </ActionLink>
          )}
        </div>
      )}
    </div>
  )

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <Reveal>
        <div
          className={cn(
            'group/cta relative isolate overflow-hidden rounded-[2rem] bg-primary text-white shadow-card-hover',
            hasImage && 'grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-stretch',
          )}
        >
          <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0 -z-10" />

          {/* Large faint ring for depth */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full border-[3rem] border-white/5 transition-transform duration-[1.2s] ease-out-expo group-hover/cta:scale-110 motion-reduce:transition-none motion-reduce:transform-none"
          />

          {text}

          {image && (
            <div className="relative min-h-72 overflow-hidden sm:min-h-96 lg:min-h-full">
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/cta:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                style={{ objectPosition: `${image.focalX}% ${image.focalY}%` }}
              />

              {/* Blend the photo into the purple panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary via-primary/10 to-transparent lg:bg-linear-to-r lg:via-transparent"
              />
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function CallToActionBlock({
  impact,
  eyebrow,
  title,
  description,
  image,
  primaryLink,
  enableSecondaryLink,
  secondaryLink,
}: Props) {
  // Live preview may contain a newly added, incomplete block.
  if (!title?.trim()) return null

  const primary = resolveLink(primaryLink)
  const secondary = enableSecondaryLink ? resolveLink(secondaryLink) : null

  if (impact === 'high') {
    const media = image && typeof image === 'object' && image.url ? image : null

    return (
      <HighImpact
        eyebrow={eyebrow?.trim() || null}
        title={title}
        description={description?.trim() || null}
        primary={primary}
        secondary={secondary}
        image={
          media
            ? {
                url: media.url!,
                alt: media.alt || '',
                focalX: media.focalX ?? 50,
                focalY: media.focalY ?? 50,
              }
            : null
        }
      />
    )
  }

  return (
    <LowImpact
      eyebrow={eyebrow?.trim() || null}
      title={title}
      description={description?.trim() || null}
      primary={primary}
      secondary={secondary}
    />
  )
}