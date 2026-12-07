import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { isAdminOrEditor } from '@/access/isAdminOrEditor'
import { validateJobApplication } from '@/collections/Jobs/hooks/validateJobApplication'
import { validateEventRegistration } from '@/collections/Events/hooks/validateEventRegistration'
import { verifyFormTurnstile } from '@/hooks/verifyFormTurnstile'
import { wrapFormEmails } from '@/hooks/wrapFormEmails'

import { Page } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { formatSEOTitle } from '@/utilities/mergeOpenGraph'

const generateTitle: GenerateTitle<Page> = ({ doc }) => {
  return formatSEOTitle(doc?.title)
}

const generateURL: GenerateURL<Page> = ({ doc }) => {
  const url = getServerSideURL()

  const pathname = doc?.slug && doc.slug !== 'home' ? `/${encodeURIComponent(doc.slug)}` : '/'
  return new URL(pathname, url).href
}

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages'],
    overrides: {
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: [],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    beforeEmail: wrapFormEmails,
    fields: {
      payment: false,
    },
    formOverrides: {
      admin: {
        livePreview: {
          url: ({ data }) =>
            data?.id != null
              ? `/form-preview/${encodeURIComponent(String(data.id))}`
              : null,
        },
        preview: (data) =>
          data?.id != null
            ? `/form-preview/${encodeURIComponent(String(data.id))}`
            : null,
      },
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => [
                  ...rootFeatures,
                  FixedToolbarFeature(),
                  HeadingFeature({
                    enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'],
                  }),
                ],
              }),
            }
          }

          return field
        })
      },
    },
    formSubmissionOverrides: {
      access: {
        create: () => true,
        read: isAdminOrEditor,
        update: () => false,
        delete: isAdminOrEditor,
      },
      admin: {
        defaultColumns: ['form', 'createdAt'],
      },
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'job',
          type: 'relationship',
          relationTo: 'jobs',
          admin: {
            readOnly: true,
            description: 'The opportunity this application was submitted for.',
          },
        },
        {
          name: 'jobTitle',
          type: 'text',
          admin: {
            readOnly: true,
            description: 'The opportunity title at the time of submission.',
          },
        },
        {
          name: 'event',
          type: 'relationship',
          relationTo: 'events',
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'eventTitle',
          type: 'text',
          admin: {
            readOnly: true,
            description: 'The event title when this registration was submitted.',
          },
        },
      ],
      hooks: {
        beforeValidate: [verifyFormTurnstile, validateJobApplication, validateEventRegistration],
      },
    },
  }),
]
