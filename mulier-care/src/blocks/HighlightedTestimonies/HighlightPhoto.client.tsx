'use client'

import Image from 'next/image'
import { LazyMotion, domAnimation, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Quote } from 'lucide-react'

import { easeOutExpo } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

type Props = {
  url: string
  alt: string
  focalX: number
  focalY: number
  /** Mirrors the offset block and badge for right-aligned photos */
  flip?: boolean
}

/** Portrait photo that wipes into view, with an offset gold block and a quote badge. */
export function HighlightPhoto({ url, alt, focalX, focalY, flip = false }: Props) {
  const reduce = useReducedMotion()
  const viewport = { once: true, margin: '0px 0px -12% 0px' }

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
        {/* Offset block behind the photo */}
        <m.span
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.9, delay: 0.25, ease: easeOutExpo }}
          className={cn(
            'absolute inset-0 rounded-[2rem] bg-accent/30',
            flip
              ? '-translate-x-4 translate-y-4 sm:-translate-x-6 sm:translate-y-6'
              : 'translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6',
          )}
        />

        {/* Photo: clip-path wipe + slow settle */}
        <m.div
          initial={reduce ? false : { clipPath: 'inset(0% 0% 100% 0% round 2rem)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
          viewport={viewport}
          transition={{ duration: 1.1, ease: easeOutExpo }}
          className="absolute inset-0 overflow-hidden rounded-[2rem] bg-tint shadow-card-hover"
        >
          <m.div
            initial={reduce ? false : { scale: 1.2 }}
            whileInView={{ scale: 1 }}
            viewport={viewport}
            transition={{ duration: 1.6, ease: easeOutExpo }}
            className="absolute inset-0"
          >
            <Image
              src={url}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 100vw"
              className="object-cover"
              style={{ objectPosition: `${focalX}% ${focalY}%` }}
            />
          </m.div>
        </m.div>

        {/* Quote badge */}
        <m.span
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, delay: 0.7, ease: easeOutExpo }}
          className={cn(
            'absolute -top-4 flex size-16 items-center justify-center rounded-full bg-primary text-accent shadow-card-hover sm:-top-5 sm:size-20',
            flip ? '-right-3 sm:-right-5' : '-left-3 sm:-left-5',
          )}
        >
          <Quote className="size-7 fill-current sm:size-8" strokeWidth={1.5} />
        </m.span>
      </div>
    </LazyMotion>
  )
}