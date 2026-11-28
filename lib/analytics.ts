/**
 * Google Analytics 4 helpers.
 *
 * GA4 only loads when NEXT_PUBLIC_GA_MEASUREMENT_ID (a "G-..." ID) is set at build time.
 * Events never include personal data (no names, phone numbers or emails).
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || ''

type EventParams = Record<string, string | number | boolean>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}

/** Works out which contact method a link opens, or null for ordinary links. */
export function contactMethod(href: string): 'phone' | 'whatsapp' | 'email' | null {
  if (href.startsWith('tel:')) return 'phone'
  if (href.startsWith('mailto:')) return 'email'
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp'
  return null
}
