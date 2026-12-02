import type { Block } from 'payload'

export const TestimonyGrid: Block = {
  slug: 'testimonyGrid',
  interfaceName: 'TestimonyGridBlock',
  // Short SQL name keeps nested table and constraint names manageable.
  dbName: 't_grid',
  labels: {
    singular: 'Testimony Grid',
    plural: 'Testimony grids',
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
          'Select testimonies whose quotes should be visible in full. Drag the rows to set their display order.',
      },
      fields: [
        {
          name: 'testimony',
          type: 'relationship',
          relationTo: 'testimonies',
          required: true,
        },
      ],
    },
  ],
}
