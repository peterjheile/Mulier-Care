import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig, type PayloadRequest } from 'payload'
import path from 'path'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Events } from './collections/Events'
import { Jobs } from './collections/Jobs'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Popups } from './collections/Popups'
import { TeamMembers } from './collections/TeamMembers'
import { Testimonies } from './collections/Testimonies'
import { Users } from './collections/Users'

import { defaultLexical } from './fields/defaultLexical'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { SiteSettings } from './SiteSettings/config'
import { getServerSideURL } from './utilities/getURL'

import { resendAdapter } from '@payloadcms/email-resend'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,

    components: {
      beforeLogin: ['@/components/BeforeLogin'],

      graphics: {
        Logo: '@/components/Logo/AdminLogo#Logo',
        Icon: '@/components/Logo/AdminLogo#Logo',
      },
    },

    importMap: {
      baseDir: path.resolve(dirname),
    },

    meta: {
      titleSuffix: '– Mulier Care',
      icons: [
        {
          rel: 'icon',
          type: 'image/png',
          url: '/site-favicon',
        },
      ],
    },

    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },

  editor: defaultLexical,

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),

  collections: [
    Pages,
    Media,
    Users,
    Jobs,
    Events,
    TeamMembers,
    Testimonies,
    Popups,
  ],

  globals: [Header, Footer, SiteSettings],

  cors: [getServerSideURL()].filter(Boolean),

  plugins,

  email: resendAdapter({
    apiKey: process.env.RESEND_API_KEY || '',
    defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || '',
    defaultFromName: process.env.EMAIL_FROM_NAME || 'Mulier Care',
  }),

  secret: process.env.PAYLOAD_SECRET,

  sharp,

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        const authHeader = req.headers.get('authorization')

        return authHeader === `Bearer ${secret}`
      },
    },

    tasks: [],
  },
})