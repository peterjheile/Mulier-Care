const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/
const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
])
const SHORT_HOSTS = new Set(['youtu.be', 'www.youtu.be'])
const EMBED_HOSTS = new Set([
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
])

/** Parse a single-video URL. This does not check whether embedding is allowed. */
export function getYouTubeVideoID(value?: string | null): string | null {
  if (!value?.trim()) return null

  try {
    const url = new URL(value.trim())
    if (url.protocol !== 'https:' || url.username || url.password || url.port)
      return null

    const host = url.hostname.toLowerCase()
    const segments = url.pathname.split('/').filter(Boolean)
    let id: string | null = null

    if (SHORT_HOSTS.has(host) && segments.length === 1) {
      id = segments[0]
    } else if (YOUTUBE_HOSTS.has(host)) {
      if (url.pathname === '/watch') {
        id = url.searchParams.get('v')
      } else if (
        segments.length === 2 &&
        ['shorts', 'embed', 'live'].includes(segments[0])
      ) {
        id = segments[1]
      }
    } else if (
      EMBED_HOSTS.has(host) &&
      segments.length === 2 &&
      segments[0] === 'embed'
    ) {
      id = segments[1]
    }

    return id && VIDEO_ID.test(id) ? id : null
  } catch {
    return null
  }
}
