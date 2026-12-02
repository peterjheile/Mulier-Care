import type { Event } from '@/payload-types'

export const EVENT_TIME_ZONE = 'America/Indiana/Indianapolis'

type EventTiming = Pick<
  Event,
  | 'startsAt'
  | 'endsAt'
  | 'eventStatus'
  | 'registrationOpen'
  | 'registrationClosesAt'
  | 'registrationForm'
>

export function formatEventDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: EVENT_TIME_ZONE,
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

export function formatEventTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: EVENT_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(new Date(value))
}

export function formatEventDateBadge(value: string) {
  const date = new Date(value)

  return {
    month: new Intl.DateTimeFormat('en-US', {
      timeZone: EVENT_TIME_ZONE,
      month: 'short',
    }).format(date),
    day: new Intl.DateTimeFormat('en-US', {
      timeZone: EVENT_TIME_ZONE,
      day: 'numeric',
    }).format(date),
  }
}

export function hasEventEnded(event: Pick<Event, 'endsAt'>, now: number) {
  return new Date(event.endsAt).getTime() <= now
}

export function canRegisterForEvent(event: EventTiming, now: number) {
  const deadline = new Date(
    event.registrationClosesAt || event.startsAt,
  ).getTime()

  return (
    event.eventStatus === 'scheduled' &&
    event.registrationOpen === true &&
    Boolean(event.registrationForm) &&
    !hasEventEnded(event, now) &&
    Number.isFinite(deadline) &&
    now < deadline
  )
}