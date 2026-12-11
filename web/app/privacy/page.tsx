import { PageHero } from '@/components/blocks'
import { pageMeta, site } from '@/lib/content'

export const metadata = pageMeta('Privacy policy | Beta Works', 'How Beta Works handles the information you send through this website.', '/privacy')

export default function Page() {
  return (
    <>
      <PageHero crumbs={[['Privacy policy', '/privacy']]} title="Privacy policy" />
      <section className="wrap max-w-3xl space-y-5 pb-20 [&_h2]:display [&_h2]:h3 [&_h2]:pt-6 [&_a]:text-volt-hi [&_a]:underline">
        <p>This page explains what information this website collects and what we do with it.</p>
        <h2>What we collect</h2>
        <p>
          When you send the quotation or contact form we receive what you type: your name, email address, phone number
          if you give one, and the details of your project. We do not ask for payment details on this website.
        </p>
        <h2>How it is sent</h2>
        <p>
          Forms are delivered to our inbox by FormSubmit, a third-party form service. If you choose the WhatsApp option,
          your answers are sent through WhatsApp from your own account.
        </p>
        <h2>How we use it</h2>
        <p>We use your details only to reply to you and prepare a quote. We do not sell or share them for advertising.</p>
        <h2>Your choices</h2>
        <p>
          To see, correct or delete the information you sent us, email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </>
  )
}
