/* Pricing pages: one template, five industries. Each lives on its own subdomain and is hidden from 100bold.co
   (no links, not in the sitemap, noindex). Copy and prices from "100Bold Pricing Pages Handoff" (12/2026).
   Rules: no em dashes, prices rounded to $100, savings exact, ad prices show "+ ad spend". */

export const BOOK_URL = 'https://100bold.co/contact'
// a package button tells the contact form which package was picked: ?plan=pi-growth
export const planUrl = (p, tier) => `${BOOK_URL}?plan=${p.plan}-${tier}`

const SEO_URL = 'https://100bold.co/services/seo-ai-search'
const META_URL = 'https://100bold.co/services/meta-ads'

/* the standard name, line and page of each service (A14); a page can give its own line */
const S = {
  seo: { name: 'SEO', link: SEO_URL, what: 'Rank on Google, Maps and AI search for the searches that turn into paying customers.' },
  gbp: { name: 'Google Business Profile', link: SEO_URL, what: 'Your Google profile run like a social channel: weekly posts, fresh photos and replies to every review.' },
  meta: { name: 'Meta Ads', link: META_URL, ad: true, what: "Reach local buyers before they search, then follow up with everyone who visited and didn't call." },
  yt: { name: 'YouTube Ads', ad: true, what: "Video ads that build trust with local buyers before they're ready to call." },
  gpt: { name: 'ChatGPT Ads', ad: true, what: 'Show up when people ask ChatGPT who to hire.' },
  social: { name: 'Social Management', what: "A steady, active Facebook and Instagram feed that shows customers you're busy and trusted." },
  crm: { name: 'Client Reactivation', what: 'Email and text campaigns that bring past customers back and ask for reviews and referrals.' },
  web: { name: 'Website build', what: 'A fast, sharp site built to turn visitors into calls.' },
  refresh: { name: 'Website refresh', what: 'Improve the site you already have. Quoted after a free review.' },
}
// a service row: key, monthly price (number) or label, and any per-page overrides
const row = (k, price, opts = {}) => ({ k, ...S[k], price, ...opts })
const money = (n) => '$' + n.toLocaleString('en-US')
export const priceLabel = (r) => (typeof r.price === 'number' ? `${money(r.price)}${r.once ? ' one-time' : '/mo'}` : r.price)
export const fmt = money

/* three packages per page (A8). `adds` lists what a tier adds on top of the one before it.
   total, price and save must agree: total - price = save (checked in QA). */
const tier = (key, name, adds, total, price, web, extra = {}) => ({ key, name, adds, total, price, save: total - price, web, ...extra })

