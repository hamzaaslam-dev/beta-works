import { PageHero } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { LeadForm } from '@/components/lead-form'
import { pageMeta, site } from '@/lib/content'

export const metadata = pageMeta(
  'Get a Free Quote | Website, App & 3D Project Pricing | Beta Works',
  'Answer five short questions about your website, store, app or 3D project and get a plan and price from Beta Works within 24 hours on working days.',
  '/quote'
)

const next = [
  ['We read and reply', 'Within 24 hours on working days, from a real person.'],
  ['Short call', 'About 30 minutes to understand the goal.'],
  ['Plan and price', 'A written proposal with scope, timeline, milestones and cost.'],
]

export default function QuotePage() {
  return (
    <>
      <PageHero
        crumbs={[['Get a quote', '/quote']]}
        title="Get a free quote"
        lead="Five short questions. It takes about two minutes, and there is no obligation."
      />
      <section className="wrap grid gap-x-16 gap-y-12 pb-20 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <LeadForm mode="quote" />
        <aside>
          <h2 className="display h3 mb-4">What happens next</h2>
          <ol>
            {next.map(([title, body], i) => (
              <li key={title} className="rule py-4">
                <p className="font-semibold text-chrome">
                  {i + 1}. {title}
                </p>
                <p className="text-dim">{body}</p>
              </li>
            ))}
          </ol>
          <p className="rule pt-5 text-dim">
            Prefer to talk? Call or WhatsApp{' '}
            <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-volt-hi hover:text-chrome">
              {site.phone}
            </a>{' '}
            or email{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-volt-hi hover:text-chrome">
              {site.email}
            </a>
            .
          </p>
        </aside>
      </section>
      <JsonLd data={breadcrumbSchema([['Get a quote', '/quote']])} />
    </>
  )
}
