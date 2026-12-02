import type { RichTextContentBlock as Props } from '@/payload-types'

import RichText from '@/components/RichText'

export function RichTextContentBlock({ title, content }: Props) {
  if (!content) return null

  return (
    <section className="px-6 lg:px-12">
      <div className="mx-auto w-full max-w-3xl">
        {title && (
          <h2
            className="
              mb-8 font-heading text-3xl leading-tight
              tracking-tight text-primary text-balance
              sm:text-4xl lg:text-5xl
            "
          >
            {title}
          </h2>
        )}

        <RichText
          data={content}
          variant="body"
          className="rich-content min-w-0 break-words"
        />
      </div>
    </section>
  )
}