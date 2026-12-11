'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { services, site } from '@/lib/content'

const links = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close the menu on navigation and stop the page scrolling behind it.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const active = (href: string) => pathname === href || pathname.startsWith(href + '/')
  const onQuote = pathname === '/quote'

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <BrandLogo className="h-7 w-auto md:h-8" />

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active(l.href) ? 'page' : undefined}
                className="text-[0.95rem] text-dim transition-colors hover:text-chrome aria-[current]:text-chrome"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/quote" className="btn btn-volt hidden !min-h-10 !px-4 text-sm md:inline-flex">
              Get a quote
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-chrome md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ink pb-28 md:hidden"
        >
          <div className="wrap py-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="display flex min-h-14 items-center border-b border-line text-2xl">
                {l.label}
              </Link>
            ))}
            <p className="mt-8 mb-1 text-sm text-dim">Services</p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex min-h-12 items-center justify-between border-b border-line text-steel"
              >
                {s.name}
                <ArrowRight className="h-4 w-4 text-volt" aria-hidden />
              </Link>
            ))}
          </div>
        </nav>
      )}

      {/* Phone-only action bar: the two things a visitor on a phone wants to do. */}
      {!onQuote && !open && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2 border-t border-line bg-ink p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <Link href="/quote" className="btn btn-volt">
            Get a quote
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line !px-4"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            WhatsApp
          </a>
        </div>
      )}
    </>
  )
}
