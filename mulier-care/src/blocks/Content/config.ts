import type { Block } from 'payload'

export const Content: Block = {
  slug: 'content',
  interfaceName: 'ContentBlock',
  labels: {
    singular: 'Text & Image Stack',
    plural: 'Text & Image Stacks',
  },
  fields: [
    {
      name: 'textPosition',
      type: 'radio',
      defaultValue: 'left',
      required: true,
      options: [
        { label: 'Text on the left', value: 'left' },
        { label: 'Text on the right', value: 'right' },
      ],
      admin: {
        layout: 'horizontal',
        description:
          'Applies to every group. On mobile, text appears first.',
      },
    },
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Section eyebrow',
      admin: {
        description: 'One shared eyebrow for the entire block.',
      },
    },
    {
      name: 'groups',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 8,
      labels: {
        singular: 'Content group',
        plural: 'Content groups',
      },
      admin: {
        components: {
          RowLabel: '@/blocks/Content/RowLabel#RowLabel',
        },
        description:
          'Each group pairs a title and description with an image. Drag groups to change their order.',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
          admin: {
            description: 'Use blank lines to separate paragraphs.',
          },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
  ],
}