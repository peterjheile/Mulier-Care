import type { Block, Field } from 'payload'

const eyebrow = (): Field => ({
  name: 'eyebrow',
  type: 'text',
})

const title = (): Field => ({
  name: 'title',
  type: 'text',
  required: true,
})

const description = (): Field => ({
  name: 'description',
  type: 'textarea',
})

const imageField = (
  name: string,
  label: string,
  required = false,
): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  required,
  filterOptions: {
    mimeType: { contains: 'image/' },
  },
})

export const MissionStatement: Block = {
  slug: 'missionStatement',
  interfaceName: 'MissionStatementBlock',
  labels: {
    singular: 'Mission Statement',
    plural: 'Mission Statements',
  },
  fields: [
    eyebrow(),
    {
      name: 'statement',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'The main statement. Keep it short enough to read in one breath.',
      },
    },
    {
      name: 'accentPhrase',
      type: 'text',
      admin: {
        description:
          'Optional final words of the same statement. These appear in gold italics.',
      },
    },
    description(),
  ],
}
