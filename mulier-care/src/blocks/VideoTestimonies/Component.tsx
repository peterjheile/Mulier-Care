import configPromise from '@payload-config'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import type { VideoTestimoniesBlock as Props } from '@/payload-types'
import { Reveal } from '@/components/Reveal'

import { VideoCarousel, type VideoStory } from './VideoCarousel.client'

/** Accepts watch, youtu.be, embed, shorts and live links, with optional timestamps. */
function parseYouTube(input: string | null | undefined) {
  const value = input?.trim()
  if (!value) return null

  let url: URL

  try {
    url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
  } catch {
    return null
  }

  const host = url.hostname.replace(/^www\.|^m\./, '')
  let id: string | null = null

  if (host === 'youtu.be') {
    id = url.pathname.split('/')[1] ?? null
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') {
      id = url.searchParams.get('v')
    } else {
      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?]+)/)
      id = match?.[1] ?? null
    }
  }

  if (!id || !/^[\w-]{11}$/.test(id)) return null

  // Timestamps: ?t=90, ?t=1m30s, ?start=90
  const rawTime = url.searchParams.get('start') ?? url.searchParams.get('t')
  let start: number | null = null

  if (rawTime) {
    if (/^\d+$/.test(rawTime)) {
      start = Number(rawTime)
    } else {
      const parts = rawTime.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/)

      if (parts) {
        start = Number(parts[1] ?? 0) * 3600 + Number(parts[2] ?? 0) * 60 + Number(parts[3] ?? 0)
      }
    }
  }

  return { id, start: start && start > 0 ? start : null }
}

export async function VideoTestimoniesBlock({ eyebrow, title, description, testimonies }: Props) {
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

  // Keep publication changes current.
  await connection()
  const payload = await getPayload({ config: configPromise })

  // Resolve IDs again instead of trusting potentially draft/populated page data.
  const result = await payload.find({
    collection: 'testimonies',
    overrideAccess: false,
    user: null,
    draft: false,
    depth: 1,
    pagination: false,
    limit: selectedIDs.length,
    select: {
      title: true,
      quote: true,
      attribution: true,
      topic: true,
      story: true,
      photo: true,
      youtubeURL: true,
    },
    where: {
      and: [{ id: { in: selectedIDs } }, { _status: { equals: 'published' } }],
    },
  })

  const byID = new Map(result.docs.map((testimony) => [testimony.id, testimony]))

  const stories: VideoStory[] = selectedIDs.flatMap((id) => {
    const testimony = byID.get(id)
    if (!testimony) return []

    const youtube = parseYouTube(testimony.youtubeURL)
    if (!youtube) return []

    const photo =
      testimony.photo && typeof testimony.photo === 'object' && testimony.photo.url
        ? testimony.photo
        : null

    return [
      {
        id: String(testimony.id),
        title: testimony.title,
        quote: testimony.quote?.trim() || null,
        attribution: testimony.attribution?.trim() || 'Anonymous',
        topic: testimony.topic?.trim() || null,
        story: testimony.story?.trim() || null,
        youtubeID: youtube.id,
        start: youtube.start,
        poster: photo
          ? {
              url: photo.url!,
              alt: photo.alt || '',
              focalX: photo.focalX ?? 50,
              focalY: photo.focalY ?? 50,
            }
          : null,
      },
    ]
  })

  if (stories.length === 0) return null

  return (
    <section
      aria-label={title?.trim() || 'Video testimonies'}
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
        <VideoCarousel label={title?.trim() || 'Video testimonies'} stories={stories} />
      </Reveal>
    </section>
  )
}