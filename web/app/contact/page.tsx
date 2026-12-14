import Link from 'next/link'
import { PageHero } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { LeadForm } from '@/components/lead-form'
import { pageMeta, site } from '@/lib/content'

export const metadata = pageMeta(
  'Contact Beta Works | Software Company in Lahore, Pakistan',
  'Contact Beta Works, a software company in Lahore, Pakistan, by email, phone or WhatsApp. We reply within 24 hours on working days.',
  '/contact'
)

export default function ContactPage() {
  const row = 'rule py-4'
  const a = 'text-lg font-semibold text-chrome hover:text-volt-hi'
  return (
    <>
      <PageHero
        crumbs={[['Contact', '/contact']]}
        title="Contact us"
        lead="Send a message and we reply within 24 hours on working days."
      />
      <section className="wrap grid gap-x-16 gap-y-12 pb-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <dl>
          <div className={row}>
            <dt className="text-dim">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className={a}>
                {site.email}
              </a>
            </dd>
          </div>
          <div className={row}>
            <dt className="text-dim">Phone</dt>
            <dd>
              <a href={site.phoneHref} className={a}>
                {site.phone}
              </a>
            </dd>
          </div>
          <div className={row}>
            <dt className="text-dim">WhatsApp</dt>
            <dd>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className={a}>
                Start a chat
              </a>
            </dd>
          </div>
          <div className={row}>
            <dt className="text-dim">LinkedIn</dt>
            <dd>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={a}>
                Beta Works
              </a>
            </dd>
          </div>
          <div className={row}>
            <dt className="text-dim">Location</dt>
            <dd className="text-lg font-semibold text-chrome">Lahore, Pakistan</dd>
          </div>
          <div className={row}>
            <dt className="text-dim">Need a price?</dt>
            <dd>
              <Link href="/quote" className={a}>
                Use the quotation form
              </Link>
            </dd>
          </div>
        </dl>
        <LeadForm mode="contact" />
      </section>
      <JsonLd data={breadcrumbSchema([['Contact', '/contact']])} />
    </>
  )
}
