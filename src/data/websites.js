/* Website library: sites 100Bold designed and built.
   Add a site: one entry in `sites`; media = /websites/<slug> (a <slug>.mp4 scroll recording and <slug>.jpg poster).
   A new industry: one entry in `industries`; its page at /services/web-design/<slug> appears by itself. */

export const industries = [
  { slug: 'construction', name: 'Construction & roofing', short: 'Construction', line: 'General contractors, roofers and builders. Sites that show the work, earn trust before the site visit and turn storm-season searches into calls.' },
  { slug: 'hvac', name: 'HVAC & air conditioning', short: 'HVAC', line: 'Heating and air conditioning companies. Sites that help a homeowner find the cause first, explain repair or replace in plain words and turn a hot house into a booked service call.' },
  { slug: 'energy', name: 'Solar & energy', short: 'Solar & energy', line: 'Solar and energy consultants. Sites that turn a high electricity bill into a booked consultation.' },
  { slug: 'automotive', name: 'Towing & auto', short: 'Towing & auto', line: 'Towing, salvage and auto parts. Sites built for the driver on the side of the road and the buyer hunting for one part: fast, clear and one tap to call.' },
  { slug: 'healthcare', name: 'Healthcare & dental', short: 'Healthcare', line: 'Emergency rooms, dental studios and medical practices. Sites that answer the urgent question first and make the next step obvious.' },
  { slug: 'real-estate', name: 'Real estate', short: 'Real estate', line: 'Commercial and specialty real estate. Sites that explain a niche offer in seconds and bring in qualified owners and operators.' },
  { slug: 'beauty', name: 'Beauty & wellness', short: 'Beauty', line: 'Salons, spas and studios. Sites that show the craft up close, help people pick a service and book online in a minute.' },
  { slug: 'restaurants', name: 'Restaurants & bakeries', short: 'Restaurants', line: 'Restaurants, bakeries and cafés. Sites that make people hungry, then send them to the right location, menu and pickup link.' },
  { slug: 'investment-leadership', name: 'Investment & leadership', short: 'Investment & leadership', line: 'Investment firms, advisory platforms and leadership networks. Sites with the weight a serious partner expects, the founding story told well and a clear way to start a conversation or join.' },
  { slug: 'professional-services', name: 'Professional services', short: 'Professional services', line: 'Consultants, agencies and personal brands. Sites that sell expertise and fill the calendar with the right calls.' },
  { slug: 'landscaping', name: 'Lawn care & landscaping', short: 'Lawn care', line: 'Lawn care, landscaping and outdoor services. Sites that show the yard before and after, explain the plan in plain words and turn a quote request into a weekly route.' },
  { slug: 'fencing', name: 'Fences & decks', short: 'Fences & decks', line: 'Fence, deck and outdoor structure builders. Sites that let a homeowner pick a style, see it on a real yard and ask for a measure-and-quote visit.' },
  { slug: 'finance', name: 'Investment & advisory', short: 'Investment', line: 'Investment firms and advisors. Sites with the weight a serious partner expects and a clear story about how you work.' },
  { slug: 'nonprofit', name: 'Community & nonprofit', short: 'Nonprofit', line: 'Associations, forums and community groups. Sites that tell the founding story, show the people and grow membership.' },
  { slug: 'gifting', name: 'Corporate gifts & packaging', short: 'Gifts & packaging', line: 'Corporate gifting and packaging brands. Sites that sell the feeling of the gift and make a bulk order easy to start.' },
]

