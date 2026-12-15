/* Pricing pages: one template, five industries. Each lives on its own subdomain and is hidden from 100bold.co
   (no links, not in the sitemap, noindex). Copy from "100Bold Pricing Pages" (Bản 2, 11/12/2026).
   `hot` marks the "Most needed" rows; keep the row order as written. Prices with * are a management fee. */

export const BOOK_URL = 'https://100bold.co/contact' // swap for the booking link when Minh sends it

const S = {
  seo: { name: 'SEO', what: 'Rank on Google and AI search for what your customers type.' },
  gbp: { name: 'Google Business Profile', what: 'Your Google Maps listing, run every week: posts, photos, every review answered.' },
  web: { name: 'Website build', what: 'A fast website you own, built to turn visitors into calls.' },
  meta: { name: 'Meta Ads', what: 'Facebook and Instagram ads, aimed by area and interest.' },
  social: { name: 'Social Management (Facebook, Instagram)', what: 'We post, reply and keep your pages active every week.' },
  yt: { name: 'YouTube Ads', what: 'Video ads on YouTube, shown to people in your area.' },
  gpt: { name: 'ChatGPT Ads', what: 'Show up when people ask an AI assistant for help.' },
  crm: { name: 'Client Reactivation (Email Marketing, CRM)', what: 'Bring past customers back with emails from one customer list.' },
  refresh: { name: 'Website refresh', what: 'Update and fix the website you already have.' },
}
const row = (k, price, opts = {}) => ({ ...S[k], price, ...opts })

