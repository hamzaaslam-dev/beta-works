import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Scene } from '@/components/scene'
import { FaqList, QuoteClose, ServiceIndex } from '@/components/blocks'
import { faqs, pageMeta, processSteps, projects, services } from '@/lib/content'

export const metadata = pageMeta(
  'Beta Works | Web, 3D & E-commerce Development Studio',
  'Beta Works builds fast websites, 3D animated sites, virtual tours, online stores, learning simulations and mobile apps for businesses in Pakistan and worldwide.',
  '/'
)

export default function HomePage() {
  return (
    <>
      <section className="blueprint">
        <div className="wrap grid items-center gap-8 pt-10 pb-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:pt-20 md:pb-24">
          <div>
            <h1 className="display h1 hero-rise">Websites, 3D experiences and online stores, engineered to win customers.</h1>
            <p className="lead hero-rise mt-6" style={{ '--i': 1 } as React.CSSProperties}>
              Beta Works is a design and development studio. We build the site, the store or the app, make it fast on
              every phone, and stay until it is bringing in business.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ '--i': 2 } as React.CSSProperties}>
              <Link href="/quote" className="btn btn-volt">
                Get a free quote
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Link href="/work" className="btn btn-line">
                See our work
              </Link>
            </div>
          </div>
          <Scene variant="stack" className="frame aspect-[4/3] md:aspect-square" />
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="display h2">What we build</h2>
        <p className="lead mt-4 mb-10">Eight services, one team. Each has its own page with details and a live example.</p>
        <ServiceIndex items={services} />
      </section>

      <section className="volt-field">
        <div className="wrap py-16 md:py-24">
          <h2 className="display h2 max-w-[18ch]">From first call to launch in weeks, not quarters</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.title} className="rise border-t-2 border-volt-ink pt-4">
                <p className="text-[0.95rem] font-semibold">
                  Step {i + 1} · {s.when}
                </p>
                <h3 className="display h3 mt-2">{s.title}</h3>
                <p className="mt-3 font-medium">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="display h2">Recent work</h2>
          <Link href="/work" className="inline-flex min-h-11 items-center gap-2 font-semibold text-volt-hi hover:text-chrome">
            All projects <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
        <ul>
          {projects.slice(0, 4).map((p) => (
            <li key={p.slug} className="rule draw">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,5fr)_auto] md:items-center"
              >
                <span className="display h3 group-hover:text-volt-hi">{p.name}</span>
                <span className="text-[0.95rem] text-volt-hi">{p.tag}</span>
                <span className="text-dim">{p.description}</span>
                <ArrowUpRight className="hidden h-6 w-6 text-volt md:block" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2 className="display h2 mb-8">Questions people ask first</h2>
        <FaqList faqs={faqs.slice(0, 4)} />
        <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-volt-hi hover:text-chrome">
          All questions <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </section>

      <QuoteClose />
    </>
  )
}
