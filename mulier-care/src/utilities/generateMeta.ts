import type { Metadata } from 'next'
import type { Media, Page, Config } from '../payload-types'

import { DEFAULT_DESCRIPTION, formatSEOTitle, mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'

export const getImageURL = (
  image?: Media | Config['db']['defaultIDType'] | null,
): string | undefined => {
  if (!image || typeof image !== 'object') return undefined
  const source = image.sizes?.og?.url || image.url
  if (!source) return undefined

  try {
    // Works for both relative Payload URLs and absolute storage/CDN URLs.
    const url = new URL(source, getServerSideURL())
    return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined
  } catch {
    return undefined
  }
}

const descriptionFallbacks: Record<string, string> = {
  contact:
    'Contact Mulier Care with questions about our mission, services, volunteering, or ways to give.',
  'privacy-policy':
    'Learn how Mulier Care collects, uses, and handles information shared through our website.',
  'terms-of-service':
    'Read the terms that apply when you use the Mulier Care website.',
}

export const generateMeta = async ({
  doc,
}: {
  doc: Partial<Page> | null
}): Promise<Metadata> => {
  const title = formatSEOTitle(doc?.meta?.title, doc?.title)
  const description =
    doc?.meta?.description?.trim() ||
    descriptionFallbacks[doc?.slug || ''] ||
    DEFAULT_DESCRIPTION
  const imageURL = getImageURL(doc?.meta?.image)
  const pathname = doc?.slug && doc.slug !== 'home' ? `/${encodeURIComponent(doc.slug)}` : '/'
  const url = new URL(pathname, getServerSideURL()).href

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({
      title,
      description,
      url,
      images: imageURL ? [{ url: imageURL }] : [],
    }),
    twitter: {
      card: imageURL ? 'summary_large_image' : 'summary',
      title,
      description,
      images: imageURL ? [imageURL] : [],
    },
  }
}
