import type { QuoteBlock as QuoteBlockProps } from '@/payload-types'

import { LowImpactQuote } from './LowImpact'
import { MediumImpactQuote } from './MediumImpact'
import { HighImpactQuote } from './HighImpact'

const impacts = {
  low: LowImpactQuote,
  medium: MediumImpactQuote,
  high: HighImpactQuote,
}

// Each design owns its own container so the high impact quote can run edge to edge.
export function QuoteBlock({ quote, attribution, impact }: QuoteBlockProps) {
  // Live preview may contain a newly added, incomplete block.
  if (!quote?.trim()) return null

  const QuoteToRender = impacts[impact ?? 'medium'] ?? MediumImpactQuote

  return <QuoteToRender quote={quote} attribution={attribution} />
}