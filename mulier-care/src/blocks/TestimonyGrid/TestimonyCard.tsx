import { Quote } from 'lucide-react'

import type { Testimony } from '@/payload-types'
import { cn } from '@/utilities/ui'

type Props = {
  testimony: Pick<Testimony, 'quote' | 'attribution' | 'topic'>
  tinted?: boolean
}

export function TestimonyCard({ testimony, tinted = false }: Props) {
  const attribution = testimony.attribution?.trim() || 'Anonymous'
  const long = (testimony.quote?.length ?? 0) > 400

  return (
    <figure
      className={cn(
        'group relative isolate m-0 flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-line p-6 shadow-card sm:p-8',
        'transition-[translate,box-shadow,border-color] duration-300 ease-out-expo',
        'hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover',
        'motion-reduce:transition-none motion-reduce:transform-none',
        tinted ? 'bg-tint' : 'bg-white',
      )}
    >
      {/* Large faded quote mark that tilts on hover */}
      <Quote
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -top-3 -right-3 -z-10 size-40 text-primary/[0.06] transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-6 motion-reduce:transition-none motion-reduce:transform-none sm:size-48"
      />

      <div className="mb-6 flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-accent transition-[rotate,scale] duration-500 ease-out-expo group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none motion-reduce:transform-none"
        >
          <Quote className="size-5 fill-current" strokeWidth={1.5} />
        </span>

        {testimony.topic && (
          <span className="max-w-[70%] rounded-full border border-line bg-white px-3 py-1 text-right font-body text-xs leading-relaxed font-semibold break-words text-primary">
            {testimony.topic}
          </span>
        )}
      </div>

      <blockquote className="m-0 flex-1">
        <p
          className={cn(
            'font-heading leading-relaxed break-words whitespace-pre-line text-ink',
            long ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl',
          )}
        >
          {testimony.quote}
        </p>
      </blockquote>

      <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-5 font-body text-sm font-semibold text-primary">
        {/* Gold rule extends on hover */}
        <span
          aria-hidden="true"
          className="h-0.5 w-8 shrink-0 origin-left bg-accent transition-[width] duration-500 ease-out-expo group-hover:w-14 motion-reduce:transition-none"
        />
        <span className="min-w-0 break-words">{attribution}</span>
      </figcaption>
    </figure>
  )
}