import config from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse, type NextRequest } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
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

  return NextResponse.redirect(new URL(favicon.url, request.url), {
    status: 307,
    headers: {
      'Cache-Control': 'no-store',
    },
  })
}