export const pricingPages = [
  {
    slug: 'standard', host: 'pricing.100bold.co', nav: 'Overview', icon: 'growth', obj: 'growth',
    title: '100Bold Pricing | Full-Stack Marketing Services',
    description: 'Simple monthly pricing for growing companies: SEO, Google Business Profile, Website build and more. Month to month, no long-term contract.',
    industry: 'Growing companies', ogTitle: 'Marketing pricing', photo: '/pricing/standard-hero',
    h1: 'Marketing for growing companies',
    sub: 'Full-stack US marketing, one team. Month to month.',
    pack: { badge: 'Recommended for growing companies', name: 'Foundation', price: '$7,000', per: '/ month', note: '+ $3,000 one-time website build', cta: 'Get Foundation',
      items: ['SEO', 'Google Business Profile', 'Client Reactivation (Email Marketing, CRM)', 'Website build', 'Free rebranding: logo, colors, templates'] },
    coreH: 'What growing companies need most', coreSub: 'Start with the services that bring in revenue. Add the rest when you are ready.',
    cta: { h: 'Ready to grow faster?', sub: 'Tell us where you want to grow. We will map out the plan in one free call.' },
    core: [
      { name: 'SEO', price: '$4,000 / mo', mock: 'search', m: { query: 'best home services company near me', domain: 'yourcompany.com', path: 'services', firm: 'Your Company', title: 'Trusted Local Experts', snippet: 'Licensed, insured and booked by thousands of local customers. Get a quote today.', other: 'competitor.com' },
        why: 'Your next customer is comparing you on Google right now. Rank for the searches that bring revenue, not just traffic, and stay there as you grow.' },
      { name: 'Website build', price: '$3,000 one-time', mock: 'site', m: { sites: [{ slug: 'cailanventures', name: 'Cailan Ventures', domain: 'cailanventures.100bold.co' }, { slug: 'themark', name: 'The Mark', domain: 'themark.100bold.co' }, { slug: 'chelseabakehouse', name: 'Chelsea Bakehouse', domain: 'chelseabakehouse.100bold.co' }] },
        why: 'A company your size can\'t look smaller online than it is. A fast, sharp site closes the gap between your reputation and your first impression.' },
      { name: 'Meta Ads', price: '$2,500 / mo', fee: true, mock: 'feed', m: { firm: 'Your Company', initials: 'YC', copy: 'Planning a project this season? See why local businesses choose us.', image: '/pricing/standard-hero-m.webp', domain: 'yourcompany.com', headline: 'Get a free quote', button: 'Learn more' },
        why: 'Reach the right buyers in your area before they start searching, then follow up with everyone who visited your site and didn\'t call.' },
      { name: 'Social Management', price: '$2,500 / mo', mock: 'grid', m: { handle: 'yourcompany', firm: 'Your Company', initials: 'YC', caption: 'Project of the month: a full exterior refresh, finished two weeks early. Swipe for the before and after.', tag: 'Project of the month', tiles: [
          { img: '/pricing/cards/trades-after.webp', pos: '50% 60%' }, { text: 'Project of the month', bg: '#C8102E' }, { img: '/pricing/trades-hero-m.webp', pos: '50% 60%' },
          { text: 'Customer spotlight', bg: '#1A1816' }, { img: '/pricing/standard-hero-m.webp', pos: '15% 40%' }, { text: 'Meet the team', bg: '#E9DFD2' } ] },
        why: 'Buyers check your pages before they call. An active, consistent feed tells them you are busy, trusted and still growing.' },
    ],
    rows: [
      row('seo', '$4,000 / mo', { hot: true }), row('gbp', '$2,500 / mo', { hot: true }), row('web', '$3,000 one-time', { hot: true }),
      row('meta', '$2,500 / mo', { fee: true }), row('social', '$2,500 / mo'), row('yt', '$1,500 / mo', { fee: true }),
      row('gpt', '$2,000 / mo', { fee: true }), row('crm', '$500 / mo'), row('refresh', 'Custom quote'),
    ],
  },
  {
    slug: 'pi-law', host: 'pi-law-pricing.100bold.co', nav: 'PI Law', icon: 'law', obj: 'law',
    title: 'Marketing Pricing for Personal Injury Law Firms | 100Bold',
    description: 'Simple monthly pricing for personal injury law firms: SEO, Google Business Profile, YouTube Ads and more. Month to month, no long-term contract.',
    industry: 'Personal injury law', ogTitle: 'Pricing for personal injury law firms', photo: '/pricing/pi-law-hero',
    h1: 'Marketing for personal injury law firms',
    sub: 'More signed cases from search, maps and social. Month to month.',
    pack: { badge: 'Recommended for personal injury law firms', name: 'PI Growth', price: '$8,000', per: '/ month', note: 'Save $1,000 a month against buying each one on its own', cta: 'Get PI Growth',
      items: ['SEO', 'Google Business Profile', 'Meta Ads'] },
    // the services this industry needs most, each with why it wins cases; everything else is an add-on
    coreH: 'What personal injury law firms need most', coreSub: 'Start with the services that bring in cases. Add the rest when you are ready.',
    cta: { h: 'Ready to sign more cases?', sub: 'Tell us where you want to grow. We will map out the plan in one free call.' },
    core: [
      { name: 'SEO', price: '$4,000 / mo', mock: 'search', m: { query: 'car accident lawyer near me', domain: 'yourfirm.com', path: 'car-accidents', firm: 'Your Firm', title: 'Car Accident Lawyers', snippet: 'Hurt in a crash? Free case review today. No fee unless we win.' },
        why: 'Most accident victims search Google within hours of the crash. If your firm isn\'t on page one for "car accident lawyer near me", that case goes to the firm that is.' },
      { name: 'Google Business Profile', price: '$2,500 / mo', mock: 'map', m: { firm: 'Your Firm Injury Lawyers', category: 'Injury attorney' },
        why: 'When someone is hurt, they call the firm at the top of the map with the most reviews. We keep yours active every week so you are the first call.' },
      { name: 'Meta Ads', price: '$2,500 / mo', fee: true, mock: 'feed', m: { firm: 'Your Firm Injury Lawyers', copy: 'Hurt in a crash that was not your fault? You may be owed more than the insurance company is offering.', image: '/pricing/pi-law-hero-m.webp', domain: 'yourfirm.com', headline: 'Free case review today', button: 'Learn more' },
        why: 'Injured people now look for a lawyer on Facebook and Instagram, often while recovering at home. Ads put your firm in their feed before they ever search.' },
    ],
    rows: [
      row('seo', '$4,000 / mo', { hot: true }), row('gbp', '$2,500 / mo', { hot: true }), row('yt', '$1,500 / mo', { hot: true, fee: true }),
      row('web', '$3,000 one-time'), row('gpt', '$2,000 / mo', { fee: true }), row('meta', '$2,500 / mo', { fee: true }),
      row('social', '$2,500 / mo'), row('crm', '$500 / mo'), row('refresh', 'Custom quote'),
    ],
  },
  {
    slug: 'medical', host: 'medical-pricing.100bold.co', nav: 'Medical', icon: 'medical', obj: 'medical',
    title: 'Marketing Pricing for Medical Practices | 100Bold',
    description: 'Simple monthly pricing for medical practices: Website refresh, SEO, YouTube Ads, Google Business Profile and more. Month to month, no long-term contract.',
    industry: 'Medical practices', ogTitle: 'Pricing for medical practices', photo: '/pricing/medical-hero',
    h1: 'Marketing for medical practices',
    sub: 'Already have a website? We make it work harder, then bring patients to it. Month to month.',
    pack: { badge: 'Recommended for medical practices', name: 'Medical Growth', price: '$8,000', per: '/ month', note: '+ website refresh, custom quote', cta: 'Get Medical Growth',
      items: ['Website refresh', 'SEO', 'YouTube Ads', 'Google Business Profile'] },
    coreH: 'What medical practices need most', coreSub: 'Start with the services that bring in patients. Add the rest when you are ready.',
    cta: { h: 'Ready to fill more appointments?', sub: 'Tell us where you want to grow. We will map out the plan in one free call.' },
    core: [
      { name: 'SEO', price: '$4,000 / mo', mock: 'search', m: { query: 'primary care doctor near me', domain: 'yourpractice.com', path: 'primary-care', firm: 'Your Practice', title: 'Primary & Urgent Care', snippet: 'New patients welcome. Same-day visits and most insurance accepted.', other: 'otherclinic.com' },
        why: 'Patients search their symptoms and "near me" before they ever call. Show up first for the treatments you want more of, in the neighborhoods you serve.' },
      { name: 'Google Business Profile', price: '$2,500 / mo', mock: 'map', m: { firm: 'Your Practice Medical Clinic', category: 'Medical clinic', open: 'Open today · 8 AM to 6 PM', button: 'Book', other: 'Another Clinic' },
        why: 'Most new patients pick a practice from the map: closest, best reviewed, open now. We keep your listing, photos and reviews working every week.' },
    ],
    rows: [
      row('refresh', 'Custom quote', { hot: true }), row('seo', '$4,000 / mo', { hot: true }), row('yt', '$1,500 / mo', { hot: true, fee: true }),
      row('gbp', '$2,500 / mo', { hot: true }), row('web', '$3,000 one-time'), row('meta', '$2,500 / mo', { fee: true }),
      row('social', '$2,500 / mo'), row('gpt', '$2,000 / mo', { fee: true }), row('crm', '$500 / mo'),
    ],
  },
  {
    slug: 'trades', host: 'trades-pricing.100bold.co', nav: 'Trades', icon: 'trades', obj: 'trades',
    title: 'Marketing Pricing for Contractors & Local Trades | 100Bold',
    description: 'Simple monthly pricing for local trades: Website build, YouTube Ads, Google Business Profile, SEO and more. Month to month, no long-term contract.',
    industry: 'Contractors & local trades', ogTitle: 'Pricing for local trades', photo: '/pricing/trades-hero',
    h1: 'Marketing for local trades',
    sub: 'Show your best work and get more jobs nearby. Month to month.',
    pack: { badge: 'Recommended for local trades', name: 'Trade Growth', price: '$5,000', per: '/ month', note: '+ $3,000 one-time website build', cta: 'Get Trade Growth',
      items: ['Website with project portfolio', 'YouTube Ads', 'Google Business Profile', 'SEO'] },
    coreH: 'What contractors need most', coreSub: 'Start with the services that bring in jobs. Add the rest when you are ready.',
    cta: { h: 'Ready to book more jobs?', sub: 'Tell us where you want to grow. We will map out the plan in one free call.' },
    core: [
      { name: 'Website build', price: '$3,000 one-time', mock: 'site', m: { sites: [{ slug: 'buildcore', name: 'Buildcore', domain: 'buildcore.100bold.co' }, { slug: 'profusionrc', name: 'ProFusion GC', domain: 'profusionrc.100bold.co' }, { slug: 'rochastowing', name: "Rocha's Towing", domain: 'rochastowing.100bold.co' }] },
        why: 'Most contractors still explain every past job to every new lead, one by one. A site with your project portfolio does it for you: send one link and every project, review and estimate form is right there.' },
      { name: 'Google Business Profile', price: '$1,500 / mo', mock: 'map', m: { firm: 'Your Company Construction', category: 'General contractor', open: 'Open today · 7 AM to 6 PM', button: 'Call', other: 'Another Builder' },
        why: 'Homeowners hire who they find on the map with real project photos and fresh reviews. We post your work every week so you are the one they call.' },
      { name: 'Meta Ads', price: '$1,500 / mo', fee: true, mock: 'feed', m: { firm: 'Your Company Construction', initials: 'YC', copy: 'Finished this one last week. Swipe to see where it started.', before: '/pricing/trades-hero-m.webp', image: '/pricing/cards/trades-after.webp', domain: 'yourcompany.com', headline: 'Get a free estimate', button: 'Learn more' },
        why: 'Show your best before-and-after work to homeowners nearby, right when they are planning a project, so you get the job before they ask for three quotes.' },
    ],
    rows: [
      row('web', '$3,000 one-time', { hot: true, what: 'A fast website with a portfolio of your projects, built to turn visitors into calls.' }),
      row('yt', '$1,000 / mo', { hot: true, fee: true }), row('gbp', '$1,500 / mo', { hot: true }), row('seo', '$3,000 / mo', { hot: true }),
      row('meta', '$1,500 / mo', { fee: true }), row('social', '$1,500 / mo'), row('gpt', '$1,000 / mo', { fee: true }),
      row('crm', '$300 / mo'), row('refresh', 'Custom quote'),
    ],
  },
  {
    slug: 'nail', host: 'nail-pricing.100bold.co', nav: 'Nail', icon: 'nail', obj: 'nail',
    title: 'Marketing Pricing for Nail Salons | 100Bold',
    description: 'Simple monthly pricing for nail salons: Google Business Profile, Social Management, Meta Ads and more. Month to month, no long-term contract.',
    industry: 'Nail salons', ogTitle: 'Pricing for nail salons', photo: '/pricing/nail-hero',
    h1: 'Marketing for nail salons',
    sub: 'More clients through the door, at a price that fits a salon. Month to month.',
    pack: { badge: 'Recommended for nail salons', name: 'Salon Pack', price: '$2,000', per: '/ month', note: 'Website included free', cta: 'Get Salon Pack',
      items: ['Google Business Profile', 'Social Management (Facebook, Instagram)', 'Meta Ads', 'Simple website, free'] },
    coreH: 'What nail salons need most', coreSub: 'Start with the services that bring in clients. Add the rest when you are ready.',
    cta: { h: 'Ready to fill more chairs?', sub: 'Tell us where you want to grow. We will map out the plan in one free call.' },
    core: [
      { name: 'Google Business Profile', price: '$800 / mo', mock: 'map', m: { firm: 'Your Salon Nail Studio', category: 'Nail salon', open: 'Open today · 10 AM to 7 PM', button: 'Book', other: 'Another Salon' },
        why: '"Nail salon near me" is how most new clients find you. More photos and fresh reviews put your salon at the top of the map.' },
      { name: 'Social Management', price: '$1,000 / mo', mock: 'grid', m: { handle: 'yoursalon.nails', firm: 'Your Salon Nail Studio', initials: 'YS', caption: 'New fall sets just dropped. Which one are you booking this week?', tag: 'New fall sets', tiles: [
          { img: '/pricing/nail-hero-m.webp', pos: '20% 40%' }, { text: 'New fall sets', bg: '#C8102E' }, { img: '/pricing/nail-hero-m.webp', pos: '75% 70%' },
          { text: 'Gel-X, 3 ways', bg: '#E8C7C8' }, { img: '/pricing/nail-hero-m.webp', pos: '50% 90%' }, { text: 'Book your spot', bg: '#1A1816' } ] },
        why: 'Clients choose a salon by its nail art. We post your best sets every week so your feed books appointments for you.' },
      { name: 'Meta Ads', price: '$800 / mo', fee: true, mock: 'feed', m: { firm: 'Your Salon Nail Studio', initials: 'YS', copy: 'First visit? Enjoy a welcome offer on your first gel set this week.', image: '/pricing/nail-hero-m.webp', domain: 'yoursalon.com', headline: 'Book your first visit', button: 'Book now' },
        why: 'Reach women within a few miles of your salon with a first-visit offer. Slow weekdays become booked chairs.' },
    ],
    rows: [
      row('gbp', '$800 / mo', { hot: true }), row('social', '$1,000 / mo', { hot: true }), row('meta', '$800 / mo', { hot: true, fee: true }),
      row('web', '$1,000 one-time', { what: 'A simple website with your services, prices and booking link.' }),
      row('seo', '$2,000 / mo'), row('yt', '$500 / mo', { fee: true }), row('gpt', '$800 / mo', { fee: true }),
      row('crm', '$300 / mo'), row('refresh', 'Custom quote'),
    ],
  },
]

