import Link from 'next/link'
import { BrandLogo } from '@/components/brand-logo'
import { site, services } from '@/lib/content'

const studio = [
  ['Work', '/work'],
  ['About', '/about'],
  ['Blog', '/blog'],
  ['Pricing', '/pricing'],
  ['FAQ', '/faq'],
  ['Get a quote', '/quote'],
  ['Contact', '/contact'],
  ['Software company in Lahore', '/software-company-lahore'],
  ['Web development in Pakistan', '/web-development-company-pakistan'],
  ['Real estate IT services', '/real-estate-it-services-pakistan'],
]

export function SiteFooter() {
  const link = 'inline-flex min-h-10 items-center text-steel transition-colors hover:text-chrome'
  return (
    <footer className="border-t border-line pb-24 md:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <BrandLogo className="h-9 w-auto" />
          <p className="mt-5 max-w-xs text-[0.95rem] text-dim">{site.tagline}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="mb-2 text-sm font-semibold text-chrome">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Studio">
          <h2 className="mb-2 text-sm font-semibold text-chrome">Studio</h2>
          <ul>
            {studio.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-2 text-sm font-semibold text-chrome">Contact</h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className={link}>
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                LinkedIn
              </a>
            </li>
            <li className="mt-2 text-[0.95rem] text-dim">{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-line py-6 text-sm text-dim sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Beta Works. All rights reserved.</span>
        <span className="flex gap-5">
          <Link href="/privacy" className="hover:text-chrome">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-chrome">
            Terms
          </Link>
        </span>
      </div>
    </footer>
  )
}
