import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { ServiceList } from '@/components/service-list'
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/json-ld'
import { pageMeta, services } from '@/lib/content'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const path = '/software-company-lahore'

export const metadata = pageMeta(
  'Software Company in Lahore | Beta Works',
  'Beta Works is a software company in Lahore building websites, mobile apps, e-commerce stores, 3D virtual tours and CRMs for businesses in Lahore, across Pakistan and worldwide. Free quote.',
  path
)

const reasons = [
  [
    'A Lahore team you can meet',
    'We are based in Lahore, so kickoff meetings, demos and handover can happen face to face. The people you talk to are the people building your project, with no account managers in between.',
  ],
  [
    'Proven with Lahore real estate',
    'We build the websites, 3D virtual tours and lead systems behind Lahore property brands including Madina Developers and Realtek Developers, so we know how buyers here search, enquire and buy.',
  ],
  [
    'Built for phones and Google',
    'Most visitors in Pakistan arrive on a phone, often on mobile data. Every site we ship is fast on a phone connection, structured for search engines and measured against Core Web Vitals.',
  ],
  [
    'Fixed quotes, you own everything',
    'Scope and price are agreed before work starts, in PKR or USD. Code, designs, domain and hosting accounts are in your name from day one.',
  ],
]

const localFaqs = [
  {
    q: 'Are you a software house in Lahore?',
    a: 'Yes. Beta Works is a software company based in Lahore with a team of four designers and developers. We build websites, mobile apps, e-commerce stores, 3D virtual tours, CRMs and automations for clients in Lahore, across Pakistan and overseas.',
  },
  {
    q: 'Can we meet in person in Lahore?',
    a: 'Yes. Lahore clients are welcome to meet the team in person for kickoff, demos and handover. Day to day we work on calls and WhatsApp so progress stays visible without travel.',
  },
  {
    q: 'How much does a website or app cost in Lahore?',
    a: 'It depends on the number of pages, features and integrations. Tell us what you need in the quotation form and we reply within 24 hours on working days with a plan and a fixed quote, in PKR if you prefer.',
  },
  {
    q: 'Do you build software for real estate developers in Lahore?',
    a: 'Yes, it is one of our strongest areas. We build project websites, 3D virtual tours that let overseas buyers walk through unbuilt apartments, and CRMs that track every lead from Meta ads and WhatsApp to a closed sale.',
  },
  {
    q: 'Do you only work with clients in Lahore?',
    a: 'No. Lahore is home, but we work with businesses across Pakistan and worldwide, and schedule calls around your time zone.',
  },
]

export default function LahorePage() {
  return (
    <>
      <PageHero
        crumbs={[['Software company in Lahore', path]]}
        title="Software company in Lahore"
        lead="Beta Works is a software company based in Lahore. We build websites, mobile apps, online stores, 3D virtual tours and CRMs for businesses in Lahore, across Pakistan and overseas."
      >
        <Link href="/quote" className="btn btn-volt">
          Get a free quote
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Why Lahore businesses choose us</h2>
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
        <h2 className="display h2 mb-8">Software development services in Lahore</h2>
        <ServiceList items={services} />
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Built for Lahore real estate</h2>
        <p className="lead max-w-[62ch] text-dim">
          Property is where our work gets tested hardest. We build{' '}
          <Link href="/services/web-development" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
            real estate websites
          </Link>{' '}
          that rank for project searches,{' '}
          <Link href="/services/3d-virtual-tours" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
            3D virtual tours
          </Link>{' '}
          that let overseas buyers walk through apartments before they are built, and{' '}
          <Link href="/services/crm-development" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
            CRMs
          </Link>{' '}
          that make sure no lead from an ad, a form or WhatsApp goes unanswered. If you sell property in Lahore, start
          with a free quote and we will map the fastest route to more enquiries.
        </p>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Common questions</h2>
        <FaqList faqs={localFaqs} />
      </section>
      <QuoteClose />
      <JsonLd data={breadcrumbSchema([['Software company in Lahore', path]])} />
      <JsonLd data={faqSchema(localFaqs)} />
    </>
  )
}
