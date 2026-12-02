import type { Block, Field } from 'payload'

function givingOptions(
  name: 'monetary' | 'goods',
  label: string,
  singular: string,
): Field {
  return {
    name,
    label,
    type: 'array',
    labels: { singular, plural: label },
    admin: {
      components: {
        RowLabel: '@/blocks/GivingDirectory/RowLabel#RowLabel',
      },
      description:
        'Drag rows to set the public display order. Leave this list empty to hide the section.',
    },
    fields: [
      {
        name: 'title',
        type: 'text',
        required: true,
        admin: {
          description:
            name === 'monetary'
              ? 'Example: Give online or Community Rewards.'
              : 'Name the specific item or group of items being requested.',
        },
      },
      {
        name: 'impact',
        label: 'Why this gift matters',
        type: 'textarea',
        required: true,
        maxLength: 220,
        admin: {
          description:
            'One concrete sentence. Visitors see this before opening the instructions.',
        },
      },
      {
        name: 'priority',
        type: 'select',
        required: true,
        defaultValue: 'standard',
        options: [
          { label: 'Standard — no badge', value: 'standard' },
          { label: 'High priority', value: 'priority' },
        ],
      },
      {
        name: 'steps',
        type: 'array',
        required: true,
        minRows: 1,
        labels: {
          singular: 'Instruction',
          plural: 'Instructions',
        },
        admin: {
          description:
            'Enter one action per row. Drag to reorder. Numbering is automatic.',
        },
        fields: [
          {
            name: 'instruction',
            type: 'textarea',
            required: true,
          },
        ],
      },
      {
        name: 'note',
        label: 'Practical note',
        type: 'textarea',
        admin: {
          description:
            'Optional. Useful for accepted sizes, item condition, appointment requirements, or what to write on a check.',
        },
      },
      {
        type: 'collapsible',
        label: 'Action link',
        admin: { initCollapsed: true },
        fields: [
          {
            name: 'linkType',
            type: 'radio',
            defaultValue: 'none',
            options: [
              { label: 'No link', value: 'none' },
              { label: 'Website page', value: 'page' },
              { label: 'External website', value: 'external' },
            ],
            admin: { layout: 'horizontal' },
          },
          {
            name: 'linkLabel',
            type: 'text',
            required: true,
            admin: {
              condition: (_, siblingData) =>
                ['page', 'external'].includes(siblingData?.linkType),
              description:
                'Describe the action, such as “Give online” or “View drop-off details”.',
            },
          },
          {
            name: 'page',
            type: 'relationship',
            relationTo: 'pages',
            required: true,
            admin: {
              condition: (_, siblingData) => siblingData?.linkType === 'page',
            },
          },
          {
            name: 'url',
            type: 'text',
            required: true,
            admin: {
              condition: (_, siblingData) =>
                siblingData?.linkType === 'external',
              placeholder: 'https://',
            },
          validate: (
            value: string | null | undefined,
            { siblingData }: { siblingData: unknown },
          ) => {
            const isExternal =
              typeof siblingData === 'object' &&
              siblingData !== null &&
              'linkType' in siblingData &&
              siblingData.linkType === 'external'

            if (!isExternal) return true

            const url = value?.trim()
            if (!url) return 'Enter the external website address.'

            try {
              if (new URL(url).protocol === 'https:') return true
            } catch {
              // Fall through to the validation message below.
            }

            return 'Enter a full HTTPS address, such as https://example.org/give.'
          },
          },
        ],
      },
    ],
  }
}

export const GivingDirectory: Block = {
  slug: 'givingDirectory',
  interfaceName: 'GivingDirectoryBlock',

  labels: {
    singular: 'Giving Directory',
    plural: 'Giving Directories',
  },

  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Monetary donations',
          fields: [
            {
              name: 'moneyTitle',
              type: 'text',
              defaultValue: 'Give financially',
              required: true,
            },
            {
              name: 'moneyIntro',
              type: 'textarea',
              defaultValue:
                'Choose the giving method that works best for you.',
            },
            givingOptions('monetary', 'Giving methods', 'Giving method'),
          ],
        },
        {
          label: 'In-kind donations',
          fields: [
            {
              name: 'goodsTitle',
              type: 'text',
              defaultValue: 'Give supplies',
              required: true,
            },
            {
              name: 'goodsIntro',
              type: 'textarea',
              defaultValue:
                'See which items the team is requesting before you shop or plan a drop-off.',
            },
            givingOptions('goods', 'Requested items', 'Requested item'),
          ],
        },
      ],
    },
  ],
}