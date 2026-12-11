import Image from 'next/image'
import Link from 'next/link'

export function BrandLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <Link href="/" aria-label="Beta Works home" className="inline-flex shrink-0">
      <Image src="/brand/logo-horizontal.png" alt="Beta Works" width={1344} height={329} priority className={className} />
    </Link>
  )
}
