import { Quote } from 'lucide-react'

import type { QuoteBlock } from '@/payload-types'
import { Reveal } from '@/components/Reveal'

type Props = Pick<QuoteBlock, 'quote' | 'attribution'>

/** Quiet, centered pull quote. */
export function LowImpactQuote({ quote, attribution }: Props) {
  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-8 text-center sm:px-8 lg:py-12" data-impact="low">
      <Reveal>
        <figure className="m-0">
          <Quote
            aria-hidden="true"
            strokeWidth={1.5}
            className="mx-auto mb-4 size-8 fill-accent text-accent"
          />

          <blockquote className="m-0">
            <p className="font-heading text-xl leading-snug text-balance whitespace-pre-line text-primary sm:text-2xl lg:text-3xl">
              {quote}
            </p>
          </blockquote>

          {attribution && (
            <figcaption className="mt-5 inline-flex items-center gap-3 font-body text-sm font-semibold text-ink-muted">
              <span aria-hidden="true" className="h-0.5 w-6 bg-accent" />
              {attribution}
              <span aria-hidden="true" className="h-0.5 w-6 bg-accent" />
            </figcaption>
          )}
        </figure>
      </Reveal>
    </section>
  )
}