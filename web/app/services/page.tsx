import { PageHero, QuoteClose, ServiceIndex } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { pageMeta, services } from '@/lib/content'

export const metadata = pageMeta(
  'Services | Web, 3D, E-commerce, Apps & Automation | Beta Works',
  'All Beta Works services: web development, 3D animated websites, 3D virtual tours, e-commerce, simulation-based learning, mobile apps, automation and brand design.',
  '/services'
)

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[['Services', '/services']]}
        title="Services"
        lead="Pick the one closest to what you need. Each page explains what you get, how it works and what to expect."
      />
      <section className="wrap pb-16 md:pb-24">
        <ServiceIndex items={services} />
      </section>
      <QuoteClose />
      <JsonLd data={breadcrumbSchema([['Services', '/services']])} />
    </>
  )
}
