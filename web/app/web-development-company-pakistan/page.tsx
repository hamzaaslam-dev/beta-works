import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { ServiceList } from '@/components/service-list'
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/json-ld'
import { pageMeta, services } from '@/lib/content'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const path = '/web-development-company-pakistan'

export const metadata = pageMeta(
  'Top Web Development Company in Pakistan | Beta Works',
  'Web development company serving businesses across Pakistan: websites, e-commerce stores, 3D virtual tours, CRMs and apps. Quotes in PKR or USD.',
  path
)

const reasons = [
  ['Built for phones first', 'Most visitors in Pakistan arrive on a phone, often on mobile data. We design and test for that before anything else.'],
  ['Made to be found on Google', 'Clean page structure, fast loading and the right markup, so your pages can rank for what your customers search.'],
  ['Quotes in PKR or USD', 'Fixed-scope pricing agreed before work starts, in the currency that suits you.'],
  ['You own everything', 'Code, designs, domain and hosting accounts are in your name from day one.'],
]

const localFaqs = [
  {
    q: 'Do you work with businesses anywhere in Pakistan?',
    a: 'Yes. We work remotely with clients in Karachi, Lahore, Islamabad and every other city, with calls and WhatsApp for day-to-day contact.',
  },
  {
    q: 'How much does a website cost in Pakistan?',
    a: 'It depends on the number of pages and features. Tell us what you need in the quotation form and we send a fixed price, in PKR if you prefer.',
  },
  {
    q: 'Can you build an online store with cash on delivery?',
    a: 'Yes. We build stores with the payment gateways and courier services available in Pakistan, including cash on delivery where it is offered.',
  },
  {
    q: 'Do you also work with overseas clients?',
    a: 'Yes. We work with clients abroad as well and schedule calls around their time zone.',
  },
]

export default function PakistanPage() {
  return (
    <>
      <PageHero
        crumbs={[['Web development in Pakistan', path]]}
        title="Web development company in Pakistan"
        lead="Beta Works builds websites, online stores, 3D virtual tours and mobile apps for businesses across Pakistan, with the same team and standards we bring to clients overseas."
      >
        <Link href="/quote" className="btn btn-volt">
          Get a free quote
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Why businesses in Pakistan choose us</h2>
        <dl>
          {reasons.map(([title, body]) => (
            <div key={title} className="rule draw grid gap-x-12 gap-y-2 py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <dt className="display h3">{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Services</h2>
        <ServiceList items={services} />
      </section>
      <section className="wrap pb-16 md:pb-24">
        <p className="lead max-w-[62ch] text-dim">
          Our team is based in Lahore. If you are looking for a{' '}
          <Link href="/software-company-lahore" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
            software company in Lahore
          </Link>{' '}
          you can meet in person, start there.
        </p>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Common questions</h2>
        <FaqList faqs={localFaqs} />
      </section>
      <QuoteClose />
      <JsonLd data={breadcrumbSchema([['Web development in Pakistan', path]])} />
      <JsonLd data={faqSchema(localFaqs)} />
    </>
  )
}
