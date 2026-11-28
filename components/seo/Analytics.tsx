'use client'

import Script from 'next/script'
import { useEffect } from 'react'

import { GA_MEASUREMENT_ID, contactMethod, trackEvent } from '../../lib/analytics'

/**
 * Loads GA4 (gtag.js) and sends a `contact_click` event whenever a visitor taps a
 * phone, WhatsApp or email link anywhere on the site. Renders nothing without an ID.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      if (!link) return
      const method = contactMethod(link.getAttribute('href') ?? '')
      if (method) trackEvent('contact_click', { method, page_path: window.location.pathname })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  if (!GA_MEASUREMENT_ID) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  )
}
