import { ArrowUpRight } from 'lucide-react'
import { PageHero, QuoteClose } from '@/components/blocks'
import { JsonLd, breadcrumbSchema } from '@/components/json-ld'
import { pageMeta, projects } from '@/lib/content'

export const metadata = pageMeta(
  'Our Work | Websites, Stores & Products We Built | Beta Works',
  'Selected Beta Works projects: e-commerce stores, real estate and healthcare websites, web apps and learning products.',
  '/work'
)

export default function WorkPage() {
  return (
    <>
      <PageHero crumbs={[['Work', '/work']]} title="Work" lead="A selection of sites, stores and products we have built. Tap any project to open the live site." />
      <section className="wrap pb-16 md:pb-24">
        <ul>
          {projects.map((p) => {
            const row = (
              <>
                <span className="display h3 group-hover:text-volt-hi">{p.name}</span>
                <span className="text-[0.95rem] text-volt-hi">{p.tag}</span>
                <span className="text-dim">{p.description}</span>
                {p.url && <ArrowUpRight className="hidden h-6 w-6 text-volt md:block" aria-hidden />}
              </>
            )
            const cls = 'group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,5fr)_1.5rem] md:items-center md:py-8'
            return (
              <li key={p.slug} className="rule draw">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls}>
                    {row}
                  </a>
                ) : (
                  <div className={cls}>{row}</div>
                )}
              </li>
            )
          })}
        </ul>
      </section>
      <QuoteClose title="Want yours on this list?" />
      <JsonLd data={breadcrumbSchema([['Work', '/work']])} />
    </>
  )
}
