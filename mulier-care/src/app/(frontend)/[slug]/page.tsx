import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { PagePopup } from '@/components/Popup/PagePopup'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })

  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  return pages.docs
    .filter((page) => page.slug !== 'home')
    .map(({ slug }) => ({ slug }))
}

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const decodedSlug = decodeURIComponent(slug)
  const url = `/${decodedSlug}`

  const { page, canPreview, draftRequested } = await queryPageBySlug(decodedSlug)

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  return (
    <article className="pb-24">
      <PayloadRedirects disableNotFound url={url} />

      {canPreview && <LivePreviewListener />}

      <RenderHero {...page.hero} />

      {/* The popup uses this marker to detect when the hero has scrolled out of view. */}
      <div id="popup-after-hero" aria-hidden="true" />

      <RenderBlocks blocks={page.layout ?? []} />

      {!draftRequested && <PagePopup key={page.id} pageID={page.id} />}
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const { page } = await queryPageBySlug(decodeURIComponent(slug))

  return generateMeta({ doc: page })
}

const queryPageBySlug = cache(async (slug: string) => {
  const { isEnabled: draftRequested } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const user = draftRequested
    ? (await payload.auth({ headers: await headers() })).user
    : null

  const canPreview =
    draftRequested &&
    user?.collection === 'users' &&
    (user.role === 'admin' || user.role === 'editor')

  const result = await payload.find({
    collection: 'pages',
    draft: canPreview,
    limit: 1,
    pagination: false,
    overrideAccess: false,
    user: canPreview ? user : null,
    where: {
      slug: { equals: slug },
      ...(canPreview ? {} : { _status: { equals: 'published' } }),
    },
  })

  return {
    page: result.docs[0] ?? null,
    canPreview,
    draftRequested,
  }
})