/* hidden: kept here but left out of every showcase for now */
const allSites = [
  { slug: 'houghgc', name: 'Hough General Contractors', industry: 'construction', url: 'https://houghgc.com/', place: 'Austin, TX', line: 'General contractor portfolio: residential and multifamily projects, the founder story and a direct line to talk construction.', media: '/websites/houghgc' },
  { slug: 'cailanventures', name: 'Cailan Ventures', industry: 'investment-leadership', url: 'https://cailanventures.100bold.co/', place: 'Bay Area, CA', line: 'Investment and advisory platform built on long-term partnership: selected ventures, the founder and the way they work.', media: '/websites/cailanventures' },
  { slug: 'vlf', name: 'Vietnamese Leaders Forum', industry: 'investment-leadership', url: 'https://vlf.100bold.co/', place: 'United States', line: 'Leadership network founded by Christina Bui: the founding story, the three tables, chapters and the Forum Journal.', media: '/websites/vlf' },
  { slug: 'profusionrc', name: 'ProFusion GC', industry: 'construction', url: 'https://profusionrc.100bold.co/', place: 'Dallas–Fort Worth, TX', line: 'Roofing, storm restoration, renovations and tenant buildouts in one site, each with its own path to a quote.', media: '/websites/profusionrc' },
  { slug: 'roofline', name: 'Roofline', industry: 'construction', url: 'https://roofline.100bold.co/', place: 'Austin, TX', concept: true, line: 'Roofing site: a scroll-driven parallax story, a 3D roof you can take apart layer by layer and a materials guide.', media: '/websites/roofline' },
  { slug: 'roofcraft', name: 'Roofcraft', industry: 'construction', url: 'https://roofcraft.100bold.co/', place: 'Houston, TX', concept: true, line: 'Architectural roofing site: metal, slate and tile roofs, a try-a-new-roof-on-the-house tool and a free drone estimate.', media: '/websites/roofcraft' },
  { slug: 'rochastowing', hidden: true, name: "Rocha's Towing", industry: 'automotive', url: 'https://rochastowing.100bold.co/', place: 'Austin, TX', line: '24-hour light, medium and heavy-duty towing, built for the phone: call, free quote, vehicle pickup and driver guides.', media: '/websites/rochastowing' },
  { slug: 'specialautosalvage', hidden: true, name: 'Special Truck & Auto Salvage', industry: 'automotive', url: 'https://specialautosalvage.100bold.co/', place: 'Austin, TX', line: 'Family-owned salvage yard for used auto and heavy-truck parts: browse by part, the crew pulls it, call before you drive out.', media: '/websites/specialautosalvage' },
  { slug: 'frontline-er-houston', name: 'FrontLine ER Houston', industry: 'healthcare', url: 'https://frontline-er-houston.vercel.app/', place: 'Houston, TX', line: 'Freestanding 24/7 emergency room: adult and pediatric care, on-site imaging and labs, and a walk-in-anytime promise up front.', media: '/websites/frontline-er-houston' },
  { slug: 'smilelab', name: 'SmileLab Dental Studio', industry: 'healthcare', url: 'https://smilelab.100bold.co/', place: 'Austin, TX', concept: true, line: 'Dental studio site: checkups to veneers and aligners, a how-each-treatment-works guide and answers for nervous patients.', media: '/websites/smilelab' },
  { slug: 'pimx-website', name: 'PIMX', industry: 'real-estate', url: 'https://pimx-website.vercel.app/', place: 'Texas', line: 'Medical expansion platform: market strategy, site selection, real estate and build-to-suit for operators opening their next location.', media: '/websites/pimx-website' },
  { slug: 'profusion', name: 'ProFusion Energy & Solar', industry: 'energy', url: 'https://profusion.100bold.co/', place: 'Carrollton, TX', line: 'Solar proposals, electricity bills and energy contracts compared for DFW homes and businesses, starting with a conversation.', media: '/websites/profusion' },
  { slug: 'nailhaus', name: 'Nailhaus', industry: 'beauty', url: 'https://nailhaus.100bold.co/', place: 'Austin, TX', concept: true, line: 'Nail salon site on South Congress: gel, Gel-X and hand-painted nail art, a find-your-shade picker and online booking.', media: '/websites/nailhaus' },
  { slug: 'chelseabakehouse', name: 'Chelsea Bakehouse', industry: 'restaurants', url: 'https://chelseabakehouse.100bold.co/', place: 'Norfolk, VA', line: 'Sourdough, laminated pastry and wood-fired pizza across four locations, with menus, hours and pickup links.', media: '/websites/chelseabakehouse' },
  { slug: 'themark', name: 'The Mark', industry: 'professional-services', url: 'https://themark.100bold.co/', place: 'Austin, TX', line: "Done-for-you LinkedIn growth for founders and CEOs: the method, real client outcomes and an application to join.", media: '/websites/themark' },
  { slug: 'buildcore', name: 'Buildcore', industry: 'construction', url: 'https://buildcore.100bold.co/', place: 'Dallas–Fort Worth, TX', concept: true, line: 'Commercial general contractor site: a building that rises from empty lot to opening day as you scroll, services, recent work and the build process.', media: '/websites/buildcore' },
  { slug: 'autoworks', name: 'AutoWorks', industry: 'automotive', url: 'https://autoworks.100bold.co/', place: 'Houston, TX', concept: true, line: 'Auto repair site: a 3D car that helps you find what is wrong, every system in one shop, photo inspections before any fix and online booking.', media: '/websites/autoworks' },
  { slug: 'towgo', name: 'TowGo', industry: 'automotive', url: 'https://towgo.100bold.co/', place: 'Dallas–Fort Worth, TX', concept: true, line: 'Towing and roadside site: pick what happened from a highway sign, see the truck find you on the map, the right truck for each job and what to do while you wait.', media: '/websites/towgo' },
  { slug: 'greenworks', name: 'Greenworks', industry: 'landscaping', url: 'https://greenworks.100bold.co/', place: 'San Antonio, TX', concept: true, line: 'Lawn care site: one crew on one route day, a dive from grass blade to roots, a San Antonio lawn year and a build-your-plan tool.', media: '/websites/greenworks' },
  { slug: 'landform', name: 'Landform', industry: 'landscaping', url: 'https://landform.100bold.co/', place: 'Dallas–Fort Worth, TX', concept: true, line: 'Landscape design-build site: a concept sketch that grows into a garden, night lighting switched on layer by layer, a before-and-after front yard and a pick-your-patio tool with installed prices.', media: '/websites/landform' },
  { slug: 'reform', name: 'Reform', industry: 'construction', url: 'https://reform.100bold.co/', place: 'Houston, TX', concept: true, line: 'Home remodeling design-build site: one Houston living room from week 0 to week 12, drag-to-compare rooms, a try-a-style tool and a rough cost estimator.', media: '/websites/reform' },
  { slug: 'airwell', name: 'Airwell', industry: 'hvac', url: 'https://airwell.100bold.co/', place: 'Austin, TX', concept: true, line: 'HVAC site: a heat map of where the sun gets in, a what-is-the-house-doing diagnosis tool, how air moves through the home and maintenance plans.', media: '/websites/airwell' },
  { slug: 'outpost', name: 'Outpost', industry: 'fencing', url: 'https://outpost.100bold.co/', place: 'Austin, TX', concept: true, line: 'Fence, deck and pergola site: a backyard built board by board as you scroll, a how-much-should-they-see privacy slider, a find-your-fence quiz and honest material trade-offs.', media: '/websites/outpost' },
  { slug: 'zad', name: 'ZAD Agency', industry: 'professional-services', url: 'https://www.zadagency.co/en', place: 'Hanoi, Vietnam', line: 'Brand identity and brand building agency: strategy-led design, the stories they have written for clients and the brands behind them.', media: '/websites/zad' },
]
export const sites = allSites.filter((s) => !s.hidden)

export const industryBySlug = Object.fromEntries(industries.map((i) => [i.slug, i]))

/* Industries that have at least one site, in the order above */
export const activeIndustries = industries
  .map((i, n) => ({ ...i, n, count: sites.filter((s) => s.industry === i.slug).length }))
  .filter((i) => i.count > 0)

export const sitesFor = (slug) => (slug ? sites.filter((s) => s.industry === slug) : sites)

/* Industry name for use mid-sentence: lower case, but acronyms such as HVAC stay as they are */
export const lowerName = (n) => n.split(' ').map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ')
