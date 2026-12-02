'use client'

import {
  PayloadAdminBar,
  type PayloadAdminBarProps,
  type PayloadMeUser,
} from '@payloadcms/admin-bar'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useState } from 'react'

import { getClientSideURL } from '@/utilities/getURL'
import { cn } from '@/utilities/ui'

import './index.scss'

const collections = {
  pages: {
    singular: 'Page',
    plural: 'Pages',
  },
} as const

function getAdminBarCollection(pathname: string): keyof typeof collections {
  return 'pages'
}

type AdminBarProps = {
  adminBarProps?: PayloadAdminBarProps
}

export function AdminBar({ adminBarProps }: AdminBarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [show, setShow] = useState(false)

  const collection = getAdminBarCollection(pathname ?? '/')

  const onAuthChange = useCallback((user: PayloadMeUser) => {
    setShow(Boolean(user?.id))
  }, [])

  async function onPreviewExit() {
    const response = await fetch('/next/exit-preview')
    if (!response.ok) return

    router.push('/')
    router.refresh()
  }

  return (
    <div
      className={cn('admin-bar bg-black py-2 text-white', {
        block: show,
        hidden: !show,
      })}
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <PayloadAdminBar
          {...adminBarProps}
          className="py-2 text-white"
          classNames={{
            controls: 'font-medium text-white',
            logo: 'text-white',
            user: 'text-white',
          }}
          cmsURL={getClientSideURL()}
          collectionSlug={collection}
          collectionLabels={collections[collection]}
          logo={<span>Dashboard</span>}
          onAuthChange={onAuthChange}
          onPreviewExit={onPreviewExit}
          style={{
            backgroundColor: 'transparent',
            padding: 0,
            position: 'relative',
            zIndex: 'unset',
          }}
        />
      </div>
    </div>
  )
}