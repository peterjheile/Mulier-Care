import type { StatsRowBlock as StatsRowProps } from '@/payload-types'

import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'
import { StatsRow } from './SatsRow.client'

export function StatsRowBlock({ title, subtitle, textPosition, stats }: StatsRowProps) {
  if (!stats?.length) return null

  const isRight = textPosition === 'right'

  return (
    <section
      aria-label={title || 'Our impact'}
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {(title || subtitle) && (
        <Reveal
          className={cn(
            'mx-auto mb-10 max-w-3xl text-center lg:mb-14',
            isRight ? 'lg:mr-0 lg:ml-auto lg:text-right' : 'lg:mr-auto lg:ml-0 lg:text-left',
          )}
        >
          {title && (
            <h2 className="m-0 font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          )}

          {subtitle && (
            <p
              className={cn(
                'mx-auto max-w-2xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg',
                title ? 'mt-5' : 'mt-0',
                isRight ? 'lg:mr-0 lg:ml-auto' : 'lg:mr-auto lg:ml-0',
              )}
            >
              {subtitle}
            </p>
          )}
        </Reveal>
      )}

      <StatsRow stats={stats} />
    </section>
  )
}