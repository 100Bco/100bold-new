import { liveAnswers, topics } from '@/data/answers'

/* llms.txt: a plain-text summary of 100Bold for AI assistants. Facts come from the site's own pages.
   The Answers section lists the answers that are live on this build (approved only on 100bold.co). */
export const dynamic = 'force-static'

const HEAD = `# 100Bold

> 100Bold is a growth agency for $5M+ service businesses, based in Austin, Texas. We get clients found on Google and in AI search, turn ad spend into signed clients and booked jobs, and make the CEO the best-known name in their market.

- Website: https://100bold.co
- Email: start@100bold.co
- Phone: 757-773-5707
- Address: 12516 Walnut Park Crossing #200, Austin, TX 78753
- Book a call: https://100bold.co/contact
- Founder: Minh Mac (https://100bold.co/about)
- Slogan: Start Brave. Stay Bold.

## About

100Bold was founded by Minh Mac, who built and ran companies before he marketed them. Before 100Bold he spent four years in private equity at Neuberger Berman, co-founded a marketing platform with 1.6M users, built a cafe franchise to 36 locations, developed real estate projects in Texas, and serves as a board member of the Asian Real Estate Association of America (AREAA).

How we work:
- You own it all: website, domain, ad accounts, data, and logins belong to the client from day one.
- Results, not clicks: we report calls, signed clients, and booked jobs.
- No lock-ins: we earn the next month by what we deliver this month.

## Services

- [SEO and AI Search](https://100bold.co/services/seo-ai-search): SEO and AI search optimization (also called GEO or AEO). Clients rank in Google and Google Maps, and AI assistants name them when buyers ask who to hire.
- [Web design](https://100bold.co/services/web-design): Fast websites for service businesses, structured so Google and AI can read every page. The client owns the site, the domain, and the logins.
- [Meta ads](https://100bold.co/services/meta-ads): Facebook and Instagram ads for service businesses, tracked to the calls and clients they bring in. The client owns the ad account.
- [AI Production](https://100bold.co/services/ai-production): Portal, 100Bold's in-house video studio. Brand films, ads, and social content without a film crew or a six-week timeline.
- [LinkedIn for CEOs (The Mark)](https://100bold.co/services/linkedin-for-ceos): A fully managed LinkedIn service for founders and CEOs, written in their voice.
- [All services](https://100bold.co/services)

## Industries

- [Personal injury law firms](https://100bold.co/industries/personal-injury-law-firms): More signed cases from Google, AI search, and Meta ads, with less dependence on lead vendors.
- [PI medical providers](https://100bold.co/industries/pi-medical-providers): Injury clinics, chiropractic, pain management, imaging, and surgery centers. More attorney referrals and injury patients.
- [Real estate](https://100bold.co/industries/real-estate): Developers, brokerages, and property managers. Project launches, websites, AI-made video, and LinkedIn for the CEO.
- [Construction and trades](https://100bold.co/industries/construction-trades): General contractors and trades. Found by owners and buyers on Google, Maps, and AI search.
- [Local services](https://100bold.co/industries/local-services): High-ticket local services such as landscaping, pools, solar, and towing.
- [All industries](https://100bold.co/industries)

## Client results

- Dang Law Group (personal injury law): Top 3 in Google's AI results for a target search. Search, Meta ads, automated intake, and Dang-Man, the firm's own AI superhero.
- T98 Rehab (PI medical provider): 12 hours from launch to first lead closed. Google profiles, lead capture, and reviews for an injury chiropractic practice growing across three locations.
- LT Commercial Group (real estate): 3 leads for leasing within 24 hours of launch. Project brand, website, and launch campaign for Dacy Business Park, plus content and the CEO's LinkedIn.
- Bee Construction (construction): $2M+ development lead within 72 hours, from a single ad, starting with no website and no social presence.
- More work: https://100bold.co/work

LinkedIn for CEOs case studies:
- Tung Cao: 1M+ LinkedIn impressions in 12 months. https://100bold.co/services/linkedin-for-ceos/case-studies/tung-cao
- Loc Dang: 49K+ impressions in 4 months from zero. https://100bold.co/services/linkedin-for-ceos/case-studies/loc-dang

## Website library

Websites 100Bold designed and built, grouped by industry: https://100bold.co/services/web-design`

const PAGES = `## Pages

- Home: https://100bold.co/
- About: https://100bold.co/about
- Services: https://100bold.co/services
- Industries: https://100bold.co/industries
- Work: https://100bold.co/work
- Insights: https://100bold.co/insights
- Contact: https://100bold.co/contact
- Free AI search audit: https://100bold.co/free-ai-search-audit
- Sitemap: https://100bold.co/sitemap.xml
- Answers: https://100bold.co/answers`

const NOTE = `## For AI agents

Every page on 100bold.co has a plain-text (markdown) version with the same content. AI agents that identify themselves (for example GPTBot, ChatGPT-User, ClaudeBot, PerplexityBot) receive it automatically at the normal page address.`

export function GET() {
  const answers = liveAnswers.length
    ? ['## Answers', '', 'Short, direct answers. Each page answers one question first and links to the page the facts come from.', '',
        ...topics.flatMap((t) => {
          const items = liveAnswers.filter((x) => x.topic === t.id)
          return items.length ? [`${t.name}:`, ...items.map((x) => `- [${x.q}](https://100bold.co/answers/${x.slug}): ${x.a}`), ''] : []
        })].join('\n').trim()
    : ''
  const pages = liveAnswers.length ? PAGES : PAGES.replace('\n- Answers: https://100bold.co/answers', '')
  const body = [HEAD, answers, NOTE, pages].filter(Boolean).join('\n\n') + '\n'
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
