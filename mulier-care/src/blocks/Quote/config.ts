import type { Block } from 'payload'

export const Quote: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: {
    singular: 'Quote',
    plural: 'Quotes',
  },
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'An inspiring quotation that reflects Mulier Care’s mission. Enter the words without surrounding quotation marks.',
      },
    },
    {
      name: 'attribution',
      type: 'text',
      required: true,
      admin: {
        description:
          'Who said it, or the source. For Scripture, include the book, chapter, and verse.',
      },
    },
    {
      name: 'impact',
      type: 'radio',
      required: true,
      defaultValue: 'medium',
      options: [
        { label: 'Low impact', value: 'low' },
        { label: 'Medium impact', value: 'medium' },
        { label: 'High impact', value: 'high' },
      ],
      admin: {
        layout: 'horizontal',
        description:
          'Choose how prominently this quote should appear on the page.',
      },
    },
  ],
}
