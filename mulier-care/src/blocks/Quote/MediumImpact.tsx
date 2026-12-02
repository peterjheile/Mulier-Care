import { Quote } from 'lucide-react'

import type { QuoteBlock } from '@/payload-types'
import { Reveal } from '@/components/Reveal'

type Props = Pick<QuoteBlock, 'quote' | 'attribution'>

/** Tinted card with a badge and a faded watermark quote mark. */
export function MediumImpactQuote({ quote, attribution }: Props) {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 lg:py-20" data-impact="medium">
      <Reveal>
        <figure className="group relative isolate m-0 overflow-hidden rounded-[2rem] border border-line bg-tint p-7 shadow-card sm:p-12 lg:p-16">
          <Quote
            aria-hidden="true"
            strokeWidth={1}
            className="pointer-events-none absolute -top-4 -right-4 -z-10 size-48 text-primary/[0.07] transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-6 motion-reduce:transition-none motion-reduce:transform-none sm:size-72"
          />

          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full bg-primary text-accent"
          >
            <Quote className="size-6 fill-current" strokeWidth={1.5} />
          </span>

          <blockquote className="m-0 mt-7 lg:mt-9">
            <p className="font-heading text-2xl leading-snug text-balance whitespace-pre-line text-ink sm:text-3xl lg:text-4xl">
              {quote}
            </p>
          </blockquote>

          {attribution && (
            <figcaption className="mt-8 flex items-center gap-3 font-body text-base font-semibold text-primary">
              <span
                aria-hidden="true"
                className="h-0.5 w-10 shrink-0 bg-accent transition-[width] duration-500 ease-out-expo group-hover:w-16 motion-reduce:transition-none"
              />
              {attribution}
            </figcaption>
          )}
        </figure>
      </Reveal>
    </section>
  )
}