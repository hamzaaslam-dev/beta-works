'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Service } from '@/lib/content'

/** Large service index. On desktop a screenshot of real work follows the pointer over each row. */
export function ServiceList({ items }: { items: Service[] }) {
  const preview = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string | null>(null)
  const images = items.map((s) => s.proof.find((p) => p.image)?.image)

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !preview.current) return
    preview.current.style.translate = `${e.clientX}px ${e.clientY}px`
  }

  return (
    <div onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <ul>
        {items.map((s, i) => (
          <li key={s.slug} className="rule draw">
            <Link
              href={`/services/${s.slug}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(images[i] ?? null)}
              className="group grid items-baseline gap-x-6 gap-y-1 py-6 md:grid-cols-[3rem_minmax(0,6fr)_minmax(0,4fr)_2rem] md:py-8"
            >
              <span className="label hidden tabular-nums md:block">{String(i + 1).padStart(2, '0')}</span>
              <span className="display text-[clamp(1.6rem,4.4vw,3.4rem)] transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-volt-hi">
                {s.name}
              </span>
              <span className="text-dim">{s.short}</span>
              <ArrowUpRight
                aria-hidden
                className="hidden h-7 w-7 text-volt-hi transition-transform duration-500 ease-out-expo group-hover:rotate-45 md:block"
              />
            </Link>
          </li>
        ))}
      </ul>
      {/* Pointer-following preview. Decorative; each row links to the same work on its service page. */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] transition-[opacity,scale] duration-500 ease-out-expo ${active ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}
        >
          {images.map(
            (src) =>
              src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={360}
                  height={225}
                  className={`h-[225px] w-[360px] object-cover object-top ${active === src ? 'block' : 'hidden'}`}
                />
              )
          )}
        </div>
      </div>
    </div>
  )
}
