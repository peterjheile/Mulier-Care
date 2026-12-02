'use client'

import { useConfig, useRowLabel } from '@payloadcms/ui'
import { useEffect, useState } from 'react'

type RowData = {
  testimony?: number | string | { id: number | string; title?: string | null } | null
}

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<RowData>()
  const { config } = useConfig()
  const testimony = data?.testimony
  const id = typeof testimony === 'object' ? testimony?.id : testimony
  const populatedTitle =
    typeof testimony === 'object' ? testimony?.title?.trim() : undefined

  const [resolved, setResolved] = useState<{ url: string; title: string } | null>(null)
  const url = id != null
    ? `${config.serverURL || ''}${config.routes.api}/testimonies/${encodeURIComponent(String(id))}?depth=0&select[title]=true`
    : null

  useEffect(() => {
    if (!url || populatedTitle) return

    const controller = new AbortController()

    async function loadTitle() {
      try {
        const response = await fetch(url!, {
          credentials: 'include',
          signal: controller.signal,
        })

        if (!response.ok) return

        const document: { title?: string | null } = await response.json()

        if (!controller.signal.aborted) {
          setResolved({ url: url!, title: document.title?.trim() || '' })
        }
      } catch {
        // Keep the fallback if the document cannot be read or the request is cancelled.
      }
    }

    void loadTitle()

    return () => controller.abort()
  }, [url, populatedTitle])

  const title = populatedTitle || (resolved?.url === url ? resolved?.title : '')

  return <span>{title || `Testimony ${(rowNumber ?? 0) + 1}`}</span>
}
