'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'

import { cn } from '@/utilities/ui'

// Routes whose pages do NOT start with a full-bleed hero image,
// so the header must be solid from the very top.
const SOLID_ROUTE_PREFIXES = ['/jobs/', '/events/']

type Props = {
  children: ReactNode
  className?: string
}

/**
 * Header positioned beneath the toolbar in the sticky layout wrapper:
 * - transparent at the top of hero pages, solid brand color after scrolling
 * - on small screens, hides when scrolling down and returns when scrolling up
 */
export function HeaderShell({ children, className }: Props) {
  const pathname = usePathname()

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  const lastY = useRef(0)
  const pendingY = useRef(0)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    // Works whether the page scrolls the window, <html>, <body>,
    // or a full-height wrapper element.
    function readY(target: EventTarget | null) {
      if (
        target instanceof Element &&
        target !== document.documentElement &&
        target !== document.body
      ) {
        // Only page-sized vertical scroll containers count (ignores carousels, menus, etc.)
        const isPageScroller =
          target.scrollHeight - target.clientHeight > 50 &&
          target.clientHeight >= window.innerHeight * 0.6

        return isPageScroller ? target.scrollTop : null
      }

      return Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop)
    }

    function update() {
      frame.current = null

      const y = Math.max(pendingY.current, 0)
      setScrolled(y > 24)

      if (y < 80) {
        setHidden(false)
        lastY.current = y
        return
      }

      const delta = y - lastY.current
      if (Math.abs(delta) < 8) return

      setHidden(delta > 0)
      lastY.current = y
    }

    function onScroll(event: Event) {
      const y = readY(event.target)
      if (y == null) return

      pendingY.current = y
      if (frame.current == null) frame.current = requestAnimationFrame(update)
    }

    pendingY.current = readY(null) ?? 0
    lastY.current = pendingY.current
    update()

    // Capture phase so scrolls inside wrapper elements are caught too.
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })

    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true })
      if (frame.current != null) cancelAnimationFrame(frame.current)
    }
  }, [])

  // Always show the header after navigating.
  useEffect(() => {
    setHidden(false)
  }, [pathname])

  const solid = scrolled || SOLID_ROUTE_PREFIXES.some((prefix) => pathname?.startsWith(prefix))

  return (
    <header
      // Keyboard users tabbing into a hidden header bring it back.
      onFocusCapture={() => setHidden(false)}
      className={cn(
        'absolute inset-x-0 top-full z-0 text-white',
        'transition-[translate,background-color,box-shadow] duration-300 ease-out-expo motion-reduce:transition-none',
        solid ? 'bg-primary shadow-card-hover' : 'bg-transparent',
        hidden && 'max-lg:-translate-y-full',
        className,
      )}
    >
      {children}
    </header>
  )
}