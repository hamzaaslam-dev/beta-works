import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema, topic } from '@/components/json-ld'
import { pageMeta, services, site } from '@/lib/content'
import { formatDate, posts } from '@/lib/posts'

export const dynamicParams = false
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  return p ? pageMeta(p.title, p.description, `/blog/${p.slug}`) : {}
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) notFound()
  const service = services.find((s) => s.slug === p.service)
  // Same-topic posts first, so each guide links into its own cluster.
  const others = posts.filter((x) => x.slug !== p.slug)
  const more = [...others.filter((x) => x.service === p.service), ...others.filter((x) => x.service !== p.service)].slice(0, 3)
  const crumbs: [string, string][] = [
    ['Blog', '/blog'],
    [p.title, `/blog/${p.slug}`],
  ]

  return (
    <>
      <PageHero crumbs={crumbs} title={p.title} lead={p.description}>
        <p className="label mt-6">
          <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMins} min read · Beta Works
        </p>
      </PageHero>
      <article className="wrap pb-16 md:pb-24">
        <div className="shot mb-12 md:mb-16">
          <Image src={p.image} alt={p.title} fill priority sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover object-top" />
        </div>
        <div className="mx-auto max-w-[68ch] space-y-10 text-lg leading-relaxed">
          {p.sections.map((s, i) => (
            <section key={i}>
              {s.h && <h2 className="display h3 mb-4">{s.h}</h2>}
              {s.p.map((t, j) => (
                <p key={j} className="mt-4 text-steel first:mt-0">
                  {t}
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-steel marker:text-volt-hi">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {p.sources && (
            <section>
              <h2 className="display h3 mb-4">Sources and further reading</h2>
              <ul className="list-disc space-y-2 pl-6 text-steel marker:text-volt-hi">
                {p.sources.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {service && (
            <p className="rule pt-6">
              <Link href={`/services/${service.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-volt-hi hover:text-chrome">
                Read about our {service.name} service <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </p>
          )}
          {p.link && (
            <p>
              <Link href={p.link[1]} className="inline-flex min-h-11 items-center gap-2 font-semibold text-volt-hi hover:text-chrome">
                {p.link[0]} <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </p>
          )}
        </div>
      </article>
      <section className="wrap pb-20 md:pb-28">
        <h2 className="display h2 mb-8">More from the blog</h2>
        <ul>
          {more.map((m) => (
            <li key={m.slug} className="rule">
              <Link href={`/blog/${m.slug}`} className="group flex items-center justify-between gap-6 py-6">
                <span className="display h3 group-hover:text-volt-hi">{m.title}</span>
                <ArrowRight className="h-6 w-6 shrink-0 text-volt-hi" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <QuoteClose title="Have a project in mind? Let's build it." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.updated ?? p.date,
          isPartOf: { '@id': `${site.url}/#website` },
          ...(service && { articleSection: service.name, about: topic(service.name, service.entity) }),
          ...(p.sources && { citation: p.sources.map(([name, url]) => ({ '@type': 'CreativeWork', name, url })) }),
          image: site.url + p.image,
          url: `${site.url}/blog/${p.slug}`,
          mainEntityOfPage: `${site.url}/blog/${p.slug}`,
          inLanguage: 'en-PK',
          author: { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url },
          publisher: {
            '@type': 'Organization',
            '@id': `${site.url}/#organization`,
            name: site.name,
            logo: { '@type': 'ImageObject', url: site.url + '/brand/logo.png' },
          },
        }}
      />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  )
}
