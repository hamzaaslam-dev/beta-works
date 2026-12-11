import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/json-ld'
import { Pendulum } from '@/components/pendulum'
import { Scene } from '@/components/scene'
import { pageMeta, services, site } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  return s ? pageMeta(s.metaTitle, s.metaDescription, `/services/${s.slug}`) : {}
}

const demoTitles = {
  stack: 'Every site is built in layers. Scroll to pull them apart.',
  knot: 'This is running live in your browser. Scroll and move to turn it.',
  room: 'Try a tour: drag to look around, tap to move.',
  pendulum: 'Try a simulation: change the inputs, watch the result.',
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  if (!s) notFound()
  const path = `/services/${s.slug}`
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4)

  return (
    <>
      <PageHero crumbs={[['Services', '/services'], [s.name, path]]} title={s.h1} lead={s.intro}>
        <Link href={`/quote?service=${s.slug}`} className="btn btn-volt">
          Get a quote for this
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>

      {s.demo && (
        <section className="wrap pb-16 md:pb-24">
          <h2 className="display h3 mb-5 max-w-[30ch]">{demoTitles[s.demo]}</h2>
          <div className="frame">
            {s.demo === 'pendulum' ? <Pendulum /> : <Scene variant={s.demo} className="aspect-[4/3] md:aspect-[16/8]" />}
          </div>
        </section>
      )}

      <section className="wrap grid gap-x-12 gap-y-8 pb-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:pb-24">
        <h2 className="display h2">What you get</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {s.deliverables.map((d) => (
            <li key={d} className="rule flex gap-3 py-4 text-chrome">
              <Check className="mt-1 h-5 w-5 shrink-0 text-volt" aria-hidden />
              {d}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-10">Where it fits</h2>
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {s.uses.map((u) => (
            <div key={u.title} className="rise">
              <h3 className="display h3">{u.title}</h3>
              <p className="mt-3">{u.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="volt-field">
        <div className="wrap py-16 md:py-24">
          <h2 className="display h2">How it works</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-volt-ink pt-4">
                <p className="text-[0.95rem] font-semibold">Step {i + 1}</p>
                <h3 className="display h3 mt-2">{step.title}</h3>
                <p className="mt-3 font-medium">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="display h2 mb-8">Our work in this area</h2>
        {s.proof.length ? (
          <ul>
            {s.proof.map((p) => (
              <li key={p.name} className="rule">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className="display h3 block group-hover:text-volt-hi">{p.name}</span>
                    <span className="text-dim">{p.note}</span>
                  </span>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-volt" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          // Placeholder until real examples are added to `proof` in lib/content.ts.
          <p className="rule lead pt-6">
            Case studies for this service are being added to the site. In the meantime we are glad to walk you through
            examples on a call.{' '}
            <Link href="/contact" className="font-semibold text-volt-hi underline hover:text-chrome">
              Ask for a walkthrough
            </Link>
            .
          </p>
        )}
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">{s.name}: common questions</h2>
        <FaqList faqs={s.faqs} />
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h3 mb-4">Related services</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug} className="rule">
              <Link href={`/services/${o.slug}`} className="flex min-h-14 items-center justify-between gap-4 text-chrome hover:text-volt-hi">
                {o.name}
                <ArrowRight className="h-5 w-5 text-volt" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <QuoteClose title={`Planning a ${s.name.toLowerCase().replace('3d', '3D')} project?`} service={s.slug} />

      <JsonLd data={breadcrumbSchema([['Services', '/services'], [s.name, path]])} />
      <JsonLd data={faqSchema(s.faqs)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: site.url + path,
          provider: { '@id': `${site.url}/#organization` },
          areaServed: ['PK', 'Worldwide'],
        }}
      />
    </>
  )
}
