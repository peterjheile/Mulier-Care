import type { CollectionConfig } from 'payload'

import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import { isAdminOrEditor } from '@/access/isAdminOrEditor'
import { canReadPublished } from '@/access/canReadPublished'
import { protectHomeSlug } from './hooks/protectHomeSlug'

import { Content } from '@/blocks/Content/config'
import { AccordionGallery } from '@/blocks/AccordianGallery/config'
import { StatsRow } from '@/blocks/StatsRow/config'
import { JobListings } from '@/blocks/JobListings/config'
import { FAQ } from '@/blocks/FAQ/config'
import { FormBlock } from '@/blocks/Form/config'
import { EventListings } from '@/blocks/EventListings/config'
import { VideoTestimonies } from '@/blocks/VideoTestimonies/config'
import { HighlightedTestimonies } from '@/blocks/HighlightedTestimonies/config'
import { TestimonyGrid } from '@/blocks/TestimonyGrid/config'
import { Quote } from '@/blocks/Quote/config'
import { TeamHighImpact } from '@/blocks/TeamHighImpact/config'
import { TeamMediumImpact } from '@/blocks/TeamMediumImpact/config'
import { TeamLowImpact } from '@/blocks/TeamLowImpact/config'
import { CallToAction } from '@/blocks/CallToAction/config'
import { GiftImpact } from '@/blocks/GiftImpact/config'
import { RichTextContent } from '@/blocks/RichTextContent/config'
import { ContactSection } from '@/blocks/ContactSection/config'

import {
  MissionStatement,
} from '@/blocks/About/config'
import { GivingDirectory } from '@/blocks/GivingDirectory/config'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: isAdminOrEditor,
    delete: isAdminOrEditor,
    read: canReadPublished,
    update: isAdminOrEditor,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Page Sections',
              blocks: [
                Content, 
                AccordionGallery, 
                StatsRow, 
                JobListings, 
                FAQ, 
                FormBlock, 
                EventListings, 
                MissionStatement,
                GivingDirectory,
                VideoTestimonies,
                HighlightedTestimonies,
                TestimonyGrid,
                Quote,
                TeamHighImpact,
                TeamMediumImpact,
                TeamLowImpact,
                CallToAction,
                GiftImpact,
                RichTextContent,
                ContactSection,
              ]
            }
          ]
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt, protectHomeSlug],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 20,
  },
}
