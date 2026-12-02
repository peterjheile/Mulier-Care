import configPromise from '@payload-config'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import type { TestimonyGridBlock as Props } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { StaggerList } from './StaggerList'

import { TestimonyCard } from './TestimonyCard'

export async function TestimonyGridBlock({ eyebrow, title, description, testimonies }: Props) {
  const selectedIDs = Array.from(
    new Set(
      (testimonies ?? []).flatMap((row) => {
        const testimony = row?.testimony
        const id = testimony && typeof testimony === 'object' ? testimony.id : testimony
        return typeof id === 'number' && Number.isFinite(id) ? [id] : []
      }),
    ),
  )

  if (selectedIDs.length === 0) return null

  // Keep publication changes current, matching the previous testimony renderer.
  await connection()
  const payload = await getPayload({ config: configPromise })

  // Resolve IDs again instead of trusting potentially draft/populated page data.
  const result = await payload.find({
    collection: 'testimonies',
    overrideAccess: false,
    user: null,
    draft: false,
    depth: 0,
    pagination: false,
    limit: selectedIDs.length,
    select: {
      quote: true,
      attribution: true,
      topic: true,
    },
    where: {
      and: [{ id: { in: selectedIDs } }, { _status: { equals: 'published' } }],
    },
  })

  const byID = new Map(result.docs.map((testimony) => [testimony.id, testimony]))
  const stories = selectedIDs.flatMap((id) => {
    const testimony = byID.get(id)
    return testimony?.quote?.trim() ? [testimony] : []
  })

  if (stories.length === 0) return null

  const columns =
    stories.length === 1
      ? 'max-w-md grid-cols-1'
      : stories.length === 2
        ? 'max-w-4xl grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'

  return (
    <section
      aria-label={title?.trim() || 'Testimonies'}
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      {(eyebrow || title || description) && (
        <Reveal className="mb-10 max-w-3xl lg:mb-14">
          {eyebrow && <p className="eyebrow-editorial mb-5">{eyebrow}</p>}
          {title && (
            <h2 className="font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-5 max-w-2xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      )}

      {/* Cards appear one at a time as they scroll into view */}
      <StaggerList className={`m-0 grid list-none items-stretch gap-5 p-0 lg:gap-6 ${columns}`}>
        {stories.map((testimony, index) => (
          <li
            key={testimony.id}
            className="min-w-0 translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-out-expo data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
          >
            <TestimonyCard testimony={testimony} tinted={index % 2 === 0} />
          </li>
        ))}
      </StaggerList>
    </section>
  )
}