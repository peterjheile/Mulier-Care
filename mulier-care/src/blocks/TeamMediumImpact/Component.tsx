import Image from 'next/image'

import type { TeamMediumImpactBlock as Props } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { StaggerList } from '@/blocks/TestimonyGrid/StaggerList'
import { getSelectedTeamMembers } from '@/utilities/getSelectedTeamMembers'
import { cn } from '@/utilities/ui'

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export async function TeamMediumImpactBlock({ eyebrow, title, description, members }: Props) {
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
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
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

      {/* Members appear one at a time as they scroll into view */}
      <StaggerList className={cn('m-0 grid list-none items-stretch gap-5 p-0 lg:gap-6', columns)}>
        {people.map((member) => {
          const photo =
            member.photo && typeof member.photo === 'object' && member.photo.url
              ? member.photo
              : null

          return (
            <li
              key={member.id}
              className="min-w-0 translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-out-expo data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-[translate,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:transform-none">
                {/* Portrait */}
                <div className="relative aspect-[4/5] overflow-hidden bg-tint">
                  {photo ? (
                    <Image
                      src={photo.url!}
                      alt={photo.alt || member.name}
                      fill
                      sizes="(min-width: 1280px) 380px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                      style={{ objectPosition: `${photo.focalX ?? 50}% ${photo.focalY ?? 20}%` }}
                    />
                  ) : (
                    <div className="spotlight-glow absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/10 to-accent/20">
                      <span
                        aria-hidden="true"
                        className="font-heading text-7xl tracking-tight text-primary/40"
                      >
                        {initials(member.name)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-heading text-2xl leading-tight tracking-tight text-primary sm:text-3xl">
                    {member.name}
                  </h3>

                  <p className="mt-3 inline-flex w-fit rounded-full bg-primary px-3.5 py-1 font-body text-sm font-semibold text-accent">
                    {member.position}
                  </p>

                  {member.credentials && (
                    <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
                      {member.credentials}
                    </p>
                  )}

                  {member.introduction && (
                    <p className="mt-5 border-t border-line pt-5 font-body text-base leading-relaxed whitespace-pre-line text-ink-muted">
                      {member.introduction}
                    </p>
                  )}
                </div>
              </article>
            </li>
          )
        })}
      </StaggerList>
    </section>
  )
}