'use client'

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Form as FormType } from '@/payload-types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useId, useRef, useState } from 'react'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { FormProvider, useForm } from 'react-hook-form'

import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { getClientSideURL } from '@/utilities/getURL'

import { fields } from './fields'

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ''

type FormValues = Record<string, string | boolean>

export type RenderableForm = Pick<
  FormType,
  | 'id'
  | 'title'
  | 'fields'
  | 'submitButtonLabel'
  | 'confirmationType'
  | 'confirmationMessage'
  | 'redirect'
>

export type FormBlockType = {
  blockName?: string | null
  blockType?: 'formBlock'
  enableIntro?: boolean | null
  form?: RenderableForm | number | null
  introContent?: DefaultTypedEditorState | null
}

type Props = FormBlockType & {
  id?: string
  previewOnly?: boolean
  jobID?: number
  eventID?: number
  onSuccessfulSubmit?: () => void
}

type FormRendererProps = Omit<Props, 'form'> & {
  form: RenderableForm
}

// A newly added block can have no form selected yet.
// A numeric relationship means Payload hasn't populated the form.
export function FormBlock({ form, ...props }: Props) {
  if (!form || typeof form !== 'object') return null

  return (
    <FormRenderer
      key={`${form.id}-${props.jobID ?? 'no-job'}-${props.eventID ?? 'no-event'}`}
      {...props}
      form={form}
    />
  )
}

