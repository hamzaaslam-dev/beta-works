import { ArrowUpRight } from 'lucide-react'
import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { ProjectCard } from '@/components/project-card'
import { pageMeta, projects } from '@/lib/content'

export const metadata = pageMeta(
  'Our Work | Websites, Stores, 3D Tours & CRMs We Built | Beta Works',
  'Selected Beta Works projects: real estate and corporate websites, e-commerce stores, 3D virtual tours, 3D animated sites, learning simulations and CRMs.',
  '/work'
)

export default function WorkPage() {
  const featured = projects.filter((p) => p.image)
  return (
    <>
      <PageHero crumbs={[['Work', '/work']]} title="Work" lead="Sites, stores and products we have built. Open any project to see it live." />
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
    </>
  )
}
