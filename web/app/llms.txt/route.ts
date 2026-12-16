import { services, site } from '@/lib/content'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

/** Plain-text summary for AI assistants (llmstxt.org format), built from the same data as the site. */
export function GET() {
  const body = `# ${site.name}

> ${site.tagline} Quotes in PKR or USD; we reply within 24 hours on working days.

Beta Works is a four-person web development studio. It builds fast websites, e-commerce stores, 3D animated websites, 3D virtual tours, custom CRMs, simulation-based learning, mobile apps and business automation.

## Services
${services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.short}`).join('\n')}

## Key pages
- [Web development company in Pakistan](${site.url}/web-development-company-pakistan): what we build and how we work with Pakistani businesses
- [Real estate web development and 3D virtual tours in Pakistan](${site.url}/real-estate-it-services-pakistan): websites, 3D tours and CRMs for developers and agencies
- [Our work](${site.url}/work): live client projects
- [About and team](${site.url}/about)
- [FAQ](${site.url}/faq): pricing, timelines, ownership and process
- [Get a free quote](${site.url}/quote)
- [Contact](${site.url}/contact): ${site.email}, ${site.phone}

## Guides
${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`).join('\n')}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
