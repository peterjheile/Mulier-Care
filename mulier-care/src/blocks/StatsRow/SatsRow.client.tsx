'use client'

import type { CSSProperties } from 'react'
import Image from 'next/image'
import { useReducedMotion } from 'motion/react'

import type { StatsRowBlock } from '@/payload-types'

import { StaggerList } from '@/blocks/TestimonyGrid/StaggerList'
import CountUp from '@/components/ui/CountUp'

type StatsRowProps = Pick<StatsRowBlock, 'stats'>

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 20,
})

export function StatsRow({ stats }: StatsRowProps) {
  const prefersReducedMotion = useReducedMotion()

  if (!stats?.length) return null

  return (
    // Each stat appears one at a time; its number counts up as it does.
    <StaggerList
      step={180}
      className="m-0 grid list-none grid-cols-1 divide-y divide-line border-y border-line p-0 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      {stats.map(({ id, icon, title, value, prefix, suffix }, index) => {
        if (typeof value !== 'number' || !Number.isFinite(value)) return null

        const media = icon && typeof icon === 'object' ? icon : null
        const formattedValue = numberFormatter.format(value)

        return (
          <li
            key={id ?? index}
            className="group/stat min-w-0 sm:[&:first-child>div]:pl-0 sm:[&:last-child>div]:pr-0 translate-y-6 opacity-0 transition-[opacity,translate] duration-700 ease-out-expo data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
          >
            <div className="flex h-full flex-col py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
              {media?.url && (
                <span
                  aria-hidden="true"
                  className="mb-7 flex size-14 items-center justify-center rounded-full bg-tint transition-transform duration-500 ease-out-expo group-hover/stat:-rotate-6 group-hover/stat:scale-110 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <Image
                    src={media.url}
                    alt=""
                    width={32}
                    height={32}
                    unoptimized
                    className="size-8 object-contain"
                  />
                </span>
              )}

              <p className="m-0 font-heading text-6xl leading-none font-semibold tracking-tight text-primary tabular-nums lg:text-7xl">
                {/* Read the final value without announcing animation updates. */}
                <span className="sr-only">
                  {prefix}
                  {formattedValue}
                  {suffix}
                </span>

                <span aria-hidden="true">
                  {prefix && <span className="mr-0.5 align-top text-[0.55em] leading-none">{prefix}</span>}

                  {prefersReducedMotion ? (
                    formattedValue
                  ) : (
                    <CountUp
                      key={value}
                      from={0}
                      to={value}
                      duration={2.5}
                      delay={0.2 + index * 0.18}
                      separator=","
                    />
                  )}

                  {suffix && <span className="ml-0.5 text-[0.6em] leading-none">{suffix}</span>}
                </span>
              </p>

              {/* Gold rule draws in as the stat appears, and stretches on hover */}
              <span
                aria-hidden="true"
                style={{ '--d': `${300 + index * 180}ms` } as CSSProperties}
                className="mt-6 block h-0.5 w-12 origin-left scale-x-0 rounded-full bg-accent transition-[scale,width] delay-(--d) duration-700 ease-out-expo group-hover/stat:w-20 group-hover/stat:delay-0 group-data-[shown=true]/stat:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none"
              />

              <p className="mt-5 max-w-[18rem] font-body text-base leading-snug font-medium text-pretty text-ink sm:text-lg">
                {title}
              </p>
            </div>
          </li>
        )
      })}
    </StaggerList>
  )
}