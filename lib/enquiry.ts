/**
 * Enquiry form rules shared by the browser form and the /api/enquiry route,
 * so both validate the same way. The server always re-validates; never trust the client.
 */

export const EVENT_TYPES = [
  'Wedding',
  'Ring ceremony / engagement',
  'Reception',
  'Catering only',
  'Decoration only',
  'Corporate event',
  'Birthday / kitty party',
  'House warming',
  'Other',
] as const

export const LIMITS = {
  name: 80,
  email: 120,
  message: 2000,
  maxGuests: 100000,
  /** A human needs at least this long to fill the form; faster submissions are treated as bots. */
  minFillMs: 3000,
} as const

export type EnquiryInput = {
  name: string
  phone: string
  email: string
  eventType: string
  eventDate: string
  guestCount: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>

const PHONE = /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

/** Today's date in India (YYYY-MM-DD), so "past date" means past in the client's time zone. */
export function todayInIndia(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now)
}

export function validateEnquiry(input: EnquiryInput, now = new Date()): EnquiryErrors {
  const errors: EnquiryErrors = {}
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()
  const guests = Number(input.guestCount)

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`

  if (!PHONE.test(input.phone.trim())) errors.phone = 'Please enter a valid 10-digit Indian mobile number.'

  if (email && (email.length > LIMITS.email || !EMAIL.test(email))) errors.email = 'Please enter a valid email address, or leave it blank.'

  if (!(EVENT_TYPES as readonly string[]).includes(input.eventType)) errors.eventType = 'Please choose an event type.'

  if (!DATE.test(input.eventDate) || Number.isNaN(Date.parse(input.eventDate))) errors.eventDate = 'Please choose the event date.'
  else if (input.eventDate < todayInIndia(now)) errors.eventDate = 'The event date cannot be in the past.'

  if (!Number.isInteger(guests) || guests < 1 || guests > LIMITS.maxGuests) errors.guestCount = 'Please enter an approximate guest count.'

  if (!message) errors.message = 'Please tell us a little about your event.'
  else if (message.length > LIMITS.message) errors.message = `Please keep the message under ${LIMITS.message} characters.`

  return errors
}

/** Escape text before putting it into the notification email's HTML. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
