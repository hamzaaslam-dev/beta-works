import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { FaqList, QuoteClose } from '@/components/blocks'
import { HeroBuild } from '@/components/hero-build'
import { ProjectCard } from '@/components/project-card'
import { ServiceList } from '@/components/service-list'
import { faqs, pageMeta, processSteps, projects, services } from '@/lib/content'

export const metadata = pageMeta(
  'Best Web Development Company in Pakistan | Beta Works',
  'Beta Works is a software and web development company in Lahore, Pakistan building websites, e-commerce stores, 3D virtual tours, 3D animated websites, CRMs and apps. Free quote.',
  '/'
)

const featured = projects.filter((p) => p.image)
const clients = projects.map((p) => p.name)
const statement =
  'We are a team of four designers and developers based in Lahore. We build sites that load in a blink on a phone, stores that sell, CRMs that chase every lead, and 3D that makes people stop scrolling.'

export default function HomePage() {
  return (
    <>
      <HeroBuild />

      {/* Client names */}
      <section aria-label="Clients" className="overflow-hidden border-y border-line py-6">
        <div className="marquee gap-12 pr-12">
          {[...clients, ...clients].map((c, i) => (
            <span key={i} aria-hidden={i >= clients.length} className="display text-2xl whitespace-nowrap text-dim md:text-3xl">
              {c}
              <span className="ml-12 inline-block h-2.5 w-2.5 rounded-full bg-volt align-middle" aria-hidden />
            </span>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="wrap scroll-mt-20 py-20 md:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <h2 className="display h2 max-w-[14ch]">Selected work</h2>
          <Link href="/work" className="inline-flex min-h-11 items-center gap-2 font-semibold text-volt-hi hover:text-chrome">
            All projects <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {featured.map((p, i) => (
            <div key={p.slug} className={i % 2 ? 'md:mt-32' : ''}>
              <ProjectCard p={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Statement */}
      <section className="wrap py-20 md:py-32">
        <p className="display max-w-[22ch] text-[clamp(1.9rem,5.2vw,4.25rem)] leading-[1.05]">
          {statement.split(' ').map((w, i) => (
            <span key={i} className="scrub-word">
              {w}{' '}
            </span>
          ))}
        </p>
      </section>

      {/* Services */}
      <section className="wrap pb-20 md:pb-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display h2">What we build</h2>
          <p className="max-w-[36ch] text-dim">
            Eight services, one{' '}
            <Link href="/software-company-lahore" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
              software company in Lahore
            </Link>
            . Each service has its own page with real work and details.
          </p>
        </div>
        <ServiceList items={services} />
        <p className="mt-10 max-w-[62ch] text-dim">
          Selling or developing property? See our{' '}
          <Link href="/real-estate-it-services-pakistan" className="text-chrome underline underline-offset-4 hover:text-volt-hi">
            real estate web development and 3D virtual tours
          </Link>
          .
        </p>
      </section>

      {/* Process */}
      <section className="bone-field">
        <div className="wrap py-20 md:py-32">
          <h2 className="display h2 max-w-[16ch]">From first call to launch in weeks, not quarters</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.title} className="rise rule pt-5">
                <p className="text-sm font-semibold">
                  Step {i + 1} · {s.when}
                </p>
                <h3 className="display h3 mt-3">{s.title}</h3>
                <p className="mt-3">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* More work */}
      <section className="wrap py-20 md:py-32">
        <h2 className="display h2 mb-10">More clients</h2>
        <ul>
          {projects
            .filter((p) => !p.image)
            .map((p) => (
              <li key={p.slug} className="rule draw">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,5fr)_auto] md:items-center"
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

      <section className="wrap pb-20 md:pb-32">
        <h2 className="display h2 mb-8">Questions people ask first</h2>
        <FaqList faqs={faqs.slice(0, 4)} />
        <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-volt-hi hover:text-chrome">
          All questions <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </section>

      <QuoteClose title="Have a project in mind? Let's build it." />
    </>
  )
}
