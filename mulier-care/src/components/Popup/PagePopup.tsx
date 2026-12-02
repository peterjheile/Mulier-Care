import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { getCachedGlobal } from '@/utilities/getGlobals'
import { PopupDialog } from '../../components/Popup/PopupDialog.client'

export async function PagePopup({ pageID }: { pageID: number }) {
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'popups',
    overrideAccess: false,
    draft: false,
    depth: 0,
    limit: 1,
    select: {
      title: true,
      description: true,
      image: true,
      form: true,
      delaySeconds: true,
      repeatDays: true,
    },
    where: {
      and: [
        { targetPage: { equals: pageID } },
        { _status: { equals: 'published' } },
      ],
    },
  })

  const popup = docs[0]
  if (!popup) return null

  const formID =
    typeof popup.form === 'object' ? popup.form?.id : popup.form

  const imageID =
    typeof popup.image === 'object' ? popup.image?.id : popup.image

  const [forms, images, footer] = await Promise.all([
    formID == null
      ? null
      : payload.find({
          collection: 'forms',
          overrideAccess: false,
          draft: false,
          depth: 0,
          limit: 1,
          where: { id: { equals: formID } },
          select: {
            title: true,
            fields: true,
            submitButtonLabel: true,
            confirmationType: true,
            confirmationMessage: true,
            redirect: true,
          },
        }),

    imageID == null
      ? null
      : payload.find({
          collection: 'media',
          overrideAccess: false,
          depth: 0,
          limit: 1,
          where: { id: { equals: imageID } },
          select: {
            url: true,
            alt: true,
            focalX: true,
            focalY: true,
          },
        }),

    formID == null ? null : getCachedGlobal('footer', 1)(),
  ])

  const form = forms?.docs[0]
  const photo = images?.docs[0]

  // An announcement can have no form. A popup pointing to an
  // inaccessible form should not invite visitors to fill it out.
  if (formID != null && !form) return null

  const configured = footer?.newsletter?.form
  const newsletterID =
    typeof configured === 'object' ? configured?.id : configured

  return (
    <PopupDialog
      key={popup.id}
      popupID={popup.id}
      title={popup.title}
      description={popup.description}
      form={form}
      newsletter={form != null && form.id === newsletterID}
      delaySeconds={popup.delaySeconds ?? 30}
      repeatDays={popup.repeatDays ?? 30}
      image={
        photo?.url
          ? {
              url: photo.url,
              alt: photo.alt ?? '',
              position: `${photo.focalX ?? 50}% ${photo.focalY ?? 50}%`,
            }
          : undefined
      }
    />
  )
}