import type { Faq } from '@/lib/content'
import { site, team } from '@/lib/content'

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export const orgId = `${site.url}/#organization`

/** One Person node per team member, with a stable @id so every page refers to the same entity. */
export const personSchema = (m: (typeof team)[number]) => ({
  '@type': 'Person',
  '@id': `${site.url}/about#${m.id}`,
  name: m.name,
  jobTitle: m.role,
  worksFor: { '@id': orgId },
  ...(m.image && { image: site.url + m.image }),
})

/** A topic as a schema.org Thing linked to its Wikipedia page, so the subject is unambiguous. */
export const topic = (name: string, wiki: string) => ({ '@type': 'Thing', name, sameAs: wiki })

/** crumbs: [name, path] pairs after Home. */
export const breadcrumbSchema = (crumbs: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...crumbs].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: site.url + (path === '/' ? '' : path),
  })),
})
