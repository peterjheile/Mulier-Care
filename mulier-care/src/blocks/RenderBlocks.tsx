import type { ComponentType } from 'react'

import type { Page } from '@/payload-types'

import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { AccordionGalleryBlock } from '@/blocks/AccordianGallery/Component'
import { StatsRowBlock } from '@/blocks/StatsRow/Component'
import { JobListingsBlock } from '@/blocks/JobListings/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { EventListingsBlock } from '@/blocks/EventListings/Component'
import { MissionStatementBlock } from '@/blocks/About/MissionStatement'
import { GivingDirectoryBlock } from '@/blocks/GivingDirectory/Component'
import { VideoTestimoniesBlock } from '@/blocks/VideoTestimonies/Component'
import { HighlightedTestimoniesBlock } from '@/blocks/HighlightedTestimonies/Component'
import { TestimonyGridBlock } from '@/blocks/TestimonyGrid/Component'
import { QuoteBlock } from '@/blocks/Quote/Component'
import { TeamHighImpactBlock } from '@/blocks/TeamHighImpact/Component'
import { TeamMediumImpactBlock } from '@/blocks/TeamMediumImpact/Component'
import { TeamLowImpactBlock } from '@/blocks/TeamLowImpact/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { GiftImpactBlock } from '@/blocks/GiftImpact/Component'
import { RichTextContentBlock } from '@/blocks/RichTextContent/Component'
import { ContactSectionBlock } from '@/blocks/ContactSection/Component'

const blockComponents = {
  content: ContentBlock,
  formBlock: FormBlock,
  cta: CallToActionBlock,
  accordionGallery: AccordionGalleryBlock,
  statsRow: StatsRowBlock,
  jobListings: JobListingsBlock,
  faq: FAQBlock,
  eventListings: EventListingsBlock,
  missionStatement: MissionStatementBlock,
  givingDirectory: GivingDirectoryBlock,
  videoTestimonies: VideoTestimoniesBlock,
  highlightedTestimonies: HighlightedTestimoniesBlock,
  testimonyGrid: TestimonyGridBlock,
  quote: QuoteBlock,
  teamHighImpact: TeamHighImpactBlock,
  teamMediumImpact: TeamMediumImpactBlock,
  teamLowImpact: TeamLowImpactBlock,
  giftImpact: GiftImpactBlock,
  richTextContent: RichTextContentBlock,
  contactSection: ContactSectionBlock,
}

type PageBlock = NonNullable<Page['layout']>[number]

type Props = {
  blocks?: Page['layout']
}

type RenderedBlockProps = PageBlock & {
  disableInnerContainer?: boolean
}

function isRegisteredBlock(type: string): type is keyof typeof blockComponents {
  return Object.prototype.hasOwnProperty.call(blockComponents, type)
}

export function RenderBlocks({ blocks }: Props) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null

  return (
    <>
      {blocks.map((block, index) => {
        if (!block || !isRegisteredBlock(block.blockType)) return null

        // Each registry key must match its component's blockType.
        // TypeScript loses that relationship during this dynamic lookup.
        const Block = blockComponents[
          block.blockType
        ] as ComponentType<RenderedBlockProps>

        return (
          <div
            key={block.id ?? index}
            className={
              block.blockType === 'formBlock'
                ? 'my-16 mx-auto w-full max-w-7xl px-6 lg:px-12'
                : 'my-16'
            }
          >
            <Block {...block} disableInnerContainer />
          </div>
        )
      })}
    </>
  )
}