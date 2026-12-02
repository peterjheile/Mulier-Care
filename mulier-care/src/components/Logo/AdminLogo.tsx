import config from '@payload-config'
import { getPayload } from 'payload'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export async function Logo({
  className,
  loading = 'eager',
  priority = 'auto',
}: Props) {
  const payload = await getPayload({ config })

  const settings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 1,
    overrideAccess: false,
    select: {
      siteName: true,
      logo: true,
      adminLogo: true,
    },
  })

  const adminLogo =
    settings.adminLogo && typeof settings.adminLogo === 'object'
      ? settings.adminLogo
      : null

  const websiteLogo =
    settings.logo && typeof settings.logo === 'object'
      ? settings.logo
      : null

  const logo = adminLogo?.url ? adminLogo : websiteLogo

  const siteName = settings.siteName || 'Mulier Care'

  if (!logo?.url) {
    return <span className={className}>{siteName}</span>
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.url}
      alt={`${siteName} logo`}
      width={logo.width || 193}
      height={logo.height || 34}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={className}
      style={{
        display: 'block',
        width: 'auto',
        height: 'auto',
        maxWidth: '150px',
        maxHeight: '80px',
        objectFit: 'contain',
      }}
    />
  )
}