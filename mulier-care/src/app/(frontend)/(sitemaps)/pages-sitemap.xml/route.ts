import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'

function getSiteOrigin(): string {
  if (process.env.NEXT_PUBLIC_SERVER_URL) {
    return new URL(process.env.NEXT_PUBLIC_SERVER_URL).origin
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`).origin
  }

  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000'
  }

  throw new Error('Set NEXT_PUBLIC_SERVER_URL to the public URL of the site.')
}

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const origin = getSiteOrigin()

    const { docs } = await payload.find({
      collection: 'pages',
      draft: false,
      overrideAccess: false,
      depth: 0,
      pagination: false,
      limit: 1000,
      where: {
        _status: { equals: 'published' },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    return docs.flatMap(({ slug, updatedAt }) => {
      if (!slug) return []

      const path = slug === 'home' ? '/' : `/${encodeURIComponent(slug)}`

      return [
        {
          loc: `${origin}${path}`,
          ...(updatedAt ? { lastmod: updatedAt } : {}),
        },
      ]
    })
  },
  ['published-pages-sitemap'],
  { tags: ['pages-sitemap'] },
)

export async function GET() {
  return getServerSideSitemap(await getPagesSitemap())
}