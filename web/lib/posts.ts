import { inPkr, pricing, usd } from '@/lib/content'

export type Post = {
  slug: string
  title: string
  description: string
  date: string // ISO, shown and used for Article schema
  updated?: string // ISO, set when the content changes after publishing
  readMins: number
  image: string
  service: string // related service slug, linked at the end of the post
  link?: [label: string, href: string] // optional extra link shown after the service link
  sections: { h?: string; p: string[]; list?: string[] }[]
  /** Outside references that back up the post, shown as links at the end and as schema.org citations. */
  sources?: [label: string, href: string][]
}

export const posts: Post[] = [
  {
    slug: 'how-to-choose-web-development-company-pakistan',
    title: 'How to choose a web development company in Pakistan',
    description:
      'Seven checks before you hire a web development company in Pakistan: live work, who builds it, ownership, mobile speed, a written scope, support and price.',
    date: '2026-12-24',
    readMins: 5,
    image: '/work/orient.jpg',
    service: 'web-development',
    sections: [
      {
        p: [
          'Choose a web development company in Pakistan by checking seven things: live work you can open, who will actually build it, who owns the code and accounts, how fast their sites load on a phone, a written scope with a fixed price, support after launch, and the warning signs listed below.',
        ],
      },
      {
        h: 'Open their live work',
        p: [
          'Ask for links to sites that are live today, not screenshots. Open them on your own phone, on mobile data. If a portfolio piece is slow, broken or gone, that tells you how the company builds and maintains.',
        ],
      },
      {
        h: 'Ask who will build it',
        p: [
          'Some agencies sell the project and pass it to juniors or freelancers you never meet. Ask who designs, who codes and who you will talk to each week. A small team where the builders answer your messages often moves faster than a large one with layers in between.',
        ],
      },
      {
        h: 'Check who owns the code, domain and hosting',
        p: [
          'The domain, hosting and code should be in your name, with full access handed over at launch. If the agency holds the accounts, changing supplier later can mean rebuilding from nothing.',
        ],
      },
      {
        h: 'Test speed on a phone',
        p: [
          'Most visitors in Pakistan arrive on a phone. Run two of the agency’s sites through Google’s free PageSpeed Insights tool and look at the mobile result. Slow sites lose visitors and rank lower.',
        ],
      },
      {
        h: 'Get the scope and price in writing',
        p: [
          'A good quote lists the pages, features, number of design revisions, timeline and what is not included. A single number with no detail is a guess, and guesses grow.',
        ],
      },
      {
        h: 'Ask what happens after launch',
        p: ['Websites need updates. Settle these before you sign:'],
        list: [
          'Who fixes bugs, for how long, and at what cost',
          'What a maintenance plan costs and covers',
          'Whether your team can edit content without a developer',
          'How quickly they answer when something breaks',
        ],
      },
      {
        h: 'Warning signs',
        p: ['Walk away, or ask harder questions, if you see any of these:'],
        list: [
          'No live sites to show',
          'A price given before any questions are asked',
          'The agency keeps the domain or hosting login',
          'A guaranteed number one ranking on Google',
          'No written scope',
        ],
      },
      {
        p: [
          'Beta Works is a four-person software company in Lahore that builds websites, online stores, 3D virtual tours and CRMs. Every project on our work page is a live link, quotes are fixed and in writing, and the code and accounts are yours at handover. Use the same seven checks on us.',
        ],
      },
    ],
    sources: [
      ['PageSpeed Insights (Google)', 'https://pagespeed.web.dev/'],
      ['Core Web Vitals (web.dev)', 'https://web.dev/articles/vitals'],
      ['SEO Starter Guide (Google Search Central)', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
    ],
  },
  {
    slug: 'property-portal-or-own-website-real-estate',
    title: 'Property portal or your own website: what a developer needs',
    description:
      'A property portal brings reach. Your own website brings direct enquiries you control. Why real estate developers in Pakistan usually need both.',
    date: '2026-12-24',
    readMins: 4,
    image: '/work/madina.jpg',
    service: 'web-development',
    link: ['Real estate web development and 3D tours in Pakistan', '/real-estate-it-services-pakistan'],
    sections: [
      {
        p: [
          'A property portal listing and your own website do different jobs. The portal puts your project in front of people who are already browsing property. Your website is where a buyer learns about the project in depth and contacts you directly. Most real estate developers need both.',
        ],
      },
      {
        h: 'What a portal does well',
        p: [
          'Portals have the audience. Someone looking for a plot or a flat in a city will often start there, so a listing gets your project seen by people who have never heard of you.',
        ],
      },
      {
        h: 'Where a portal falls short',
        p: ['A listing is rented space. The limits are similar on most portals:'],
        list: [
          'Your listing sits beside competing projects',
          'The layout and the details you can show are fixed',
          'Enquiries pass through a platform you do not control',
          'When the listing expires, the visibility ends',
        ],
      },
      {
        h: 'What your own website adds',
        p: [
          'On your own site there are no competitors on the page. You can show the master plan, payment plan, construction updates, floor plans and a 3D virtual tour, and every enquiry comes straight to your team by form or WhatsApp. When a buyer searches for your project by name, your site is what they should find first.',
        ],
      },
      {
        h: 'How they work together',
        p: [
          'Use the portal for discovery and the website to convince. Link the listing to your site where the portal allows it, keep prices and availability the same in both places, and send your ad traffic to your own pages so the leads land in your own CRM.',
        ],
      },
      {
        p: [
          'Beta Works builds real estate websites, 3D virtual tours and CRMs for developers and agencies in Pakistan, including the Madina Developers website in Lahore.',
        ],
      },
    ],
    sources: [
      ['RealEstateListing (Schema.org)', 'https://schema.org/RealEstateListing'],
      ['SEO Starter Guide (Google Search Central)', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
    ],
  },
  {
    slug: 'what-is-a-3d-virtual-tour',
    title: 'What is a 3D virtual tour?',
    description:
      'A 3D virtual tour is an interactive walk-through of a space that opens in a web browser. What it is, how it differs from video, and who uses it.',
    date: '2026-12-16',
    updated: '2026-12-24',
    readMins: 3,
    image: '/work/podmore.jpg',
    service: '3d-virtual-tours',
    link: ['Real estate web development and 3D tours in Pakistan', '/real-estate-it-services-pakistan'],
    sections: [
      {
        p: [
          'A 3D virtual tour is an interactive walk-through of a space that a visitor opens in a web browser. They move from room to room, look around in any direction and often click points of interest, with nothing to install.',
        ],
      },
      {
        h: 'How it differs from a video',
        p: [
          'A video shows the route someone else chose. In a tour, the visitor chooses where to go and how long to stay. That control is why tours suit buyers who want to judge a space for themselves.',
        ],
      },
      {
        h: 'What it is made from',
        p: [
          'Some tours are built from 360° photographs of a real space. Others are modelled in 3D from architectural drawings, so they can show a building that does not exist yet. Both open in a normal browser link.',
        ],
      },
      {
        h: 'Who uses them',
        list: [
          'Property developers selling apartments and villas off-plan',
          'Real estate agencies showing listings to overseas buyers',
          'Hotels, showrooms and venues',
          'Schools and training teams that need people to explore a place remotely',
        ],
        p: ['Anyone who needs people to understand a space before they visit it can use one. Typical users:'],
      },
      {
        p: [
          'Beta Works, a studio in Lahore, Pakistan, builds 3D virtual tours and the websites and CRMs that go with them. If you are weighing options, our guide to what a tour costs in Pakistan explains how quotes are made up.',
        ],
      },
    ],
    sources: [
      ['Virtual tour (Wikipedia)', 'https://en.wikipedia.org/wiki/Virtual_tour'],
      ['WebGL API (MDN Web Docs)', 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API'],
    ],
  },
  {
    slug: '360-tour-vs-3d-virtual-tour',
    title: '360° tour vs 3D virtual tour: which do you need?',
    description:
      'A 360° tour is built from photos of a real space. A 3D tour is modelled from drawings and can show a building that is not built yet. How to choose.',
    date: '2026-12-16',
    updated: '2026-12-24',
    readMins: 3,
    image: '/work/podmore.jpg',
    service: '3d-virtual-tours',
    link: ['See our real estate web development and 3D tour work', '/real-estate-it-services-pakistan'],
    sections: [
      {
        p: [
          'Choose a 360° tour if the space already exists and you want to show it as it is. Choose a full 3D tour if it is not built yet, or if you want to show finishes and layouts that do not exist in a photo.',
        ],
      },
      {
        h: '360° tour',
        p: [
          'It is made from panoramic photographs taken inside a finished space. It is quicker to produce and looks exactly like the real place. It cannot show anything you cannot photograph, and it cannot change furniture or finishes.',
        ],
      },
      {
        h: 'Full 3D tour',
        p: [
          'It is modelled from architectural drawings. That makes off-plan selling possible, and the same model can show different finishes, day and night lighting and the view from the balcony. It takes more work to build.',
        ],
      },
      {
        h: 'A simple way to decide',
        list: [
          'Space is finished and you want it shown as is: 360° tour',
          'Project is under construction or not started: full 3D tour',
          'You want buyers to compare finish options: full 3D tour',
          'You need something live this week on a small budget: 360° tour',
        ],
        p: ['Many developers use a 3D tour while they sell off-plan and add 360° tours of the finished show home. As a rule of thumb:'],
      },
    ],
    sources: [
      ['Virtual tour (Wikipedia)', 'https://en.wikipedia.org/wiki/Virtual_tour'],
      ['Off-plan property (Wikipedia)', 'https://en.wikipedia.org/wiki/Off-plan_property'],
    ],
  },
  {
    slug: '3d-virtual-tour-cost-pakistan',
    title: 'How much does a 3D virtual tour cost in Pakistan?',
    description:
      'What decides the price of a 3D virtual tour in Pakistan: 360° photos or full 3D, number of units, lighting, hotspots and hosting, and how to compare quotes.',
    date: '2026-12-16',
    updated: '2026-12-24',
    readMins: 5,
    image: '/work/podmore.jpg',
    service: '3d-virtual-tours',
    link: ['See our real estate web development and 3D tour work', '/real-estate-it-services-pakistan'],
    sections: [
      {
        p: [
          `Beta Works charges ${usd(pricing.tourPerFloor)} (about ${inPkr(pricing.tourPerFloor)}) per floor for a 3D virtual tour. Across the market, prices vary with a handful of choices. Know them and you can brief clearly and compare quotes fairly.`,
        ],
      },
      {
        h: '360° photo tour or full 3D model',
        p: [
          'A 360° tour is built from photographs of a space that already exists. It is the quicker, lower-cost route for a finished show home, hotel or showroom. A full 3D tour is modelled from architectural drawings, so it can show an apartment or villa that is not built yet. It takes more work, and it is what makes off-plan selling possible.',
        ],
      },
      {
        h: 'How many units and spaces',
        p: [
          'One apartment is a different job from a whole tower or a 50-plot society with several house types. List how many unit types you need to show, not how many units you are selling. Ten identical flats usually need one model, not ten.',
        ],
      },
      {
        h: 'Level of detail and lighting',
        p: [
          'Furniture, finishes and day and night lighting add realism and add time. Decide whether buyers need to see exact materials and a real view from the balcony, or whether a cleaner, simpler model is enough for the stage you are at.',
        ],
      },
      {
        h: 'What the buyer can do inside',
        p: ['Interaction is where tours differ most. Each of these takes extra design and build time:'],
        list: [
          'A floor plan to jump between rooms',
          'Hotspots with sizes, finishes and prices',
          'An enquiry or WhatsApp button inside the tour',
          'Several furniture or finish options',
        ],
      },
      {
        h: 'What you can give us',
        p: [
          'Good drawings and renders from your architect save the most time. If the plans are incomplete or only exist as photos, the first stage is working out the layout, and that is part of the price.',
        ],
      },
      {
        h: 'Hosting and updates',
        p: [
          'Ask where the tour lives, who owns it and what it costs to change a price or unit later. A tour that opens from a link on any phone, with no app, is easy to share on WhatsApp and in ads.',
        ],
      },
      {
        h: 'How to get a quote you can compare',
        p: [
          'Send the plans, the number of unit types and where the tour will be used. We reply within 24 hours on working days with a fixed price in PKR or USD. You can see a finished example in our Podmore Place apartment tour.',
        ],
      },
    ],
    sources: [
      ['Off-plan property (Wikipedia)', 'https://en.wikipedia.org/wiki/Off-plan_property'],
      ['Three.js', 'https://threejs.org/'],
    ],
  },
  {
    slug: 'real-estate-website-features-pakistan',
    title: 'Real estate website features that bring in buyer enquiries',
    description:
      'The features a property developer or agency website in Pakistan needs to turn visitors into enquiries: fast mobile pages, WhatsApp, project pages, tours and a CRM.',
    date: '2026-12-16',
    updated: '2026-12-24',
    readMins: 5,
    image: '/work/madina.jpg',
    service: 'web-development',
    link: ['See our real estate web development and 3D tour work', '/real-estate-it-services-pakistan'],
    sections: [
      {
        p: [
          'A property website has one job: get a serious buyer to contact you. Looking good helps, but it is the features below that decide whether a visitor enquires or leaves.',
        ],
      },
      {
        h: 'A fast mobile site',
        p: [
          'Most buyers first see your project on a phone, often on mobile data and often from a social ad. If the page takes too long to load or the gallery is clumsy, they are gone. Speed comes before design.',
        ],
      },
      {
        h: 'One-tap enquiry',
        p: [
          'Put a WhatsApp and a call button on every project page, always visible on mobile. In Pakistan, many buyers would rather message than fill in a form. Keep the form short as a backup.',
        ],
      },
      {
        h: 'A real page for each project',
        p: [
          'Each project needs its own page with the location on a map, floor plans, unit sizes, payment plan, construction status and approvals. It answers the buyer’s questions before they ask, and it gives that project a page that can rank on Google.',
        ],
      },
      {
        h: 'A virtual tour on the project page',
        p: [
          'A browser-based 3D tour lets a buyer, including one overseas, see the unit without visiting. Put it on the project page, not hidden on another site.',
        ],
      },
      {
        h: 'Trust signals',
        p: [
          'Show completed projects, your real office address, the team and how to reach you. Buyers are making a large decision and look for proof that you will deliver.',
        ],
      },
      {
        h: 'A CRM behind the form',
        p: [
          'Enquiries from the site, WhatsApp and Meta lead ads should land in one pipeline, assigned to an agent and followed up. Without that, leads go cold in a shared inbox.',
        ],
      },
      {
        p: [
          'We built the site for Madina Developers, a Lahore property developer, with a project catalogue, virtual tours and WhatsApp enquiries. If you are planning one, send us the brief and we will reply with a fixed price.',
        ],
      },
    ],
    sources: [
      ['RealEstateListing (Schema.org)', 'https://schema.org/RealEstateListing'],
      ['SEO Starter Guide (Google Search Central)', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
      ['Core Web Vitals (web.dev)', 'https://web.dev/articles/vitals'],
    ],
  },
  {
    slug: 'website-cost-in-pakistan',
    title: 'What decides the cost of a website in Pakistan',
    description:
      'The real factors behind a website quote in Pakistan: page count, design, content, integrations and hosting, and how to get a quote you can compare.',
    date: '2026-12-11',
    updated: '2026-12-24',
    readMins: 5,
    image: '/work/madina.jpg',
    service: 'web-development',
    sections: [
      {
        p: [
          `A website of up to five pages from Beta Works costs ${usd(pricing.website)} (about ${inPkr(pricing.website)}). Ask five agencies to quote the same website, though, and you can get five very different numbers, because each one has pictured a different site. Here is what moves the price, so you can brief clearly and compare quotes fairly.`,
        ],
      },
      {
        h: 'Template or custom design',
        p: [
          'A theme with your logo and colours is the quickest route. A custom design starts from your customers and your brand, and is drawn page by page before any code is written. Custom takes longer, but it is what makes a site look established rather than familiar.',
        ],
      },
      {
        h: 'How many page types, not how many pages',
        p: [
          'Twenty project pages built from one layout cost far less than twenty different layouts. When you brief an agency, list the kinds of page you need: home, service, project, blog post, contact. That is what gets designed and built.',
        ],
      },
      {
        h: 'Content',
        p: [
          'Copywriting, photography, video and 3D renders are often the hidden part of a budget. Decide early who writes and who supplies images. Waiting on content is the most common reason launches slip.',
        ],
      },
      {
        h: 'Features and integrations',
        p: ['Each of these adds design, build and testing time:'],
        list: [
          'Online payments or a full store',
          'Forms that feed a CRM or WhatsApp',
          'Property listings, filters and search',
          'Multiple languages, including Urdu',
          '3D models, virtual tours or scroll animation',
        ],
      },
      {
        h: 'After launch',
        p: [
          'Hosting, domain, security updates and small changes are ongoing costs. Ask every agency what is included after launch and for how long, so you are comparing like with like.',
        ],
      },
      {
        h: 'Getting a quote you can trust',
        p: [
          'Share your goal, a list of page types, the features you need, and a rough budget and deadline. A good agency will tell you what fits the budget and what to leave for later, rather than quoting the moon or cutting corners to win the job.',
        ],
      },
    ],
    sources: [
      ['Core Web Vitals (web.dev)', 'https://web.dev/articles/vitals'],
      ['Next.js', 'https://nextjs.org/'],
    ],
  },
  {
    slug: '3d-virtual-tours-for-real-estate',
    title: 'Why real estate developers are adding 3D virtual tours',
    description:
      'How browser-based 3D virtual tours help property developers sell off-plan, reach overseas buyers and get better-qualified site visits.',
    date: '2026-12-04',
    updated: '2026-12-24',
    readMins: 4,
    image: '/work/podmore.jpg',
    service: '3d-virtual-tours',
    link: ['Real estate web development and 3D tours in Pakistan', '/real-estate-it-services-pakistan'],
    sections: [
      {
        p: [
          'Selling a flat that does not exist yet has always relied on brochures and imagination. A 3D virtual tour lets a buyer walk through it from their phone, at night, from another country. Here is why more developers are adding one.',
        ],
      },
      {
        h: 'Buyers see the space before it is built',
        p: [
          'Floor plans are hard to read. A tour shows ceiling height, light, the view from the balcony and how rooms connect. Buyers who understand the space ask better questions and hesitate less.',
        ],
      },
      {
        h: 'Overseas buyers can visit without flying in',
        p: [
          'For many Pakistani developers, a large share of interest comes from abroad. A link that opens straight in the browser, with no app or headset, lets a buyer in Dubai or London tour the unit and share it with family.',
        ],
      },
      {
        h: 'Fewer wasted site visits',
        p: [
          'When someone books a visit after taking the tour, they have already decided the layout works for them. Your sales team spends its time on serious buyers.',
        ],
      },
      {
        h: 'What a good tour includes',
        p: ['The best tours do more than spin a camera around a room:'],
        list: [
          'Day and night lighting',
          'A floor plan to jump between rooms',
          'Hotspots with finishes, sizes and prices',
          'An enquiry button inside the tour',
          'Fast loading on a mid-range phone',
        ],
      },
      {
        p: [
          'Podmore Place, an apartment tour we built, shows all of these working in a normal browser. If you are planning a launch, a tour built from your architect’s drawings can be ready before the first brick is laid.',
        ],
      },
    ],
    sources: [
      ['Off-plan property (Wikipedia)', 'https://en.wikipedia.org/wiki/Off-plan_property'],
      ['Virtual tour (Wikipedia)', 'https://en.wikipedia.org/wiki/Virtual_tour'],
    ],
  },
  {
    slug: 'shopify-or-custom-online-store',
    title: 'Shopify or a custom online store: which should you choose?',
    description:
      'A plain comparison of Shopify and custom-built e-commerce for businesses in Pakistan: cost, speed to launch, payments, flexibility and growth.',
    date: '2026-11-27',
    updated: '2026-12-24',
    readMins: 5,
    image: '/work/orient.jpg',
    service: 'ecommerce-development',
    sections: [
      {
        p: [
          'Most businesses starting to sell online ask the same question: use a platform like Shopify, or build our own store? Both are right for someone. Here is how to tell which is right for you.',
        ],
      },
      {
        h: 'Choose Shopify when',
        p: [],
        list: [
          'You want to launch in weeks, not months',
          'Your catalogue is standard products with simple variants',
          'You would rather pay a monthly fee than maintain servers',
          'The apps you need already exist in its app store',
        ],
      },
      {
        h: 'Choose a custom store when',
        p: [],
        list: [
          'Your pricing is unusual: quotes, trade accounts, made-to-measure',
          'You need deep links to your own stock, ERP or delivery systems',
          'Monthly app and transaction fees add up to more than a build',
          'The shopping experience itself is how you stand out',
        ],
      },
      {
        h: 'Payments in Pakistan',
        p: [
          'Check early which local gateways, wallets and cash-on-delivery flows you need. Cash on delivery is still a large share of orders for many Pakistani stores, and handling it well, with order confirmation and returns, matters as much as card payments.',
        ],
      },
      {
        h: 'Speed matters more than either choice',
        p: [
          'Most of your customers will shop on a phone, often on mobile data. A slow store loses sales whichever platform it runs on. Keep images light, keep the checkout short, and test on a real mid-range phone.',
        ],
      },
      {
        h: 'Our honest default',
        p: [
          'Start on Shopify if it fits, and move to custom when the platform starts to hold you back. If your business already has needs it cannot meet, build custom from the start rather than fighting it.',
        ],
      },
    ],
    sources: [
      ['Shopify', 'https://www.shopify.com/'],
      ['Next.js', 'https://nextjs.org/'],
    ],
  },
  {
    slug: 'custom-crm-vs-off-the-shelf',
    title: 'Custom CRM or off-the-shelf: what growing teams should know',
    description:
      'When an off-the-shelf CRM is enough, when a custom CRM pays off, and what to plan for so every lead gets followed up.',
    date: '2026-11-20',
    updated: '2026-12-24',
    readMins: 4,
    image: '/work/minicrm.jpg',
    service: 'crm-development',
    sections: [
      {
        p: [
          'Leads arrive from ads, WhatsApp, calls and your website. If they end up in a spreadsheet, some are never called back. A CRM fixes that, but which kind?',
        ],
      },
      {
        h: 'Off-the-shelf works when',
        p: [
          'Your sales process looks like everyone else’s: a lead comes in, someone calls, a deal moves through a few stages. Popular CRMs handle that well and are quick to set up.',
        ],
      },
      {
        h: 'Custom pays off when',
        p: ['Teams usually outgrow a generic CRM for one of these reasons:'],
        list: [
          'Leads must be routed by project, city or language',
          'Your team lives in WhatsApp, not email',
          'Per-seat pricing gets expensive as the team grows',
          'You need reports no standard dashboard gives you',
          'You want the data in your own hands',
        ],
      },
      {
        h: 'What every CRM must get right',
        p: [
          'Whichever you choose, the test is simple: does every lead get a fast first response, and can you see where each sale came from? Alerts, ownership and source tracking matter more than features you will never open.',
        ],
      },
      {
        p: [
          'Mini CRM, one of our recent builds, was designed around one idea: every lead gets a call. If your current tools make that hard, it may be time for something built around how your team actually sells.',
        ],
      },
    ],
    sources: [
      ['Customer relationship management (Wikipedia)', 'https://en.wikipedia.org/wiki/Customer_relationship_management'],
      ['Lead ads (Meta for Business)', 'https://www.facebook.com/business/ads/lead-ads'],
    ],
  },
]

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
