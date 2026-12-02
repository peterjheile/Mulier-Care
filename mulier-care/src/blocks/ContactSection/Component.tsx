import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { ArrowUpRight, Clock3, Mail, Phone } from 'lucide-react'

import type { ContactSectionBlock as Props, Form } from '@/payload-types'
import { FormBlock } from '@/blocks/Form/Component'
import { Reveal } from '@/components/Reveal'
import { getCachedGlobal } from '@/utilities/getGlobals'

const platformLabels = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  x: 'X',
  other: 'Website',
}

const iconCircle =
  'flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-tint text-primary transition-[background-color,border-color,color,rotate] duration-300 ease-out-expo group-hover:-rotate-6 group-hover:border-primary group-hover:bg-primary group-hover:text-accent motion-reduce:transition-none motion-reduce:transform-none'

const rowLabel = 'block font-body text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase'

/** Uses the populated form when available; otherwise loads the published form by ID. */
async function resolveForm(form: Props['form']): Promise<Form | null> {
  if (form && typeof form === 'object') return form
  if (typeof form !== 'number') return null

  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'forms',
    overrideAccess: false,
    depth: 0,
    limit: 1,
    pagination: false,
    where: { id: { equals: form } },
  })

  return result.docs[0] ?? null
}

export async function ContactSectionBlock({ eyebrow, title, description, form }: Props) {
  const [settings, contactForm] = await Promise.all([
    getCachedGlobal('site-settings', 1)(),
    resolveForm(form),
  ])

  const email = settings.contactEmail?.trim() || null
  const phone = settings.contactPhone?.trim() || null
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null
  const hours = (settings.contactHours ?? []).filter((row) => row?.days?.trim() && row?.hours?.trim())
  const hoursNote = settings.contactHoursNote?.trim() || null
  const socialLinks = (settings.socialLinks ?? []).filter((social) => social?.url)

  const hasDetails = Boolean(email || phone || hours.length || hoursNote || socialLinks.length)

  return (
    <section
      aria-label={title || 'Contact us'}
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* ---------- Intro + contact details ---------- */}
        <div className="min-w-0">
          <Reveal>
            {eyebrow && <p className="eyebrow-editorial mb-5">{eyebrow}</p>}

            <h2 className="m-0 font-heading text-4xl leading-[1.05] tracking-tight text-balance text-primary sm:text-5xl lg:text-6xl">
              {title}
            </h2>

            {description && (
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed whitespace-pre-line text-pretty text-ink-muted sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>

          {hasDetails && (
            <Reveal delay={0.1} className="mt-10 lg:mt-12">
              <address className="divide-y divide-line border-y border-line not-italic">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <span aria-hidden="true" className={iconCircle}>
                      <Mail className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className={rowLabel}>Email</span>
                      <span className="mt-1 block font-body text-base font-semibold break-all text-ink transition-colors group-hover:text-primary sm:text-lg">
                        {email}
                      </span>
                    </span>
                  </a>
                )}

                {phone && phoneHref && (
                  <a
                    href={phoneHref}
                    className="group flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <span aria-hidden="true" className={iconCircle}>
                      <Phone className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className={rowLabel}>Phone</span>
                      <span className="mt-1 block font-body text-base font-semibold text-ink transition-colors group-hover:text-primary sm:text-lg">
                        {phone}
                      </span>
                    </span>
                  </a>
                )}

                {(hours.length > 0 || hoursNote) && (
                  <div className="flex items-start gap-4 py-5">
                    <span aria-hidden="true" className={iconCircle}>
                      <Clock3 className="size-5" strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <span className={rowLabel}>Office hours</span>

                      {hours.length > 0 && (
                        <dl className="m-0 mt-2 space-y-1.5">
                          {hours.map((row, index) => (
                            <div
                              key={row.id ?? index}
                              className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 font-body text-base"
                            >
                              <dt className="font-semibold text-ink">{row.days}</dt>
                              <dd className="m-0 text-ink-muted">{row.hours}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {hoursNote && (
                        <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">{hoursNote}</p>
                      )}
                    </div>
                  </div>
                )}
              </address>

              {socialLinks.length > 0 && (
                <nav aria-label="Social media" className="mt-8">
                  <p className={`${rowLabel} mb-3`}>Follow along</p>

                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {socialLinks.map((social) => (
                      <li key={social.id ?? social.url}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} (opens in a new tab)`}
                          className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-4 font-body text-sm font-semibold text-primary transition-[translate,background-color,border-color,color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:transform-none"
                        >
                          {social.platform === 'other' ? social.label : platformLabels[social.platform]}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </Reveal>
          )}
        </div>

        {/* ---------- Form ---------- */}
        <Reveal delay={0.15} className="min-w-0">
          {contactForm ? (
            <FormBlock enableIntro={false} form={contactForm} />
          ) : (
            <div className="rounded-3xl border border-dashed border-line bg-tint px-6 py-12 text-center">
              <p className="m-0 font-body leading-relaxed text-ink-muted">
                The contact form is unavailable right now.
                {email && (
                  <>
                    {' '}
                    Please email us at{' '}
                    <a href={`mailto:${email}`} className="font-semibold text-primary underline underline-offset-4">
                      {email}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}