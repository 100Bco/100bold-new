/* Website library: sites 100Bold designed and built.
   Add a site: one entry in `sites` (img = /websites/<file>.webp, h = image height at 720px wide).
   A new industry: one entry in `industries`; its page at /services/web-design/<slug> appears by itself. */

export const industries = [
  { slug: 'construction', name: 'Construction & roofing', short: 'Construction', line: 'General contractors, roofers and builders. Sites that show the work, earn trust before the site visit and turn storm-season searches into calls.' },
  { slug: 'automotive', name: 'Towing & auto', short: 'Towing & auto', line: 'Towing, salvage and auto parts. Sites built for the driver on the side of the road and the buyer hunting for one part: fast, clear and one tap to call.' },
  { slug: 'healthcare', name: 'Healthcare', short: 'Healthcare', line: 'Emergency rooms and medical practices. Sites that answer the urgent question first and make the next step obvious.' },
  { slug: 'real-estate', name: 'Real estate', short: 'Real estate', line: 'Commercial and specialty real estate. Sites that explain a niche offer in seconds and bring in qualified owners and operators.' },
  { slug: 'energy', name: 'Solar & energy', short: 'Solar & energy', line: 'Solar and energy consultants. Sites that turn a high electricity bill into a booked consultation.' },
  { slug: 'restaurants', name: 'Restaurants & bakeries', short: 'Restaurants', line: 'Restaurants, bakeries and cafés. Sites that make people hungry, then send them to the right location, menu and pickup link.' },
  { slug: 'finance', name: 'Investment & advisory', short: 'Investment', line: 'Investment firms and advisors. Sites with the weight a serious partner expects and a clear story about how you work.' },
  { slug: 'nonprofit', name: 'Community & nonprofit', short: 'Nonprofit', line: 'Associations, forums and community groups. Sites that tell the founding story, show the people and grow membership.' },
  { slug: 'gifting', name: 'Corporate gifts & packaging', short: 'Gifts & packaging', line: 'Corporate gifting and packaging brands. Sites that sell the feeling of the gift and make a bulk order easy to start.' },
  { slug: 'professional-services', name: 'Professional services', short: 'Professional services', line: 'Consultants, agencies and personal brands. Sites that sell expertise and fill the calendar with the right calls.' },
]

export const sites = [
  { slug: 'houghgc', name: 'Hough General Contractors', industry: 'construction', url: 'https://houghgc.com/', place: 'Austin, TX', line: 'General contractor portfolio: residential and multifamily projects, the founder story and a direct line to talk construction.', img: '/websites/houghgc.webp', h: 2748 },
  { slug: 'profusionrc', name: 'ProFusion GC', industry: 'construction', url: 'https://profusionrc.100bold.co/', place: 'Dallas–Fort Worth, TX', line: 'Roofing, storm restoration, renovations and tenant buildouts in one site, each with its own path to a quote.', img: '/websites/profusionrc.webp', h: 3220 },
  { slug: 'roofline', name: 'Roofline', industry: 'construction', url: 'https://claude.ai/artifact/Lgk6KMVYhNZRGQHAJDQhGN', place: 'Austin, TX', concept: true, line: 'Roofing concept site: a scroll-driven parallax story, a 3D roof you can take apart layer by layer and a materials guide.', img: '/websites/roofline.webp', h: 2700 },
  { slug: 'rochastowing', name: "Rocha's Towing", industry: 'automotive', url: 'https://rochastowing.100bold.co/', place: 'Austin, TX', line: '24-hour light, medium and heavy-duty towing, built for the phone: call, free quote, vehicle pickup and driver guides.', img: '/websites/rochastowing.webp', h: 2582 },
  { slug: 'specialautosalvage', name: 'Special Truck & Auto Salvage', industry: 'automotive', url: 'https://specialautosalvage.100bold.co/', place: 'Austin, TX', line: 'Family-owned salvage yard for used auto and heavy-truck parts: browse by part, the crew pulls it, call before you drive out.', img: '/websites/specialautosalvage.webp', h: 3134 },
  { slug: 'frontline-er-houston', name: 'FrontLine ER Houston', industry: 'healthcare', url: 'https://frontline-er-houston.vercel.app/', place: 'Houston, TX', line: 'Freestanding 24/7 emergency room: adult and pediatric care, on-site imaging and labs, and a walk-in-anytime promise up front.', img: '/websites/frontline-er-houston.webp', h: 3081 },
  { slug: 'pimx-website', name: 'PIMX', industry: 'real-estate', url: 'https://pimx-website.vercel.app/', place: 'Texas', line: 'Medical expansion platform: market strategy, site selection, real estate and build-to-suit for operators opening their next location.', img: '/websites/pimx-website.webp', h: 4500 },
  { slug: 'profusion', name: 'ProFusion Energy & Solar', industry: 'energy', url: 'https://profusion.100bold.co/', place: 'Carrollton, TX', line: 'Solar proposals, electricity bills and energy contracts compared for DFW homes and businesses, starting with a conversation.', img: '/websites/profusion.webp', h: 3940 },
  { slug: 'chelseabakehouse', name: 'Chelsea Bakehouse', industry: 'restaurants', url: 'https://chelseabakehouse.100bold.co/', place: 'Norfolk, VA', line: 'Sourdough, laminated pastry and wood-fired pizza across four locations, with menus, hours and pickup links.', img: '/websites/chelseabakehouse.webp', h: 4281 },
  { slug: 'cailanventures', name: 'Cailan Ventures', industry: 'finance', url: 'https://cailanventures.100bold.co/', place: 'Bay Area, CA', line: 'Investment and advisory platform built on long-term partnership: selected ventures, the founder and the way they work.', img: '/websites/cailanventures.webp', h: 3114 },
  { slug: 'vlf', name: 'Vietnamese Leaders Forum', industry: 'nonprofit', url: 'https://vlf.100bold.co/', place: 'United States', line: 'Leadership network founded by Christina Bui: the founding story, the three tables, chapters and the Forum Journal.', img: '/websites/vlf.webp', h: 4500 },
  { slug: 'bond', name: 'BOND', industry: 'gifting', url: 'https://www.bond.gift/', place: 'Vietnam', line: 'Corporate gifts, packaging and branded merchandise. "Brands, in hand." A Vietnamese-language site with seasonal gift collections.', img: '/websites/bond.webp', h: 2749 },
  { slug: 'themark', name: 'The Mark', industry: 'professional-services', url: 'https://themark.100bold.co/', place: 'Austin, TX', line: "Done-for-you LinkedIn growth for founders and CEOs: the method, real client outcomes and an application to join.", img: '/websites/themark.webp', h: 3263 },
]

export const industryBySlug = Object.fromEntries(industries.map((i) => [i.slug, i]))

/* Industries that have at least one site, most sites first (keeps the order above on ties) */
export const activeIndustries = industries
  .map((i, n) => ({ ...i, n, count: sites.filter((s) => s.industry === i.slug).length }))
  .filter((i) => i.count > 0)
  .sort((a, b) => b.count - a.count || a.n - b.n)

export const sitesFor = (slug) => (slug ? sites.filter((s) => s.industry === slug) : sites)
