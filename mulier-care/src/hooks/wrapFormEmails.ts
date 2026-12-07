import type { BeforeEmail } from '@payloadcms/plugin-form-builder/types'

import { emailWebURL, formEmailTemplate, type EmailBranding } from '@/emails/formEmailTemplate'
import { getServerSideURL } from '@/utilities/getURL'

export const wrapFormEmails: BeforeEmail = async (emails, { req }) => {
  if (emails.length === 0) return emails

  let branding: EmailBranding = {
    siteName: 'Mulier Care',
    siteURL: emailWebURL(getServerSideURL()),
  }

  try {
    // Read once per submission, using the existing request/transaction.
    const settings = await req.payload.findGlobal({
      slug: 'site-settings',
      depth: 1,
      overrideAccess: false,
      req,
    })

    // PNG and JPEG have broad email-client support. SVG/WebP are skipped.
    // Prefer the website logo, then the admin logo, then the favicon.
    const logo = [settings.logo, settings.adminLogo, settings.favicon].find(
      (media) =>
        media &&
        typeof media === 'object' &&
        media.url &&
        (media.mimeType === 'image/png' || media.mimeType === 'image/jpeg'),
    )

    branding = {
      ...branding,
      siteName: settings.siteName?.trim() || branding.siteName,
      logoURL: logo && typeof logo === 'object'
        ? emailWebURL(logo.url, branding.siteURL)
        : undefined,
      contactEmail: settings.contactEmail || undefined,
      contactPhone: settings.contactPhone || undefined,
      legalStatement: settings.legalStatement || undefined,
    }
  } catch {
    // A branding lookup failure should not prevent the form's emails from sending.
    req.payload.logger.warn('Could not load email branding; using the default Mulier Care template.')
  }

  return emails.map((email) => ({
    ...email,
    html: formEmailTemplate({ html: email.html, subject: email.subject, branding }),
  }))
}
