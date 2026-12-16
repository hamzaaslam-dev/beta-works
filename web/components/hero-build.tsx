'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'

/** Each step: the word the headline shows, and the real project the browser builds for it. */
const reel = [
  { word: 'websites', name: 'Madina Developers', url: 'madinadevelopers.com.pk', image: '/work/madina.jpg', href: '/services/web-development' },
  { word: 'online stores', name: 'Orient Lighting', url: 'orientlighting.com.pk', image: '/work/orient.jpg', href: '/services/ecommerce-development' },
  { word: '3D websites', name: 'Al Safi Group', url: 'alsafigroupuae.com', image: '/work/alsafi.jpg', href: '/services/3d-animated-websites' },
  { word: 'virtual tours', name: 'Podmore Place', url: 'podmore-apartment-tour.vercel.app', image: '/work/podmore.jpg', href: '/services/3d-virtual-tours' },
  { word: 'CRMs', name: 'Mini CRM', url: 'assesment-snowy.vercel.app', image: '/work/minicrm.jpg', href: '/services/crm-development' },
  { word: 'simulations', name: 'SimLab', url: 'simulations-one.vercel.app', image: '/work/simlab.jpg', href: '/services/simulation-based-learning' },
]
const STEP_MS = 5600

/** Wireframe of a generic page, in % of the viewport: drawn first, then replaced by the real site. */
const skeleton: [number, number, number, number][] = [
  [4, 5, 14, 4], // logo
  [60, 5, 36, 4], // nav
  [4, 22, 46, 9], // headline
  [4, 34, 38, 9], // headline line 2
  [4, 49, 34, 3], // copy
  [4, 55, 28, 3],
  [4, 66, 16, 7], // button
  [22, 66, 14, 7],
  [56, 20, 40, 56], // image
  [4, 84, 28, 10], // cards
  [36, 84, 28, 10],
  [68, 84, 28, 10],
]

export function HeroBuild() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches), [])

  // Advance through the reel; stop while hidden, hovered, or with reduced motion.
  useEffect(() => {
    if (paused || reduced) return
    const t = setTimeout(() => setI((n) => (n + 1) % reel.length), STEP_MS)
    return () => clearTimeout(t)
  }, [i, paused, reduced])
  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // The browser leans toward the pointer (desktop only).
  const tilt = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !stage.current) return
    const r = stage.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    stage.current.style.setProperty('--ry', `${-10 + x * 10}deg`)
    stage.current.style.setProperty('--rx', `${5 - y * 8}deg`)
  }, [])

  const step = reel[i]

  return (
    <section
      className="hero-grid relative isolate overflow-hidden"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
        tilt(e)
      }}
    >
      <div className="wrap grid min-h-[100svh] items-center gap-10 pt-24 pb-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-6 md:pt-28 md:pb-16">
        <div className="relative z-10">
          <h1 className="display text-[clamp(2.9rem,9vw,6.75rem)] leading-[0.92] tracking-[-0.045em]">
            <span className="line">
              <span>We build </span>
            </span>
            {/* Visible word cycles with the reel; screen readers and search engines get the full list once. */}
            <span className="line text-volt-hi" aria-hidden>
              <span key={step.word} className="word-in">
                {step.word}
              </span>
            </span>
            <span className="sr-only"> websites, online stores, 3D websites, virtual tours, CRMs and simulations</span>
          </h1>
          <p className="lead fade-up mt-6 text-steel md:mt-8" style={{ '--i': 0 } as React.CSSProperties}>
            A software design and development studio based in Lahore, building for businesses in Pakistan and
            worldwide. Every project shown here is live and built by us.
          </p>
          <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ '--i': 1 } as React.CSSProperties}>
            <Link href="/quote" className="btn btn-volt">
              Get a free quote
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/work" className="btn btn-line">
              See our work
            </Link>
          </div>
        </div>

        <div
          ref={stage}
          className="fade-up relative [perspective:1800px]"
          style={{ '--i': 1 } as React.CSSProperties}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false)
            stage.current?.style.removeProperty('--ry')
            stage.current?.style.removeProperty('--rx')
          }}
        >
          <div className="browser-tilt">
            {/* key remounts the window so every build replays from the blueprint */}
            <figure key={i} className="browser-in overflow-hidden rounded-2xl border border-line bg-plate shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.03)]">
              <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[0.8rem] text-dim">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-volt" aria-hidden />
                  <span className="type-url truncate" style={{ '--chars': step.url.length } as React.CSSProperties}>
                    {step.url}
                  </span>
                </span>
              </div>
              <div className="relative aspect-[16/10] bg-ink">
                {!reduced &&
                  skeleton.map(([x, y, w, h], n) => (
                    <span
                      key={n}
                      aria-hidden
                      className="wire absolute rounded-[3px] border border-volt/70 bg-volt/[0.06]"
                      style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, '--n': n } as React.CSSProperties}
                    />
                  ))}
                <div className={reduced ? 'absolute inset-0' : 'site-wipe absolute inset-0'}>
                  <Image
                    src={step.image}
                    alt={`${step.name} website, built by Beta Works`}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                {!reduced && <span aria-hidden className="scan absolute inset-y-0 w-px bg-volt-hi shadow-[0_0_24px_4px_rgb(69_102_255/0.7)]" />}
              </div>
            </figure>
          </div>

          {/* Caption and reel controls */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <Link href={step.href} className="group min-w-0 text-sm">
              <span className="block truncate font-semibold text-chrome group-hover:text-volt-hi">{step.name}</span>
              <span className="text-dim">Live project · see the service</span>
            </Link>
            <div className="flex shrink-0 gap-1.5" role="group" aria-label="Projects">
              {reel.map((r, n) => (
                <button
                  key={r.name}
                  type="button"
                  aria-label={`Show ${r.name}`}
                  aria-pressed={n === i}
                  onClick={() => setI(n)}
                  className="group relative grid h-11 w-6 place-items-center md:w-9"
                >
                  <span className="relative h-1 w-full overflow-hidden rounded-full bg-line">
                    {n === i && (
                      <span
                        key={i}
                        className={`absolute inset-0 origin-left rounded-full bg-volt-hi ${reduced || paused ? '' : 'reel-progress'}`}
                        style={{ '--d': `${STEP_MS}ms` } as React.CSSProperties}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
