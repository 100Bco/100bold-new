/* Answers library (/answers): one question per page, the answer first.
   Rule: every fact here must already be on 100bold.co (the `from` pages). No new numbers, prices or claims.
   status: 'approved' shows on previews only (marked Draft, noindex); 'approved' goes live on 100bold.co.
   To approve: change status to 'approved'. To add: copy an entry, keep the slug short and unique. */

export const topics = [
  { id: 'about', name: 'About 100Bold' },
  { id: 'ai-search', name: 'SEO and AI search' },
  { id: 'websites', name: 'Websites' },
  { id: 'ads', name: 'Ads' },
  { id: 'linkedin', name: 'LinkedIn for CEOs' },
  { id: 'video', name: 'AI video' },
  { id: 'industries', name: 'Industries' },
]

export const answers = [
  // ---- About 100Bold
  {
    slug: 'what-does-100bold-do', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'What does 100Bold do?',
    a: '100Bold is a growth agency for service businesses with $5M or more in yearly revenue. It runs SEO and AI search optimization, web design and Meta ads, manages LinkedIn for founders and CEOs, and makes video through its AI Production team.',
    more: [
      'The services work together: SEO and AI search get the business found, the website turns the visit into a call, Meta ads keep the business in front of buyers until they are ready, and LinkedIn for CEOs and AI Production make the CEO and the brand the names people know.',
      'Each service also works on its own.',
    ],
    from: ['/', '/services'],
  },
  {
    slug: 'who-does-100bold-work-with', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'Who does 100Bold work with?',
    a: 'Service businesses with $5M or more in annual revenue: personal injury law firms, the medical practices that treat injury patients, real estate companies, construction and trades companies, and high-ticket local service businesses.',
    more: [
      'LinkedIn for CEOs works with founders, CEOs and managing partners, with or without their company buying anything else.',
    ],
    from: ['/', '/industries'],
  },
  {
    slug: 'does-100bold-work-with-businesses-under-5m', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'Does 100Bold work with businesses under $5M in revenue?',
    a: '100Bold’s services are built for companies at $5M and above. If a business is close to $5M and growing fast, 100Bold asks it to book a call and will say honestly whether it is a fit.',
    from: ['/'],
  },
  {
    slug: 'where-is-100bold-based', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'Where is 100Bold based?',
    a: '100Bold is based in Austin, Texas, at 12516 Walnut Park Crossing #200, Austin, TX 78753, and works with clients across the United States.',
    more: ['Phone: 757-773-5707. Email: start@100bold.co.'],
    from: ['/', '/contact'],
  },
  {
    slug: 'who-founded-100bold', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'Who founded 100Bold?',
    a: 'Minh Mac founded 100Bold. He built and ran companies before he marketed them: four years in private equity at Neuberger Berman, co-founding a marketing platform with 1.6 million users, building a cafe franchise to 36 locations, and developing real estate projects in Texas.',
    more: ['He is also a board member of the Asian Real Estate Association of America (AREAA).'],
    from: ['/about'],
  },
  {
    slug: 'how-does-100bold-measure-results', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'How does 100Bold measure results?',
    a: 'By signed clients and booked jobs, not clicks or impressions. 100Bold tracks every lead from the first search or ad click to the signed contract, and reports cost per signed client instead of cost per lead.',
    more: ['Each month clients see calls, clients and revenue: what came in, and what it cost.'],
    from: ['/', '/about'],
  },
  {
    slug: 'who-owns-the-website-and-ad-accounts', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'Who owns the website and ad accounts when you work with 100Bold?',
    a: 'The client does. The website, domain, ad accounts, data and logins belong to the client from day one.',
    from: ['/about', '/services/web-design', '/services/meta-ads'],
  },
  {
    slug: 'does-100bold-lock-you-into-a-contract', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'Does 100Bold lock clients into long contracts?',
    a: 'No. One of 100Bold’s working principles is no lock-ins: it earns the next month by what it delivers this month.',
    from: ['/about'],
  },
  {
    slug: 'how-much-does-100bold-cost', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'How much does 100Bold cost?',
    a: '100Bold does not list prices on its website. The cost depends on the services and the scope. For a website, 100Bold gives a fixed quote after a short call, based on the number of pages, locations and features.',
    more: ['The first step is a 30-minute call, where 100Bold reviews where the business stands and says what it would do first.'],
    from: ['/services/web-design', '/contact'],
  },
  {
    slug: 'how-to-start-with-100bold', topic: 'about', status: 'approved', added: '2026-12-22',
    q: 'How do you start working with 100Bold?',
    a: 'Book a 30-minute call at 100bold.co/contact. Before the call, 100Bold looks at the website, the Google profile and how the business shows up in AI search. On the call it shows where clients are being lost, and afterwards the business gets the first three moves, whether it works with 100Bold or not.',
    from: ['/contact'],
  },

  // ---- SEO and AI search
  {
    slug: 'what-is-geo', topic: 'ai-search', status: 'approved', added: '2026-12-22',
    q: 'What is GEO (generative engine optimization)?',
    a: 'GEO is the work of getting AI assistants such as ChatGPT, Gemini and Google’s AI Overviews to name and cite a business when buyers ask who to hire. It is also called AI search optimization or AEO.',
    from: ['/services/seo-ai-search', '/'],
  },
  {
    slug: 'geo-vs-seo', topic: 'ai-search', status: 'approved', added: '2026-12-22',
    q: 'How is GEO different from SEO?',
    a: 'SEO is about ranking in Google’s list of results and in Google Maps. GEO is about being named inside the answer an AI gives. They use many of the same signals, so 100Bold runs them together.',
    from: ['/services/seo-ai-search'],
  },
  {
    slug: 'how-to-get-recommended-by-chatgpt', topic: 'ai-search', status: 'approved', added: '2026-12-22',
    q: 'How do I get my business recommended by ChatGPT?',
    a: 'AI assistants draw on what the web says about a business: its website, its Google Business Profile, its reviews, directories and mentions on other sites. Making those sources clear, consistent and specific is what points the answer to you.',
    from: ['/services/seo-ai-search'],
  },
  {
    slug: 'how-long-does-local-seo-take', topic: 'ai-search', status: 'approved', added: '2026-12-22',
    q: 'How long does local SEO take?',
    a: 'It depends on the market and the starting point. 100Bold shows movement every month and reports on calls, form fills and signed clients, not just rankings.',
    from: ['/services/seo-ai-search'],
  },
  {
    slug: 'what-matters-for-google-maps-rankings', topic: 'ai-search', status: 'approved', added: '2026-12-22',
    q: 'What matters most for Google Maps rankings?',
    a: 'A complete and active Google Business Profile, steady new reviews, a website with a page for each service and area, and consistent business details across the web.',
    from: ['/industries/local-services'],
  },

  // ---- Websites
  {
    slug: 'do-i-need-a-new-website', topic: 'websites', status: 'approved', added: '2026-12-22',
    q: 'Do I need a new website to rank in Google and AI search?',
    a: 'Not always. 100Bold starts with an audit of the search presence, the site and the profiles, and says what to fix first.',
    from: ['/services/seo-ai-search'],
  },
  {
    slug: 'redesign-without-losing-rankings', topic: 'websites', status: 'approved', added: '2026-12-22',
    q: 'Can a website be redesigned without losing Google rankings?',
    a: 'Yes. 100Bold maps the current pages, keeps what already ranks and redirects old addresses, so the site keeps the traffic it has earned.',
    from: ['/services/web-design'],
  },
  {
    slug: 'what-should-a-contractor-website-include', topic: 'websites', status: 'approved', added: '2026-12-22',
    q: 'What should a contractor website include?',
    a: 'A clear page for each service and each area covered, real project photos, reviews, a fast way to call or request a bid, and the details Google and AI need to recommend the company.',
    from: ['/services/web-design', '/industries/construction-trades'],
  },
  {
    slug: 'does-100bold-write-website-content', topic: 'websites', status: 'approved', added: '2026-12-22',
    q: 'Does 100Bold write the website content?',
    a: 'Yes. 100Bold writes every page around what buyers search for and ask AI, and the client approves it before launch.',
    from: ['/services/web-design'],
  },

  // ---- Ads
  {
    slug: 'do-facebook-ads-work-for-law-firms', topic: 'ads', status: 'approved', added: '2026-12-22',
    q: 'Do Facebook ads work for personal injury law firms?',
    a: 'They can, when the ads, the intake and the tracking work together. 100Bold judges every campaign by what each signed case costs, not by clicks or leads.',
    from: ['/services/meta-ads', '/industries/personal-injury-law-firms'],
  },
  {
    slug: 'can-you-advertise-on-chatgpt', topic: 'ads', status: 'approved', added: '2026-12-22',
    q: 'Can businesses advertise on ChatGPT?',
    a: 'Ads in ChatGPT are new and still rolling out. 100Bold is setting up early access for its clients and tells each one when it fits their market.',
    from: ['/services/meta-ads'],
  },

  // ---- LinkedIn for CEOs
  {
    slug: 'what-is-linkedin-for-ceos', topic: 'linkedin', status: 'approved', added: '2026-12-22',
    q: 'What is 100Bold’s LinkedIn for CEOs service (The Mark)?',
    a: 'LinkedIn for CEOs, also called The Mark, is 100Bold’s fully managed LinkedIn service for founders and CEOs. 100Bold builds the CEO’s presence in their own voice, so decision-makers know their name before the first meeting.',
    more: ['Results so far include Tung Cao, Co-Founder of 100B Global, from zero to 1M+ impressions in 12 months, and Loc Dang, Founder of Dang Law Group, who had never used social media and reached 3,596 followers in 4 months. Results depend on industry, audience and consistency.'],
    from: ['/services/linkedin-for-ceos', '/services/linkedin-for-ceos/case-studies'],
  },
  {
    slug: 'how-much-time-does-linkedin-for-ceos-take', topic: 'linkedin', status: 'approved', added: '2026-12-22',
    q: 'How much of a CEO’s time does LinkedIn for CEOs take?',
    a: '3 to 4 hours upfront for voice capture sessions. After that, less than 30 minutes per month for strategy alignment. The 100Bold team handles everything else and writes every post in the CEO’s voice.',
    from: ['/services/linkedin-for-ceos/about'],
  },
  {
    slug: 'how-long-until-linkedin-results', topic: 'linkedin', status: 'approved', added: '2026-12-22',
    q: 'How long until a CEO sees results on LinkedIn?',
    a: 'Most clients see meaningful engagement within the first 30 days. Inbound conversations typically start within 60 to 90 days, and growth accelerates from month 3 onward.',
    from: ['/services/linkedin-for-ceos/about'],
  },

  // ---- AI video
  {
    slug: 'what-is-ai-production', topic: 'video', status: 'approved', added: '2026-12-22',
    q: 'What is 100Bold’s AI Production studio?',
    a: 'AI Production, also called Portal, is 100Bold’s in-house video studio. It makes film-quality brand films, ad creative, social series and explainers with AI tools and a human creative team, without a film crew or a six-week timeline.',
    more: ['Its best-known work is Dang-Man, the AI superhero made for Dang Law Group, who stars in the firm’s social content, ads, billboards and short films.'],
    from: ['/services/ai-production', '/'],
  },
  {
    slug: 'how-fast-can-ai-video-be-delivered', topic: 'video', status: 'approved', added: '2026-12-22',
    q: 'How fast can 100Bold deliver an AI-made video?',
    a: 'Most pieces are delivered in days, not weeks. The timeline depends on the length and the number of versions.',
    more: ['A real person’s face, voice or likeness is only used with their written permission, and the client approves every version before it is published.'],
    from: ['/services/ai-production'],
  },

  // ---- Industries
  {
    slug: 'best-marketing-for-personal-injury-law-firms', topic: 'industries', status: 'approved', added: '2026-12-22',
    q: 'What is the best marketing for a personal injury law firm?',
    a: 'A mix that builds the firm’s own pipeline: strong rankings in Google and Google Maps, being named in AI answers, reviews that keep coming, and ads tracked to signed cases. It means relying less on lead vendors.',
    more: ['100Bold’s work for Dang Law Group, a personal injury firm, reached the top 3 in Google’s AI results for a target search.'],
    from: ['/industries/personal-injury-law-firms', '/work/dang-law-group'],
  },
  {
    slug: 'how-injury-clinics-get-attorney-referrals', topic: 'industries', status: 'approved', added: '2026-12-22',
    q: 'How do injury clinics get more attorney referrals?',
    a: 'Attorneys refer to practices they trust and can see clearly: what the clinic treats, how fast it sees patients, and how it documents care. 100Bold builds that picture across the clinic’s website, profiles and reviews.',
    from: ['/industries/pi-medical-providers'],
  },
  {
    slug: 'does-100bold-work-with-local-service-companies', topic: 'industries', status: 'approved', added: '2026-12-22',
    q: 'Does 100Bold work with towing, HVAC and other local service companies?',
    a: 'Yes. 100Bold works with towing and roadside, auto repair and auto salvage companies, as well as HVAC, plumbing and electrical companies, general contractors, commercial builders and roofers.',
    from: ['/industries/local-services', '/industries/construction-trades'],
  },
  {
    slug: 'answering-calls-after-hours', topic: 'industries', status: 'approved', added: '2026-12-22',
    q: 'Can 100Bold help a business answer calls after hours?',
    a: 'Yes. Automation powered by MinAI, 100Bold’s automation and CRM platform, answers, qualifies and books calls and forms at any hour.',
    from: ['/industries/local-services', '/about'],
  },
]

// Previews (and local builds) show drafts so they can be reviewed; production shows approved answers only.
export const SHOW_DRAFTS = process.env.VERCEL_ENV !== 'production'
export const liveAnswers = answers.filter((x) => x.status === 'approved' || SHOW_DRAFTS)
export const answerBySlug = (s) => liveAnswers.find((x) => x.slug === s)
