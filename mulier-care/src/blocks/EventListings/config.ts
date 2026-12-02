import type { Block } from 'payload'

export const EventListings: Block = {
  slug: 'eventListings',
  interfaceName: 'EventListingsBlock',

  labels: {
    singular: 'Event Listings',
    plural: 'Event Listings',
  },

  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'COME TOGETHER',
    },
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Good things happen when we gather.',
    },
    {
      name: 'description',
      type: 'textarea',
      defaultValue:
        'Join us for meaningful moments that bring our community together in support of mothers and families.',
    },
    {
      name: 'limit',
      type: 'number',
      required: true,
      defaultValue: 6,
      min: 1,
      max: 24,
      admin: {
        description:
          'Maximum number of upcoming events shown. Events appear in date order.',
      },
    },
  ],
}