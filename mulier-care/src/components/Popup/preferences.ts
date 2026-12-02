const PREFIX = 'mulier-care:popup:'
const DAY_MS = 24 * 60 * 60 * 1000

const memory = new Map<string, string>()

function read(key: string): string | undefined {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key)
  } catch {
    return memory.get(key)
  }
}

function write(key: string, value: string) {
  memory.set(key, value)

  try {
    window.localStorage.setItem(key, value)
  } catch {
    // The preference still works for the current page session.
  }
}

function dismissalKey(popupID: number, newsletter: boolean) {
  return `${PREFIX}dismissed:${newsletter ? 'newsletter' : popupID}`
}

export function rememberPopupDismissal(
  popupID: number,
  newsletter: boolean,
  days: number,
) {
  const until = Date.now() + days * DAY_MS
  write(dismissalKey(popupID, newsletter), String(until))
}

export function rememberPopupFormSubmission(formID: number) {
  write(`${PREFIX}submitted:${formID}`, 'yes')
}

export function shouldSuppressPopup(
  popupID: number,
  newsletter: boolean,
  formID?: number,
) {
  if (formID != null && read(`${PREFIX}submitted:${formID}`) === 'yes') {
    return true
  }

  const until = Number(read(dismissalKey(popupID, newsletter)) ?? 0)
  return until > Date.now()
}