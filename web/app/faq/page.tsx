import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/json-ld'
import { faqs, pageMeta, services } from '@/lib/content'

export const metadata = pageMeta(
  'FAQ | Pricing, Timelines & Process | Beta Works',
  'Answers to common questions about working with Beta Works: how projects start, pricing, ownership, timelines, 3D websites, virtual tours, e-commerce and more.',
  '/faq'
)

export default function FaqPage() {
  return (
    <>
      <PageHero crumbs={[['FAQ', '/faq']]} title="Frequently asked questions" />
      <section className="wrap pb-12">
        <h2 className="display h2 mb-6">Working with us</h2>
        <FaqList faqs={faqs} />
      </section>
      {services.map((s) => (
        <section key={s.slug} className="wrap pb-12">
          <h2 className="display h2 mb-6">{s.name}</h2>
          <FaqList faqs={s.faqs} />
        </section>
      ))}
      <div className="pt-8">
        <QuoteClose title="Still have a question?" body="Ask it in the quote form or message us on WhatsApp." />
      </div>
      <JsonLd data={breadcrumbSchema([['FAQ', '/faq']])} />
      <JsonLd data={faqSchema([...faqs, ...services.flatMap((s) => s.faqs)])} />
    </>
  )
}
