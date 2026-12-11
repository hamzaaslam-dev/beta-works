import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { pageMeta } from '@/lib/content'

export const metadata = pageMeta(
  'About Beta Works | Senior Design & Development Studio',
  'Beta Works is a distributed team of senior designers and engineers building websites, 3D experiences, stores and apps for clients in Pakistan and worldwide.',
  '/about'
)

const values = [
  ['Senior-only squads', 'Every engineer and designer on your project has 6+ years of experience. No juniors practicing on your product.'],
  ['Outcomes over outputs', 'We measure ourselves in your revenue, retention and reduced cost, not hours logged or tickets closed.'],
  ['Radical transparency', "Shared boards, shared chat, weekly demos, open pricing. You always know what's happening and why."],
  ['Built to hand off', 'Clean code, full documentation, knowledge transfer. You keep the keys.'],
  ['Design and engineering as one', 'Designers live in the code, engineers live in the design files. The seams that slow teams down are gone.'],
  ['Ship quietly, ship fast', 'Less theatre, more delivery. Small senior teams, short cycles and products that hold up in production.'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[['About', '/about']]}
        title="A studio for builders who refuse to wait"
        lead="Beta Works is a distributed team of senior designers and engineers."
      />
      <section className="wrap grid gap-x-12 gap-y-6 pb-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:pb-24">
        <h2 className="display h2">Built by operators, for operators</h2>
        <div className="space-y-5 text-lg">
          <p>
            We started Beta Works after years of shipping inside fast-growth startups and product teams. We were tired of
            watching great ideas die in tickets, committees and six-month timelines.
          </p>
          <p>
            So we built the studio we wished existed: small, senior, opinionated. Every project is led by someone who has
            scars, not slides. Every decision is tied to business outcomes, shipped in weeks, not quarters.
          </p>
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">How we work</h2>
        <dl>
          {values.map(([title, body]) => (
            <div key={title} className="rule draw grid gap-x-12 gap-y-2 py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <dt className="display h3">{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <QuoteClose title="Work with a team that ships." />
      <JsonLd data={breadcrumbSchema([['About', '/about']])} />
    </>
  )
}
