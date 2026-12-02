import { APIError, type CollectionBeforeChangeHook } from 'payload'

import type { Page } from '@/payload-types'

export const protectHomeSlug: CollectionBeforeChangeHook<Page> = ({
  data,
  operation,
  originalDoc,
}) => {
  if (
    operation === 'update' &&
    originalDoc?.slug === 'home' &&
    data.slug !== undefined &&
    data.slug !== 'home'
  ) {
    throw new APIError(
      'The homepage slug must stay "home". You can still change its title and content.',
      400,
    )
  }

  return data
}