import type { ContentBlock as ContentBlockProps } from '@/payload-types'

import { Reveal } from '@/components/Reveal'

import { ContentStory, type StoryGroup } from './ContentStory.client'

// Accepts the template renderer's prop; this section owns its container.
type Props = ContentBlockProps & { disableInnerContainer?: boolean }

export function ContentBlock({ eyebrow, groups, textPosition }: Props) {
  const items: StoryGroup[] = (groups ?? []).flatMap((group, index) => {
    if (!group?.title?.trim()) return []

    const image =
      group.image && typeof group.image === 'object' && group.image.url ? group.image : null

    return [
      {
        id: group.id ?? String(index),
        title: group.title,
        paragraphs: (group.description ?? '')
          .split(/\r?\n\s*\r?\n/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean),
        image: image
          ? {
              url: image.url!,
              alt: image.alt || '',
              focalX: image.focalX ?? 50,
              focalY: image.focalY ?? 50,
            }
          : null,
      },
    ]
  })

  if (items.length === 0) return null

  return (
    <section className="mx-auto w-full max-w-7xl overflow-x-clip px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
      <Reveal>
        <ContentStory
          eyebrow={eyebrow?.trim() || null}
          groups={items}
          textPosition={textPosition ?? 'left'}
        />
      </Reveal>
    </section>
  )
}