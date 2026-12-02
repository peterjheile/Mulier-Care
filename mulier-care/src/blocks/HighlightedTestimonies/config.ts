import type { Block } from 'payload'

export const HighlightedTestimonies: Block = {
  slug: 'highlightedTestimonies',
  interfaceName: 'HighlightedTestimoniesBlock',
  // Short SQL name keeps nested table and constraint names manageable.
  dbName: 't_highlights',
  labels: {
    singular: 'Highlighted Testimonies',
    plural: 'Highlighted testimony sections',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: { description: 'Optional small label above the section title.' },
    },
    {
      name: 'title',
      type: 'text',
      admin: {
        description:
          'Optional section heading. Leave blank when the page already introduces this content.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: { description: 'Optional short introduction.' },
    },
    {
      name: 'testimonies',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Testimony', plural: 'Testimonies' },
      admin: {
        description:
          'Select stories to highlight and drag the rows to set their order. Each testimony must have a title, quote, attribution, and photo to appear in the selection list. Longer stories are optional.',
      },
      fields: [
        {
          name: 'testimony',
          type: 'relationship',
          relationTo: 'testimonies',
          required: true,
          filterOptions: {
            and: [
              { title: { exists: true } },
              { title: { not_equals: '' } },
              { quote: { exists: true } },
              { quote: { not_equals: '' } },
              { attribution: { exists: true } },
              { attribution: { not_equals: '' } },
              { photo: { exists: true } },
            ],
          },
          admin: {
            description:
              'Missing a testimony? Open it in the Testimonies collection, add its title, quote, attribution, and photo, then save it before selecting it here.',
          },
        },
      ],
    },
  ],
}
