import { NextResponse } from 'next/server'

import { escapeHtml, LIMITS, validateEnquiry, type EnquiryInput } from '../../../lib/enquiry'
import { SITE_URL } from '../../../lib/seo'
import { contact } from '../../../lib/tokens'

const MAX_BODY_BYTES = 10_000

// Best-effort rate limit: 5 enquiries per IP per 10 minutes. It lives in the memory of one
// serverless instance, so it slows down floods but is not a hard global limit.
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const hits = new Map<string, number[]>()

function isRateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > RATE_LIMIT
}

function allowedOrigin(origin: string | null): boolean {
  if (!origin) return false
  const site = new URL(SITE_URL)
  const allowed = new Set([site.origin, `${site.protocol}//www.${site.host.replace(/^www\./, '')}`])
  if (process.env.NODE_ENV !== 'production') allowed.add('http://localhost:3000')
  // This deployment's own *.vercel.app URL (set by Vercel), so preview deployments can be tested.
  if (process.env.VERCEL_URL) allowed.add(`https://${process.env.VERCEL_URL}`)
  return allowed.has(origin)
}

// Values pasted into the Vercel dashboard with surrounding quotes keep them, and Resend
// rejects a quoted `from` with a 422, so trim whitespace and one pair of outer quotes.
const envValue = (name: string) => process.env[name]?.trim().replace(/^(['"])(.*)$/, '$2').trim() || undefined

const json = (status: number, success: boolean, message: string, extra: object = {}) =>
  NextResponse.json({ success, message, ...extra }, { status })

const text = (value: unknown) => (typeof value === 'string' ? value : value == null ? '' : String(value))

export async function POST(request: Request) {
  if (!allowedOrigin(request.headers.get('origin'))) {
    return json(403, false, 'This form can only be submitted from our website.')
  }

  const length = Number(request.headers.get('content-length') ?? 0)
  if (length > MAX_BODY_BYTES) return json(413, false, 'Your message is too long.')

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip, Date.now())) {
    return json(429, false, 'Too many enquiries from your connection. Please call or WhatsApp us instead.')
  }

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return json(400, false, 'We could not read your enquiry. Please try again.')
  }

  // Spam traps: a hidden "website" field humans never see, and a minimum time to fill the form.
  // Bots get a normal-looking success so they do not learn what blocked them.
  const startedAt = Number(body.startedAt)
  if (text(body.website) || !Number.isFinite(startedAt) || Date.now() - startedAt < LIMITS.minFillMs) {
    return json(200, true, 'Thank you. Your enquiry has been received.')
  }

  const input: EnquiryInput = {
    name: text(body.name),
    phone: text(body.phone),
    email: text(body.email),
    eventType: text(body.eventType),
    eventDate: text(body.eventDate),
    guestCount: text(body.guestCount),
    message: text(body.message),
  }

  const errors = validateEnquiry(input)
  if (Object.keys(errors).length > 0) {
    return json(400, false, 'Please correct the highlighted fields.', { errors })
  }

  const clean = {
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    eventType: input.eventType,
    eventDate: input.eventDate,
    guestCount: String(Number(input.guestCount)),
    message: input.message.trim(),
  }

  const apiKey = envValue('RESEND_API_KEY')
  const to = envValue('CONTACT_EMAIL_TO')
  const from = envValue('CONTACT_EMAIL_FROM')

  if (apiKey && to && from) {
    const rows: Array<[string, string]> = [
      ['Name', clean.name],
      ['Phone', clean.phone],
      ['Email', clean.email || 'Not given'],
      ['Event type', clean.eventType],
      ['Event date', clean.eventDate],
      ['Guest count', clean.guestCount],
    ]
    const html = `<h2>New enquiry from the website</h2>${rows
      .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
      .join('')}<p><strong>Message:</strong></p><p>${escapeHtml(clean.message).replace(/\n/g, '<br>')}</p>`
    const plain = `${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nMessage:\n${clean.message}`

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [to],
          subject: `New enquiry: ${clean.eventType} on ${clean.eventDate} (${clean.name})`.slice(0, 150),
          ...(clean.email ? { reply_to: clean.email } : {}),
          html,
          text: plain,
        }),
      })
      if (response.ok) {
        return json(200, true, 'Thank you. Your enquiry has been sent and our team will contact you soon.')
      }
      // Log the provider's reason for the site owner; never show it to the visitor.
      console.error('Resend rejected enquiry email', response.status, await response.text())
    } catch (error) {
      console.error('Resend request failed', error)
    }
  } else {
    console.warn('Enquiry email not sent: RESEND_API_KEY, CONTACT_EMAIL_TO or CONTACT_EMAIL_FROM is not set')
  }

  // Email could not be sent: give the visitor a one-tap way to send the same details themselves.
  const summary = `Hello Shree Anand, I would like to enquire about a ${clean.eventType} on ${clean.eventDate} for about ${clean.guestCount} guests. Name: ${clean.name}. Phone: ${clean.phone}. ${clean.message}`
  return json(503, false, 'We could not send your enquiry automatically. Please send the same details on WhatsApp or by email using the buttons below.', {
    fallback: {
      whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? contact.whatsapp}?text=${encodeURIComponent(summary)}`,
      mailto: `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${clean.eventType} on ${clean.eventDate}`)}&body=${encodeURIComponent(summary)}`,
    },
  })
}
