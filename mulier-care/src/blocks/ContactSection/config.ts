import type { Block } from 'payload'

export const ContactSection: Block = {
  slug: 'contactSection',
  interfaceName: 'ContactSectionBlock',

  labels: {
    singular: 'Contact Section',
    plural: 'Contact Sections',
  },

  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'Get in touch',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'We would love to hear from you.',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description:
          'A short introduction above the contact details and form.',
      },
    },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
      admin: {
        description:
          'Select the contact form to display. Manage its fields and email notifications in Forms.',
      },
    },
  ],
}