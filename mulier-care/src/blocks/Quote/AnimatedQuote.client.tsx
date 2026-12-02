'use client'

import { LazyMotion, domAnimation, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'

import { easeOutExpo } from '@/components/Reveal'

type Props = {
  text: string
  className?: string
}

const wordVariants = {
  hidden: { opacity: 0, y: '0.5em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
}

/** Quote whose words rise into place one after another when it scrolls into view. */
export function AnimatedQuote({ text, className }: Props) {
  const reduce = useReducedMotion()

  // Keep whitespace tokens so line breaks and wrapping are preserved.
  const tokens = text.split(/(\s+)/)
  const words = tokens.filter((token) => token.trim()).length

  // Longer quotes animate faster so the whole reveal stays under ~1.6s.
  const stagger = Math.min(0.07, 1.6 / Math.max(words, 1))

  return (
    <LazyMotion features={domAnimation} strict>
      <m.p
        className={className}
        initial={reduce ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      >
        {/* Screen readers get the plain text; the animated copy is decorative. */}
        <span className="sr-only">{text}</span>

        <span aria-hidden="true">
          {tokens.map((token, index) => {
            if (token.trim()) {
              return (
                <m.span key={index} variants={wordVariants} className="inline-block">
                  {token}
                </m.span>
              )
            }

            return token.includes('\n') ? <br key={index} /> : ' '
          })}
        </span>
      </m.p>
    </LazyMotion>
  )
}