/**
 * JSON-LD structured data builders. Only client-approved facts from lib/tokens.ts are used;
 * unknown facts (opening hours, geo, price range) are deliberately left out rather than guessed.
 */
import { BRAND_NAME, DEFAULT_OG_IMAGE, SITE_URL } from './seo'
import { businessStats, contact } from './tokens'

export const BUSINESS_ID = `${SITE_URL}/#business`
const WEBSITE_ID = `${SITE_URL}/#website`

export const absoluteUrl = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`)

const noida = { '@type': 'City', name: 'Noida' } as const

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    // schema.org has no event-planner/caterer subtype of LocalBusiness, so use LocalBusiness itself.
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: BRAND_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/images/logo/shree-anand-crest-logo.jpg'),
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    description:
      'Wedding planning, wedding catering, decoration and event management in Noida, Uttar Pradesh.',
    slogan: 'We create and you celebrate.',
    foundingDate: String(businessStats.sinceYear),
    telephone: contact.phone1.replace(/\s+/g, ''),
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.pincode,
      addressCountry: 'IN',
    },
    areaServed: noida,
    sameAs: [contact.facebook, contact.instagram, contact.youtube],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: BRAND_NAME,
    url: SITE_URL,
    inLanguage: 'en-IN',
    publisher: { '@id': BUSINESS_ID },
  }
}

export function serviceSchema({ name, serviceType, description, path }: { name: string; serviceType: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: noida,
  }
}

/** True when the text is real copy, not an internal placeholder like "[NEEDS CLIENT CONFIRMATION: …]". */
export const isPublishable = (text: string) => !/\[(NEEDS CLIENT CONFIRMATION|REVIEW)/i.test(text)

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  const published = items.filter((item) => isPublishable(item.question) && isPublishable(item.answer))
  if (published.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: published.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function breadcrumbSchema(items: Array<{ label: string; href?: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      // Google allows the last (current) crumb to omit "item".
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  }
}

export function blogPostingSchema(post: { title: string; description: string; date: string; slug: string }) {
  const url = absoluteUrl(`/blog/${post.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    inLanguage: 'en-IN',
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
  }
}