function FormRenderer({
  form: formFromProps,
  enableIntro,
  introContent,
  previewOnly = false,
  jobID,
  eventID,
  onSuccessfulSubmit,
}: FormRendererProps) {
  const router = useRouter()
  const instanceID = useId()

  const {
    id: formID,
    confirmationMessage,
    confirmationType,
    redirect,
    submitButtonLabel,
  } = formFromProps

  // The page and its popup can display the same Payload form.
  // The HTML IDs must be distinct, but both POST the same database ID.
  const htmlFormID = `payload-form-${formID}-${instanceID}`
  const formFields = formFromProps.fields ?? []
  const defaultValues: FormValues = {}

  for (const field of formFields) {
    if (
      !('name' in field) ||
      typeof field.name !== 'string' ||
      !field.name.trim()
    ) {
      continue
    }

    const value = 'defaultValue' in field ? field.defaultValue : undefined

    defaultValues[field.name] =
      field.blockType === 'checkbox'
        ? Boolean(value ?? false)
        : String(value ?? '')
  }

  const formMethods = useForm<FormValues>({ defaultValues })

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = formMethods

  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [securityError, setSecurityError] = useState<string | null>(null)
  const turnstileRef = useRef<TurnstileInstance | null>(null)
  const submissionPending = useRef(false)
  const securityStatusID = `${htmlFormID}-security`

  const resetSecurityCheck = useCallback(() => {
    setTurnstileToken(null)
    setSecurityError(null)
    turnstileRef.current?.reset()
  }, [])

  const handleSecurityError = useCallback(() => {
    setTurnstileToken(null)
    setSecurityError(
      'The security check could not load or complete. Please check your connection and refresh this page if it does not recover.',
    )
  }, [])


  const onSubmit = useCallback(
    async (data: FormValues) => {
      if (previewOnly || submissionPending.current) return

      setError(null)

      // Read the widget directly so we do not submit a stale state snapshot.
      const token = turnstileRef.current?.getResponse()
      const expired = turnstileRef.current?.isExpired()

      if (!TURNSTILE_SITE_KEY || !token || expired) {
        resetSecurityCheck()
        setSecurityError('Please complete the security check before submitting.')
        return
      }

      submissionPending.current = true

      const submissionData = Object.entries(data).map(([field, value]) => ({
        field,
        value: String(value),
      }))

      try {
        const response = await fetch(
          `${getClientSideURL()}/api/form-submissions`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-turnstile-token': token,
            },
            body: JSON.stringify({
              form: formID,
              submissionData,
              ...(jobID != null ? { job: jobID } : {}),
              ...(eventID != null ? { event: eventID } : {}),
            }),
          },
        )

        if (!response.ok) {
          const result = await response.json().catch(() => null)

          setError(
            result?.errors?.[0]?.message ||
              'Unable to submit the form. Please try again.',
          )
          // A rejected submission may already have consumed its token.
          resetSecurityCheck()
          return
        }
      } catch {
        setError(
          'Something went wrong. Please check your connection and try again.',
        )
        resetSecurityCheck()
        return
      } finally {
        submissionPending.current = false
      }

      setHasSubmitted(true)
      onSuccessfulSubmit?.()

      if (confirmationType === 'redirect' && redirect?.url) {
        router.push(redirect.url)
      }
    },
    [
      previewOnly,
      formID,
      jobID,
      eventID,
      onSuccessfulSubmit,
      confirmationType,
      redirect,
      router,
      resetSecurityCheck,
    ],
  )

  return (
    <div className="cms-form mx-auto w-full max-w-3xl">
      {enableIntro && introContent && !hasSubmitted && (
        <RichText
          className="cms-form-richtext mb-8 lg:mb-10"
          data={introContent}
        />
      )}

      <div className="cms-form-card">
        <FormProvider {...formMethods}>
          {hasSubmitted && (
            <div
              role="status"
              className="rounded-2xl border border-primary/10 bg-primary/5 p-6"
            >
              {confirmationType === 'message' && confirmationMessage ? (
                <RichText
                  className="cms-form-richtext"
                  data={confirmationMessage}
                />
              ) : (
                <>
                  <h3 className="font-heading text-3xl text-primary">
                    Thank you.
                  </h3>

                  <p className="mt-3 leading-relaxed text-slate-600">
                    Your form has been submitted successfully.
                  </p>
                </>
              )}
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800"
            >
              {error}
            </p>
          )}

          {!hasSubmitted && (
            <form
              id={htmlFormID}
              aria-busy={isSubmitting}
              onSubmit={
                previewOnly
                  ? (event) => event.preventDefault()
                  : handleSubmit(onSubmit)
              }
            >
              <p className="mb-7 text-sm text-slate-500">
                Fields marked <span className="text-primary">*</span> are
                required.
              </p>

              <div className="-mx-3 flex flex-wrap gap-y-6">
                {previewOnly && formFields.length === 0 && (
                  <div className="w-full px-3">
                    <p className="rounded-xl border border-dashed border-primary/25 bg-primary/5 p-5 text-sm text-primary">
                      Add a field in the editor to start building your form.
                    </p>
                  </div>
                )}

                {formFields.map((field, index) => {
                  const fieldKey = field.id ?? index

                  const isIncomplete =
                    field.blockType !== 'message' &&
                    (!('name' in field) ||
                      typeof field.name !== 'string' ||
                      !field.name.trim())

                  if (isIncomplete) {
                    return previewOnly ? (
                      <div key={fieldKey} className="w-full px-3">
                        <p className="rounded-xl border border-dashed border-primary/25 bg-primary/5 p-5 text-sm text-primary">
                          Enter a field name to preview this input.
                        </p>
                      </div>
                    ) : null
                  }

                  // Each block type has its own field component and props.
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const Field: React.FC<any> | undefined =
                    fields[field.blockType as keyof typeof fields]

                  if (!Field) {
                    return previewOnly ? (
                      <p
                        key={fieldKey}
                        className="w-full px-3 text-sm text-primary"
                      >
                        No renderer is configured for “{field.blockType}”.
                      </p>
                    ) : null
                  }

                  const configuredWidth =
                    'width' in field ? Number(field.width) : 100

                  const width =
                    Number.isFinite(configuredWidth) && configuredWidth > 0
                      ? Math.min(configuredWidth, 100)
                      : 100

                  return (
                    <div
                      key={fieldKey}
                      className="w-full min-w-0 px-3 md:w-[var(--field-width)]"
                      style={
                        { '--field-width': `${width}%` } as React.CSSProperties
                      }
                    >
                      <Field
                        form={formFromProps}
                        {...field}
                        {...formMethods}
                        control={control}
                        errors={errors}
                        register={register}
                      />
                    </div>
                  )
                })}
              </div>

              <div className="mt-8 border-t border-primary/10 pt-6">
                {!previewOnly && (
                  <div className="mb-6 min-w-0">
                    {TURNSTILE_SITE_KEY ? (
                      <>
                        <Turnstile
                          ref={turnstileRef}
                          siteKey={TURNSTILE_SITE_KEY}
                          options={{
                            action: 'form_submission',
                            theme: 'light',
                            size: 'compact',
                            responseField: false,
                            refreshExpired: 'auto',
                            refreshTimeout: 'auto',
                          }}
                          scriptOptions={{ onError: handleSecurityError }}
                          onSuccess={(token) => {
                            setTurnstileToken(token)
                            setSecurityError(null)
                          }}
                          onExpire={() => {
                            setTurnstileToken(null)
                          }}
                          onTimeout={() => {
                            setTurnstileToken(null)
                            setSecurityError('The security check timed out. Please complete it again.')
                          }}
                          onError={handleSecurityError}
                          onUnsupported={handleSecurityError}
                        />
                        <p
                          id={securityStatusID}
                          role="status"
                          aria-live="polite"
                          className={`mt-3 text-sm leading-relaxed ${
                            securityError ? 'text-danger' : 'text-ink-muted'
                          }`}
                        >
                          {securityError ||
                            (turnstileToken
                              ? 'Security check complete. You can submit your form.'
                              : 'Please wait for the security check or complete it above.')}
                        </p>
                      </>
                    ) : (
                      <p id={securityStatusID} role="alert" className="text-sm text-danger">
                        This form is temporarily unavailable. Please try again later.
                      </p>
                    )}
                  </div>
                )}

                <Button
                  form={htmlFormID}
                  type="submit"
                  variant="default"
                  disabled={previewOnly || isSubmitting || !TURNSTILE_SITE_KEY || !turnstileToken}
                  aria-describedby={previewOnly ? undefined : securityStatusID}
                  className="min-h-12 w-full px-8 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
                >
                  {isSubmitting ? 'Submitting…' : submitButtonLabel || 'Submit'}
                </Button>
              </div>
            </form>
          )}
        </FormProvider>
      </div>
    </div>
  )
}