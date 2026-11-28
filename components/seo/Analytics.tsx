'use client'

import { useEffect } from 'react'

import { GA_MEASUREMENT_ID, contactMethod, trackEvent } from '../../lib/analytics'

// gtag.js costs ~0.5s of main-thread work on a mid-range phone. To keep it off the
// critical path, a tiny gtag() stub queues every call in dataLayer straight away and the
// real library loads on the visitor's first interaction, or a few seconds after the page
// has loaded. gtag.js then sends the queued page_view and events, so nothing is lost.
const LOAD_DELAY_MS = 4000
const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/**
 * GA4 (gtag.js) plus a `contact_click` event whenever a visitor taps a phone, WhatsApp or
 * email link anywhere on the site. Does nothing without a measurement ID.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return

    window.dataLayer = window.dataLayer || []
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag() {
        // gtag.js expects the arguments object itself, not an array.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', GA_MEASUREMENT_ID)
    }

    let timer: number | undefined
    const cleanup = () => {
      INTERACTION_EVENTS.forEach((name) => window.removeEventListener(name, load))
      window.removeEventListener('load', startTimer)
      window.clearTimeout(timer)
    }
    const load = () => {
      cleanup()
      if (document.getElementById('ga4-gtag')) return
      const script = document.createElement('script')
      script.id = 'ga4-gtag'
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
      document.head.appendChild(script)
    }
    const startTimer = () => {
      timer = window.setTimeout(load, LOAD_DELAY_MS)
    }

    INTERACTION_EVENTS.forEach((name) => window.addEventListener(name, load, { once: true, passive: true }))
    if (document.readyState === 'complete') startTimer()
    else window.addEventListener('load', startTimer, { once: true })

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      if (!link) return
      const method = contactMethod(link.getAttribute('href') ?? '')
      if (method) trackEvent('contact_click', { method, page_path: window.location.pathname })
    }
    document.addEventListener('click', onClick, { capture: true })

    return () => {
      cleanup()
      document.removeEventListener('click', onClick, { capture: true })
    }
  }, [])

  return null
}
