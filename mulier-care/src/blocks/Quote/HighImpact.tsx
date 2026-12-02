import { Quote } from 'lucide-react'

import type { QuoteBlock } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

import { AnimatedQuote } from './AnimatedQuote.client'

type Props = Pick<QuoteBlock, 'quote' | 'attribution'>

/** Full-width purple band with a large, word-by-word animated quote. */
export function HighImpactQuote({ quote, attribution }: Props) {
  const length = quote.length

  return (
    <section
      className="relative isolate overflow-hidden bg-primary py-20 text-white sm:py-28 lg:py-36"
      data-impact="high"
    >
      <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0 -z-10" />

      <Quote
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute top-1/2 -left-10 -z-10 size-72 -translate-y-1/2 text-accent/10 sm:size-[26rem] lg:-left-6 lg:size-[34rem]"
      />

      <div className="mx-auto w-full max-w-5xl px-5 text-center sm:px-8 lg:px-12">
        <figure className="m-0">
          <Reveal>
            <span
              aria-hidden="true"
              className="mx-auto mb-8 flex size-16 items-center justify-center rounded-full bg-accent text-primary lg:mb-10 lg:size-20"
            >
              <Quote className="size-7 fill-current lg:size-9" strokeWidth={1.5} />
            </span>
          </Reveal>

          <blockquote className="m-0">
            <AnimatedQuote
              text={quote}
              className={cn(
                'font-heading leading-[1.2] tracking-tight text-balance whitespace-pre-line',
                length > 300
                  ? 'text-2xl sm:text-3xl lg:text-4xl'
                  : length > 180
                    ? 'text-3xl sm:text-4xl lg:text-5xl'
                    : 'text-3xl sm:text-5xl lg:text-6xl',
              )}
            />
          </blockquote>

          {attribution && (
            <Reveal delay={0.5}>
              <figcaption className="mt-10 inline-flex items-center gap-4 font-body text-base font-semibold text-accent sm:text-lg lg:mt-12">
                <span aria-hidden="true" className="h-0.5 w-8 bg-accent sm:w-12" />
                {attribution}
                <span aria-hidden="true" className="h-0.5 w-8 bg-accent sm:w-12" />
              </figcaption>
            </Reveal>
          )}
        </figure>
      </div>
    </section>
  )
}