import Link from 'next/link'
import { PageHero } from '@/components/blocks'

export const metadata = { title: 'Page not found | Beta Works' }

export default function NotFound() {
  return (
    <div className="min-h-[70svh]">
      <PageHero crumbs={[['Not found', '/404']]} title="This page does not exist" lead="The link may be old or mistyped.">
        <Link href="/" className="btn btn-volt">
          Go to home
        </Link>
        <Link href="/services" className="btn btn-line">
          See services
        </Link>
      </PageHero>
    </div>
  )
}
