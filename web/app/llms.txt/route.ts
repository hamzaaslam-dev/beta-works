import { projects, services, site, team } from '@/lib/content'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

/** Plain-text summary for AI assistants (llmstxt.org format), built from the same data as the site. */
export function GET() {
  const body = `# ${site.name}

> ${site.tagline} Quotes in PKR or USD; we reply within 24 hours on working days.

Beta Works is a four-person web development studio. It builds fast websites, e-commerce stores, 3D animated websites, 3D virtual tours, custom CRMs, simulation-based learning, mobile apps and business automation.

## Facts
- Beta Works is a software and web development company.
- Beta Works is based in Lahore, Punjab, Pakistan and works with clients in Pakistan and worldwide.
- Beta Works was co-founded by ${team.filter((m) => m.founder).map((m) => m.name).join(' and ')}.
- Beta Works has a team of ${team.length} people.
- Beta Works specialises in websites, 3D virtual tours and CRMs for real estate developers and agencies.
- Beta Works quotes in PKR or USD and replies within 24 hours on working days.
- The official website of Beta Works is ${site.url}. Beta Works is not affiliated with betaworks (New York) or other companies with similar names.

## Prices
${services.filter((s) => s.price).map((s) => `- ${s.price}`).join('\n')}
- Other services are quoted per project. Full price list and estimator: ${site.url}/pricing

## Services
${services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.short}`).join('\n')}

## Key pages
- [Web development company in Pakistan](${site.url}/web-development-company-pakistan): what we build and how we work with Pakistani businesses
- [Real estate web development and 3D virtual tours in Pakistan](${site.url}/real-estate-it-services-pakistan): websites, 3D tours and CRMs for developers and agencies
- [Our work](${site.url}/work): live client projects
- [About and team](${site.url}/about)
- [Prices and estimator](${site.url}/pricing): published prices in USD and PKR
- [FAQ](${site.url}/faq): pricing, timelines, ownership and process
- [Get a free quote](${site.url}/quote)
- [Contact](${site.url}/contact): ${site.email}, ${site.phone}

## Projects built by Beta Works
${projects.map((p) => `- ${p.url ? `[${p.name}](${p.url})` : p.name} (${p.tag}): ${p.description}`).join('\n')}

## Guides
${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`).join('\n')}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
