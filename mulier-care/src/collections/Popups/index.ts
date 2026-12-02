import { APIError, type CollectionConfig } from 'payload'

import { canReadPublished } from '@/access/canReadPublished'
import { isAdminOrEditor } from '@/access/isAdminOrEditor'

function getID(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isSafeInteger(value)) return value

  if (typeof value === 'string' && /^\d+$/.test(value)) {
    return Number(value)
  }

  if (value && typeof value === 'object' && 'id' in value) {
    return getID(value.id)
  }

  return undefined
}

export const Popups: CollectionConfig = {
  slug: 'popups',

  labels: {
    singular: 'Popup',
    plural: 'Popups',
  },

  admin: {
    useAsTitle: 'internalName',
    defaultColumns: ['internalName', 'targetPage', '_status', 'updatedAt'],
    description:
      'Publish a popup to activate it on its target page. Unpublish it to turn it off.',
  },

  access: {
    create: isAdminOrEditor,
    read: canReadPublished,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
    readVersions: isAdminOrEditor,
  },

  versions: {
    drafts: true,
    maxPerDoc: 20,
  },

  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req }) => {
        const status = data._status ?? originalDoc?._status
        if (status !== 'published') return data

        const targetPage =
          data.targetPage === undefined
            ? originalDoc?.targetPage
            : data.targetPage

        const pageID = getID(targetPage)

        if (pageID == null) {
          throw new APIError('Choose a target page before publishing.', 400)
        }

        const existing = await req.payload.find({
          collection: 'popups',
          req,
          overrideAccess: true,
          draft: false,
          depth: 0,
          limit: 1,
          select: { internalName: true },
          where: {
            and: [
              { targetPage: { equals: pageID } },
              { _status: { equals: 'published' } },
              ...(originalDoc?.id != null
                ? [{ id: { not_equals: originalDoc.id } }]
                : []),
            ],
          },
        })

        const conflict = existing.docs[0]

        if (conflict) {
          throw new APIError(
            `“${conflict.internalName}” is already published on this page. Unpublish it or choose another page.`,
            409,
          )
        }

        return data
      },
    ],
  },

  fields: [
    {
      name: 'internalName',
      label: 'Internal name',
      type: 'text',
      required: true,
      admin: {
        description:
          'For the admin list. Example: “Homepage — newsletter invitation”.',
      },
      access: {
        read: ({ req }) =>
          req.user?.role === 'admin' || req.user?.role === 'editor',
      },
    },
    {
      name: 'targetPage',
      label: 'Target page',
      type: 'relationship',
      relationTo: 'pages',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Only one popup can be published per page.',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'The headline visitors see.',
      },
    },
    {
      name: 'description',
      label: 'Short description',
      type: 'textarea',
      admin: {
        description: 'One or two sentences explaining the invitation.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image/' },
      },
      admin: {
        description: 'Optional. A wide photograph works best.',
      },
    },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      admin: {
        description:
          'Optional. Choose the newsletter form or another general form. Leave blank for an announcement. Job and event application forms belong on their own detail pages.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'delaySeconds',
          label: 'Open after (seconds)',
          type: 'number',
          required: true,
          defaultValue: 30,
          min: 0,
          max: 600,
          admin: {
            width: '50%',
            step: 1,
            description:
              'The visitor must also scroll past the hero. Use 0 for testing.',
          },
        },
        {
          name: 'repeatDays',
          label: 'Show again after dismissal (days)',
          type: 'number',
          required: true,
          defaultValue: 30,
          min: 1,
          max: 365,
          admin: {
            width: '50%',
            step: 1,
          },
        },
      ],
    },
  ],
}