import Image from 'next/image'
import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { pageMeta, site } from '@/lib/content'

export const metadata = pageMeta(
  'About Beta Works | Software Company in Lahore, Pakistan',
  'Beta Works is a software and web development company based in Lahore, Pakistan, building websites, e-commerce stores, 3D experiences and apps for clients worldwide.',
  '/about'
)

const team = [
  { name: 'Muhammad Alyan Bukhari', role: 'Co-founder & Creative Director', image: '/team/alyan.jpg' },
  { name: 'Hamza Aslam', role: 'Co-founder & Lead Developer', image: '/team/hamza.jpg' },
  { name: 'Shehroz Mazhar', role: '3D & Frontend Developer', image: '/team/shehroz.jpg' },
  { name: 'Usman Hassan', role: 'Project & Client Manager', image: null },
]

const facts = [
  ['What it is', 'A software and web development studio at beta-works.com, also written BetaWorks.'],
  ['Where', 'Lahore, Punjab, Pakistan. Clients in Pakistan and worldwide.'],
  ['Team', 'Four people: two co-founders, a 3D and frontend developer, and a project manager.'],
  ['What we build', 'Websites, e-commerce stores, 3D animated websites, 3D virtual tours, custom CRMs, simulation-based learning, mobile apps and automation.'],
  ['Specialist area', 'Websites, 3D virtual tours and CRMs for real estate developers and agencies.'],
  ['Pricing', 'Quotes in PKR or USD, free and without obligation. We reply within 24 hours on working days.'],
  ['Not to be confused with', 'Other companies with similar names. Beta Works at beta-works.com is a separate business with no affiliation to them.'],
  ['Contact', `${site.email}, ${site.phone}`],
]

const values = [
  ['A small team, on purpose', 'Four people, no account managers in between. The people you talk to are the people building your project.'],
  ['Outcomes over outputs', 'We measure ourselves in your revenue, retention and reduced cost, not hours logged or tickets closed.'],
  ['Radical transparency', "Shared boards, shared chat, weekly demos, open pricing. You always know what's happening and why."],
  ['Built to hand off', 'Clean code, full documentation, knowledge transfer. You keep the keys.'],
  ['Design and engineering as one', 'Designers live in the code, engineers live in the design files. The seams that slow teams down are gone.'],
  ['Ship quietly, ship fast', 'Less theatre, more delivery. A small team, short cycles and products that hold up in production.'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[['About', '/about']]}
        title="A studio for builders who refuse to wait"
        lead="Beta Works is a team of four designers and developers building websites, stores, 3D experiences and CRMs."
      />
      <section className="wrap grid gap-x-12 gap-y-6 pb-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:pb-24">
        <h2 className="display h2">Built by operators, for operators</h2>
        <div className="space-y-5 text-lg">
          <p>
            We started Beta Works after 4 years of shipping inside fast-growth startups and product teams. We were tired of
            watching great ideas die in tickets, committees and six-month timelines.
          </p>
          <p>
            So we built the studio we wished existed: small, hands-on, opinionated. Every project is led by someone who has
            scars, not slides. Every decision is tied to business outcomes, shipped in weeks, not quarters.
          </p>
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24" aria-labelledby="facts-title">
        <h2 id="facts-title" className="display h2 mb-8">Beta Works at a glance</h2>
        <dl>
          {facts.map(([title, body]) => (
            <div key={title} className="rule grid gap-x-12 gap-y-2 py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <dt className="font-semibold">{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap pb-16 md:pb-24" aria-labelledby="team-title">
        <h2 id="team-title" className="display h2 mb-10">Meet our team</h2>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {team.map((m) => (
            <li key={m.name} className="rise">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-plate">
                {m.image ? (
                  <Image
                    src={m.image}
                    alt={`${m.name}, ${m.role} at Beta Works`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-top grayscale-[0.15]"
                  />
                ) : (
                  <span aria-hidden className="display grid h-full place-items-center text-[clamp(3rem,8vw,5rem)] text-volt-hi">
                    {m.name.split(' ').map((w) => w[0]).join('')}
                  </span>
                )}
              </div>
              <h3 className="display mt-4 text-lg leading-tight md:text-xl">{m.name}</h3>
              <p className="mt-1 text-sm text-dim md:text-base">{m.role}</p>
            </li>
          ))}
        </ul>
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
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${site.url}/#organization`,
          name: site.name,
          alternateName: site.alternateName,
          url: site.url,
          employee: team.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.role, ...(m.image && { image: site.url + m.image }) })),
        }}
      />
    </>
  )
}
