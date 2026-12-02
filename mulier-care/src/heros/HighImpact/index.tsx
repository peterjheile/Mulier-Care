import Image from 'next/image'
import Link from 'next/link'

import type { Page } from '@/payload-types'
import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'

type HeroButton = NonNullable<Page['hero']['primaryButton']>

function getButtonHref(button?: HeroButton | null): string | null {
  if (!button?.label?.trim()) return null

  if (button.type === 'reference') {
    const page = button.reference?.value

    if (!page || typeof page !== 'object' || !page.slug) return null

    return page.slug === 'home' ? '/' : `/${encodeURIComponent(page.slug)}`
  }

  if (button.type === 'custom' && button.url?.trim()) {
    try {
      const url = new URL(button.url.trim())
      if (url.protocol === 'https:' || url.protocol === 'http:') {
        return url.href
      }
    } catch {
      // Hide an incomplete or invalid link while the hero is being edited.
    }
  }

  return null
}

export const HighImpactHero: React.FC<Page['hero']> = ({
  backgroundImage,
  logoImage,
  highImpactTitle,
  primaryButton,
  secondaryButton,
}) => {
  const background = typeof backgroundImage === 'object' ? backgroundImage : null
  const logo = typeof logoImage === 'object' ? logoImage : null
  const primaryHref = getButtonHref(primaryButton)
  const secondaryHref = getButtonHref(secondaryButton)

  return (
    <section className="relative isolate flex min-h-[clamp(36rem,90svh,56rem)] items-center justify-center overflow-hidden bg-surface-dark px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      {/* Background photo: slow settle-in zoom (transform only, no layout cost) */}
      {background?.url && (
        <div className="animate-hero-zoom absolute inset-0 -z-10 will-change-transform">
          <Image
            src={background.url}
            alt={background.alt || ''}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              objectPosition: `${background.focalX ?? 50}% ${background.focalY ?? 50}%`,
            }}
          />
        </div>
      )}

      {/* Scrims: darken center for legibility, top for navigation */}
      <div aria-hidden="true" className="scrim-center pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="scrim-top pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
        {logo?.url && (
          <div className="reveal relative mb-5 size-28 shrink-0 sm:size-36 lg:mb-6 lg:size-48">
            <Image
              src={logo.url}
              alt={logo.alt || 'Mulier Care'}
              fill
              priority
              sizes="(min-width: 1024px) 192px, (min-width: 640px) 144px, 112px"
              className="object-contain"
            />
          </div>
        )}

        {highImpactTitle && (
          <div className="reveal reveal-1 w-full">
            <RichText
              data={highImpactTitle}
              variant="heroTitle"
              className="m-0 mx-auto max-w-5xl font-heading text-4xl leading-[1.05] font-bold tracking-[-0.025em] text-balance text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            />
          </div>
        )}

        {(primaryHref || secondaryHref) && (
          <div className="reveal reveal-2 mt-8 flex w-full max-w-xs flex-col items-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
            {primaryHref && primaryButton && (
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link
                  href={primaryHref}
                  target={primaryButton.newTab ? '_blank' : undefined}
                  rel={primaryButton.newTab ? 'noopener noreferrer' : undefined}
                >
                  {primaryButton.label}
                  {primaryButton.newTab && <span className="sr-only"> (opens in a new tab)</span>}
                </Link>
              </Button>
            )}
            {secondaryHref && secondaryButton && (
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                <Link
                  href={secondaryHref}
                  target={secondaryButton.newTab ? '_blank' : undefined}
                  rel={secondaryButton.newTab ? 'noopener noreferrer' : undefined}
                >
                  {secondaryButton.label}
                  {secondaryButton.newTab && <span className="sr-only"> (opens in a new tab)</span>}
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
