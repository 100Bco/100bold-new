import { siteGroups } from '@/data/sitemap'
import { cases } from '@/data/work'

/* Who gets the plain-text (markdown) copy of a page.
   Search engines and link previews are checked first and always get the normal page:
   Google and Bing must see exactly what people see. */
const PEOPLE_AND_SEARCH = /googlebot|google-|adsbot|mediapartners|bingbot|bingpreview|msnbot|adidxbot|applebot|duckduckbot|yandex|baiduspider|slurp|facebookexternalhit|facebot|twitterbot|linkedinbot|slackbot|discordbot|whatsapp|telegrambot|pinterest|embedly|skypeuripreview|vercel/i

const AI_AGENTS = [
  ['ChatGPT (search)', /oai-searchbot/i],
  ['ChatGPT (user)', /chatgpt-user/i],
  ['OpenAI GPTBot', /gptbot/i],
  ['Claude (user)', /claude-user/i],
  ['Claude (search)', /claude-searchbot/i],
  ['ClaudeBot', /claudebot|claude-web|anthropic-ai/i],
  ['Perplexity (user)', /perplexity-user/i],
  ['PerplexityBot', /perplexitybot/i],
  ['Grok (xAI)', /grok|xai-?bot/i],
  ['Meta AI', /meta-externalagent|meta-externalfetcher/i],
  ['Amazonbot', /amazonbot/i],
  ['DuckAssist', /duckassistbot/i],
  ['Mistral', /mistralai-user/i],
  ['Cohere', /cohere-ai|cohere-training-data-crawler/i],
  ['DeepSeek', /deepseekbot/i],
  ['You.com', /youbot/i],
  ['Common Crawl', /ccbot/i],
  ['ByteDance', /bytespider/i],
  ['Diffbot', /diffbot/i],
  ['AI2Bot', /ai2bot/i],
  ['Timpi', /timpibot/i],
]

/** The AI agent's name, or null for people, search engines and everything else */
export function aiAgent(ua = '') {
  if (!ua || PEOPLE_AND_SEARCH.test(ua)) return null
  const hit = AI_AGENTS.find(([, re]) => re.test(ua))
  return hit ? hit[0] : null
}

/* Pages that have a markdown copy (scripts/agent-md.mjs writes public/md/<path>.md after the build) */
const PATHS = new Set([
  ...siteGroups.flatMap((g) => g.links.map((l) => l.path)),
  ...cases.map((c) => c.to),
])
export const mdFile = (path) => {
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path
  return PATHS.has(p) ? `/md${p === '/' ? '/index' : p}.md` : null
}
