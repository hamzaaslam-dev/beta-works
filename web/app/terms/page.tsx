import { PageHero } from '@/components/blocks'
import { pageMeta, site } from '@/lib/content'

export const metadata = pageMeta('Terms of use | Beta Works', 'Terms for using the Beta Works website.', '/terms')

export default function Page() {
  return (
    <>
      <PageHero crumbs={[['Terms of use', '/terms']]} title="Terms of use" />
      <section className="wrap max-w-3xl space-y-5 pb-20 [&_h2]:display [&_h2]:h3 [&_h2]:pt-6 [&_a]:text-volt-hi [&_a]:underline">
        <p>By using this website you agree to these terms.</p>
        <h2>Information on this site</h2>
        <p>
          The content here describes our services in general terms. It is not an offer. Prices, scope and timelines are
          only fixed in a written proposal or agreement that both sides accept.
        </p>
        <h2>Quotes</h2>
        <p>Quotes requested through this site are free and carry no obligation for you.</p>
        <h2>Our content</h2>
        <p>
          The Beta Works name, logo, text and demos on this site belong to Beta Works. Client names and sites shown in
          our work belong to their owners.
        </p>
        <h2>Links</h2>
        <p>We link to client and third-party websites. We are not responsible for their content.</p>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </>
  )
}
