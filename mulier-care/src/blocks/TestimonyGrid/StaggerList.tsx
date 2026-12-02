'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  className?: string
  /** Delay between items that appear together, in ms */
  step?: number
  /** Direct children should be <li> elements using the `stagger-item` class. */
  children: ReactNode
}

/**
 * List whose items appear one at a time as they scroll into view.
 * Items entering the screen together are revealed in DOM order, `step` ms apart.
 */
export function StaggerList({ className, step = 140, children }: Props) {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return

    const items = Array.from(list.children) as HTMLElement[]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      items.forEach((item) => (item.dataset.shown = 'true'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => items.indexOf(a) - items.indexOf(b))

        entering.forEach((item, index) => {
          item.style.transitionDelay = `${Math.min(index, 6) * step}ms`
          item.dataset.shown = 'true'
          observer.unobserve(item)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )

    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [step])

  return (
    <ul ref={ref} role="list" className={className}>
      {children}
    </ul>
  )
}