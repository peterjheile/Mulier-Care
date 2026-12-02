'use client'

import { useCallback, useId, useRef, useState, type FormEvent, type PointerEvent } from 'react'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { ArrowLeft, Check } from 'lucide-react'

import { rememberPopupFormSubmission } from '@/components/Popup/preferences'
import { cn } from '@/utilities/ui'

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ''

type Props = {
  formID: number
  surface?: 'footer' | 'popup'
}

type Drag = {
  id: number
  start: number
  travel: number
  moved: boolean
}

// Leave the same inset at each end of the email field.
function travelWidth(button: HTMLButtonElement) {
  const field = button.offsetParent
  if (!field) return 0

  const inset = field.clientWidth - button.offsetLeft - button.offsetWidth
  return Math.max(0, button.offsetLeft - inset)
}

export function NewsletterSignup({ formID, surface = 'footer' }: Props) {
  const inputID = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const drag = useRef<Drag | null>(null)
  const skipClick = useRef(false)
  const pending = useRef(false)
  const turnstileRef = useRef<TurnstileInstance | null>(null)
  const securityStatusID = `${inputID}-security`

  const [status, setStatus] = useState<'idle' | 'saving' | 'success'>('idle')
  const [error, setError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [securityError, setSecurityError] = useState('')

  const inPopup = surface === 'popup'
  const saving = status === 'saving'
  const canSubmit = Boolean(TURNSTILE_SITE_KEY && turnstileToken) && !saving

  const resetSecurityCheck = useCallback(() => {
    setTurnstileToken(null)
    setSecurityError('')
    turnstileRef.current?.reset()
  }, [])

  const handleSecurityError = useCallback(() => {
    setTurnstileToken(null)
    setSecurityError(
      'The security check could not load or complete. Please check your connection and refresh this page if it does not recover.',
    )
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    setError('')

    // Read the widget directly to avoid submitting an expired state snapshot.
    const token = turnstileRef.current?.getResponse()
    const expired = turnstileRef.current?.isExpired()

    if (!TURNSTILE_SITE_KEY || !token || expired) {
      resetSecurityCheck()
      setSecurityError('Please complete the security check before subscribing.')
      return
    }

    const email = String(
      new FormData(event.currentTarget).get('email') ?? '',
    ).trim()

    pending.current = true
    setError('')
    setStatus('saving')

    const button = buttonRef.current

    if (button) {
      button.style.transform = `translateX(-${travelWidth(button)}px)`
    }

    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : 240

    try {
      const [response] = await Promise.all([
        fetch('/api/form-submissions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-turnstile-token': token,
          },
          body: JSON.stringify({
            form: formID,
            submissionData: [{ field: 'email', value: email }],
          }),
        }),

        // Allow the button to finish sliding even on a fast response.
        new Promise<void>((resolve) => window.setTimeout(resolve, duration)),
      ])

      if (!response.ok) throw new Error('Signup failed')
    } catch {
      if (button) button.style.transform = ''

      pending.current = false
      setStatus('idle')
      setError('We couldn’t save your signup. Please try again.')
      // The server may have consumed the token even if submission failed.
      resetSecurityCheck()
      return
    }

    // Both the footer and popup record success for this same Payload form.
    rememberPopupFormSubmission(formID)
    setStatus('success')
  }

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || pending.current || !canSubmit) return

    const button = event.currentTarget
    skipClick.current = false

    drag.current = {
      id: event.pointerId,
      start: event.clientX,
      travel: travelWidth(button),
      moved: false,
    }

    button.setPointerCapture(event.pointerId)
    button.dataset.dragging = 'true'
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current
    if (!gesture || gesture.id !== event.pointerId) return

    const delta = gesture.start - event.clientX
    if (Math.abs(delta) >= 6) gesture.moved = true

    const distance = Math.min(gesture.travel, Math.max(0, delta))
    event.currentTarget.style.transform = `translateX(-${distance}px)`
  }

  function finish(
    event: PointerEvent<HTMLButtonElement>,
    cancelled = false,
  ) {
    const gesture = drag.current
    if (!gesture || gesture.id !== event.pointerId) return

    drag.current = null

    const button = event.currentTarget
    const delta = gesture.start - event.clientX

    // A released drag can also generate a click. Consume that click so a
    // completed swipe submits once and a partial swipe doesn't submit at all.
    skipClick.current = cancelled || gesture.moved || Math.abs(delta) >= 6

    delete button.dataset.dragging
    button.style.transform = ''

    if (!cancelled && canSubmit && gesture.travel > 0 && delta >= gesture.travel * 0.7) {
      button.form?.requestSubmit(button)
    }
  }

  if (status === 'success') {
    return (
      <p
        role="status"
        className={cn(
          'flex items-center gap-2 text-sm',
          inPopup ? 'text-ink' : 'text-white',
        )}
      >
        <Check
          aria-hidden="true"
          className={cn('size-5 shrink-0', inPopup ? 'text-primary' : 'text-accent')}
        />
        Thank you! Your newsletter signup has been received.
      </p>
    )
  }

  return (
    <form
      aria-label="Newsletter signup"
      aria-busy={saving}
      onSubmit={submit}
    >
      <label htmlFor={inputID} className="sr-only">
        Email address
      </label>

      <div
        className={cn(
          'relative rounded-xl bg-white focus-within:ring-2 focus-within:ring-accent',
          inPopup && 'border border-line',
        )}
      >
        <input
          id={inputID}
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          placeholder="Your email"
          readOnly={saving}
          className="h-[3.25rem] w-full min-w-0 rounded-xl pl-4 pr-[7.5rem] text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-primary"
        />

        <button
          ref={buttonRef}
          type="submit"
          disabled={!canSubmit}
          aria-describedby={securityStatusID}
          aria-label="Subscribe to the Mulier Care newsletter"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={(event) => finish(event)}
          onPointerCancel={(event) => finish(event, true)}
          onLostPointerCapture={(event) => finish(event, true)}
          onClick={(event) => {
            if (event.detail !== 0 && skipClick.current) {
              event.preventDefault()
            }
            skipClick.current = false
          }}
          className="absolute inset-y-1 right-1 flex w-28 touch-pan-y select-none items-center justify-center gap-1.5 rounded-lg bg-accent text-sm font-bold text-ink transition-transform duration-[240ms] ease-out-expo data-[dragging=true]:transition-none motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ArrowLeft aria-hidden="true" className="pointer-events-none size-4" />
          {saving ? 'Saving…' : 'Subscribe'}
        </button>
      </div>

      <div className="mt-4 min-w-0">
        {TURNSTILE_SITE_KEY && (
          <Turnstile
            ref={turnstileRef}
            siteKey={TURNSTILE_SITE_KEY}
            options={{
              action: 'form_submission',
              theme: inPopup ? 'light' : 'dark',
              size: 'compact',
              responseField: false,
              refreshExpired: 'auto',
              refreshTimeout: 'auto',
            }}
            scriptOptions={{ onError: handleSecurityError }}
            onSuccess={(token) => {
              setTurnstileToken(token)
              setSecurityError('')
            }}
            onExpire={() => setTurnstileToken(null)}
            onTimeout={() => {
              setTurnstileToken(null)
              setSecurityError('The security check timed out. Please complete it again.')
            }}
            onError={handleSecurityError}
            onUnsupported={handleSecurityError}
          />
        )}

        <p
          id={securityStatusID}
          role="status"
          aria-live="polite"
          className={cn(
            'mt-2 text-sm leading-relaxed',
            inPopup
              ? securityError || !TURNSTILE_SITE_KEY
                ? 'text-danger'
                : 'text-ink-muted'
              : 'text-white',
          )}
        >
          {!TURNSTILE_SITE_KEY
            ? 'Newsletter signup is temporarily unavailable. Please try again later.'
            : securityError ||
              (turnstileToken
                ? 'Security check complete. Click or slide Subscribe to sign up.'
                : 'Please wait for the security check or complete it above.')}
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className={cn(
            'mt-2 text-sm',
            inPopup ? 'text-danger' : 'text-white',
          )}
        >
          {error}
        </p>
      )}
    </form>
  )
}