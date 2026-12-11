import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Faq, Service } from '@/lib/content'
import { site } from '@/lib/content'

/** Page opener for inner pages: breadcrumb, h1, lead. */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: [string, string][]
  title: string
  lead?: string
  children?: React.ReactNode
}) {
  return (
    <section className="blueprint">
      <div className="wrap pt-8 pb-14 md:pt-12 md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-dim">
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <Link href="/" className="hover:text-chrome">
                Home
              </Link>
            </li>
            {crumbs.map(([name, path], i) => (
              <li key={path} className="flex gap-x-2">
                <span aria-hidden>/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-steel">
                    {name}
                  </span>
                ) : (
                  <Link href={path} className="hover:text-chrome">
                    {name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="display h1 hero-rise max-w-[18ch]">{title}</h1>
        {lead && (
          <p className="lead hero-rise mt-6" style={{ '--i': 1 } as React.CSSProperties}>
            {lead}
          </p>
        )}
        {children && (
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ '--i': 2 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

/** Services as a spec-sheet index: one tappable row each. */
export function ServiceIndex({ items }: { items: Service[] }) {
  return (
    <ul>
      {items.map((s) => (
        <li key={s.slug} className="rule draw">
          <Link
            href={`/services/${s.slug}`}
            className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:items-center md:py-7"
          >
            <span className="display h3 transition-colors group-hover:text-volt-hi">{s.name}</span>
            <span className="text-dim">{s.short}</span>
            <ArrowRight
              className="hidden h-6 w-6 text-volt transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5 md:block"
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div>
      {faqs.map((f) => (
        <details key={f.q} className="rule group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-chrome [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden
              className="relative h-4 w-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-volt after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-volt after:transition-transform after:duration-300 group-open:after:scale-y-0"
            />
          </summary>
          <p className="max-w-[68ch] pb-6 text-steel">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Full-bleed blue close. The one saturated field on each page. */
export function QuoteClose({
  title = 'Tell us what you need. Get a plan and a price.',
  body = 'Answer five short questions and we reply within 24 hours on working days.',
  service,
}: {
  title?: string
  body?: string
  service?: string
}) {
  return (
    <section className="volt-field">
      <div className="wrap py-16 md:py-24">
        <h2 className="display h2 max-w-[20ch]">{title}</h2>
        <p className="lead mt-4 font-medium">{body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={service ? `/quote?service=${service}` : '/quote'} className="btn btn-ink">
            Get a free quote
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border border-volt-ink/40 hover:border-volt-ink"
          >
            Chat on WhatsApp
            <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
