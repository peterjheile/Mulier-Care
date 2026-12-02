'use client'

import { useRowLabel } from '@payloadcms/ui'

type GivingRow = {
  title?: string | null
}

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<GivingRow>()
  const title = data?.title?.trim()

  return <span>{title || `Giving option ${(rowNumber ?? 0) + 1}`}</span>
}