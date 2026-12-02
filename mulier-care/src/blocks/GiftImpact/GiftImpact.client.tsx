'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

export type GiftOption = {
  id: string
  amount: number
  title: string
  description: string | null
}

type Props = {
  options: GiftOption[]
  donateHref: string | null
  buttonLabel: string
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function GiftImpactPicker({ options, donateHref, buttonLabel }: Props) {
  const [selectedID, setSelectedID] = useState(options[0].id)
  const groupName = useId()
  const legendID = useId()

  const selected = options.find((option) => option.id === selectedID) ?? options[0]
  const amountLabel = currency.format(selected.amount)

  const href = donateHref ? `${donateHref}?amount=${encodeURIComponent(String(selected.amount))}` : null

  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary p-6 text-white shadow-card-hover sm:p-10 lg:p-12">
      <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0 -z-10" />
      <Heart
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -right-10 -bottom-10 -z-10 size-64 text-white/5 sm:size-80"
      />

      {/* Amount choices: native radios give arrow-key support for free */}
      {options.length > 1 && (
        <fieldset className="m-0 border-0 p-0">
          <legend id={legendID} className="mb-4 font-body text-sm font-semibold text-white/80">
            Choose an amount
          </legend>

          <div className="flex flex-wrap gap-2.5">
            {options.map((option) => {
              const inputID = `${groupName}-${option.id}`

              return (
                <div key={option.id}>
                  <input
                    id={inputID}
                    type="radio"
                    name={groupName}
                    value={option.id}
                    checked={option.id === selected.id}
                    onChange={() => setSelectedID(option.id)}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={inputID}
                    className={cn(
                      'inline-flex min-h-12 min-w-[5.5rem] cursor-pointer items-center justify-center rounded-full border-2 px-5 font-body text-base font-semibold tabular-nums select-none',
                      'transition-[background-color,border-color,color,translate] duration-300 ease-out-expo motion-reduce:transition-none motion-reduce:transform-none',
                      'border-white/30 text-white hover:-translate-y-0.5 hover:border-white/70',
                      'peer-checked:border-accent peer-checked:bg-accent peer-checked:text-primary',
                      'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white',
                    )}
                  >
                    {currency.format(option.amount)}
                  </label>
                </div>
              )
            })}
          </div>
        </fieldset>
      )}

      {/* Outcome for the selected amount. Keyed so the content animates in on each change. */}
      <div
        aria-live="polite"
        className={cn(options.length > 1 && 'mt-10 border-t border-white/15 pt-10')}
      >
        <div key={selected.id} className="animate-reveal">
          <p className="m-0 font-heading text-6xl leading-none tracking-tight text-accent tabular-nums sm:text-7xl">
            {amountLabel}
          </p>

          <p className="mt-2 font-body text-sm font-semibold text-white/70">can help provide</p>

          <h3 className="mt-5 font-heading text-3xl leading-[1.1] tracking-tight text-balance sm:text-4xl">
            {selected.title}
          </h3>

          {selected.description && (
            <p className="mt-4 max-w-lg font-body text-base leading-relaxed whitespace-pre-line text-pretty text-white/85 sm:text-lg">
              {selected.description}
            </p>
          )}
        </div>
      </div>

      {href && (
        <Button
          asChild
          size="lg"
          className="group mt-9 w-full border-accent bg-accent text-primary sm:w-auto"
        >
          <Link href={href}>
            {buttonLabel}
            <span className="sr-only">: {amountLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </Link>
        </Button>
      )}
    </div>
  )
}