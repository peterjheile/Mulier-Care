'use client'

import { useRowLabel } from '@payloadcms/ui'

type StatisticRow = {
  title?: string | null
}

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<StatisticRow>()
  const title = data?.title?.trim()

  return <span>{title || `Statistic ${(rowNumber ?? 0) + 1}`}</span>
}
