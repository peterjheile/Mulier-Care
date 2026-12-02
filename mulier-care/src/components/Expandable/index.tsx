'use client'

import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

import { cn } from '@/utilities/ui'

type Props = {
  label: string
  closeLabel?: string
  /** Extra context for screen readers, e.g. the story title */
  srLabel?: string
  className?: string
  children: ReactNode
}

/** Smooth expand/collapse text section (grid-rows transition, no measuring). */
export function Expandable({ label, closeLabel = 'Show less', srLabel, className, children }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className={cn('border-t border-line pt-3', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="group inline-flex min-h-11 items-center gap-2 rounded-full font-body text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {open ? closeLabel : label}
        {srLabel && <span className="sr-only">: {srLabel}</span>}
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-aria-expanded:rotate-180 motion-reduce:transition-none"
        />
      </button>

      <div
        id={id}
        inert={!open}
        data-open={open}
        className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out-expo data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 motion-reduce:transition-none"
      >
        <div className="overflow-hidden">
          <div className="pt-3 pb-1">{children}</div>
        </div>
      </div>
    </div>
  )
}