export const pricingPages = [
  {
    slug: 'standard', plan: 'standard', host: 'pricing.100bold.co', label: 'Marketing pricing', photo: '/pricing/standard-hero',
    title: '100Bold Pricing | Marketing Services and Packages',
    description: 'Simple monthly pricing for SEO, Google Business Profile, ads, social and websites. Month to month, no long-term contract.',
    ogTitle: 'Marketing pricing',
    h1: 'Marketing judged by revenue.',
    sub: 'SEO, ads, social and your website, run by one team. Month to month, no long-term contract.',
    webLink: 'https://100bold.co/services/web-design',
    industry: { text: 'See the industries we serve', href: 'https://100bold.co/industries' },
    tiers: [
      tier('starter', 'Starter', ['SEO', 'Google Business Profile', 'Client Reactivation'], 6500, 5000, 'Website build: $7,500 one-time'),
      tier('growth', 'Growth', ['Meta Ads'], 9000, 6800, 'Website 50% off ($3,800)', { popular: true, freeWeb: true }),
      tier('scale', 'Scale', ['YouTube Ads', 'ChatGPT Ads', 'Social Management'], 14500, 10800, 'Free website ($7,500 value) + free rebrand (logo, colors, templates)', { freeWeb: true }),
    ],
    rows: [
      row('seo', 4000, { big: true, mock: 'search', m: { query: 'best home services company near me', domain: 'yourcompany.com', path: 'services', firm: 'Your Company', title: 'Trusted Local Experts', snippet: 'Licensed, insured and booked by thousands of local customers. Get a quote today.', other: 'competitor.com' } }),
      row('web', 7500, { once: true, big: true, link: 'https://100bold.co/services/web-design', mock: 'site', m: { domain: 'cailanventures.100bold.co', shot: '/pricing/lib/cailanventures.webp' } }),
      row('meta', 2500, { big: true, mock: 'feed', m: { firm: 'Your Company', copy: 'Planning a project this season? See why local businesses choose us.', image: '/pricing/standard-ad.webp', domain: 'yourcompany.com', headline: 'Get a free quote', button: 'Learn more' } }),
      row('social', 2500, { big: true, mock: 'grid', m: { handle: 'yourcompany', firm: 'Your Company', initials: 'YC', caption: 'Project of the month: a full exterior refresh, finished two weeks early. Swipe for the before and after.', tag: 'Project of the month', tiles: [{ img: '/pricing/cards/trades-after.webp', pos: '50% 60%' }] } }),
      row('gbp', 1500), row('yt', 1500), row('gpt', 1500), row('crm', 1000),
      row('refresh', 'Custom quote', { link: 'https://100bold.co/services/web-design' }),
    ],
  },
  {
    slug: 'pi-law', plan: 'pi', host: 'pi-law-pricing.100bold.co', label: 'Pricing for PI law firms', photo: '/pricing/pi-law-hero',
    title: 'Marketing Pricing for Personal Injury Law Firms | 100Bold',
    description: 'Monthly pricing for personal injury firms: SEO, Google Maps, ads and client reactivation. One team. Month to month.',
    ogTitle: 'Pricing for personal injury law firms',
    h1: 'More signed cases.',
    sub: 'SEO, Google Maps, ads and client reactivation for personal injury firms. One team. Month to month.',
    webLink: 'https://100bold.co/services/web-design',
    industry: { text: 'See our work for PI firms', href: 'https://100bold.co/industries/personal-injury-law-firms' },
    tiers: [
      tier('starter', 'Starter', ['SEO', 'Google Business Profile', 'Client Reactivation'], 7500, 5900, 'Custom website: $7,500 one-time'),
      tier('growth', 'Growth', ['Meta Ads'], 10000, 7700, 'Custom website 50% off ($3,800)', { popular: true, freeWeb: true }),
      tier('scale', 'Scale', ['YouTube Ads', 'ChatGPT Ads', 'Social Management'], 15500, 11600, 'Free custom website ($7,500 value) + free rebrand', { freeWeb: true }),
    ],
    rows: [
      row('seo', 5000, { big: true, what: 'Rank for the case searches that sign clients in your market: car accident, truck accident, injury lawyer near me.', mock: 'search', m: { query: 'car accident lawyer near me', domain: 'yourfirm.com', path: 'car-accidents', firm: 'Your Firm', title: 'Car Accident Lawyers', snippet: 'Hurt in a crash? Free case review today. No fee unless we win.' } }),
      row('gbp', 1500, { big: true, what: 'Win the Maps results injured people check first. Weekly posts, photos and replies to every review.', mock: 'map', m: { firm: 'Your Firm Injury Lawyers', category: 'Injury attorney' } }),
      row('meta', 2500, { big: true, mock: 'feed', m: { firm: 'Your Firm Injury Lawyers', copy: 'Hurt in a crash that was not your fault? You may be owed more than the insurance company is offering.', image: '/pricing/pi-law-hero-m.webp', domain: 'yourfirm.com', headline: 'Free case review today', button: 'Learn more' } }),
      row('crm', 1000, { big: true, what: 'Stay in touch with past clients so referrals keep coming in.', mock: 'texts', m: { from: 'Your Firm Injury Lawyers', msgs: [
        { me: true, t: 'Hi Maria, it has been a year since we closed your case. Hope you are doing well. If anyone you know is hurt in a crash, we are here to help.' },
        { t: 'Thank you! My coworker was just rear-ended. Can I give her your number?' },
        { me: true, t: 'Of course. Have her call or text us anytime, the first consultation is free.' } ] } }),
      row('yt', 1500), row('gpt', 1500), row('social', 2500),
      row('web', 7500, { once: true, what: 'Custom site built for intake: case results, attorney pages and fast contact on every page.' }),
      row('refresh', 'Custom quote'),
    ],
  },
  {
    slug: 'medical', plan: 'medical', host: 'medical-pricing.100bold.co', label: 'Pricing for medical practices', photo: '/pricing/medical-hero',
    title: 'Marketing Pricing for Medical Practices | 100Bold',
    description: 'Monthly pricing for medical practices: your website, SEO, Google Maps and video ads. One team. Month to month.',
    ogTitle: 'Pricing for medical practices',
    h1: 'More patients. Fuller schedules.',
    sub: 'Your website, SEO, Google Maps and video ads for injury and medical practices. One team. Month to month.',
    webLink: 'https://100bold.co/services/web-design/healthcare',
    industry: { text: 'See our work for medical practices', href: 'https://100bold.co/industries/pi-medical-providers' },
    tiers: [
      tier('starter', 'Starter', ['SEO', 'Google Business Profile', 'Client Reactivation'], 6500, 5000, 'Website build $7,500 one-time, or refresh by quote'),
      tier('growth', 'Growth', ['YouTube Ads'], 8000, 6000, '50% off a website build or refresh', { popular: true, freeWeb: true }),
      tier('scale', 'Scale', ['Meta Ads', 'Social Management', 'ChatGPT Ads'], 14500, 10800, 'Free website build or refresh (up to $7,500 value) + free rebrand', { freeWeb: true }),
    ],
    rows: [
      row('refresh', 'Custom quote', { big: true, what: "Already have a site? We fix what's costing you patients: speed, mobile, booking and trust signals. Quoted after a free review.", mock: 'refresh', m: { domain: 'yourpractice.com', brand: 'Your Practice', image: '/pricing/medical-hero-m.webp', headline: 'Same-day visits, most insurance accepted', button: 'Book a visit' } }),
      row('web', 7500, { once: true, what: 'Custom site with online booking, provider pages and the trust signals patients look for.' }),
      row('seo', 4000, { big: true, what: 'Rank for the treatment and injury searches patients make in your area.', mock: 'search', m: { query: 'primary care doctor near me', domain: 'yourpractice.com', path: 'primary-care', firm: 'Your Practice', title: 'Primary & Urgent Care', snippet: 'New patients welcome. Same-day visits and most insurance accepted.', other: 'otherclinic.com' } }),
      row('gbp', 1500, { big: true, mock: 'map', m: { firm: 'Your Practice Medical Clinic', category: 'Medical clinic', open: 'Open today · 8 AM to 6 PM', button: 'Book', other: 'Another Clinic' } }),
      row('yt', 1500, { big: true, mock: 'youtube', m: { channel: 'Your Practice', image: '/pricing/medical-hero-m.webp', line: 'Back pain after a car accident? Get seen this week.', button: 'Book a visit' } }),
      row('meta', 2500), row('gpt', 1500), row('social', 2500),
      row('crm', 1000, { what: 'Bring past patients back for follow-up care and ask happy ones for reviews.' }),
    ],
  },
  {
    slug: 'trades', plan: 'trades', host: 'trades-pricing.100bold.co', label: 'Pricing for local trades', photo: '/pricing/trades-hero',
    title: 'Marketing Pricing for Contractors and Local Trades | 100Bold',
    description: 'Monthly pricing for local trades: your website, Google Maps, ads and SEO, run by one team. Month to month, no long-term contract.',
    ogTitle: 'Pricing for local trades',
    h1: 'More calls. More booked jobs.',
    sub: 'Your website, Google Maps, ads and SEO, run by one team. Month to month, no long-term contract.',
    webLink: 'https://100bold.co/services/web-design/construction',
    industry: { text: 'See our work for trades', href: 'https://100bold.co/industries/construction-trades' },
    tiers: [
      tier('starter', 'Starter', ['Google Business Profile', 'Meta Ads', 'Client Reactivation'], 3000, 2300, 'Website build: $3,000 one-time'),
      tier('growth', 'Growth', ['SEO'], 5500, 4300, 'Free website ($3,000 value)', { popular: true, freeWeb: true }),
      tier('scale', 'Scale', ['YouTube Ads', 'Social Management', 'ChatGPT Ads'], 9000, 6800, 'Free website ($3,000 value) + free rebrand', { freeWeb: true }),
    ],
    rows: [
      row('web', 3000, { once: true, big: true, what: 'Project portfolio, reviews and estimate forms, built to turn visitors into calls.', mock: 'site', m: { domain: 'buildcore.100bold.co', shot: '/pricing/lib/buildcore.webp' } }),
      row('meta', 1500, { big: true, what: "Reach homeowners in your area before they start searching, then follow up with everyone who visited and didn't call.", mock: 'feed', m: { firm: 'Your Company Construction', copy: 'Finished this one last week. Swipe to see where it started.', before: '/pricing/trades-hero-m.webp', image: '/pricing/cards/trades-after.webp', domain: 'yourcompany.com', headline: 'Get a free estimate', button: 'Learn more' } }),
      row('gbp', 1000, { big: true, what: 'Photos of finished jobs posted every week so you show up first on Maps.', mock: 'map', m: { firm: 'Your Company Construction', category: 'General contractor', open: 'Open today · 7 AM to 6 PM', button: 'Call', other: 'Another Builder' } }),
      row('seo', 2500, { big: true, what: 'Rank for "[your trade] near me" and the searches that turn into booked jobs.', mock: 'search', m: { query: 'roof repair near me', domain: 'yourcompany.com', path: 'roof-repair', firm: 'Your Company', title: 'Roof Repair and Replacement', snippet: 'Licensed and insured. Free estimates, most repairs done in one day.', other: 'competitor.com' } }),
      row('yt', 1000), row('social', 1500), row('gpt', 1000),
      row('crm', 500, { what: 'Bring past customers back for the next job and ask happy ones for reviews.' }),
      row('refresh', 'Custom quote'),
    ],
  },
  {
    slug: 'nail', plan: 'nail', host: 'nail-pricing.100bold.co', label: 'Pricing for nail salons', photo: '/pricing/nail-hero',
    title: 'Marketing Pricing for Nail Salons | 100Bold',
    description: 'Monthly pricing for nail salons: Google, Instagram and rebooking texts that bring clients back, handled for you. Month to month.',
    ogTitle: 'Pricing for nail salons',
    h1: 'Keep your chairs full.',
    sub: 'Google, Instagram and rebooking texts that bring clients back, handled for you. Month to month.',
    webLink: 'https://100bold.co/services/web-design/beauty',
    industry: { text: 'See our work for local businesses', href: 'https://100bold.co/industries/local-services' },
    tiers: [
      tier('starter', 'Starter', ['Google Business Profile', 'Client Reactivation'], 800, 500, 'Website: $1,000 one-time', { tag: 'Autopilot', freeNote: 'review requests and rebooking texts' }),
      tier('growth', 'Growth', ['Social Management', 'Meta Ads'], 2400, 1800, 'Free website ($1,000 value)', { popular: true, freeWeb: true }),
      tier('scale', 'Scale', ['Local SEO'], 3400, 2500, 'Free website ($1,000 value)', { freeWeb: true }),
    ],
    rows: [
      row('gbp', 500, { big: true, what: 'Fresh photos of your work posted for you, plus replies to every review.', mock: 'map', m: { firm: 'Your Salon Nail Studio', category: 'Nail salon', open: 'Open today · 10 AM to 7 PM', button: 'Book', other: 'Another Salon' } }),
      row('social', 800, { big: true, what: 'Your best sets posted on Instagram and Facebook every week.', mock: 'grid', m: { handle: 'yoursalon.nails', firm: 'Your Salon Nail Studio', initials: 'YS', caption: 'New fall sets just dropped. Which one are you booking this week?', tag: 'New fall sets', tiles: [{ img: '/pricing/nail-hero-m.webp', pos: '20% 40%' }] } }),
      row('meta', 800, { big: true, what: 'Reach women nearby looking for their next salon, and bring back people who checked you out.', mock: 'feed', m: { firm: 'Your Salon Nail Studio', copy: 'First visit? Enjoy a welcome offer on your first gel set this week.', image: '/pricing/nail-hero-m.webp', domain: 'yoursalon.com', headline: 'Book your first visit', button: 'Book now' } }),
      row('crm', 300, { big: true, what: 'Automatic texts that remind clients to rebook and ask happy ones for a review.', mock: 'texts', m: { from: 'Your Salon Nail Studio', msgs: [
        { me: true, t: 'Hi Jess! It has been 3 weeks since your gel set. Want your usual spot this Saturday at 11?' },
        { t: 'Yes please! 💅' },
        { me: true, t: 'You are booked for Sat 11:00 AM. See you then!' } ] } }),
      row('seo', 1000, { name: 'Local SEO', what: 'Show up when people search "nail salon near me."' }),
      row('web', 1000, { once: true, name: 'Website', what: 'A clean site with your services, prices, photos and online booking.' }),
      row('refresh', 'Custom quote'),
    ],
  },
]

// every row links to its page; website rows use the page's own web design link
for (const p of pricingPages) for (const r of p.rows) if ((r.k === 'web' || r.k === 'refresh') && !r.link) r.link = p.webLink

export const pricingBySlug = Object.fromEntries(pricingPages.map((p) => [p.slug, p]))

export const founder = {
  h2: 'Run by an operator, not just a marketer',
  stats: [
    { n: '4 yrs', label: 'in private equity' },
    { n: '1.6M', label: 'users grown on a marketing platform' },
    { n: '36', label: 'franchise locations' },
  ],
  quote: "I've built and run businesses myself. I judge marketing the way you do: by what it brings in.",
  who: 'Minh Mac, Founder',
}