export const pricingBySlug = Object.fromEntries(pricingPages.map((p) => [p.slug, p]))
export const pricingByHost = Object.fromEntries(pricingPages.map((p) => [p.host, p]))

export const howWeWork = [
  { obj: 'calendar', title: 'Month to month', text: 'Month to month. No long-term contract.' },
  { obj: 'key', title: 'You own everything', text: 'Every account, domain, listing and file stays in your name.' },
  { obj: 'wallet', title: 'You see every dollar', text: 'Ad budgets go straight to the platform. You see every dollar.' },
]

/* The price list, grouped so it reads at a glance. Groups holding a page's "Most needed" services come first. */
export const serviceGroups = [
  { key: 'found', title: 'Get found', line: 'Search, maps and AI answers.', obj: 'found', services: ['SEO', 'Google Business Profile', 'ChatGPT Ads'] },
  { key: 'seen', title: 'Get seen', line: 'Video, ads and social.', obj: 'seen', services: ['YouTube Ads', 'Meta Ads', 'Social Management (Facebook, Instagram)'] },
  { key: 'web', title: 'Your website', line: 'Where visitors turn into calls.', obj: 'web', services: ['Website build', 'Website refresh'] },
  { key: 'keep', title: 'Keep clients', line: 'Bring past clients back.', obj: 'keep', services: ['Client Reactivation (Email Marketing, CRM)'] },
]

export function groupsFor(page) {
  const byName = Object.fromEntries(page.rows.map((r, i) => [r.name, { ...r, i }]))
  return serviceGroups
    .map((g) => {
      const rows = g.services.map((n) => byName[n]).filter(Boolean).sort((a, b) => (b.hot ? 1 : 0) - (a.hot ? 1 : 0) || a.i - b.i)
      const firstHot = Math.min(...rows.filter((r) => r.hot).map((r) => r.i), 99)
      return { ...g, rows, firstHot, hot: rows.some((r) => r.hot) }
    })
    .sort((a, b) => a.firstHot - b.firstHot)
}
