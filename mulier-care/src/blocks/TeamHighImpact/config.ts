import type { Block } from 'payload'

export const TeamHighImpact: Block = {
  slug: 'teamHighImpact',
  interfaceName: 'TeamHighImpactBlock',
  dbName: 'team_high',
  labels: {
    singular: 'Team — high impact',
    plural: 'Team — high impact sections',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: { description: 'Optional small label above the heading.' },
    },
    {
      name: 'title',
      type: 'text',
      admin: { description: 'Optional section heading.' },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: { description: 'Optional introduction to this group of people.' },
    },
    {
      name: 'members',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Member', plural: 'Members' },
      admin: {
        description:
          'Featured profiles. Select members and drag the rows to set their order. Publish each member to display them on the website.',
      },
      fields: [
        {
          name: 'member',
          type: 'relationship',
          relationTo: 'team-members',
          required: true,
        },
      ],
    },
  ],
}
