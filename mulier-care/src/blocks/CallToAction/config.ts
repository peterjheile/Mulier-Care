import type { Block, GroupField } from 'payload'

function actionLink(
  name: 'primaryLink' | 'secondaryLink',
  label: string,
): GroupField {
  return {
    name,
    label,
    type: 'group',
    admin: {
      condition: (_, siblingData) =>
        name === 'primaryLink' || siblingData?.enableSecondaryLink === true,
    },
    fields: [
      {
        name: 'label',
        label: 'Link text',
        type: 'text',
        required: true,
        admin: {
          description:
            'Describe the action, such as “Give today” or “Explore volunteering”.',
        },
      },
      {
        name: 'type',
        label: 'Destination type',
        type: 'radio',
        required: true,
        defaultValue: 'reference',
        options: [
          { label: 'Website page', value: 'reference' },
          { label: 'Custom URL', value: 'custom' },
        ],
        admin: {
          layout: 'horizontal',
        },
      },
      {
        name: 'reference',
        label: 'Page',
        type: 'relationship',
        relationTo: ['pages'],
        required: true,
        admin: {
          condition: (_, siblingData) =>
            siblingData?.type === 'reference',
        },
      },
      {
        name: 'url',
        label: 'URL',
        type: 'text',
        required: true,
        admin: {
          condition: (_, siblingData) =>
            siblingData?.type === 'custom',
          placeholder: 'https://',
          description:
            'Enter a destination such as https://example.org/donate or /jobs.',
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

export const CallToAction: Block = {
  slug: 'cta',
  interfaceName: 'CallToActionBlock',
  labels: {
    singular: 'Call to Action',
    plural: 'Calls to Action',
  },
  fields: [
    {
      name: 'impact',
      type: 'radio',
      required: true,
      defaultValue: 'low',
      options: [
        { label: 'Low impact', value: 'low' },
        { label: 'High impact', value: 'high' },
      ],
      admin: {
        layout: 'horizontal',
        description:
          'Low impact is a compact invitation. High impact is a prominent section with an optional image.',
      },
    },
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Optional short label above the title.',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description:
          'The main invitation, such as “Help care reach more mothers.”',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description:
          'Optional. One or two sentences explaining why this action matters.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: {
          contains: 'image/',
        },
      },
      admin: {
        condition: (_, siblingData) => siblingData?.impact === 'high',
        description:
          'Optional image for High impact. Set its alternative text and focal point in Media. Leave blank for a text-only layout.',
      },
    },

    actionLink('primaryLink', 'Primary button'),

    {
      name: 'enableSecondaryLink',
      label: 'Add a secondary link',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Optional quieter alternative to the primary button.',
      },
    },

    actionLink('secondaryLink', 'Secondary link'),
  ],
}