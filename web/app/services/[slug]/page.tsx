import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { FaqList, PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema, faqSchema, orgId, topic } from '@/components/json-ld'
import { Pendulum } from '@/components/pendulum'
import { ProjectCard } from '@/components/project-card'
import { pageMeta, services, site } from '@/lib/content'
import { posts } from '@/lib/posts'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  return s ? pageMeta(s.metaTitle, s.metaDescription, `/services/${s.slug}`) : {}
}


export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  if (!s) notFound()
  const path = `/services/${s.slug}`
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4)
  const featured = s.proof.find((p) => p.image)
  const rest = s.proof.filter((p) => p !== featured)
  const guides = posts.filter((p) => p.service === s.slug)
  const ext = 'text-chrome underline underline-offset-4 hover:text-volt-hi'

  return (
    <>
      <PageHero crumbs={[['Services', '/services'], [s.name, path]]} title={s.h1} lead={s.intro}>
        <Link href={`/quote?service=${s.slug}`} className="btn btn-volt">
          Get a quote for this
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>

      <section className="wrap pb-12 md:pb-16" aria-labelledby="what-title">
        <h2 id="what-title" className="display h3 mb-4">
          {s.whatQ}
        </h2>
        <p className="max-w-[70ch] text-lg text-steel">{s.what}</p>
        <p className="mt-4 max-w-[70ch] text-steel">
          Built with{' '}
          {s.tools.map(([label, href], i) => (
            <span key={href}>
              {i > 0 && (i === s.tools.length - 1 ? ' and ' : ', ')}
              <a href={href} target="_blank" rel="noopener noreferrer" className={ext}>
                {label}
              </a>
            </span>
          ))}
          .{' '}
          {s.price ? (
            <>
              {s.price} See the{' '}
              <Link href="/pricing" className={ext}>
                price list and estimator
              </Link>
              .
            </>
          ) : (
            'Beta Works quotes in PKR or USD and replies within 24 hours on working days.'
          )}
          {['3d-virtual-tours', 'web-development', 'crm-development', '3d-animated-websites'].includes(s.slug) && (
            <>
              {' '}
              Building or selling property? See our{' '}
              <Link href="/real-estate-it-services-pakistan" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
                real estate IT services
              </Link>
              .
            </>
          )}
        </p>
      </section>

      {featured && (
        <section className="wrap pb-16 md:pb-28" aria-labelledby="featured-title">
          <h2 id="featured-title" className="label mb-5">
            Featured project
          </h2>
          <ProjectCard
            p={{ slug: featured.name, name: featured.name, tag: 'Live site', description: featured.note, url: featured.url, image: featured.image }}
            priority
            sizes="(min-width: 1440px) 1360px, 100vw"
          />
        </section>
      )}

      {s.demo === 'pendulum' && (
        <section className="wrap pb-16 md:pb-28">
          <h2 className="display h3 mb-5 max-w-[30ch]">Try a simulation: change the inputs, watch the result.</h2>
          <div className="frame">
            <Pendulum />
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

      <section className="bone-field">
        <div className="wrap py-16 md:py-24">
          <h2 className="display h2">How it works</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((step, i) => (
              <li key={step.title} className="rule pt-4">
                <p className="text-[0.95rem] font-semibold">Step {i + 1}</p>
                <h3 className="display h3 mt-2">{step.title}</h3>
                <p className="mt-3 font-medium">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {(rest.length > 0 || !featured) && (
        <section className="wrap py-16 md:py-24">
          <h2 className="display h2 mb-8">{featured ? 'More work in this area' : 'Our work in this area'}</h2>
          {rest.length ? (
            <ul>
              {rest.map((p) => (
                <li key={p.name} className="rule">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 py-5">
                    <span>
                      <span className="display h3 block group-hover:text-volt-hi">{p.name}</span>
                      <span className="text-dim">{p.note}</span>
                    </span>
                    <ArrowUpRight className="h-6 w-6 shrink-0 text-volt-hi" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rule lead pt-6">
              We are adding case studies for this service. We are glad to walk you through examples on a call.{' '}
              <Link href="/contact" className="font-semibold text-volt-hi underline hover:text-chrome">
                Ask for a walkthrough
              </Link>
              .
            </p>
          )}
        </section>
      )}

      <div className="pt-16 md:pt-24" />
      {guides.length > 0 && (
        <section className="wrap pb-16 md:pb-24">
          <h2 className="display h2 mb-8">Guides on this topic</h2>
          <ul>
            {guides.map((g) => (
              <li key={g.slug} className="rule">
                <Link href={`/blog/${g.slug}`} className="group flex items-center justify-between gap-6 py-5">
                  <span className="display h3 group-hover:text-volt-hi">{g.title}</span>
                  <ArrowRight className="h-6 w-6 shrink-0 text-volt-hi" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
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
      <JsonLd data={faqSchema([{ q: s.whatQ, a: s.what }, ...s.faqs])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${site.url}${path}#service`,
          name: s.name,
          serviceType: s.name,
          description: s.what,
          url: site.url + path,
          provider: { '@id': orgId },
          about: topic(s.name, s.entity),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${s.name} deliverables`,
            itemListElement: s.deliverables.map((d) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: d } })),
          },
          areaServed: [
            { '@type': 'City', name: 'Lahore' },
            { '@type': 'Country', name: 'Pakistan' },
            'Worldwide',
          ],
        }}
      />
    </>
  )
}
