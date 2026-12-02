import type { FAQBlock as FAQBlockProps } from '@/payload-types'
import RichText from '@/components/RichText'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

import { FAQItem } from './Faqitem.client'

export function FAQBlock({
  eyebrow,
  title,
  description,
  questions,
}: FAQBlockProps) {
  const visibleQuestions = (questions ?? []).filter((item) =>
    item.question?.trim(),
  )

  if (visibleQuestions.length === 0) return null

  const hasHeader = Boolean(
    eyebrow?.trim() || title?.trim() || description?.trim(),
  )

  return (
    <section
      aria-label={title?.trim() || 'Frequently asked questions'}
      className="py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <div
          className={cn(
            hasHeader
              ? 'grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20'
              : 'mx-auto w-full max-w-3xl',
          )}
        >
          {hasHeader && (
            <Reveal className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              {eyebrow?.trim() && (
                <p className="eyebrow-editorial mb-5">{eyebrow}</p>
              )}

              {title?.trim() && (
                <h2 className="break-words font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
                  {title}
                </h2>
              )}

              {description?.trim() && (
                <p className="mt-5 max-w-xl break-words font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
                  {description}
                </p>
              )}
            </Reveal>
          )}

          <div className="min-w-0 border-t border-line">
            {visibleQuestions.map(({ id, question, answer }, index) => (
              <Reveal key={id ?? index} delay={Math.min(index, 2) * 0.06}>
                <FAQItem question={question}>
                  {answer?.root && (
                    <RichText
                      data={answer}
                      className="rich-content min-w-0 break-words text-base sm:text-base"
                    />
                  )}
                </FAQItem>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
