import type { CollectionConfig } from 'payload'

import { isAdminOrEditor } from '@/access/isAdminOrEditor'
import { canReadPublished } from '@/access/canReadPublished'
import { getYouTubeVideoID } from '@/utilities/getYouTubeVideoID'

export const Testimonies: CollectionConfig = {
  slug: 'testimonies',

  labels: {
    singular: 'Testimony',
    plural: 'Testimonies',
  },

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'attribution', '_status', 'updatedAt'],
    description:
      'Manage stories and quotes approved for public display. Attribution, story text, photos, and videos should all match what the contributor agreed to share.',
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

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'A short public headline that introduces the story.',
      },
    },
    {
      name: 'topic',
      type: 'text',
      admin: {
        description:
          'Optional short label, such as “Finding support” or “Feeling heard”.',
      },
    },
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      maxLength: 700,
      admin: {
        description:
          'The main quotation. Use the contributor’s approved words without adding surrounding quotation marks.',
      },
    },
    {
      name: 'attribution',
      type: 'text',
      required: true,
      defaultValue: 'Anonymous',
      admin: {
        description:
          'Public attribution: an approved name or a description such as “A mother supported by Mulier Care”.',
      },
    },
    {
      name: 'story',
      type: 'textarea',
      admin: {
        description:
          'Optional longer story. Separate paragraphs with blank lines.',
      },
    },
    {
      type: 'collapsible',
      label: 'Photo and video',
      fields: [
        {
          name: 'photo',
          type: 'upload',
          relationTo: 'media',
          filterOptions: {
            mimeType: { contains: 'image/' },
          },
          admin: {
            description:
              'Optional image for highlighted stories or a custom thumbnail for a YouTube video.',
          },
        },
        {
          name: 'youtubeURL',
          label: 'YouTube video URL',
          type: 'text',
          hooks: {
            beforeValidate: [
              ({ value }) =>
                typeof value === 'string' ? value.trim() || null : value,
            ],
          },
          validate: (value: string | null | undefined) => {
            if (!value?.trim()) return true
            return (
              Boolean(getYouTubeVideoID(value)) ||
              'Enter a full HTTPS YouTube video link, such as https://www.youtube.com/watch?v=M7lc1UVf-VE or https://youtu.be/M7lc1UVf-VE.'
            )
          },
          admin: {
            placeholder: 'https://www.youtube.com/watch?v=...',
            description:
              'Optional. Paste a public or unlisted YouTube video link with embedding enabled. Leave blank for a written testimony.',
          },
        },
      ],
    },
  ],
}
