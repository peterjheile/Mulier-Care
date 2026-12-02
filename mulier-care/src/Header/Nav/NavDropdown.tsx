'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import type { Header } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

type NavItem = NonNullable<Header['navItems']>[number]

type NavDropdownProps = {
  label: string
  links: NonNullable<NavItem['links']>
  className?: string
}

const CLOSE_DELAY = 160

export function NavDropdown({ label, links, className }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const closeTimer = useRef<number | null>(null)
  const lastInput = useRef<string | null>(null)
  const focusFirstOnOpen = useRef(false)

  const dropdownId = useId()

  function clearTimer() {
    if (closeTimer.current != null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  function open() {
    clearTimer()
    setIsOpen(true)
  }

  function scheduleClose() {
    clearTimer()
    closeTimer.current = window.setTimeout(() => setIsOpen(false), CLOSE_DELAY)
  }

  useEffect(() => clearTimer, [])

  // Keyboard: move focus into the menu after it opens with ArrowDown.
  useEffect(() => {
    if (isOpen && focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false
      menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    }
  }, [isOpen])

  // Close when someone taps/clicks outside this dropdown.
  useEffect(() => {
    if (!isOpen) return

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  if (links.length === 0) return null

  return (
    <div
      ref={containerRef}
      className={cn('relative', className)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') open()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') scheduleClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.preventDefault()
          event.stopPropagation()

          setIsOpen(false)
          triggerRef.current?.focus()
        }
      }}
      onBlur={(event) => {
        // Keep it open while focus moves between its own elements.
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false)
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        onPointerDown={(event) => {
          lastInput.current = event.pointerType
        }}
        onKeyDown={(event) => {
          lastInput.current = 'keyboard'

          if (event.key === 'ArrowDown') {
            event.preventDefault()
            focusFirstOnOpen.current = true
            open()
          }
        }}
        onClick={() => {
          // A mouse hover already opened it: a click should not close it again.
          if (lastInput.current === 'mouse') open()
          else setIsOpen((previous) => !previous)
        }}
        className="nav-link"
      >
        {label}

        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 transition-transform duration-300 ease-out-expo motion-reduce:transition-none',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      {/* The top padding bridges the gap so the pointer can travel to the menu. */}
      <div
        id={dropdownId}
        inert={!isOpen}
        className={cn(
          'absolute top-full left-0 z-50 w-72 pt-3',
          'transition-[opacity,translate,visibility] duration-200 ease-out-expo motion-reduce:transition-none',
          isOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-1 opacity-0',
        )}
        onClick={(event) => {
          // Handles link activation by either pointer or keyboard.
          if (event.target instanceof Element && event.target.closest('a')) {
            setIsOpen(false)
          }
        }}
      >
        <ul
          ref={menuRef}
          className="m-0 list-none rounded-2xl border border-line bg-white p-2 text-ink shadow-card-hover"
        >
          {links.map(({ id, link }, index) => (
            <li key={id ?? index}>
              <CMSLink
                {...link}
                className="block rounded-xl px-4 py-3 font-body text-sm leading-relaxed font-medium text-ink transition-[background-color,color,translate] duration-200 hover:translate-x-0.5 hover:bg-tint hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:transform-none"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}