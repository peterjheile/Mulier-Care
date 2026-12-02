'use client'

import { useId, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'

type Props = {
  question: string
  children: ReactNode
}

/** One accordion row. Height animates via grid-rows (no layout JS, no measuring). */
export function FAQItem({ question, children }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const buttonID = `${id}-button`
  const panelID = `${id}-panel`

  return (
    <div className="border-b border-line" data-open={open}>
      <h3 className="m-0">
        <button
          id={buttonID}
          type="button"
          aria-expanded={open}
          aria-controls={panelID}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full min-h-16 items-start justify-between gap-5 rounded-xl py-5 text-left font-heading text-xl leading-snug text-ink transition-colors duration-300 hover:text-primary aria-expanded:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none sm:py-6 sm:text-2xl"
        >
          <span className="min-w-0 text-pretty">{question}</span>

          <span
            aria-hidden="true"
            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-tint text-primary transition-[background-color,color,border-color] duration-300 group-hover:border-primary/40 group-aria-expanded:border-primary group-aria-expanded:bg-primary group-aria-expanded:text-accent motion-reduce:transition-none"
          >
            <Plus className="size-4 transition-transform duration-300 ease-out-expo group-aria-expanded:rotate-45 motion-reduce:transition-none" />
          </span>
        </button>
      </h3>

      <div
        id={panelID}
        role="region"
        aria-labelledby={buttonID}
        inert={!open}
        className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out-expo data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 motion-reduce:transition-none"
        data-open={open}
      >
        <div className="overflow-hidden">
          <div className="pr-12 pb-6 sm:pb-7">{children}</div>
        </div>
      </div>
    </div>
  )
}