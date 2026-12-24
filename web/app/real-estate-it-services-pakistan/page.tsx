import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema, faqSchema, orgId, topic } from '@/components/json-ld'
import { ProjectCard } from '@/components/project-card'
import { inPkr, pageMeta, pricing, projects, site, usd } from '@/lib/content'
import { posts } from '@/lib/posts'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const path = '/real-estate-it-services-pakistan'

export const metadata = pageMeta(
  'Real Estate Websites & 3D Virtual Tours in Pakistan | Beta Works',
  'Beta Works builds real estate websites, 3D virtual tours, CRMs and lead systems for developers and agencies in Pakistan. Sell off-plan to local and overseas buyers.',
  path
)

const offers = [
  ['Real estate websites', 'Project catalogues, plot and unit listings, floor plans, maps and one-tap WhatsApp enquiries. Fast on mobile data and structured so each project can rank on Google.', '/services/web-development'],
  ['3D virtual tours', 'Buyers walk through apartments, villas and show homes from a link, before construction ends. Works on any phone, no app or headset.', '/services/3d-virtual-tours'],
  ['Real estate CRM', 'Capture leads from your site, WhatsApp and Meta lead ads in one pipeline, assign them to agents and see which campaign sells.', '/services/crm-development'],
  ['3D animated websites', 'Cinematic project launch pages with scroll-driven 3D that still load quickly on a phone.', '/services/3d-animated-websites'],
] as const

const faqs = [
  {
    q: 'Do you build websites for real estate developers and agencies in Pakistan?',
    a: 'Yes. We built the site for Madina Developers in Lahore and a property discovery site, Hissedari. We build project catalogues, listings, enquiry forms and WhatsApp links.',
  },
  {
    q: 'Can you make a 3D virtual tour of a project that is not built yet?',
    a: 'Yes. We model the space in 3D from architectural plans and renders, so buyers can walk through off-plan units. Our Podmore Place tour is an example you can open now.',
  },
  {
    q: 'Will a virtual tour help me sell to overseas Pakistanis?',
    a: 'It lets buyers abroad see a unit without travelling. We cannot promise sales, but it removes the "I cannot see it" objection, and the link works on any phone.',
  },
  {
    q: 'Do you offer a CRM for property sales teams?',
    a: 'Yes. We build custom CRMs with lead pipelines, agent assignment and WhatsApp and Meta lead ad capture, shaped to how your team already sells.',
  },
  {
    q: 'What should a real estate website include?',
    a: 'A project catalogue with plots or units, floor plans, a map, payment plan details, photos or a 3D virtual tour, and a one-tap WhatsApp or enquiry button on every project page. It should load quickly on mobile data.',
  },
  {
    q: 'Do I still need a website if my project is listed on a property portal?',
    a: 'Usually yes. A portal brings reach, but your listing sits beside competitors and the enquiries pass through a platform you do not control. Your own website shows the project in depth and sends enquiries straight to your team.',
  },
  {
    q: 'How much does it cost?',
    a: `A website of up to five pages costs ${usd(pricing.website)} (about ${inPkr(pricing.website)}), and a 3D virtual tour costs ${usd(pricing.tourPerFloor)} (about ${inPkr(pricing.tourPerFloor)}) per floor. Larger projects get a fixed quote in PKR or USD within 24 hours on working days.`,
  },
]

export default function RealEstatePage() {
  const work = projects.filter((p) => p.image && ['madina-developer', 'podmore-place', 'mini-crm'].includes(p.slug))
  return (
    <>
      <PageHero
        crumbs={[['Real estate IT services', path]]}
        title="Real estate web development and 3D virtual tours in Pakistan"
        lead="Beta Works is a software company in Lahore. We build websites, 3D virtual tours and CRMs for property developers, agencies and housing projects in Pakistan and for overseas buyers."
      >
        <Link href="/quote" className="btn btn-volt">
          Get a free quote
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">What we build for property businesses</h2>
        <dl>
          {offers.map(([title, body, href]) => (
            <div key={title} className="rule draw grid gap-x-12 gap-y-2 py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <dt className="display h3">{title}</dt>
              <dd>
                {body}{' '}
                <Link href={href} className="text-chrome underline underline-offset-4 hover:text-volt-hi">
                  Learn more
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Real estate work you can open</h2>
        <div className="grid gap-12 md:grid-cols-2">
          {work.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Guides for property businesses</h2>
        <ul>
          {['3d-virtual-tour-cost-pakistan', 'real-estate-website-features-pakistan', 'property-portal-or-own-website-real-estate', '360-tour-vs-3d-virtual-tour', '3d-virtual-tours-for-real-estate'].map((slug) => {
            const g = posts.find((x) => x.slug === slug)
            return (
              g && (
                <li key={slug} className="rule">
                  <Link href={`/blog/${slug}`} className="group flex items-center justify-between gap-6 py-6">
                    <span className="display h3 group-hover:text-volt-hi">{g.title}</span>
                    <ArrowRight className="h-6 w-6 shrink-0 text-volt-hi" aria-hidden />
                  </Link>
                </li>
              )
            )
          })}
        </ul>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Common questions</h2>
        <FaqList faqs={faqs} />
      </section>
      <QuoteClose />
      <JsonLd data={breadcrumbSchema([['Real estate IT services', path]])} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${site.url}${path}#service`,
          name: 'Real estate web development and 3D virtual tours',
          serviceType: 'Real estate IT services',
          description: metadata.description,
          url: site.url + path,
          provider: { '@id': orgId },
          about: topic('Real estate development', 'https://en.wikipedia.org/wiki/Real_estate_development'),
          audience: { '@type': 'BusinessAudience', audienceType: 'Real estate developers, agencies and housing projects' },
          areaServed: { '@type': 'Country', name: 'Pakistan' },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Real estate IT services',
            itemListElement: offers.map(([name, , href]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: site.url + href } })),
          },
        }}
      />
    </>
  )
}
