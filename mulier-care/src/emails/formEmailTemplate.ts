export type EmailBranding = {
  siteName: string
  siteURL?: string
  logoURL?: string
  contactEmail?: string
  contactPhone?: string
  legalStatement?: string
}

function escapeHTML(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }
    return entities[character]
  })
}

// Reject non-web URL schemes. Relative media URLs are resolved against the site.
export function emailWebURL(value?: string | null, base?: string): string | undefined {
  if (!value?.trim()) return undefined
  try {
    const url = new URL(value, base)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined
  } catch {
    return undefined
  }
}

export function formEmailTemplate({
  html,
  subject,
  branding,
}: {
  // The Form Builder has already rendered the message and replaced its placeholders.
  html: string
  subject: string
  branding: EmailBranding
}): string {
  const siteName = escapeHTML(branding.siteName)
  const title = escapeHTML(subject || branding.siteName)
  const siteURL = emailWebURL(branding.siteURL)
  const logoURL = emailWebURL(branding.logoURL, siteURL)
  const contactEmail = branding.contactEmail?.trim()
  const contactPhone = branding.contactPhone?.trim()
  const legalStatement = branding.legalStatement?.trim()

  const contactLines = [
    contactEmail
      ? `<a href="mailto:${escapeHTML(encodeURIComponent(contactEmail))}" style="color:#75158b;text-decoration:underline;">${escapeHTML(contactEmail)}</a>`
      : '',
    contactPhone ? escapeHTML(contactPhone) : '',
  ].filter(Boolean).join('<br>')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    .email-message p { margin: 0 0 16px; }
    .email-message a { color: #75158b; text-decoration: underline; }
    .email-message h1, .email-message h2, .email-message h3 { color: #75158b; line-height: 1.25; }
    .email-message img { max-width: 100%; height: auto; }
    .email-message table { width: 100%; border-collapse: collapse; }
    .email-message th, .email-message td { padding: 10px; border: 1px solid #e8e1eb; text-align: left; vertical-align: top; }
    @media only screen and (max-width: 600px) {
      .email-outer { padding: 16px 8px !important; }
      .email-padding { padding-left: 24px !important; padding-right: 24px !important; }
      .email-title { font-size: 26px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f6f3f7;color:#0f172a;-webkit-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f6f3f7">
    <tr>
      <td class="email-outer" align="center" style="padding:40px 16px;">
        <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e8e1eb;border-radius:12px;">
          <tr>
            <td height="5" bgcolor="#75158b" style="height:5px;background-color:#75158b;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td class="email-padding" style="padding:32px 40px 24px;">
              ${logoURL ? `<img src="${escapeHTML(logoURL)}" alt="" width="64" border="0" style="display:block;width:64px;max-width:100%;height:auto;margin:0 0 16px;">` : ''}
              <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:25px;line-height:1.3;color:#75158b;">${siteName}</p>
              <table role="presentation" width="40" cellpadding="0" cellspacing="0" border="0" style="width:40px;margin-top:16px;"><tr><td height="3" bgcolor="#e8bc42" style="height:3px;font-size:0;line-height:0;">&nbsp;</td></tr></table>
            </td>
          </tr>
          <tr>
            <td class="email-padding" style="padding:0 40px 32px;">
              <h1 class="email-title" style="margin:0 0 24px;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:normal;line-height:1.25;color:#75158b;overflow-wrap:anywhere;">${title}</h1>
              <div class="email-message" style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;color:#334155;overflow-wrap:anywhere;word-wrap:break-word;">
                ${html}
              </div>
            </td>
          </tr>
          <tr>
            <td class="email-padding" bgcolor="#faf8fb" style="padding:24px 40px;border-top:1px solid #e8e1eb;background-color:#faf8fb;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.8;color:#475569;">
              <p style="margin:0 0 8px;font-weight:bold;color:#75158b;">${siteName}</p>
              ${contactLines ? `<p style="margin:0 0 12px;">${contactLines}</p>` : ''}
              ${siteURL ? `<p style="margin:0;"><a href="${escapeHTML(siteURL)}" style="color:#75158b;text-decoration:underline;">Visit our website &rarr;</a></p>` : ''}
              ${legalStatement ? `<p style="margin:16px 0 0;font-size:12px;line-height:1.7;">${escapeHTML(legalStatement).replace(/\r\n|\r|\n/g, '<br>')}</p>` : ''}
            </td>
          </tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`
}
