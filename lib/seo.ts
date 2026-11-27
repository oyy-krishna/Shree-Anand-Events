import type { Metadata } from 'next'

export const BRAND_NAME = 'Shree Anand Caterers & Decorators'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shreeanandevents.com').replace(/\/$/, '')

// 1200x630 (1.91:1) crop of public/images/Pictures/Jhumar.jpeg, the size social platforms expect.
export const DEFAULT_OG_IMAGE = {
  url: '/images/og/shree-anand-og.jpg',
  width: 1200,
  height: 630,
  alt: 'Event entrance with burgundy and gold drapes and a chandelier inside a gold bead-string curtain',
}

type PageMetadataInput = {
  /** Full <title>; used as-is (no template) so every title can be tuned to ~50–60 characters. */
  title: string
  /** ~140–160 characters. */
  description: string
  /** Path starting with "/", resolved against metadataBase for canonical and og:url. */
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
}

export function pageMetadata({ title, description, path, type = 'website', publishedTime }: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: BRAND_NAME,
      locale: 'en_IN',
      images: [DEFAULT_OG_IMAGE],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}
