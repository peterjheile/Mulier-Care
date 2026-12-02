import { APIError, type CollectionBeforeValidateHook } from 'payload'

import { canRegisterForEvent } from '@/utilities/formatEvents'

function getID(value: unknown): number | null {
  const raw =
    value && typeof value === 'object' && 'id' in value
      ? value.id
      : value

  if (
    typeof raw !== 'number' &&
    (typeof raw !== 'string' || raw.trim() === '')
  ) {
    return null
  }

  const id = Number(raw)

  return Number.isSafeInteger(id) && id > 0 ? id : null
}

export const validateEventRegistration: CollectionBeforeValidateHook =
  async ({ data, operation, req }) => {
    if (operation !== 'create' || !data) return data

    const formID = getID(data.form)
    const eventID = getID(data.event)

    // Do not accept a title supplied by the browser.
    delete data.eventTitle

    if (data.event != null && eventID === null) {
      throw new APIError('Invalid event.', 400)
    }

    if (eventID !== null && data.job != null) {
      throw new APIError(
        'A submission cannot be both a job application and an event registration.',
        400,
      )
    }

    if (formID === null) {
      throw new APIError('A valid form is required.', 400)
    }

    if (eventID === null) {
      // Event forms must be submitted from an event page so the
      // registration can be associated with the correct event.
      const assignedEvents = await req.payload.find({
        collection: 'events',
        overrideAccess: true,
        draft: false,
        depth: 0,
        limit: 1,
        req,
        where: {
          registrationForm: { equals: formID },
        },
      })

      if (assignedEvents.docs.length > 0) {
        throw new APIError(
          'Please register using the form on the event page.',
          400,
        )
      }

      return data
    }

    const events = await req.payload.find({
      collection: 'events',
      overrideAccess: true,
      draft: false,
      depth: 0,
      limit: 1,
      req,
      where: {
        and: [
          { id: { equals: eventID } },
          { _status: { equals: 'published' } },
          { registrationForm: { equals: formID } },
        ],
      },
    })

    const event = events.docs[0]

    if (!event || !canRegisterForEvent(event, Date.now())) {
      throw new APIError(
        'Registration for this event is no longer available.',
        400,
      )
    }

    return {
      ...data,
      event: event.id,
      eventTitle: event.title,
    }
  }