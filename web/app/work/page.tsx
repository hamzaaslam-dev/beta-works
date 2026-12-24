import { ArrowUpRight } from 'lucide-react'
import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema, orgId } from '@/components/json-ld'
import { ProjectCard } from '@/components/project-card'
import { pageMeta, projects } from '@/lib/content'

export const metadata = pageMeta(
  'Portfolio | Websites & 3D Tours Built in Pakistan | Beta Works',
  'Live projects by Beta Works: real estate websites, e-commerce stores, 3D virtual tours, 3D animated websites and CRMs for clients in Pakistan and abroad.',
  '/work'
)

export default function WorkPage() {
  const featured = projects.filter((p) => p.image)
  return (
    <>
      <PageHero crumbs={[['Work', '/work']]} title="Work" lead="Websites, online stores, 3D virtual tours and CRMs built by Beta Works for clients in Pakistan and abroad. Open any project to see it live." />
      <section className="wrap pb-20 md:pb-32">
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {featured.map((p, i) => (
            <div key={p.slug} className={i % 2 ? 'md:mt-32' : ''}>
              <ProjectCard p={p} priority={i < 2} />
            </div>
          ))}
        </div>
      </section>
      <section className="wrap pb-20 md:pb-32">
        <h2 className="display h2 mb-8">More clients</h2>
        <ul>
          {projects
            .filter((p) => !p.image)
            .map((p) => (
              <li key={p.slug} className="rule draw">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,5fr)_1.5rem] md:items-center"
                >
                  <span className="display h3 group-hover:text-volt-hi">{p.name}</span>
                  <span className="label">{p.tag}</span>
                  <span className="text-dim">{p.description}</span>
                  <ArrowUpRight className="hidden h-6 w-6 text-volt-hi md:block" aria-hidden />
                </a>
              </li>
            ))}
        </ul>
      </section>
      <QuoteClose title="Want yours on this list?" />
      <JsonLd data={breadcrumbSchema([['Work', '/work']])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Projects built by Beta Works',
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'CreativeWork', name: p.name, description: p.description, genre: p.tag, ...(p.url && { url: p.url }), creator: { '@id': orgId } },
          })),
        }}
      />
    </>
  )
}
