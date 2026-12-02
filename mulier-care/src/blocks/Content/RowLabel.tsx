'use client'

import { useRowLabel } from '@payloadcms/ui'

type ContentGroup = {
  title?: string | null
}

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<ContentGroup>()
  const title = data?.title?.trim()

  return <span>{title || `Content group ${(rowNumber ?? 0) + 1}`}</span>
}