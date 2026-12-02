import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

import type { Page } from '@/payload-types'
import { Button } from '@/components/ui/button'

export const LowImpactHero: React.FC<Page['hero']> = ({
  backgroundImage,
  title,
  subtitle,
  enableCTA,
  cta,
}) => {
  const background = typeof backgroundImage === 'object' ? backgroundImage : null

  const ctaPage = cta?.page
  const ctaLabel = cta?.label?.trim()
  const ctaHref =
    enableCTA && ctaPage && typeof ctaPage === 'object' && ctaPage.slug
      ? ctaPage.slug === 'home'
        ? '/'
        : `/${encodeURIComponent(ctaPage.slug)}`
      : null

  return (
    <section className="relative isolate flex min-h-[clamp(22rem,55svh,36rem)] items-end overflow-hidden bg-surface-dark px-5 pt-28 pb-12 text-white sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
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

      <div aria-hidden="true" className="scrim-bottom pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="scrim-top pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start text-left">
        <span
          aria-hidden="true"
          className="animate-draw-line mb-6 block h-1 w-16 origin-left rounded-full bg-accent sm:w-24"
        />

        {title && (
          <h1 className="reveal reveal-1 m-0 max-w-4xl font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>
        )}

        {subtitle && (
          <p className="reveal reveal-2 mt-5 max-w-xl font-body text-base leading-relaxed text-pretty text-white/90 sm:text-lg lg:mt-6 lg:text-xl">
            {subtitle}
          </p>
        )}

        {ctaHref && ctaLabel && (
          <div className="reveal reveal-3 mt-7 w-full sm:mt-8 sm:w-auto lg:mt-10">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}