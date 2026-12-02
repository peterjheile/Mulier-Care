import type { CollectionConfig } from 'payload'

import { isAdminOrEditor } from '@/access/isAdminOrEditor'
import { canReadPublished } from '@/access/canReadPublished'

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',

  labels: {
    singular: 'Team Member',
    plural: 'Team Members',
  },

  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'position', 'group', '_status'],
    description:
      'Manage leadership, medical staff, spiritual support, and board members.',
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
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description:
          'The public display name, including a preferred title if appropriate.',
      },
    },
    {
      name: 'position',
      type: 'text',
      required: true,
      admin: {
        description:
          'For example: Executive Director, Medical Director, or Board Chair.',
      },
    },
    {
      name: 'group',
      type: 'select',
      required: true,
      options: [
        { label: 'Leadership', value: 'leadership' },
        { label: 'Medical Team', value: 'medical' },
        { label: 'Spiritual Support', value: 'spiritual' },
        { label: 'Board of Directors', value: 'board' },
      ],
      admin: {
        position: 'sidebar',
        description:
          'Used to organize members in the CMS. It does not automatically place them on a page.',
      },
    },
    {
      name: 'credentials',
      type: 'text',
      admin: {
        description: 'Optional professional credentials, such as MD or RN.',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: {
          contains: 'image',
        },
      },
      admin: {
        description:
          'Optional. Portrait-oriented photos work best. Text-only sections never display photos.',
      },
    },
    {
      name: 'introduction',
      type: 'textarea',
      maxLength: 320,
      admin: {
        description:
          'Optional short introduction shown on portrait cards and featured profiles.',
      },
    },
    {
      name: 'biography',
      type: 'textarea',
      admin: {
        description:
          'Optional longer biography. Use blank lines between paragraphs. Cards show it under “Read biography”; featured profiles display it directly.',
      },
    },
  ],
}