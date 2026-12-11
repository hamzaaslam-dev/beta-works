import { PageHero, QuoteClose } from '@/components/blocks'
import { ServiceList } from '@/components/service-list'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { pageMeta, services } from '@/lib/content'

export const metadata = pageMeta(
  'Web, E-commerce & 3D Services in Pakistan | Beta Works',
  'Web development, e-commerce, 3D virtual tours, 3D animated websites, CRMs, mobile apps and automation services in Pakistan from Beta Works.',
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
        <ServiceList items={services} />
      </section>
      <QuoteClose />
      <JsonLd data={breadcrumbSchema([['Services', '/services']])} />
    </>
  )
}
