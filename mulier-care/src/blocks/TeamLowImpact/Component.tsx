import type { TeamLowImpactBlock as Props } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { StaggerList } from '@/blocks/TestimonyGrid/StaggerList'
import { getSelectedTeamMembers } from '@/utilities/getSelectedTeamMembers'
import { cn } from '@/utilities/ui'

export async function TeamLowImpactBlock({ eyebrow, title, description, members }: Props) {
  const people = await getSelectedTeamMembers(members)
  if (people.length === 0) return null

  const columns =
    people.length === 1
      ? 'max-w-sm grid-cols-1'
      : people.length === 2
        ? 'max-w-3xl grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <section
      aria-label={title?.trim() || 'Our team'}
      className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      {(eyebrow || title || description) && (
        <Reveal className="mb-8 max-w-3xl lg:mb-12">
          {eyebrow && <p className="eyebrow-editorial mb-5">{eyebrow}</p>}
          {title && (
            <h2 className="font-heading text-3xl leading-[1.05] tracking-tight text-balance text-primary sm:text-4xl lg:text-5xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      )}

      {/* Members appear one at a time as they scroll into view */}
      <StaggerList className={cn('m-0 grid list-none gap-x-10 gap-y-2 p-0', columns)}>
        {people.map((member) => (
          <li
            key={member.id}
            className="min-w-0 translate-y-6 opacity-0 transition-[opacity,translate] duration-700 ease-out-expo data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
          >
            <article className="group h-full border-b border-line py-6">
              <h3 className="font-heading text-2xl leading-tight tracking-tight text-primary transition-[translate] duration-300 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none sm:text-3xl">
                {member.name}
              </h3>

              <p className="mt-2 flex items-center gap-3 font-body text-sm font-semibold text-ink sm:text-base">
                {/* Gold dot stretches into a line on hover */}
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-[width] duration-500 ease-out-expo group-hover:w-6 motion-reduce:transition-none"
                />
                {member.position}
              </p>

              {member.credentials && (
                <p className="mt-2 pl-[calc(0.375rem+0.75rem)] font-body text-sm leading-relaxed text-ink-muted">
                  {member.credentials}
                </p>
              )}
            </article>
          </li>
        ))}
      </StaggerList>
    </section>
  )
}