import Image from 'next/image'
import Link from 'next/link'

export function BrandLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <Link href="/" aria-label="Beta Works home" className="inline-flex shrink-0">
      <Image src="/brand/logo-horizontal.png" alt="Beta Works, software company in Lahore" width={600} height={147} priority className={className} />
    </Link>
  )
}
