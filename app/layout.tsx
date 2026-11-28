import type { Metadata, Viewport } from 'next'

import { Footer } from '../components/layout/Footer'
import { FloatingActions } from '../components/layout/FloatingActions'
import { Header } from '../components/layout/Header'
import { Analytics } from '../components/seo/Analytics'
import { JsonLd } from '../components/seo/JsonLd'
import { businessSchema, websiteSchema } from '../lib/schema'
import { BRAND_NAME, DEFAULT_OG_IMAGE } from '../lib/seo'
import './globals.css'

// Pages set their own title/description/canonical/OG via lib/seo.ts; these are fallbacks.
export const metadata: Metadata = {
  title: {
    default: `Wedding Planners in Noida | ${BRAND_NAME}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    'Shree Anand Caterers & Decorators: wedding planning, catering, decoration and event management in Noida, Uttar Pradesh, since 1985. We create, you celebrate.',
  applicationName: BRAND_NAME,
  authors: [{ name: BRAND_NAME }],
  creator: BRAND_NAME,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shreeanandevents.com',
  ),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND_NAME,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#52232c',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="font-sans antialiased min-h-full flex flex-col bg-cream text-near-black">
        <Header />
        {children}
        <Footer />
        <FloatingActions />
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
        <Analytics />
      </body>
    </html>
  )
}
