import type { MissionStatementBlock as Props } from '@/payload-types'
import { container } from './shared'

export function MissionStatementBlock({
  eyebrow,
  statement,
  accentPhrase,
  description,
}: Props) {
  if (!statement?.trim()) return null

  return (
    <section className={container}>
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-20 lg:py-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 500 500"
          fill="none"
          className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-full w-2/3 text-white/10"
          preserveAspectRatio="xMaxYMax slice"
        >
          <path
            d="M560 24C250 75 500 315 30 520M575 58C288 100 510 337 85 520"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>

        {eyebrow && (
          <p className="mb-7 flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.2em]">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {eyebrow}
          </p>
        )}

        <h2 className="max-w-[19ch] text-balance font-heading text-4xl leading-[1.04] sm:text-5xl lg:text-7xl">
          {statement.trim()}
          {accentPhrase?.trim() && (
            <>
              {' '}
              <em className="font-normal text-accent">{accentPhrase.trim()}</em>
            </>
          )}
        </h2>

        {description && (
          <p className="mt-7 max-w-2xl whitespace-pre-line font-body text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}