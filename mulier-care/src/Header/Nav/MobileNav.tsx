'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Heart, Menu, X } from 'lucide-react'

import type { Header } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

type MobileNavProps = {
  items: NonNullable<Header['navItems']>
  featuredPage?: Header['featuredPage']
}

export function MobileNav({ items, featuredPage }: MobileNavProps) {
  const pathname = usePathname()
  const panelID = useId()

  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  // Groups are expanded by default; this tracks the ones the person collapsed.
  const [collapsed, setCollapsed] = useState<string[]>([])

  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => setMounted(true), [])

  function close() {
    setOpen(false)
    setCollapsed([])
    toggleRef.current?.focus()
  }

  // Close after navigating.
  useEffect(() => {
    setOpen(false)
    setCollapsed([])
  }, [pathname])

  // Lock page scroll while open; focus the close button.
  useEffect(() => {
    if (!open) return

    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      document.documentElement.style.overflow = previous
    }
  }, [open])

  // Close if the screen grows into the desktop layout.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')

    function onChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false)
        setCollapsed([])
      }
    }

    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }

    if (event.key !== 'Tab') return

    const focusable = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
    ).filter((element) => !element.closest('[inert]') || element === closeRef.current)

    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  // Featured page from the Header global (shown beside the heart on desktop).
  const featured =
    featuredPage && typeof featuredPage === 'object' && featuredPage.slug
      ? {
          title: featuredPage.title,
          href: featuredPage.slug === 'home' ? '/' : `/${featuredPage.slug}`,
        }
      : null

  const rowClass = cn(
    'border-b border-white/15 transition-[opacity,translate] duration-500 ease-out-expo motion-reduce:transition-none',
    open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
  )

  const panel = (
    <div
      ref={panelRef}
      id={panelID}
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      inert={!open}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
          setOpen(false)
          setCollapsed([])
        }
      }}
      className={cn(
        'fixed inset-0 z-[60] flex flex-col bg-primary text-white lg:hidden',
        'transition-[clip-path,visibility] duration-500 ease-out-expo motion-reduce:transition-none',
        open ? 'visible [clip-path:inset(0_0_0_0)]' : 'invisible [clip-path:inset(0_0_100%_0)]',
      )}
    >
      <div className="flex h-20 shrink-0 items-center justify-between px-5 sm:px-8">
        <span className="font-heading text-2xl text-accent">Menu</span>

        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="flex size-12 items-center justify-center rounded-full border-2 border-white/30 text-white transition-[border-color,color,rotate] duration-300 ease-out-expo hover:rotate-90 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none motion-reduce:transform-none"
        >
          <X aria-hidden="true" className="size-6" />
        </button>
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-5 pt-4 pb-12 sm:px-8">
        <ul className="m-0 mx-auto max-w-xl list-none border-t border-white/15 p-0">
          {items.map((item, index) => {
            const key = String(item.id ?? index)
            const delay = { transitionDelay: open ? `${150 + index * 55}ms` : '0ms' }

            if (item.type === 'group') {
              if (!item.label || !item.links?.length) return null

              const expanded = !collapsed.includes(key)
              const regionID = `${panelID}-${key}`

              return (
                <li key={key} className={rowClass} style={delay}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={regionID}
                    onClick={() =>
                      setCollapsed((previous) =>
                        expanded ? [...previous, key] : previous.filter((id) => id !== key),
                      )
                    }
                    className="group flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left font-heading text-3xl transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-expanded:text-accent sm:text-4xl"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-6 shrink-0 transition-transform duration-300 ease-out-expo group-aria-expanded:rotate-180 motion-reduce:transition-none"
                    />
                  </button>

                  <div
                    id={regionID}
                    inert={!expanded}
                    data-open={expanded}
                    className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out-expo data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 motion-reduce:transition-none"
                  >
                    <ul className="m-0 list-none overflow-hidden p-0">
                      {item.links.map(({ id, link }, linkIndex) => (
                        <li key={id ?? linkIndex} className="last:pb-4">
                          <CMSLink
                            {...link}
                            className="block min-h-12 rounded-lg py-3 pl-4 font-body text-lg text-white/85 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            }

            if (!item.link) return null

            return (
              <li key={key} className={rowClass} style={delay}>
                <CMSLink
                  {...item.link}
                  className="flex min-h-16 items-center py-4 font-heading text-3xl transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-4xl"
                />
              </li>
            )
          })}

          {featured && (
            <li
              className={rowClass}
              style={{ transitionDelay: open ? `${150 + items.length * 55}ms` : '0ms' }}
            >
              <Link
                href={featured.href}
                className="flex min-h-16 items-baseline gap-3 py-4 font-heading text-3xl text-accent transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-4xl"
              >
                {/* Sits on the text baseline and matches the letter height */}
                <Heart aria-hidden="true" className="size-[0.7em] shrink-0 fill-current" />
                {featured.title}
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  )

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={panelID}
        onClick={() => setOpen(true)}
        className="flex size-12 items-center justify-center rounded-full text-current transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none"
      >
        <Menu aria-hidden="true" className="size-7" />
      </button>

      {/* Portal: keeps the full-screen panel independent of the header's hide transform. */}
      {mounted && createPortal(panel, document.body)}
    </>
  )
}