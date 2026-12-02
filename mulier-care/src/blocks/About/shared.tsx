import Image from 'next/image'
import type { Media } from '@/payload-types'

export const container = 'mx-auto w-full max-w-7xl px-6 lg:px-12'

export function Eyebrow({ children }: { children?: string | null }) {
  if (!children) return null

  return (
    <p className="mb-4 flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary">
      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-current" />
      {children}
    </p>
  )
}

export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string | null
  title?: string | null
  description?: string | null
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>

      {title && (
        <h2 className="max-w-[20ch] text-balance font-heading text-4xl leading-[1.05] text-primary sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      )}

      {description && (
        <p className="mt-5 max-w-prose whitespace-pre-line font-body text-lg leading-relaxed text-slate-700">
          {description}
        </p>
      )}
    </div>
  )
}

export function getPhoto(value: Media | number | null | undefined) {
  if (!value || typeof value !== 'object' || !value.url) return null

  return {
    url: value.url,
    alt: value.alt ?? '',
    position: `${value.focalX ?? 50}% ${value.focalY ?? 50}%`,
  }
}

export function Photo({
  photo,
  sizes,
}: {
  photo: NonNullable<ReturnType<typeof getPhoto>>
  sizes: string
}) {
  return (
    <Image
      src={photo.url}
      alt={photo.alt}
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  )
}