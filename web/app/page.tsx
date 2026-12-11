import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { FaqList, QuoteClose } from '@/components/blocks'
import { HeroOrb } from '@/components/hero-orb'
import { ProjectCard } from '@/components/project-card'
import { ServiceList } from '@/components/service-list'
import { faqs, pageMeta, processSteps, projects, services } from '@/lib/content'

export const metadata = pageMeta(
  'Beta Works | Web, 3D & E-commerce Development Studio',
  'Beta Works builds fast websites, 3D animated sites, virtual tours, online stores, CRMs, learning simulations and mobile apps for businesses in Pakistan and worldwide.',
  '/'
)

const featured = projects.filter((p) => p.image)
const clients = projects.map((p) => p.name)
const statement =
  'We are a small senior team of designers and engineers. We build sites that load in a blink on a phone, stores that sell, CRMs that chase every lead, and 3D that makes people stop scrolling.'

function Line({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <span className="line">
      <span style={{ '--i': i } as React.CSSProperties}>
        {children}{' '}
      </span>
    </span>
  )
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {/* Phones: the form lives in the top half, fading out above the headline so text sits on plain black. */}
        <HeroOrb className="absolute inset-x-0 top-0 -z-10 h-[52svh] [mask-image:linear-gradient(black_65%,transparent)] md:h-full md:[mask-image:none]" />
        <div className="wrap flex min-h-[100svh] flex-col justify-end pt-24 pb-28 md:pb-14">
          <h1 className="display text-[clamp(3rem,11.5vw,9rem)] leading-[0.9] tracking-[-0.045em]">
            <Line i={0}>We build</Line>
            <Line i={1}>
              <span className="inline-flex items-center gap-[0.18em]">
                websites
                {/* Rotating window of real client work, set inline with the headline. */}
                <span aria-hidden className="relative inline-block h-[0.72em] w-[1.35em] overflow-hidden rounded-full align-middle md:w-[1.6em]">
                  {featured.slice(0, 4).map((p, i) => (
                    <Image
                      key={p.slug}
                      src={p.image!}
                      alt=""
                      fill
                      sizes="240px"
                      priority={i === 0}
                      className="hero-swap object-cover object-top"
                      style={{ '--n': i } as React.CSSProperties}
                    />
                  ))}
                </span>
              </span>
            </Line>
            <Line i={2}>
              that <span className="text-volt-hi">sell.</span>
            </Line>
          </h1>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="fade-up" style={{ '--i': 0 } as React.CSSProperties}>
              <p className="lead text-steel">
                Beta Works designs and develops websites, online stores, 3D experiences, CRMs and apps for businesses in
                Pakistan and worldwide.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/quote" className="btn btn-volt">
                  Get a free quote
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <Link href="/work" className="btn btn-line">
                  See our work
                </Link>
              </div>
            </div>
            <a
              href="#work"
              className="fade-up hidden items-center gap-3 text-sm text-dim hover:text-chrome md:inline-flex"
              style={{ '--i': 2 } as React.CSSProperties}
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-line">
                <ArrowDown className="h-4 w-4" aria-hidden />
              </span>
              Selected work
            </a>
          </div>
        </div>
      </section>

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
          <p className="max-w-[36ch] text-dim">Nine services, one team. Each has its own page with real work and details.</p>
        </div>
        <ServiceList items={services} />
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
