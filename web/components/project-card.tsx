import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/content'

export function ProjectCard({ p, priority = false, sizes = '(min-width: 768px) 50vw, 100vw' }: { p: Project; priority?: boolean; sizes?: string }) {
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
      <span className="shot reveal-clip">
        <Image src={p.image!} alt={`${p.name} website`} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        <span className="absolute right-4 bottom-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-ink/90 px-4 py-2 text-sm font-semibold text-chrome opacity-0 transition-[opacity,translate] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          Visit live site <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </span>
      <span className="mt-5 flex items-baseline justify-between gap-4">
        <span className="display h3 transition-colors group-hover:text-volt-hi">{p.name}</span>
        <span className="label shrink-0">{p.tag}</span>
      </span>
      <span className="mt-2 block max-w-[52ch] text-dim">{p.description}</span>
    </a>
  )
}
