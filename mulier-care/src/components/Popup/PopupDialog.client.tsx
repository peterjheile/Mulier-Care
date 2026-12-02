'use client'

import Image from 'next/image'
import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

import { FormBlock, type RenderableForm } from '@/blocks/Form/Component'
import { NewsletterSignup } from '@/Footer/NewsletterSignup.client'

import {
  rememberPopupDismissal,
  rememberPopupFormSubmission,
  shouldSuppressPopup,
} from './preferences'

type Props = {
  popupID: number
  title: string
  description?: string | null
  image?: {
    url: string
    alt: string
    position: string
  }
  form?: RenderableForm
  newsletter: boolean
  delaySeconds: number
  repeatDays: number
}

export function PopupDialog({
  popupID,
  title,
  description,
  image,
  form,
  newsletter,
  delaySeconds,
  repeatDays,
}: Props) {
  const titleID = useId()
  const descriptionID = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const formID = form?.id

  useEffect(() => {
    const dialog = dialogRef.current
    const marker = document.getElementById('popup-after-hero')

    if (!dialog || !marker || shouldSuppressPopup(popupID, newsletter, formID)) {
      return
    }

    let delayElapsed = false
    let opened = false
    let frame = 0

    function check() {
      if (
        !dialog ||
        !marker ||
        opened ||
        !delayElapsed ||
        document.visibilityState !== 'visible' ||
        marker.getBoundingClientRect().top > 0 ||
        shouldSuppressPopup(popupID, newsletter, formID)
      ) {
        return
      }

      const active = document.activeElement
      const typing =
        active instanceof HTMLElement &&
        (active.matches('input, textarea, select') || active.isContentEditable)

      if (typing || document.querySelector('dialog[open]')) return

      opened = true
      previousFocus.current = active instanceof HTMLElement ? active : null
      dialog.showModal()
      closeButtonRef.current?.focus({ preventScroll: true })
      detach()
    }

    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(check)
    }

    function detach() {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.removeEventListener('visibilitychange', schedule)
      document.removeEventListener('focusout', schedule)
      document.removeEventListener('close', schedule, true)
    }

    const timer = window.setTimeout(() => {
      delayElapsed = true
      check()
    }, delaySeconds * 1000)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    document.addEventListener('visibilitychange', schedule)
    document.addEventListener('focusout', schedule)
    document.addEventListener('close', schedule, true)

    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      detach()
    }
  }, [popupID, newsletter, formID, delaySeconds])

  function close() {
    rememberPopupDismissal(popupID, newsletter, repeatDays)
    dialogRef.current?.close()

    if (previousFocus.current?.isConnected) {
      previousFocus.current.focus({ preventScroll: true })
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="mc-popup"
      aria-labelledby={titleID}
      aria-describedby={description ? descriptionID : undefined}
      onCancel={(event) => {
        // Escape follows the same dismissal rules as the close buttons.
        event.preventDefault()
        close()
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        aria-label="Close popup"
        onClick={close}
        className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-white text-ink shadow-sm hover:bg-tint focus-visible:outline-2 focus-visible:outline-primary"
      >
        <X aria-hidden="true" className="size-5" />
      </button>

      {image && (
        <div className="relative h-36 w-full bg-tint sm:h-44">
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(min-width: 640px) 480px, 100vw"
            className="object-cover"
            style={{ objectPosition: image.position }}
          />
        </div>
      )}

      <div className="p-6 sm:p-8">
        <p className="mb-4 flex min-h-6 items-center gap-2 pr-10 font-body text-xs font-bold uppercase tracking-[0.16em] text-primary">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          {newsletter ? 'Mulier Care newsletter' : 'From Mulier Care'}
        </p>

        <h2
          id={titleID}
          className="text-balance font-heading text-4xl leading-tight text-primary"
        >
          {title}
        </h2>

        {description && (
          <p
            id={descriptionID}
            className="mt-3 whitespace-pre-line font-body leading-relaxed text-ink-muted"
          >
            {description}
          </p>
        )}

        {form && (
          <div className="mt-6">
            {newsletter ? (
              <NewsletterSignup formID={form.id} surface="popup" />
            ) : (
              <FormBlock
                form={form}
                enableIntro={false}
                onSuccessfulSubmit={() => rememberPopupFormSubmission(form.id)}
              />
            )}
          </div>
        )}

        <button
          type="button"
          onClick={close}
          className="mt-3 inline-flex min-h-11 items-center rounded-sm font-body text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary"
        >
          {form ? 'Continue browsing' : 'Got it'}
        </button>
      </div>
    </dialog>
  )
}