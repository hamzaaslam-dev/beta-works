'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { services, site } from '@/lib/content'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false) // phone menu
  const [mega, setMega] = useState(false) // desktop services menu
  const [scrolled, setScrolled] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    setOpen(false)
    setMega(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    const onClick = (e: MouseEvent) => !megaRef.current?.contains(e.target as Node) && setMega(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [mega])

  const active = (href: string) => pathname === href || pathname.startsWith(href + '/')
  const solid = scrolled || open || mega || pathname !== '/'
  // Hover opens the menu on desktop; a short delay stops it flickering shut on the way to the panel.
  const hoverOpen = () => {
    clearTimeout(closeTimer.current)
    setMega(true)
  }
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setMega(false), 180)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-out-expo ${solid ? 'border-line bg-ink' : 'border-transparent bg-transparent'}`}
      >
        <div ref={megaRef} onMouseLeave={hoverClose} onMouseEnter={() => clearTimeout(closeTimer.current)}>
          <div className="wrap flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
            <BrandLogo className="h-7 w-auto md:h-8" />

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="services-menu"
                // A mouse click after hover keeps it open; keyboard (detail 0) toggles.
                onClick={(e) => setMega((v) => (e.detail === 0 ? !v : true))}
                onMouseEnter={hoverOpen}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.95rem] transition-colors hover:text-chrome ${mega || active('/services') ? 'text-chrome' : 'text-steel'}`}
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active(l.href) ? 'page' : undefined}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] text-steel transition-colors hover:text-chrome aria-[current]:text-chrome"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/quote" className="btn btn-volt hidden !min-h-11 !px-5 text-[0.95rem] md:inline-flex">
                Get a quote
                <ArrowRight className="h-4 w-4" aria-hidden />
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

          {/* Desktop services menu */}
          <div
            id="services-menu"
            hidden={!mega}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-ink md:block"
          >
            <div className="wrap grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)] gap-10 py-10">
              <ul className="grid grid-cols-3 gap-x-8 gap-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group block rounded-xl p-4 transition-colors hover:bg-plate focus-visible:bg-plate"
                    >
                      <span className="flex items-center gap-2 font-semibold text-chrome">
                        {s.name}
                        <ArrowUpRight
                          className="h-4 w-4 text-volt-hi opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden
                        />
                      </span>
                      <span className="mt-1 block text-[0.92rem] leading-snug text-dim">{s.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-between rounded-2xl bg-volt p-6 text-white">
                <p className="display text-2xl !text-white">Not sure which one you need?</p>
                <div className="mt-6 grid gap-2">
                  <Link href="/quote" className="btn btn-ink">
                    Get a free quote
                  </Link>
                  <Link href="/services" className="btn border border-white/40 text-white hover:border-white">
                    All services
                  </Link>
                </div>
              </div>
            </div>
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
            <p className="label mb-1">Services</p>
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                style={{ '--i': i } as React.CSSProperties}
                className="hero-rise flex min-h-13 items-center justify-between border-b border-line text-lg text-chrome"
              >
                {s.name}
                <ArrowRight className="h-5 w-5 text-volt-hi" aria-hidden />
              </Link>
            ))}
            <div className="mt-8">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="display flex min-h-14 items-center text-3xl">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Phone-only action bar: the two things a visitor on a phone wants to do. */}
      {pathname !== '/quote' && !open && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2 border-t border-line bg-ink p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <Link href="/quote" className="btn btn-volt">
            Get a quote
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line !px-5"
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
