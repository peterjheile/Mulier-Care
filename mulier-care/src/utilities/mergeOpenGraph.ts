import type { Metadata } from 'next'

export const SITE_NAME = 'Mulier Care'
export const DEFAULT_DESCRIPTION =
  'Mulier Care brings mobile medical care and support to mothers and families. Discover our mission and how you can help.'

// Also clean old template titles that may already be saved in the CMS.
export const formatSEOTitle = (value?: string | null, fallback?: string | null): string => {
  const clean = (text?: string | null) =>
    text
      ?.trim()
      .replace(/\s*\|\s*Payload Website Template/gi, '')
      .replace(/^Payload Website Template$/i, '')
      .trim() || ''

  const title = clean(value) || clean(fallback)
  if (!title) return SITE_NAME
  return /\bmulier care\b/i.test(title) ? title : `${title} | ${SITE_NAME}`
}

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  siteName: SITE_NAME,
  title: SITE_NAME,
  description: DEFAULT_DESCRIPTION,
  // Do not fall back to the starter template's sharing image.
  images: [],
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => ({
  ...defaultOpenGraph,
  ...og,
  images: og?.images ?? defaultOpenGraph.images,
})
