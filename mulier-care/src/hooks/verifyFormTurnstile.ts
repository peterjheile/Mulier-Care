import { APIError, type CollectionBeforeValidateHook } from 'payload'

// The frontend widget must use the same action for every public form.
const EXPECTED_ACTION = 'form_submission'

const TEST_SECRET_KEYS = new Set([
  '1x0000000000000000000000000000000AA',
  '2x0000000000000000000000000000000AA',
  '3x0000000000000000000000000000000AA',
])

type VerificationResult = {
  success?: boolean
  hostname?: string
  action?: string
}

export const verifyFormTurnstile: CollectionBeforeValidateHook = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create') return data

  const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
  const usingTestKey = Boolean(secret && TEST_SECRET_KEYS.has(secret))
  const allowTestKey =
    usingTestKey &&
    (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test')

  const allowedHostnames = (process.env.TURNSTILE_ALLOWED_HOSTNAMES ?? '')
    .split(',')
    .map((hostname) => hostname.trim().toLowerCase())
    .filter(Boolean)

  if (
    !secret ||
    (usingTestKey && !allowTestKey) ||
    (!allowTestKey && allowedHostnames.length === 0)
  ) {
    req.payload.logger.error(
      'Form verification is not configured. Check TURNSTILE_SECRET_KEY and TURNSTILE_ALLOWED_HOSTNAMES. Test keys are only allowed in development or tests.',
    )
    throw new APIError('Form submissions are temporarily unavailable. Please try again later.', 503)
  }

  // Keep the verification token out of stored submission answers and emails.
  const token = req.headers.get('x-turnstile-token')?.trim()

  if (!token || token.length > 2048) {
    throw new APIError('Please complete the security check and submit again.', 400)
  }

  let result: VerificationResult | null

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) throw new Error('Verification service unavailable')

    result = (await response.json()) as VerificationResult | null
  } catch {
    // Do not log the token, secret, or submitted personal information.
    req.payload.logger.error('Unable to contact the form verification service.')
    throw new APIError('The security check is temporarily unavailable. Please try again.', 503)
  }

  if (result?.success !== true) {
    throw new APIError('The security check failed or expired. Please try again.', 400)
  }

  // Cloudflare's dummy keys return test metadata, not your real hostname/action.
  // They still go through Siteverify above; verification is never skipped.
  if (!allowTestKey) {
    const hostname = typeof result.hostname === 'string' ? result.hostname.toLowerCase() : ''

    if (!allowedHostnames.includes(hostname) || result.action !== EXPECTED_ACTION) {
      throw new APIError('The security check could not be verified. Please try again.', 400)
    }
  }

  return data
}
