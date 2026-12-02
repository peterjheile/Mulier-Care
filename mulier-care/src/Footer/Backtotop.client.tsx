'use client'

import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  function scrollToTop() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition-[translate,background-color,border-color,color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:transform-none"
    >
      <ArrowUp aria-hidden="true" className="size-4" />
    </button>
  )
}