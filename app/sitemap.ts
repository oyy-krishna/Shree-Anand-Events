import type { MetadataRoute } from 'next'

import { getAllPosts } from '../lib/blog-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shreeanandevents.com'
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/services/wedding-planning',
    '/services/catering',
    '/services/catering/menu',
    '/services/decoration-design',
    '/services/event-management',
    '/pictures',
    '/blog',
    '/contact',
  ]

  const pages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...pages, ...posts]
}
