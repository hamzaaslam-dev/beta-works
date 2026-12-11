# Beta Works site rebuild — design

## Intent
Replace the current 5-page site with a multi-page, phone-first site that wins quote requests from search traffic in Pakistan and overseas. Each service gets its own page and URL so it can rank on its own.

## Goals
- Clean URLs, one page per service, a dedicated quotation page.
- Peak phone experience: thumb-sized controls, fast first paint, no layout shift.
- Technical SEO done properly: unique titles/descriptions, canonical URLs, sitemap, robots, JSON-LD (Organization, Service, FAQ, Breadcrumb), Open Graph.
- Distinct look that follows the impeccable skill (no gradient text, glass cards, icon tiles or Inter-as-display).

## Non-goals
- No CMS, blog engine, backend or database. No client claims for services with no proof yet.
- The old static HTML at the repo root stays untouched (not deployed).

## Anti-goals
- Heavy 3D that makes phones slow. A page that looks like every other dark agency template.

## Constraints
- Stays a Next.js static export on Vercel (`web/`), domain `https://www.beta-works.com`.
- Logo is chrome and electric blue on transparent, so the ground stays dark.
- Forms post to info@beta-works.com via formsubmit.co (already in use); quote form also offers WhatsApp to +92 300 6180018.

## Approaches
1. **Rebuild in place on Next.js 15 static export (picked).** Keeps hosting, deploy config and content data; static HTML is the fastest thing to serve to phones and fully crawlable.
2. Move to Astro. Slightly less JavaScript, but a full migration and new deploy setup for a small gain.
3. Add a server (form API, CMS). Not needed for the pages asked for; adds cost and failure points.

## Pages (all with trailing-slash-free clean URLs)
| URL | Purpose |
|---|---|
| `/` | Home |
| `/services` | Hub linking every service |
| `/services/web-development` | |
| `/services/3d-animated-websites` | new |
| `/services/3d-virtual-tours` | new |
| `/services/ecommerce-development` | new (replaces Shopify section; Shopify + custom stores) |
| `/services/simulation-based-learning` | new |
| `/services/mobile-app-development` | |
| `/services/automation` | |
| `/services/brand-design` | |
| `/work` | Portfolio (`/portfolio` redirects) |
| `/about` | |
| `/quote` | Quotation form |
| `/contact` | |
| `/faq` | SEO: FAQ schema |
| `/web-development-company-pakistan` | SEO: Pakistan landing page |
| `/privacy`, `/terms` | Trust pages |
| `sitemap.xml`, `robots.txt`, 404 | |

## Quotation form (reworded questions)
1. "What can we build for you?" — dropdown of services (+ "Not sure yet").
2. "Do you have a website or app today?" — No, starting fresh / Yes, needs a rebuild / Yes, adding to it.
3. "What budget range are you working with?" — USD ranges, PKR welcome note; includes "Not sure, guide me".
4. "When do you need it live?" — ASAP / 1–2 months / 3–6 months / Flexible.
5. "Tell us about the project" — optional text.
6. Name, email, phone/WhatsApp (optional).
Two submit paths: email, or "Send on WhatsApp" with answers pre-filled.

## Look and motion (my calls)
- World: machined metal and blueprint, taken from the logo. Near-black blue-steel ground, brushed-steel neutrals, one electric blue accent used on large fields and key actions, not sprinkled.
- Type: a wide technical display face echoing the logo lettering, plus a quiet workhorse body face. No Inter display, no gradient text.
- 3D: one lightweight WebGL piece per key page built with three.js (home: wireframe object that reacts to scroll/touch; virtual tours: draggable 360° room; simulation: a live physics demo the visitor can change). Loaded lazily, paused off-screen, static fallback for reduced-motion and weak devices. The current Spline robot (large download) is removed.
- Motion: scroll-driven reveals and page transitions via CSS and Framer Motion (already installed); content is visible without JavaScript.

## Proof for new services
Built with clearly marked placeholder slots; owner sends real links/files later. Existing portfolio reused only where it honestly fits.

## Left to the builder
Exact copy, fonts, component structure, keyword wording per page.
