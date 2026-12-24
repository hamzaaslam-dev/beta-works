import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { Estimator } from '@/components/estimator'
import { JsonLd, breadcrumbSchema, faqSchema, orgId } from '@/components/json-ld'
import { inPkr, pageMeta, pricing, services, site, usd } from '@/lib/content'
import { formatDate } from '@/lib/posts'

const path = '/pricing'
const p = pricing
const both = (n: number) => `${usd(n)} (about ${inPkr(n)})`

export const metadata = pageMeta(
  'Website, 3D Tour & CRM Prices in Pakistan | Beta Works',
  `Beta Works prices in USD and PKR: 5-page website ${usd(p.website)}, 3D animated website ${usd(p.website3d)}, 3D virtual tour ${usd(p.tourPerFloor)} per floor, CRM from ${usd(p.crmSubscription)}.`,
  path
)

/** [service, slug, unit, US dollars] */
const rows: [name: string, slug: string, unit: string, amount: number][] = [
  ['Website, up to 5 pages', 'web-development', 'one-time', p.website],
  ['3D animated website', '3d-animated-websites', 'one-time', p.website3d],
  ['3D virtual tour', '3d-virtual-tours', 'per floor', p.tourPerFloor],
  ['CRM subscription', 'crm-development', 'every 6 months', p.crmSubscription],
  ['CRM, one-time payment', 'crm-development', 'one-time', p.crmOneTime],
]
const quoted = services.filter((s) => !s.price)

const faqs = [
  {
    q: 'How much does a website cost at Beta Works?',
    a: `A website of up to five pages costs ${both(p.website)}. Larger sites and web apps are quoted per project.`,
  },
  {
    q: 'How much does a 3D animated website cost?',
    a: `A 3D animated website costs ${both(p.website3d)}.`,
  },
  {
    q: 'How much does a 3D virtual tour cost?',
    a: `A 3D virtual tour costs ${both(p.tourPerFloor)} per floor. A three-floor building is ${both(3 * p.tourPerFloor)}.`,
  },
  {
    q: 'How much does the CRM cost?',
    a: `The CRM is ${usd(p.crmSubscription)} (about ${inPkr(p.crmSubscription)}) every six months as a subscription, or ${both(p.crmOneTime)} as a one-time payment.`,
  },
  {
    q: 'Can I pay in Pakistani rupees?',
    a: `Yes. Beta Works quotes in PKR or USD. The rupee figures on this page are converted at Rs ${p.usdToPkr} per US dollar and are approximate. Your written quote states the exact amount.`,
  },
  {
    q: 'What about online stores, mobile apps and other services?',
    a: `${quoted.map((s) => s.name).join(', ')} are priced per project, because the scope varies too much for one figure. Send the quote form and Beta Works replies within 24 hours on working days.`,
  },
]

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[['Pricing', path]]}
        title="Prices and project estimator"
        lead={`A five-page website from Beta Works costs ${both(p.website)}. Pick what you need to see an estimate in US dollars and Pakistani rupees.`}
      />
      <section className="wrap pb-16 md:pb-24" aria-label="Estimator">
        <Estimator />
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Price list</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left">
            <thead>
              <tr className="text-sm text-dim">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Service
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Billing
                </th>
                <th scope="col" className="py-3 pr-4 text-right font-semibold">
                  US dollars
                </th>
                <th scope="col" className="py-3 text-right font-semibold">
                  Pakistani rupees
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, slug, unit, amount]) => (
                <tr key={name} className="border-t border-line">
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    <Link href={`/services/${slug}`} className="text-chrome underline-offset-4 hover:text-volt-hi hover:underline">
                      {name}
                    </Link>
                  </th>
                  <td className="py-4 pr-4 text-dim">{unit}</td>
                  <td className="py-4 pr-4 text-right whitespace-nowrap text-chrome">{usd(amount)}</td>
                  <td className="py-4 text-right whitespace-nowrap">{inPkr(amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[68ch] text-dim">
          Rupee prices are converted at Rs {p.usdToPkr} per US dollar, the rate on <time dateTime={p.rateDate}>{formatDate(p.rateDate)}</time>, and
          rounded to the nearest Rs 500.
        </p>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-4">Quoted per project</h2>
        <p className="mb-8 max-w-[62ch] text-lg text-steel">These services vary too much for a single price. Tell us what you need and we send a fixed quote within 24 hours on working days.</p>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {quoted.map((s) => (
            <li key={s.slug} className="rule">
              <Link href={`/quote?service=${s.slug}`} className="flex min-h-14 items-center justify-between gap-4 text-chrome hover:text-volt-hi">
                {s.name}
                <span className="inline-flex items-center gap-2 text-[0.95rem] text-volt-hi">
                  Get a quote <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Pricing questions</h2>
        <FaqList faqs={faqs} />
      </section>
      <QuoteClose title="Want the exact figure for your project?" />

      <JsonLd data={breadcrumbSchema([['Pricing', path]])} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: 'Beta Works prices',
          url: site.url + path,
          itemListElement: rows.map(([name, slug, unit, amount]) => ({
            '@type': 'Offer',
            name,
            seller: { '@id': orgId },
            itemOffered: { '@id': `${site.url}/services/${slug}#service` },
            priceSpecification: { '@type': 'UnitPriceSpecification', price: amount, priceCurrency: 'USD', unitText: unit },
          })),
        }}
      />
    </>
  )
}
