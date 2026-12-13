import Image from 'next/image'
import Link from 'next/link'
import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { pageMeta } from '@/lib/content'
import { formatDate, posts } from '@/lib/posts'

export const metadata = pageMeta(
  'Web Development Blog Pakistan | Beta Works',
  'Guides on website costs in Pakistan, e-commerce, 3D virtual tours and CRMs from the Beta Works web development team.',
  '/blog'
)

export default function BlogPage() {
  const [first, ...rest] = posts
  return (
    <>
      <PageHero crumbs={[['Blog', '/blog']]} title="Blog" lead="Plain-English guides to websites, stores, 3D and CRMs, from the team that builds them." />
      <section className="wrap pb-16 md:pb-24">
        <Link href={`/blog/${first.slug}`} className="group grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <div className="shot reveal-clip">
            <Image src={first.image} alt={first.title} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <div>
            <p className="label">
              {formatDate(first.date)} · {first.readMins} min read
            </p>
            <h2 className="display h2 mt-3 group-hover:text-volt-hi">{first.title}</h2>
            <p className="lead mt-4 text-steel">{first.description}</p>
          </div>
        </Link>
      </section>
      <section className="wrap pb-20 md:pb-32">
        <ul className="grid gap-x-10 gap-y-14 md:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="shot reveal-clip">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
                </div>
                <p className="label mt-5">
                  {formatDate(p.date)} · {p.readMins} min read
                </p>
                <h2 className="display h3 mt-2 group-hover:text-volt-hi">{p.title}</h2>
                <p className="mt-2 text-dim">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <QuoteClose title="Have a project in mind? Let's build it." />
      <JsonLd data={breadcrumbSchema([['Blog', '/blog']])} />
    </>
  )
}
