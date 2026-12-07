import config from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import { getServerSideURL } from '@/utilities/getURL'

export const dynamic = 'force-dynamic'

export async function GET() {
  const payload = await getPayload({ config })

  const settings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 1,
    overrideAccess: false,
    select: {
      favicon: true,
    },
  })

  const favicon =
    settings.favicon && typeof settings.favicon === 'object'
      ? settings.favicon
      : null

  if (!favicon?.url) {
    return new Response(null, {
      status: 404,
      headers: {
        'Cache-Control': 'no-store',
      },
    })
  }

  // request.url may use the Docker listener (0.0.0.0:3000) behind Caddy.
  // Resolve relative media paths against the configured public website URL.
  return NextResponse.redirect(new URL(favicon.url, getServerSideURL()), {
    status: 307,
    headers: {
      'Cache-Control': 'no-store',
    },
  })
}
