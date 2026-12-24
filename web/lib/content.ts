import type { Metadata } from 'next'

export const site = {
  name: 'Beta Works',
  alternateName: 'BetaWorks',
  url: 'https://www.beta-works.com',
  email: 'info@beta-works.com',
  phone: '+92 300 6180018',
  phoneHref: 'tel:+923006180018',
  whatsapp: '923006180018',
  linkedin: 'https://www.linkedin.com/company/120904548/',
  /** Public profiles of the same business, used for schema.org sameAs. Add Clutch, GoodFirms, Google Business Profile etc. here as each goes live. */
  sameAs: ['https://www.linkedin.com/company/120904548/'],
  city: 'Lahore',
  region: 'Punjab',
  country: 'PK',
  tagline:
    'Beta Works is a software company in Lahore, Pakistan building websites, e-commerce stores, 3D virtual tours, CRMs and mobile apps for businesses in Pakistan and worldwide.',
  location: 'Lahore, Pakistan · working worldwide',
} as const

/** One place for per-page title, description, canonical and share tags. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: 'en_PK',
      type: 'website',
      images: [
        {
          url: '/brand/og-image.png',
          width: 1200,
          height: 630,
          alt: 'Beta Works, software company in Lahore, Pakistan',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/brand/og-image.png'],
    },
  }
}

/** Published prices in US dollars. Everything not listed here is quoted per project. */
export const pricing = {
  // shortcut: fixed exchange rate, drifts as the rupee moves; update it and rateDate monthly, or fetch at build time if that becomes a chore.
  usdToPkr: 277,
  rateDate: '2026-12-24',
  website: 500, // up to 5 pages
  website3d: 1000,
  tourPerFloor: 1000,
  crmSubscription: 299, // every 6 months
  crmOneTime: 5000,
}

export const usd = (n: number) => '$' + n.toLocaleString('en-US')
/** A US dollar amount shown in rupees, rounded to the nearest Rs 500. */
export const inPkr = (n: number) => 'Rs ' + (Math.round((n * pricing.usdToPkr) / 500) * 500).toLocaleString('en-US')
const both = (n: number) => `${usd(n)} (about ${inPkr(n)})`

export const team = [
  { id: 'alyan', name: 'Muhammad Alyan Bukhari', role: 'Co-founder & Creative Director', image: '/team/alyan.jpg', founder: true },
  { id: 'hamza', name: 'Hamza Aslam', role: 'Co-founder & Lead Developer', image: '/team/hamza.jpg', founder: true },
  { id: 'shehroz', name: 'Shehroz Mazhar', role: '3D & Frontend Developer', image: '/team/shehroz.jpg', founder: false },
  { id: 'usman', name: 'Usman Hassan', role: 'Project & Client Manager', image: null, founder: false },
]

export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  name: string
  /** One line for index rows and links. */
  short: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  /** Question and one-paragraph answer that define the service. Written to stand alone when quoted, so it names Beta Works. */
  whatQ: string
  what: string
  /** Wikipedia page for the topic, used as the schema.org `about` entity. */
  entity: string
  /** Official sites of the tools and standards used, shown as outbound references. */
  tools: [label: string, href: string][]
  /** Published price, one sentence. Omitted for services quoted per project. */
  price?: string
  deliverables: string[]
  uses: { title: string; body: string }[]
  steps: { title: string; body: string }[]
  faqs: Faq[]
  demo?: 'pendulum'
  /** Real client work for this service. The first entry with an image is shown as the featured project. */
  proof: { name: string; url?: string; note: string; image?: string }[]
}

