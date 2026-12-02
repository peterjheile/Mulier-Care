'use client'

import { useRowLabel } from '@payloadcms/ui'

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<{ title?: string | null }>()

  return <span>{data?.title?.trim() || `Giving option ${(rowNumber ?? 0) + 1}`}</span>
}
