import type { Block } from 'payload'

export const VideoTestimonies: Block = {
  slug: 'videoTestimonies',
  interfaceName: 'VideoTestimoniesBlock',
  // Short SQL name keeps nested table and constraint names manageable.
  dbName: 't_videos',
  labels: {
    singular: 'Video Testimonies',
    plural: 'Video testimony carousels',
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
        components: {
          RowLabel: '@/blocks/VideoTestimonies/RowLabel#RowLabel',
        },
        description:
          'Select testimonies with a YouTube video link. Add one or more and drag the rows to set the carousel order.',
      },
      fields: [
        {
          name: 'testimony',
          type: 'relationship',
          relationTo: 'testimonies',
          required: true,
          filterOptions: {
            and: [
              { youtubeURL: { exists: true } },
              { youtubeURL: { not_equals: '' } },
            ],
          },
        },
      ],
    },
  ],
}
