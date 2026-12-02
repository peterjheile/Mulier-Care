import type { Field, GroupField } from 'payload'

import {
  FixedToolbarFeature,
  lexicalEditor,
  ParagraphFeature,
  TextStateFeature,
} from '@payloadcms/richtext-lexical'


function highImpactButton(
  name: 'primaryButton' | 'secondaryButton',
  label: string,
  defaultLabel: string,
): GroupField {
  return {
    name,
    label,
    type: 'group',
    admin: {
      condition: (_, siblingData) => siblingData?.type === 'highImpact',
    },
    fields: [
      {
        name: 'label',
        label: 'Button text',
        type: 'text',
        required: true,
        defaultValue: defaultLabel,
      },
      {
        name: 'type',
        label: 'Link type',
        type: 'radio',
        required: true,
        defaultValue: 'reference',
        options: [
          { label: 'Website page', value: 'reference' },
          { label: 'External URL', value: 'custom' },
        ],
        admin: { layout: 'horizontal' },
      },
      {
        name: 'reference',
        label: 'Page',
        type: 'relationship',
        relationTo: ['pages'],
        required: true,
        admin: {
          condition: (_, siblingData) => siblingData?.type === 'reference',
        },
      },
      {
        name: 'url',
        label: 'External URL',
        type: 'text',
        required: true,
        admin: {
          condition: (_, siblingData) => siblingData?.type === 'custom',
          placeholder: 'https://',
          description: 'Paste the full external address, including https://.',
        },
      },
      {
        name: 'newTab',
        label: 'Open in a new tab',
        type: 'checkbox',
        defaultValue: false,
      },
    ],
  }
}

export const hero: Field = {
  name: 'hero',
  type: 'group',
  label: false,
  fields: [
    {
      name: 'type',
      type: 'select',
      label: 'Hero Type',
      required: true,
      defaultValue: 'lowImpact',
      options: [
        {
          label: 'High Impact',
          value: 'highImpact',
        },
        {
          label: 'Low Impact',
          value: 'lowImpact',
        },
      ],
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Background Image',
      filterOptions: {
        mimeType: { contains: 'image/' }
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Hero Title',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.type === 'lowImpact',
      },
    },
    {
      name: 'highImpactTitle',
      type: 'richText',
      required: true,
      label: 'Hero Title',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.type === 'highImpact',
        description:
          'Enter your title, then select words and choose Accent to highlight them.',
      },
      editor: lexicalEditor({
        features: () => [
          ParagraphFeature(),
          FixedToolbarFeature(),
          TextStateFeature({
            state: {
              heroStyle: {
                accent: {
                  label: 'Accent',
                  css: {
                    'font-style': 'italic',
                  },
                },
              },
            },
          }),
        ],
      }),
    },
    {
      name: 'logoImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Logo Image',
      filterOptions: {
        mimeType: { contains: 'image/'},
      },
      admin: {
        condition: (_, siblingData) =>
          siblingData?.type === 'highImpact',
      },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      required: true,
      label: 'Subtitle',
      admin: {
        condition: (_, siblingData) => 
          siblingData?.type === 'lowImpact',
      },
    },
    highImpactButton('primaryButton', 'Primary button', 'Give Today'),
    highImpactButton('secondaryButton', 'Secondary button', 'Learn More'),
    {
      name: 'enableCTA',
      type: 'checkbox',
      label: 'Show CTA button',
      defaultValue: false,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'lowImpact',
        description: 'Add a button below the subtitle.',
      },
    },
    {
      name: 'cta',
      type: 'group',
      label: 'CTA button',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.type === 'lowImpact' && Boolean(siblingData?.enableCTA),
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Button text',
          required: true,
          defaultValue: 'Give Today',
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Link to page',
          required: true,
          admin: {
            description:
              'Choose a live page. Pages with unpublished edits are included if a published version is still live.',
          },
          filterOptions: async ({ req }) => {
            const { docs } = await req.payload.find({
              collection: 'pages',
              req,
              draft: false,
              overrideAccess: false,
              depth: 0,
              pagination: false,
              limit: 0,
              where: { _status: { equals: 'published' } },
              select: { slug: true },
            })

            if (docs.length === 0) return false

            return { id: { in: docs.map((page) => page.id) } }
          },
        },
      ],
    },
  ],
}
