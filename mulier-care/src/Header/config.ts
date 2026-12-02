import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { linkGroup } from '@/fields/linkGroup'
import { revalidateHeader } from './hooks/revalidateHeader'

import { anyone } from '../access/anyone'
import { isAdminOrEditor } from '../access/isAdminOrEditor'

export const Header: GlobalConfig = {
  slug: 'header',

  access: {
    read: anyone,
    update: isAdminOrEditor,
  },

  fields: [
    {
      name: 'navItems',
      type: 'array',
      label: 'Navigation Items',
      maxRows: 6,

      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },

      fields: [
        {
          name: 'type',
          type: 'radio',
          label: 'Navigation Type',
          defaultValue: 'link',
          required: true,
          options: [
            { label: 'Direct Link', value: 'link' },
            { label: 'Dropdown Group', value: 'group' },
          ],
          admin: {
            layout: 'horizontal',
          },
        },

        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_, siblingData) =>
                (siblingData?.type ?? 'link') === 'link',
            },
          },
        }),

        {
          name: 'label',
          type: 'text',
          label: 'Group Label',
          required: true,
          admin: {
            description: 'The dropdown heading, such as “About Us”.',
            condition: (_, siblingData) => siblingData?.type === 'group',
          },
        },

        linkGroup({
          appearances: false,
          overrides: {
            label: 'Dropdown Links',
            required: true,
            minRows: 1,
            maxRows: 6,
            admin: {
              initCollapsed: true,
              description: 'Links displayed when this dropdown opens.',
              condition: (_, siblingData) => siblingData?.type === 'group',
            },
          },
        }),
      ],
    },

    {
      name: 'featuredPage',
      type: 'relationship',
      relationTo: 'pages',
      label: 'Featured page',
      filterOptions: async ({ req }) => {
        const { docs } = await req.payload.find({
          collection: 'pages',
          req,
          draft: false,
          overrideAccess: false,
          depth: 0,
          pagination: false,
          limit: 0,
          where: {
            _status: { equals: 'published' },
          },
          select: { slug: true },
        })

        if (docs.length === 0) return false

        return {
          id: { in: docs.map((page) => page.id) },
        }
      },
      admin: {
        description:
          'Shown beside the heart on the right of the desktop header. Leave empty to hide the link.',
      },
    },
  ],

  hooks: {
    afterChange: [revalidateHeader],
  },
}