import type { MetadataRoute } from 'next'
import { services, site } from '@/lib/content'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  // Bump this when page content changes; a build-time date would claim every page changed on every deploy.
  const updated = new Date('2026-12-24')
  const pages: { path: string; priority: number; lastModified?: Date }[] = [
    { path: '', priority: 1 },
    { path: '/software-company-lahore', priority: 0.9 },
    { path: '/web-development-company-pakistan', priority: 0.8 },
    { path: '/real-estate-it-services-pakistan', priority: 0.9 },
    { path: '/services', priority: 0.8 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.9 })),
    { path: '/work', priority: 0.7 },
    { path: '/about', priority: 0.7 },
    { path: '/blog', priority: 0.7 },
    ...posts.map((p) => ({
      path: `/blog/${p.slug}`,
      priority: 0.7,
      lastModified: new Date(p.updated ?? p.date),
    })),
    { path: '/pricing', priority: 0.9 },
    { path: '/quote', priority: 0.9 },
    { path: '/contact', priority: 0.7 },
    { path: '/faq', priority: 0.6 },
    { path: '/privacy', priority: 0.3 },
    { path: '/terms', priority: 0.3 },
  ]
  return pages.map((p) => ({
    url: site.url + p.path,
    lastModified: p.lastModified ?? updated,
    changeFrequency: p.path.startsWith('/blog/') ? 'yearly' : 'monthly',
    priority: p.priority,
  }))
}
