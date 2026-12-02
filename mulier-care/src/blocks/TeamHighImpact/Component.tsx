import Image from 'next/image'

import type { TeamHighImpactBlock as Props, TeamMember } from '@/payload-types'
import { Reveal } from '@/components/Reveal'
import { ScrollRow } from '@/blocks/VideoTestimonies/ScrollRow'
import { getSelectedTeamMembers } from '@/utilities/getSelectedTeamMembers'
import { cn } from '@/utilities/ui'

function Biography({ text }: { text: string }) {
  return (
    <div className="space-y-4 font-body leading-relaxed text-ink-muted sm:text-lg">
      {text
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
    </div>
  )
}

/** One large featured profile: photo beside the details. Long text scrolls inside the card. */
function MemberSlide({ member }: { member: TeamMember }) {
  const photo =
    member.photo && typeof member.photo === 'object' && member.photo.url ? member.photo : null

  const hasText = Boolean(member.introduction || member.biography)

  return (
    <article
      className={cn(
        'group grid h-full w-full overflow-hidden rounded-3xl border border-line bg-white shadow-card sm:rounded-[2rem]',
        'transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover',
        'motion-reduce:transition-none motion-reduce:transform-none',
        // Fixed height on large screens keeps every profile the same size, however long the bio is.
        'lg:h-[34rem] lg:grid-rows-1',
        photo && 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
      )}
    >
      {photo && (
        <div className="relative aspect-[4/3] overflow-hidden bg-tint sm:aspect-[16/10] lg:aspect-auto lg:h-full">
          <Image
            src={photo.url!}
            alt={photo.alt || member.name}
            fill
            sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 92vw"
            className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
            style={{ objectPosition: `${photo.focalX ?? 50}% ${photo.focalY ?? 20}%` }}
          />
        </div>
      )}

      <div className="flex min-h-0 min-w-0 flex-col p-6 sm:p-10 lg:p-12">
        <div className="shrink-0">
          <h3 className="font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl">
            {member.name}
          </h3>

          <p className="mt-4 inline-flex w-fit rounded-full bg-primary px-4 py-1.5 font-body text-sm font-semibold text-accent">
            {member.position}
          </p>

          {member.credentials && (
            <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted sm:text-base">
              {member.credentials}
            </p>
          )}
        </div>

        {hasText && (
          <div
            role="region"
            aria-label={`About ${member.name}`}
            // Focusable so keyboard users can scroll it.
            tabIndex={0}
            className={cn(
              'mt-6 max-h-72 overflow-y-auto pr-3 lg:max-h-none lg:min-h-0 lg:flex-1',
              '[scrollbar-color:var(--color-primary)_transparent] [scrollbar-width:thin]',
              // Soft fade at the bottom hints that there is more to read.
              '[mask-image:linear-gradient(to_bottom,black_calc(100%-2rem),transparent)]',
              'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
            )}
          >
            <div className="space-y-5 pb-8">
              {member.introduction && (
                <p className="font-body text-lg leading-relaxed whitespace-pre-line text-ink sm:text-xl">
                  {member.introduction}
                </p>
              )}

              {member.biography && <Biography text={member.biography} />}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export async function TeamHighImpactBlock({ eyebrow, title, description, members }: Props) {
  const people = await getSelectedTeamMembers(members)
  if (people.length === 0) return null

  return (
    <section
      aria-label={title?.trim() || 'Our team'}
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

      <Reveal>
        {people.length === 1 ? (
          <MemberSlide member={people[0]} />
        ) : (
          <ScrollRow
            label={title?.trim() || 'Our team'}
            itemClassName="w-[90%] sm:w-[92%]"
            trackClassName="-mx-5 px-5 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8 lg:-mx-12 lg:px-12 lg:scroll-px-12"
          >
            {people.map((member) => (
              <MemberSlide key={member.id} member={member} />
            ))}
          </ScrollRow>
        )}
      </Reveal>
    </section>
  )
}