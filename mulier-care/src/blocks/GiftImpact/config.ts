import type { Block } from 'payload'

export const GiftImpact: Block = {
  slug: 'giftImpact',
  interfaceName: 'GiftImpactBlock',
  labels: {
    singular: 'Gift Impact',
    plural: 'Gift Impact Sections',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'YOUR GENEROSITY AT WORK',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'What your gift makes possible.',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional introduction above the giving options.',
      },
    },
    {
      name: 'giftOptions',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 8,
      labels: {
        singular: 'Giving Option',
        plural: 'Giving Options',
      },
      admin: {
        components: {
          RowLabel: '@/blocks/GiftImpact/RowLabel#RowLabel',
        },
        description:
          'Add amounts in US dollars and outcomes confirmed by Mulier Care. Drag to arrange the options; the first option is selected initially. For a slider, arrange amounts from lowest to highest.',
      },
      fields: [
        {
          name: 'amount',
          type: 'number',
          required: true,
          min: 1,
          admin: {
            description: 'Enter dollars, not cents. For example, enter 25 for $25.',
          },
        },
        {
          name: 'title',
          label: 'Outcome title',
          type: 'text',
          required: true,
          admin: {
            description:
              'A short description of what this amount supports. Use confirmed costs and avoid implying a guaranteed service unless that is accurate.',
          },
        },
        {
          name: 'description',
          label: 'Outcome description',
          type: 'textarea',
          admin: {
            description: 'Optional supporting sentence explaining the difference this gift can make.',
          },
        },
        {
          name: 'link',
          label: 'Button destination',
          type: 'group',
          fields: [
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
                description: 'Select the website page this giving option should open.',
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
                description:
                  'Paste the full link, including https://. This can link directly to Amplify or another donation service. Only include amount parameters confirmed by that service.',
              },
            },
            {
              name: 'newTab',
              label: 'Open in a new tab',
              type: 'checkbox',
              defaultValue: false,
            },
          ],
        },
      ],
    },
    {
      name: 'buttonLabel',
      type: 'text',
      required: true,
      defaultValue: 'Give this amount',
    },
    {
      name: 'buttonLink',
      label: 'Section CTA destination',
      type: 'group',
      admin: {
        description: 'The destination for the ending CTA button, independent of the individual giving option links.',
      },
      fields: [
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
            description: 'Paste the full external link, including https://.',
          },
        },
        {
          name: 'newTab',
          label: 'Open in a new tab',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'note',
      label: 'Supporting note',
      type: 'textarea',
      admin: {
        description:
          'Optional clarification below the options. Explain whether these are estimated examples and whether donations support the overall mission rather than a specific item.',
      },
    },
  ],
}
