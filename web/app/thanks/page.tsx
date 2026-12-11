import Link from 'next/link'
import { PageHero } from '@/components/blocks'
import { SendStatus } from '@/components/send-status'

export const metadata = { title: 'Thank you | Beta Works', robots: { index: false } }

export default function ThanksPage() {
  return (
    <div className="min-h-[70svh]">
      <PageHero
        crumbs={[['Thank you', '/thanks']]}
        title="Got it. Thank you."
        lead="Your message is in our inbox. We reply within 24 hours on working days."
      >
        <Link href="/work" className="btn btn-volt">
          See our work
        </Link>
        <Link href="/" className="btn btn-line">
          Back to home
        </Link>
      </PageHero>
      <div className="wrap -mt-10 pb-16">
        <SendStatus />
      </div>
    </div>
  )
}
