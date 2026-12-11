import type { MetadataRoute } from 'next'
import { services, site } from '@/lib/content'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/services',
    ...services.map((s) => `/services/${s.slug}`),
    '/work',
    '/about',
    '/blog',
    ...posts.map((p) => `/blog/${p.slug}`),
    '/quote',
    '/contact',
    '/faq',
    '/web-development-company-pakistan',
    '/privacy',
    '/terms',
  ]
  return paths.map((p) => ({
    url: site.url + p,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : p.startsWith('/services/') || p === '/quote' ? 0.9 : 0.6,
  }))
}