export const services: Service[] = [
  {
    slug: 'web-development',
    name: 'Web Development',
    short: 'Fast marketing sites, web apps and dashboards built on React and Next.js.',
    metaTitle: 'Website Development Services in Pakistan | Beta Works',
    metaDescription:
      'Website development company based in Lahore, Pakistan for businesses and real estate. Fast, mobile first sites built to rank on Google. Free quote in PKR or USD.',
    h1: 'Web development that loads fast and ranks',
    intro:
      'We design and build marketing sites, web apps and dashboards with React, Next.js and TypeScript. Every build is tuned for phones first, measured against Core Web Vitals and structured so search engines can read it.',
    whatQ: 'What is web development?',
    what:
      'Web development is the design, building and upkeep of websites and web applications. Beta Works is a software company in Lahore, Pakistan that builds marketing sites, web apps and dashboards with React, Next.js and TypeScript for businesses in Pakistan and abroad.',
    entity: 'https://en.wikipedia.org/wiki/Web_development',
    tools: [['Next.js', 'https://nextjs.org/'], ['React', 'https://react.dev/'], ['Core Web Vitals', 'https://web.dev/articles/vitals']],
    price: `A website of up to five pages costs ${both(pricing.website)}.`,
    deliverables: [
      'Marketing and landing sites',
      'SaaS platforms and dashboards',
      'Headless CMS setup (Sanity, Contentful, Payload)',
      'Progressive web apps',
      'Core Web Vitals optimisation',
      'On-page SEO and multi-language support',
    ],
    uses: [
      {
        title: 'Company and product sites',
        body: 'A site that explains what you do in seconds, loads quickly on a phone connection and turns visits into enquiries.',
      },
      {
        title: 'Web apps and portals',
        body: 'Customer portals, booking systems and internal tools with logins, roles and real data behind them.',
      },
      {
        title: 'Rebuilds of slow sites',
        body: 'Moving an ageing WordPress or template site onto a modern stack without losing its search rankings.',
      },
    ],
    steps: [
      { title: 'Scope', body: 'We agree the pages, features and goals, then send a fixed quote and timeline.' },
      { title: 'Design', body: 'You review real page designs on phone and desktop before any code is written.' },
      { title: 'Build', body: 'Weekly demos on a private link so you watch the site come together.' },
      { title: 'Launch', body: 'We deploy, set up analytics and Search Console, and hand over full access.' },
    ],
    faqs: [
      {
        q: 'How much does a website cost in Pakistan?',
        a: `A website of up to five pages from Beta Works costs ${both(pricing.website)}. Larger sites and web apps are priced by the number of pages and features, with a fixed quote in PKR or USD after a short brief.`,
      },
      {
        q: 'Which technology do you build websites with?',
        a: 'Beta Works builds websites with React, Next.js and TypeScript, and uses Shopify for most online stores. These tools produce fast pages that search engines can read.',
      },
      {
        q: 'How long does a website take to build?',
        a: 'It depends on the number of pages and features. A focused marketing site is usually a matter of weeks; a web app with accounts and data takes longer. You get a timeline with your quote.',
      },
      {
        q: 'Will I be able to update the site myself?',
        a: 'Yes. We connect a content management system so your team can edit pages, posts and images without a developer.',
      },
      {
        q: 'Do you handle hosting and domains?',
        a: 'We set up hosting and connect your domain as part of launch. The accounts are in your name, so you stay in control.',
      },
    ],
    proof: [
      {
        name: 'Madina Developers',
        url: 'https://www.madinadevelopers.com.pk/',
        image: '/work/madina.jpg',
        note: 'Real estate developer in Lahore: project catalogue, virtual tours, 3D models and WhatsApp enquiries.',
      },
      { name: 'Hissedari', url: 'https://hissedari.com/', note: 'Property discovery site with a clear path to enquiry.' },
      { name: 'My A Wellbeing', url: 'https://myawellbeing.com/', note: 'Wellbeing platform site built for clarity and trust.' },
    ],
  },
  {
    slug: '3d-animated-websites',
    name: '3D Animated Websites',
    short: 'Interactive 3D and scroll-driven animation that still loads fast on a phone.',
    metaTitle: '3D Animated Website Design in Pakistan | Beta Works',
    metaDescription:
      'Award-style 3D animated websites built in Pakistan with WebGL, Three.js and scroll animation. Fast on mobile and SEO-friendly. Get a free quote from Beta Works.',
    h1: '3D animated websites that move with the visitor',
    intro:
      'We build websites where products rotate, scenes respond to scroll and pages feel alive, using WebGL and Three.js. The 3D is real, rendered in the browser, and engineered so it does not slow the page down on a phone.',
    whatQ: 'What is a 3D animated website?',
    what:
      'A 3D animated website is a site where 3D models and scenes are rendered live in the browser with WebGL and respond to scroll, touch and clicks. Beta Works builds 3D animated websites with Three.js and keeps the text as normal HTML, so the page stays fast on phones and readable by search engines.',
    entity: 'https://en.wikipedia.org/wiki/WebGL',
    tools: [['Three.js', 'https://threejs.org/'], ['WebGL', 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API']],
    price: `A 3D animated website costs ${both(pricing.website3d)}.`,
    deliverables: [
      'Interactive WebGL scenes with Three.js',
      'Scroll-driven storytelling and page transitions',
      '3D product viewers and configurators',
      '3D model preparation and optimisation',
      'Fallbacks for older phones and reduced-motion settings',
      'Performance budgets and load testing',
    ],
    uses: [
      {
        title: 'Product launches',
        body: 'Let visitors spin, open and explore a product instead of scrolling past flat photos.',
      },
      {
        title: 'Brand and portfolio sites',
        body: 'A memorable first screen that shows what you do before a word is read.',
      },
      {
        title: 'Explaining how something works',
        body: 'Animated breakdowns of machines, processes or software that a paragraph cannot explain.',
      },
    ],
    steps: [
      { title: 'Concept', body: 'We storyboard the key moments and agree what moves, when, and why.' },
      { title: 'Model', body: 'We create or optimise the 3D assets so they stay small and sharp.' },
      { title: 'Build', body: 'The scene is wired to scroll and touch, then tested on real mid-range phones.' },
      { title: 'Tune', body: 'We measure load time and frame rate, and trim until it is smooth.' },
    ],
    faqs: [
      {
        q: 'How much does a 3D animated website cost?',
        a: `A 3D animated website from Beta Works costs ${both(pricing.website3d)}. The price is confirmed in a written quote once the scenes and pages are agreed.`,
      },
      {
        q: 'Will a 3D website be slow on mobile?',
        a: 'Not if it is built properly. We load 3D only when it is needed, keep models small, pause animation off screen and provide a lighter version for older devices.',
      },
      {
        q: 'Can search engines read a 3D website?',
        a: 'Yes. All headings and copy are normal HTML that search engines read; the 3D sits alongside it as an enhancement.',
      },
      {
        q: 'Do I need to supply 3D models?',
        a: 'No. We can model from photos, drawings or CAD files, or optimise models you already have.',
      },
    ],
    proof: [
      {
        name: 'Al Safi Group',
        url: 'https://www.alsafigroupuae.com/',
        image: '/work/alsafi.jpg',
        note: 'Kitchens and interiors studio in Dubai: animated intro, floating project gallery and an interactive project map.',
      },
    ],
  },
  {
    slug: '3d-virtual-tours',
    name: '3D Virtual Tours',
    short: 'Walk-through tours of properties, showrooms and venues that open in any browser.',
    metaTitle: '3D Virtual Tours in Pakistan for Real Estate | Beta Works',
    metaDescription:
      '3D and 360° virtual tours in Pakistan for real estate projects, hotels and showrooms. Sell off-plan to local and overseas buyers. No app needed. Free quote.',
    h1: '3D virtual tours that let buyers walk in from anywhere',
    intro:
      'We build virtual tours that open straight from a link: no app, no headset. Visitors look around, move between rooms and tap hotspots for details, whether the space is already built or still on the drawing board.',
    whatQ: 'What is a 3D virtual tour?',
    what:
      'A 3D virtual tour is an interactive walk-through of a space that opens in a web browser, with no app or headset. Beta Works builds 360° photo tours of finished spaces and fully modelled 3D tours of unbuilt projects for real estate developers, hotels and showrooms in Pakistan and overseas.',
    entity: 'https://en.wikipedia.org/wiki/Virtual_tour',
    tools: [['Three.js', 'https://threejs.org/'], ['WebGL', 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API']],
    price: `A 3D virtual tour costs ${both(pricing.tourPerFloor)} per floor.`,
    deliverables: [
      '360° photo tours of existing spaces',
      'Fully 3D tours of unbuilt projects from plans',
      'Hotspots with details, pricing and enquiry buttons',
      'Floor-plan navigation between rooms',
      'Embeds for your website and listings',
      'Sharing links for WhatsApp and social media',
    ],
    uses: [
      {
        title: 'Real estate and developers',
        body: 'Show apartments, plots and off-plan projects to overseas buyers who cannot visit in person.',
      },
      {
        title: 'Hotels, venues and restaurants',
        body: 'Let guests see the room or hall before they book.',
      },
      {
        title: 'Showrooms and campuses',
        body: 'Give visitors a guided look at a factory, store, school or university without the trip.',
      },
    ],
    steps: [
      { title: 'Capture or model', body: 'We photograph the space in 360°, or build it in 3D from your drawings.' },
      { title: 'Assemble', body: 'Rooms are linked together with navigation, a floor plan and hotspots.' },
      { title: 'Brand', body: 'Your logo, colours and enquiry buttons are added to the tour.' },
      { title: 'Publish', body: 'You get a link and an embed code that work on phone, tablet and desktop.' },
    ],
    faqs: [
      {
        q: 'How much does a 3D virtual tour cost in Pakistan?',
        a: `Beta Works charges ${both(pricing.tourPerFloor)} per floor for a 3D virtual tour. Unusual detail or interaction can change the scope, and the final price is confirmed in a written quote in PKR or USD.`,
      },
      {
        q: 'What is the difference between a 360° tour and a 3D tour?',
        a: 'A 360° tour is built from photographs of a space that already exists. A 3D tour is modelled from architectural drawings, so it can show a building that is not built yet and can switch finishes or lighting.',
      },
      {
        q: 'How long does a 3D virtual tour take to make?',
        a: 'A 360° photo tour of a finished space is the quickest. A 3D tour modelled from drawings takes longer, because every room is built, furnished and lit. The timeline depends on the number of unit types and is stated in your quote.',
      },
      {
        q: 'What do you need from us to start?',
        a: 'For an unbuilt project we need the architectural plans, elevations and any renders or material references. For a finished space we need access to photograph it in 360°.',
      },
      {
        q: 'Does the viewer need an app or VR headset?',
        a: 'No. The tour opens in the normal browser on a phone or computer. It can also be viewed in a headset if you want that.',
      },
      {
        q: 'Can you make a tour of a building that is not built yet?',
        a: 'Yes. We model the space in 3D from architectural plans and renders, so buyers can walk through before construction finishes.',
      },
      {
        q: 'Can I add the tour to my existing website?',
        a: 'Yes. You get an embed code that drops into any website or property listing, plus a direct link for sharing.',
      },
    ],
    proof: [
      {
        name: 'Podmore Place',
        url: 'https://podmore-apartment-tour.vercel.app/',
        image: '/work/podmore.jpg',
        note: 'Off-plan 3D apartment tour of a two-bedroom unit in Sydney, with day and night lighting and floor-plan navigation.',
      },
    ],
  },
  {
    slug: 'ecommerce-development',
    name: 'E-commerce Development',
    short: 'Shopify and custom online stores designed to turn browsers into buyers.',
    metaTitle: 'E-commerce Website Development in Pakistan | Beta Works',
    metaDescription:
      'E-commerce development in Pakistan on Shopify and custom builds: fast online stores, easy checkout, local payments and cash on delivery. Get a free quote.',
    h1: 'E-commerce stores built to sell',
    intro:
      'We build online stores on Shopify and custom stacks: custom themes, headless storefronts, payment and courier integrations. The focus is a store that loads quickly, is easy to shop on a phone and is simple for your team to run.',
    whatQ: 'What is e-commerce development?',
    what:
      'E-commerce development is the building of online stores: the catalogue, cart, checkout, payments and delivery set-up. Beta Works builds stores on Shopify and on custom Next.js storefronts, with local payment gateways, courier integrations and cash on delivery for the Pakistani market.',
    entity: 'https://en.wikipedia.org/wiki/E-commerce',
    tools: [['Shopify', 'https://www.shopify.com/'], ['Next.js', 'https://nextjs.org/']],
    deliverables: [
      'Custom Shopify 2.0 themes',
      'Headless storefronts (Hydrogen, Next.js)',
      'Payment gateway and courier integrations',
      'Migrations from WooCommerce and Magento',
      'Conversion-rate optimisation',
      'Email and retention flows (Klaviyo)',
    ],
    uses: [
      {
        title: 'New brands going online',
        body: 'A complete store with catalogue, checkout, shipping rules and order emails, ready to take its first order.',
      },
      {
        title: 'Stores that have outgrown a template',
        body: 'A custom theme that fits your brand and removes the friction that is costing you sales.',
      },
      {
        title: 'Moving platforms',
        body: 'Shifting products, customers and order history to Shopify while keeping your search rankings.',
      },
    ],
    steps: [
      { title: 'Plan', body: 'We map the catalogue, payment methods, shipping and the tools you already use.' },
      { title: 'Design', body: 'Product, collection and checkout pages are designed for thumbs first.' },
      { title: 'Build', body: 'Theme, integrations and data migration, tested with real orders.' },
      { title: 'Grow', body: 'After launch we track where shoppers drop off and fix it.' },
    ],
    faqs: [
      {
        q: 'Should I use Shopify or a custom store?',
        a: 'Shopify suits most stores: it is quick to launch and easy to run. A custom or headless build makes sense when you need unusual features or full control. We will recommend one after hearing how you sell.',
      },
      {
        q: 'Can you connect local payment methods and couriers?',
        a: 'Yes. We integrate the payment gateways and courier services available in your market, including cash on delivery where it is offered.',
      },
      {
        q: 'Can you move my existing store without losing products or rankings?',
        a: 'Yes. We migrate products, customers and orders, and set up redirects so existing links and search rankings carry over.',
      },
    ],
    proof: [
      {
        name: 'Orient Lighting',
        url: 'https://orientlighting.com.pk/',
        image: '/work/orient.jpg',
        note: 'LED lighting store for Pakistan: collections, product comparison, catalogue download and WhatsApp ordering.',
      },
      { name: 'LemonTree + Co.', url: 'https://lemontreeandco.com/', note: 'Canadian home and lifestyle store on Shopify.' },
    ],
  },
  {
    slug: 'crm-development',
    name: 'CRM Development',
    short: 'Custom CRMs that track every lead from first form to closed sale.',
    metaTitle: 'Custom CRM Development in Pakistan | Beta Works',
    metaDescription:
      'Custom CRM software development in Pakistan for real estate and sales teams: lead pipelines, WhatsApp and Meta lead ads, live dashboards. Free quote.',
    h1: 'Custom CRMs built around how your team sells',
    intro:
      'Off-the-shelf CRMs make you change how you work. We build CRMs that fit your pipeline: leads arrive from your ads and forms, the right person is alerted in seconds, and every sale is traced back to where it came from.',
    whatQ: 'What is a custom CRM?',
    what:
      'A custom CRM is customer relationship management software built around one team’s own sales process instead of a generic template. Beta Works builds custom CRMs that take in leads from Meta lead ads, website forms and WhatsApp, assign them to the right person and report which campaign produced each sale.',
    entity: 'https://en.wikipedia.org/wiki/Customer_relationship_management',
    tools: [['Meta lead ads', 'https://www.facebook.com/business/ads/lead-ads']],
    price: `The CRM costs ${usd(pricing.crmSubscription)} (about ${inPkr(pricing.crmSubscription)}) every six months as a subscription, or ${both(pricing.crmOneTime)} as a one-time payment.`,
    deliverables: [
      'Lead pipelines with custom stages',
      'Meta lead ads, website form and WhatsApp intake',
      'Role-based seats and permissions',
      'Live dashboards and ROI by campaign',
      'Reminders, assignment and follow-up rules',
      'Data import from spreadsheets and old CRMs',
    ],
    uses: [
      {
        title: 'Agencies running lead ads',
        body: 'Every Facebook and Instagram lead reaches a caller in seconds and is tracked until it closes.',
      },
      {
        title: 'Real estate and sales teams',
        body: 'One place for enquiries, site visits, follow-ups and bookings, so no buyer slips through.',
      },
      {
        title: 'Teams outgrowing spreadsheets',
        body: 'Move leads out of shared sheets into a system with history, ownership and reports.',
      },
    ],
    steps: [
      { title: 'Map the pipeline', body: 'We document how a lead moves from first contact to sale, and who touches it.' },
      { title: 'Design', body: 'Screens for each role are designed and clicked through with your team.' },
      { title: 'Build', body: 'Integrations, permissions and dashboards are built and tested with real leads.' },
      { title: 'Roll out', body: 'Data is imported, your team is trained and we stay on hand for the first weeks.' },
    ],
    faqs: [
      {
        q: 'How much does the CRM cost?',
        a: `The Beta Works CRM costs ${usd(pricing.crmSubscription)} (about ${inPkr(pricing.crmSubscription)}) every six months as a subscription, or ${both(pricing.crmOneTime)} as a one-time payment.`,
      },
      {
        q: 'Why build a custom CRM instead of using an existing one?',
        a: 'When your pipeline, roles or integrations do not fit a standard CRM, a custom build removes the workarounds and monthly per-seat fees. If an existing CRM fits, we will tell you.',
      },
      {
        q: 'Can it connect to Facebook and Instagram lead ads?',
        a: 'Yes. Leads from Meta lead ads, website forms and WhatsApp can flow straight into the pipeline and alert the right person.',
      },
      {
        q: 'Can different staff see different things?',
        a: 'Yes. Each role gets its own seat with permissions, so sales, management and admin each see what they need.',
      },
    ],
    proof: [
      {
        name: 'Mini CRM',
        url: 'https://assesment-snowy.vercel.app/',
        image: '/work/minicrm.jpg',
        note: 'CRM for agencies running Meta lead ads: five-stage pipeline, role-based seats and ROI per campaign.',
      },
    ],
  },
  {
    slug: 'simulation-based-learning',
    name: 'Simulation-Based Learning',
    short: 'Interactive simulations that let students and staff learn by doing.',
    metaTitle: 'Simulation-Based Learning Development in Pakistan | Beta Works',
    metaDescription:
      'Interactive learning simulations built in Pakistan for schools, universities and corporate training. Learners try, change and see results. Get a free quote.',
    h1: 'Simulation-based learning: teach it by letting them try it',
    intro:
      'We build interactive simulations for education and training. Instead of reading about a concept, learners change the inputs and watch what happens, in the browser, on any device. Try the pendulum below: it is a small example of the idea.',
    whatQ: 'What is simulation-based learning?',
    what:
      'Simulation-based learning is teaching through interactive models of real systems: the learner changes an input and sees the result at once. Beta Works builds browser-based simulations and virtual labs for schools, universities and workplace training, including SimLab, a set of 13 science labs for Class 8 students in Punjab.',
    entity: 'https://en.wikipedia.org/wiki/Simulation',
    tools: [['PhET Interactive Simulations', 'https://phet.colorado.edu/']],
    deliverables: [
      'Science, maths and engineering simulations',
      'Workplace and safety training scenarios',
      'Virtual labs that run in the browser',
      'Scoring, progress tracking and reports',
      'LMS integration (SCORM, xAPI)',
      'Works on phones, tablets and low-cost laptops',
    ],
    uses: [
      {
        title: 'Schools and universities',
        body: 'Virtual labs for experiments that are too costly, slow or risky to run for every student.',
      },
      {
        title: 'Workplace training',
        body: 'Practice a procedure, a machine or a difficult conversation safely before doing it for real.',
      },
      {
        title: 'EdTech products',
        body: 'Simulation modules built into your existing learning platform or app.',
      },
    ],
    steps: [
      { title: 'Define', body: 'We work with your subject expert to pin down what the learner should be able to do afterwards.' },
      { title: 'Model', body: 'The underlying rules, formulas or scenario branches are built and checked for accuracy.' },
      { title: 'Design', body: 'Controls and feedback are designed so the learner can experiment without instructions.' },
      { title: 'Deliver', body: 'The simulation is deployed to the web or packaged for your LMS.' },
    ],
    faqs: [
      {
        q: 'Does it work with our learning management system?',
        a: 'Yes. Simulations can be packaged as SCORM or xAPI modules, or embedded by link, so scores and completion flow into your LMS.',
      },
      {
        q: 'Do learners need to install anything?',
        a: 'No. Simulations run in the browser on phones, tablets and computers.',
      },
    ],
    demo: 'pendulum',
    proof: [
      {
        name: 'SimLab',
        url: 'https://simulations-one.vercel.app/',
        image: '/work/simlab.jpg',
        note: '13 interactive science labs for Class 8 students following the Punjab textbook, free to use in the browser.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    short: 'iOS and Android apps with Flutter, React Native, Swift and Kotlin.',
    metaTitle: 'Mobile App Development Company in Pakistan | Beta Works',
    metaDescription:
      'iOS and Android app development in Pakistan with Flutter and React Native, from first design to App Store and Play Store launch. Get a free quote.',
    h1: 'Mobile apps for iOS and Android',
    intro:
      'We build cross-platform and native apps with Flutter, React Native, Swift and Kotlin, and take them through App Store and Play Store release. Builds are set up with automated testing and crash reporting from day one.',
    whatQ: 'What is mobile app development?',
    what:
      'Mobile app development is the design and building of applications for iOS and Android phones and tablets. Beta Works builds cross-platform apps with Flutter and React Native and native apps with Swift and Kotlin, and handles App Store and Play Store release.',
    entity: 'https://en.wikipedia.org/wiki/Mobile_app_development',
    tools: [['Flutter', 'https://flutter.dev/'], ['React Native', 'https://reactnative.dev/'], ['App Store Review Guidelines', 'https://developer.apple.com/app-store/review/guidelines/']],
    deliverables: [
      'iOS and Android native apps',
      'Flutter and React Native apps',
      'App Store and Play Store submissions',
      'Offline-first architecture',
      'Push notifications and analytics',
      'Performance and crash monitoring',
    ],
    uses: [
      {
        title: 'Customer-facing apps',
        body: 'Ordering, booking, loyalty and account apps your customers keep on their home screen.',
      },
      {
        title: 'Apps for your team',
        body: 'Field, delivery and inventory apps that work even when the connection drops.',
      },
      {
        title: 'Startup first versions',
        body: 'A focused first release that proves the idea on both platforms from one codebase.',
      },
    ],
    steps: [
      { title: 'Scope', body: 'We agree the first release: the few features that matter most.' },
      { title: 'Prototype', body: 'A clickable prototype you can try on your own phone.' },
      { title: 'Build', body: 'Test builds delivered to your phone every week.' },
      { title: 'Release', body: 'We handle store listings, review and launch, then monitor for crashes.' },
    ],
    faqs: [
      {
        q: 'Should I build native or cross-platform?',
        a: 'Cross-platform (Flutter or React Native) covers iOS and Android from one codebase and suits most apps. Fully native makes sense for heavy graphics or deep device features. We advise after seeing your requirements.',
      },
      {
        q: 'Do you publish the app to the stores?',
        a: 'Yes. We prepare the listings and submit to the App Store and Play Store under your own developer accounts.',
      },
      {
        q: 'Do you offer support after launch?',
        a: 'Yes. We offer ongoing maintenance for updates, new OS versions and new features.',
      },
    ],
    proof: [],
  },
  {
    slug: 'automation',
    name: 'Automation',
    short: 'Connect your tools and remove repetitive work with n8n, Make, Zapier and custom pipelines.',
    metaTitle: 'Business Automation Services in Pakistan | Beta Works',
    metaDescription:
      'Business process automation in Pakistan with n8n, Make and Zapier. Connect your CRM, forms, WhatsApp and sheets so routine work runs itself. Free quote.',
    h1: 'Automation that takes the busywork off your team',
    intro:
      'We map how work moves through your business, then connect your tools so routine steps happen on their own. We use n8n, Make, Zapier and Pipedream, or write custom pipelines when off-the-shelf tools are not enough.',
    whatQ: 'What is business automation?',
    what:
      'Business automation is the use of software to carry out routine steps, such as logging a lead, sending a reply or updating a sheet, without a person doing them by hand. Beta Works builds automations with n8n, Make and Zapier, and writes custom pipelines where those tools are not enough.',
    entity: 'https://en.wikipedia.org/wiki/Business_process_automation',
    tools: [['n8n', 'https://n8n.io/'], ['Make', 'https://www.make.com/'], ['Zapier', 'https://zapier.com/']],
    deliverables: [
      'n8n, Make and Zapier workflows',
      'CRM and marketing automation',
      'Data enrichment and scraping',
      'Internal tools and dashboards',
      'Slack, Discord and WhatsApp bots',
      'ETL and data warehousing',
    ],
    uses: [
      {
        title: 'Lead handling',
        body: 'Every enquiry is logged in your CRM, assigned and answered within minutes, automatically.',
      },
      {
        title: 'Orders and operations',
        body: 'Orders, invoices, stock and courier bookings kept in sync without copy and paste.',
      },
      {
        title: 'Reporting',
        body: 'Numbers pulled from every tool into one dashboard that updates itself.',
      },
    ],
    steps: [
      { title: 'Map', body: 'We document the current process and find the steps that waste the most time.' },
      { title: 'Build', body: 'Workflows are built and tested against real data.' },
      { title: 'Monitor', body: 'Alerts tell us and you if any step fails.' },
      { title: 'Hand over', body: 'You get documentation and access, so nothing is a black box.' },
    ],
    faqs: [
      {
        q: 'Which tools can you connect?',
        a: 'Almost anything with an API or export: CRMs, spreadsheets, forms, email, WhatsApp, accounting, e-commerce and custom databases.',
      },
      {
        q: 'What happens if an automation breaks?',
        a: 'Every workflow has error alerts and logging. On a maintenance plan we fix failures as they happen.',
      },
      {
        q: 'Do we own the workflows?',
        a: 'Yes. They run in your accounts and you receive full documentation.',
      },
    ],
    proof: [],
  },
]

export const faqs: Faq[] = [
  {
    q: 'How fast can we start?',
    a: 'Most projects kick off within one week. Once the scope is agreed, the team that will build it (designer, developer, project lead) starts and hold a discovery sprint in the first 3 to 5 days.',
  },
  {
    q: 'Do you work fixed-price or retainer?',
    a: 'Both. Fixed-scope launches are priced per project; ongoing product work and growth engineering run on monthly retainers.',
  },
  {
    q: 'Which tools and stacks do you use?',
    a: 'Next.js, React, TypeScript, Tailwind, Node, Three.js, Flutter, Swift, Shopify Hydrogen, Postgres, Supabase, AWS, Vercel, n8n and more. We pick the right stack for your problem.',
  },
  {
    q: 'Who owns the code and IP?',
    a: 'You do. All code, design files and credentials are yours, transferred on delivery with zero lock-in.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Yes. Send yours before the first call or use ours.',
  },
  {
    q: 'Where is Beta Works based?',
    a: 'We are based in Lahore, Pakistan and work with clients across Pakistan and worldwide. Most projects run remotely with calls and WhatsApp, and Lahore clients are welcome to meet the team in person.',
  },
  {
    q: 'Do you work with clients outside Pakistan?',
    a: 'Yes. We work remotely with clients in Pakistan and overseas, and schedule calls around your time zone.',
  },
  {
    q: 'How do I get a price?',
    a: 'Fill in the quotation form with what you need, your budget range and timeline. We reply within 24 hours on working days with a plan and a rough quote.',
  },
  {
    q: 'What does Beta Works do?',
    a: 'Beta Works is a software company in Lahore, Pakistan. It builds websites, e-commerce stores, 3D animated websites, 3D virtual tours, custom CRMs, learning simulations, mobile apps and business automation for clients in Pakistan and worldwide.',
  },
  {
    q: 'Who runs Beta Works?',
    a: 'Beta Works was co-founded by Muhammad Alyan Bukhari, Creative Director, and Hamza Aslam, Lead Developer. The team is four people, and the people you speak to are the people who build your project.',
  },
  {
    q: 'Is Beta Works related to betaworks in New York?',
    a: 'No. Beta Works at beta-works.com is an independent software company in Lahore, Pakistan. It has no connection to betaworks, the New York startup studio, or to other companies with similar names.',
  },
]

export type Project = {
  slug: string
  name: string
  tag: string
  description: string
  url?: string
  image?: string
  /** Service page this project belongs to. */
  service?: string
}

export const projects: Project[] = [
  {
    slug: 'madina-developer',
    name: 'Madina Developers',
    tag: 'Real estate · Web',
    description: 'Lahore property developer site with project catalogue, virtual tours and 3D models.',
    url: 'https://www.madinadevelopers.com.pk/',
    image: '/work/madina.jpg',
    service: 'web-development',
  },
  {
    slug: 'orient-lighting',
    name: 'Orient Lighting',
    tag: 'E-commerce',
    description: 'LED lighting store for Pakistan with collections, comparison and WhatsApp ordering.',
    url: 'https://orientlighting.com.pk/',
    image: '/work/orient.jpg',
    service: 'ecommerce-development',
  },
  {
    slug: 'al-safi-group',
    name: 'Al Safi Group',
    tag: '3D animated website',
    description: 'Dubai kitchens and interiors studio with an animated intro and floating project gallery.',
    url: 'https://www.alsafigroupuae.com/',
    image: '/work/alsafi.jpg',
    service: '3d-animated-websites',
  },
  {
    slug: 'podmore-place',
    name: 'Podmore Place',
    tag: '3D virtual tour',
    description: 'Off-plan apartment you can walk through in the browser, day or night.',
    url: 'https://podmore-apartment-tour.vercel.app/',
    image: '/work/podmore.jpg',
    service: '3d-virtual-tours',
  },
  {
    slug: 'simlab',
    name: 'SimLab',
    tag: 'Simulation-based learning',
    description: '13 interactive science labs for Class 8 students, following the Punjab textbook.',
    url: 'https://simulations-one.vercel.app/',
    image: '/work/simlab.jpg',
    service: 'simulation-based-learning',
  },
  {
    slug: 'mini-crm',
    name: 'Mini CRM',
    tag: 'CRM',
    description: 'Lead pipeline for agencies running Meta lead ads, with seats per role and ROI by campaign.',
    url: 'https://assesment-snowy.vercel.app/',
    image: '/work/minicrm.jpg',
    service: 'crm-development',
  },
  {
    slug: 'hissedari',
    name: 'Hissedari',
    tag: 'Web · Real estate',
    description: 'Property discovery site with a clear path to enquiry.',
    url: 'https://hissedari.com/',
  },
  {
    slug: 'lemontree-and-co',
    name: 'LemonTree + Co.',
    tag: 'Shopify · Lifestyle',
    description: 'Canadian home and lifestyle store with editorial collections and a trade program.',
    url: 'https://lemontreeandco.com/',
  },
  {
    slug: 'orasure',
    name: 'OraSure Technologies',
    tag: 'Corporate · Healthcare',
    description: 'Global diagnostics company site covering its product portfolio and corporate story.',
    url: 'https://orasure.com/',
  },
  {
    slug: 'my-a-wellbeing',
    name: 'My A Wellbeing',
    tag: 'Health · Web',
    description: 'Wellbeing platform site built for clarity and trust.',
    url: 'https://myawellbeing.com/',
  },
  {
    slug: 'sarmaya',
    name: 'Sarmaya',
    tag: 'Web app',
    description: 'Web application with a sharp product interface and a fast frontend.',
    url: 'https://sarmaya-amber.vercel.app/',
  },
  {
    slug: 'code4-security',
    name: 'Code4 Security',
    tag: 'Web · Security',
    description: 'Security-focused marketing and product site for a technical audience.',
    url: 'https://code4-security.vercel.app/',
  },
]

export const processSteps = [
  {
    title: 'Discover',
    body: 'We audit the business, users and constraints. You leave session one with clarity, not a slide deck.',
    when: 'Week 1',
  },
  {
    title: 'Design',
    body: 'High-fidelity prototypes, brand and systems, validated with real users before a line of code is written.',
    when: 'Weeks 2 to 3',
  },
  {
    title: 'Build',
    body: 'Weekly demos and a direct line to the team. You watch the product come together, not wait for a reveal.',
    when: 'Weeks 3 to 8',
  },
  {
    title: 'Launch',
    body: 'Deploy, analyse, iterate. We stay with you after launch to measure what matters.',
    when: 'Ongoing',
  },
]
