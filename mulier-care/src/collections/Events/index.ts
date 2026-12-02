import type { CollectionConfig } from 'payload'
import { APIError, slugField } from 'payload'

import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'

import { isAdminOrEditor } from '@/access/isAdminOrEditor'
import { canReadPublished } from '@/access/canReadPublished'

export const Events: CollectionConfig = {
  slug: 'events',

  labels: {
    singular: 'Event',
    plural: 'Events',
  },

  admin: {
    defaultColumns: [
      'form',
      'jobTitle',
      'eventTitle',
      'createdAt',
    ],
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
    maxPerDoc: 25,
  },

  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        const event = {
          ...originalDoc,
          ...data,
        }

        // Allow incomplete drafts while an editor is creating an event.
        if (event._status !== 'published') return data

        const startsAt = Date.parse(event.startsAt)
        const endsAt = Date.parse(event.endsAt)

        if (!Number.isFinite(startsAt) || !Number.isFinite(endsAt)) {
          throw new APIError(
            'Add valid start and end dates before publishing.',
            400,
          )
        }

        if (endsAt <= startsAt) {
          throw new APIError(
            'The event must end after its start time.',
            400,
          )
        }

        if (event.registrationClosesAt) {
          const deadline = Date.parse(event.registrationClosesAt)

          if (!Number.isFinite(deadline) || deadline > startsAt) {
            throw new APIError(
              'Registration must close at or before the event starts.',
              400,
            )
          }
        }

        return data
      },
    ],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 240,
      admin: {
        description: 'A short introduction used on event cards.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'An optional promotional photo for this event.',
      },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: () => [
          ParagraphFeature(),
          HeadingFeature({
            enabledHeadingSizes: ['h2', 'h3'],
          }),
          BoldFeature(),
          ItalicFeature(),
          OrderedListFeature(),
          UnorderedListFeature(),
          LinkFeature({
            enabledCollections: [],
          }),
          FixedToolbarFeature(),
        ],
      }),
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startsAt',
          type: 'date',
          required: true,
          admin: {
            width: '50%',
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
        {
          name: 'endsAt',
          type: 'date',
          required: true,
          admin: {
            width: '50%',
            description: 'The event leaves upcoming listings after this time.',
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
      ],
    },
    {
      name: 'locationName',
      type: 'text',
      required: true,
      admin: {
        description: 'The venue name, or “Online” for a virtual event.',
      },
    },
    {
      name: 'address',
      type: 'textarea',
      admin: {
        description: 'Optional street address and arrival information.',
      },
    },
    {
      name: 'eventStatus',
      type: 'select',
      required: true,
      defaultValue: 'scheduled',
      options: [
        { label: 'Scheduled', value: 'scheduled' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: {
        position: 'sidebar',
        description:
          'Cancelled events remain accessible by their URL but leave upcoming listings.',
      },
    },
    {
      type: 'collapsible',
      label: 'Registration',
      fields: [
        {
          name: 'registrationForm',
          type: 'relationship',
          relationTo: 'forms',
          admin: {
            description:
              'Optional. Choose an event registration form. You can reuse it across events; keep it separate from job and general contact forms.',
          },
        },
        {
          name: 'registrationOpen',
          type: 'checkbox',
          defaultValue: true,
          admin: {
            description: 'Turn this off to close registration manually.',
          },
        },
        {
          name: 'registrationClosesAt',
          type: 'date',
          admin: {
            description:
              'Optional earlier deadline. Otherwise, registration closes when the event starts.',
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
      ],
    },

    slugField(),
  ],
}