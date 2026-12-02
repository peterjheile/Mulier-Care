import type { Block } from 'payload'

import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'

export const RichTextContent: Block = {
  slug: 'richTextContent',
  interfaceName: 'RichTextContentBlock',

  labels: {
    singular: 'Rich Text Content',
    plural: 'Rich Text Content Sections',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      admin: {
        description:
          'Optional section heading. Leave empty if the page hero already introduces this content.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: [
          ParagraphFeature(),
          HeadingFeature({
            enabledHeadingSizes: ['h2', 'h3', 'h4'],
          }),
          BoldFeature(),
          ItalicFeature(),
          UnorderedListFeature(),
          OrderedListFeature(),
          BlockquoteFeature(),
          LinkFeature({
            // URL links work with the existing RichText renderer.
            enabledCollections: [],
          }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
      admin: {
        description:
          'Add your page content here. For links, enter a website URL or a path such as /contact.',
      },
    },
  ],
}