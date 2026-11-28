'use client'

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import { trackEvent } from '../../lib/analytics'
import { EVENT_TYPES, LIMITS, todayInIndia, validateEnquiry, type EnquiryErrors, type EnquiryInput } from '../../lib/enquiry'

const initialState: EnquiryInput & { website: string } = {
  name: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  message: '',
  website: '',
}

type Status =
  | { type: 'success'; message: string }
  | { type: 'error'; message: string; fallback?: { whatsapp: string; mailto: string } }

const inputClass =
  'mt-2 w-full rounded-md border bg-[var(--color-cream)] px-3 py-3 text-[var(--color-near-black)] aria-[invalid=true]:border-red-600 border-[var(--color-cream-border)]'

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span id={id} className="mt-1 block text-xs font-normal text-red-700">
      {message}
    </span>
  ) : null
}

export function ContactForm() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<Status | null>(null)
  const startedAt = useRef(0)

  useEffect(() => {
    // Set after hydration so the server-rendered HTML never depends on the current time.
    startedAt.current = Date.now()
  }, [])

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name as keyof EnquiryErrors]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus(null)

    const found = validateEnquiry(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' })
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      })
      const payload = (await response.json()) as {
        success: boolean
        message: string
        errors?: EnquiryErrors
        fallback?: { whatsapp: string; mailto: string }
      }

      if (response.ok && payload.success) {
        setStatus({ type: 'success', message: payload.message })
        // GA4 custom event; only the event type is sent, never personal details.
        trackEvent('enquiry_submit', { event_type: form.eventType, form_location: window.location.pathname })
        setForm(initialState)
        startedAt.current = Date.now()
        return
      }
      if (payload.errors) setErrors(payload.errors)
      setStatus({ type: 'error', message: payload.message, fallback: payload.fallback })
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong while sending your enquiry. Please call or WhatsApp us instead.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const field = (name: keyof EnquiryInput) => ({
    name,
    id: `enquiry-${name}`,
    value: form[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined,
    className: inputClass,
  })

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.5rem] border border-[var(--color-cream-border)] bg-[var(--color-white)] p-6 shadow-[var(--shadow-card)]"
      noValidate
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--color-burgundy)]">
          Full name
          <input {...field('name')} type="text" autoComplete="name" maxLength={LIMITS.name} placeholder="Your name" required />
          <FieldError id="enquiry-name-error" message={errors.name} />
        </label>

        <label className="block text-sm font-medium text-[var(--color-burgundy)]">
          Phone number
          <input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" maxLength={16} placeholder="+91 98xxx xxxxx" required />
          <FieldError id="enquiry-phone-error" message={errors.phone} />
        </label>

        <label className="block text-sm font-medium text-[var(--color-burgundy)]">
          Email <span className="font-normal text-[var(--color-burgundy)]/70">(optional)</span>
          <input {...field('email')} type="email" autoComplete="email" maxLength={LIMITS.email} placeholder="you@example.com" />
          <FieldError id="enquiry-email-error" message={errors.email} />
        </label>

        <label className="block text-sm font-medium text-[var(--color-burgundy)]">
          Event type
          <select {...field('eventType')} required>
            <option value="">Select an event</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <FieldError id="enquiry-eventType-error" message={errors.eventType} />
        </label>

        <label className="block text-sm font-medium text-[var(--color-burgundy)]">
          Event date
          <input
            {...field('eventDate')}
            type="date"
            // Block past dates in the picker; set on focus so the static HTML has no date baked in.
            onFocus={(event) => {
              event.currentTarget.min = todayInIndia()
            }}
            required
          />
          <FieldError id="enquiry-eventDate-error" message={errors.eventDate} />
        </label>

        <label className="block text-sm font-medium text-[var(--color-burgundy)]">
          Guest count
          <input {...field('guestCount')} type="number" inputMode="numeric" min={1} max={LIMITS.maxGuests} placeholder="Approximate guest count" required />
          <FieldError id="enquiry-guestCount-error" message={errors.guestCount} />
        </label>
      </div>

      <label className="block text-sm font-medium text-[var(--color-burgundy)]">
        Tell us about your event
        <textarea
          {...field('message')}
          className={`${inputClass} min-h-32`}
          maxLength={LIMITS.message}
          placeholder="Tell us about your venue, vision, size and any special requests."
          required
        />
        <FieldError id="enquiry-message-error" message={errors.message} />
      </label>

      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this blank
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
        </label>
      </div>

      <div aria-live="polite">
        {status ? (
          <div
            className={
              status.type === 'success'
                ? 'rounded-md border border-emerald-600 bg-emerald-50 p-4 text-sm text-emerald-800'
                : 'rounded-md border border-red-600 bg-red-50 p-4 text-sm text-red-800'
            }
            role={status.type === 'error' ? 'alert' : 'status'}
          >
            <p>{status.message}</p>
            {status.type === 'error' && status.fallback ? (
              <div className="mt-3 flex flex-wrap gap-3">
                <a href={status.fallback.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium underline">
                  Send on WhatsApp
                </a>
                <a href={status.fallback.mailto} className="font-medium underline">
                  Send by email
                </a>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-gold-primary)] bg-[var(--color-gold-primary)] px-5 py-3 text-sm font-medium uppercase tracking-[0.1em] text-[var(--color-near-black)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  )
}
